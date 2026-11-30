import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import { ImagePlus, Plus } from "lucide-react";
import { toast } from "sonner";
import { supabase, type Post } from "@/lib/supabase";
import { adminPostsQuery } from "@/lib/posts-query";
import { slugify, slugPattern } from "@/lib/labels";
import { Markdown } from "@/lib/markdown";
import { panelClass, selectClass } from "@/components/admin/fields";
import { ImageUpload, uploadImage } from "@/components/admin/ImageUpload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export const Route = createFileRoute("/admin/posts")({ component: Page });

const toLocal = (iso: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

function Page() {
  const q = useQuery(adminPostsQuery);
  const [editing, setEditing] = useState<Post | "new" | null>(null);

  if (editing) return <Editor key={editing === "new" ? "new" : editing.id} post={editing === "new" ? null : editing} onClose={() => setEditing(null)} />;

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl">Blog posts</h1>
        <Button onClick={() => setEditing("new")}><Plus className="size-4" aria-hidden="true" />New post</Button>
      </div>
      <div className={`${panelClass} mt-6 overflow-x-auto`}>
        {q.isPending ? (
          <div className="space-y-2 p-4">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-9 w-full" />)}</div>
        ) : q.isError ? (
          <p role="alert" className="p-4">Couldn't load posts: {q.error.message}</p>
        ) : q.data.length === 0 ? (
          <p className="p-4 text-ink-soft">No posts yet. Write your first one.</p>
        ) : (
          <Table className="min-w-[36rem]">
            <TableHeader><TableRow><TableHead>Title</TableHead><TableHead>Status</TableHead><TableHead>Published</TableHead><TableHead>Featured</TableHead></TableRow></TableHeader>
            <TableBody>
              {q.data.map((p) => (
                <TableRow key={p.id} tabIndex={0} className="cursor-pointer focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring" onClick={() => setEditing(p)} onKeyDown={(e) => { if (e.key === "Enter") setEditing(p); }}>
                  <TableCell className="font-medium">{p.title}</TableCell>
                  <TableCell>{p.status === "published" ? (p.published_at && new Date(p.published_at) > new Date() ? "Scheduled" : "Published") : "Draft"}</TableCell>
                  <TableCell className="whitespace-nowrap">{p.published_at ? format(new Date(p.published_at), "d MMM yyyy") : "—"}</TableCell>
                  <TableCell>{p.featured ? "Yes" : "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}

function Editor({ post, onClose }: { post: Post | null; onClose: () => void }) {
  const qc = useQueryClient();
  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!post);
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [body, setBody] = useState(post?.body ?? "");
  const [cover, setCover] = useState<string | null>(post?.cover_url ?? null);
  const [coverAlt, setCoverAlt] = useState(post?.cover_alt ?? "");
  const [tags, setTags] = useState((post?.tags ?? []).join(", "));
  const [author, setAuthor] = useState(post?.author ?? "Zelvan Labs");
  const [status, setStatus] = useState<Post["status"]>(post?.status ?? "draft");
  const [when, setWhen] = useState(toLocal(post?.published_at ?? null));
  const [featured, setFeatured] = useState(post?.featured ?? false);
  const [preview, setPreview] = useState(false);
  const bodyRef = useRef<HTMLTextAreaElement>(null);
  const [imgBusy, setImgBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { if (!slugTouched) setSlug(slugify(title)); }, [title, slugTouched]);

  const save = useMutation({
    mutationFn: async () => {
      if (!title.trim()) throw new Error("Please add a title.");
      if (!slugPattern.test(slug)) throw new Error("The web address (slug) can only use lowercase letters, numbers and dashes.");
      let published_at = when ? new Date(when).toISOString() : null;
      if (status === "published" && !published_at) published_at = new Date().toISOString();
      const row = {
        title: title.trim(), slug, excerpt: excerpt.trim(), body, cover_url: cover, cover_alt: coverAlt.trim(),
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean), author: author.trim() || "Zelvan Labs",
        status, published_at, featured,
      };
      const res = post
        ? await supabase.from("posts").update(row).eq("id", post.id)
        : await supabase.from("posts").insert(row);
      if (res.error) throw new Error(res.error.code === "23505" ? "Another post already uses that web address. Change the slug." : res.error.message);
    },
    onSuccess: () => {
      toast.success(status === "published" ? "Post saved and published" : "Draft saved");
      void qc.invalidateQueries({ queryKey: ["posts"] });
      onClose();
    },
    onError: (e) => setError(e.message),
  });

  const remove = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("posts").delete().eq("id", post!.id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => { toast.success("Post deleted"); void qc.invalidateQueries({ queryKey: ["posts"] }); onClose(); },
    onError: (e) => toast.error(e.message),
  });

  async function insertImage(file: File | undefined) {
    if (!file) return;
    setImgBusy(true);
    try {
      const url = await uploadImage(file, "posts");
      const at = bodyRef.current?.selectionStart ?? body.length;
      const md = `\n\n![${file.name.replace(/\.[^.]+$/, "")}](${url})\n\n`;
      setBody((b) => b.slice(0, at) + md + b.slice(at));
      toast.success("Image added to the post");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setImgBusy(false);
    }
  }

  return (
    <form
      className="max-w-4xl space-y-6"
      noValidate
      onSubmit={(e) => { e.preventDefault(); setError(""); save.mutate(); }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl">{post ? "Edit post" : "New post"}</h1>
        <Button type="button" variant="outline" onClick={onClose}>Back to posts</Button>
      </div>

      <div className={`${panelClass} space-y-4 p-5`}>
        <div>
          <Label htmlFor="p-title">Title</Label>
          <Input id="p-title" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="p-slug">Web address</Label>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-sm text-ink-soft">/blog/</span>
            <Input id="p-slug" value={slug} onChange={(e) => { setSlugTouched(true); setSlug(e.target.value.toLowerCase()); }} />
          </div>
        </div>
        <div>
          <Label htmlFor="p-excerpt">Short summary (shown on cards and in search)</Label>
          <Textarea id="p-excerpt" rows={2} maxLength={400} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className="mt-1" />
        </div>
        <ImageUpload value={cover} onChange={setCover} folder="posts" label="Thumbnail (cover image)" />
        {cover && (
          <div>
            <Label htmlFor="p-alt">Describe the image (for screen readers)</Label>
            <Input id="p-alt" value={coverAlt} onChange={(e) => setCoverAlt(e.target.value)} className="mt-1" />
          </div>
        )}
      </div>

      <div className={`${panelClass} p-5`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg">Article</h2>
          <div className="flex gap-2">
            <input id="body-img" type="file" accept="image/*" className="sr-only" onChange={(e) => { void insertImage(e.target.files?.[0]); e.target.value = ""; }} />
            <Button type="button" variant="outline" size="sm" disabled={imgBusy} onClick={() => document.getElementById("body-img")?.click()}>
              <ImagePlus className="size-4" aria-hidden="true" />{imgBusy ? "Uploading..." : "Insert image"}
            </Button>
            <Button type="button" variant={preview ? "secondary" : "outline"} size="sm" aria-pressed={preview} onClick={() => setPreview((p) => !p)}>
              {preview ? "Back to writing" : "Preview"}
            </Button>
          </div>
        </div>
        {preview ? (
          <div className="mt-4 min-h-[16rem] rounded-[2px] border border-mist p-5">
            {body.trim() ? <Markdown source={body} /> : <p className="text-ink-soft">Nothing to preview yet.</p>}
          </div>
        ) : (
          <>
            <Label htmlFor="p-body" className="sr-only">Article text</Label>
            <Textarea id="p-body" ref={bodyRef} rows={18} value={body} onChange={(e) => setBody(e.target.value)} className="mt-4 font-mono text-sm" placeholder="Write in Markdown: ## Heading, - list item, **bold**, [link](https://...)" />
            <p className="mt-2 text-sm text-ink-soft">{body.trim().split(/\s+/).filter(Boolean).length} words. Use ## for headings, - for bullets, **bold**, [text](https://link).</p>
          </>
        )}
      </div>

      <div className={`${panelClass} grid gap-4 p-5 sm:grid-cols-2`}>
        <div>
          <Label htmlFor="p-tags">Topics (comma separated)</Label>
          <Input id="p-tags" value={tags} onChange={(e) => setTags(e.target.value)} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="p-author">Author</Label>
          <Input id="p-author" value={author} onChange={(e) => setAuthor(e.target.value)} className="mt-1" />
        </div>
        <div>
          <Label htmlFor="p-status">Status</Label>
          <select id="p-status" className={`${selectClass} mt-1 w-full`} value={status} onChange={(e) => setStatus(e.target.value as Post["status"])}>
            <option value="draft">Draft (not visible)</option>
            <option value="published">Published</option>
          </select>
        </div>
        <div>
          <Label htmlFor="p-when">Publish date (future dates schedule it)</Label>
          <Input id="p-when" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} className="mt-1" />
        </div>
        <div className="flex items-center gap-3">
          <Switch id="p-feat" checked={featured} onCheckedChange={setFeatured} />
          <Label htmlFor="p-feat">Feature this post (shown large in the Featured view)</Label>
        </div>
      </div>

      {error && <p role="alert" className="border-l-2 border-ink pl-3">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={save.isPending}>{save.isPending ? "Saving..." : status === "published" ? "Save and publish" : "Save draft"}</Button>
        {post && (
          <AlertDialog>
            <AlertDialogTrigger asChild><Button type="button" variant="outline">Delete</Button></AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this post?</AlertDialogTitle>
                <AlertDialogDescription>This removes it from the site for good.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={() => remove.mutate()}>Delete</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>
    </form>
  );
}
