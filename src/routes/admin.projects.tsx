import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { supabase, type Project, type Service } from "@/lib/supabase";
import { adminProjectsQuery } from "@/lib/admin-queries";
import { serviceLabels, services, slugify, slugPattern } from "@/lib/labels";
import { panelClass, selectClass } from "@/components/admin/fields";
import { ImageUpload } from "@/components/admin/ImageUpload";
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

export const Route = createFileRoute("/admin/projects")({ component: Page });

const statusLabel = { ongoing: "In progress", completed: "Completed", paused: "Paused" } as const;

function Page() {
  const q = useQuery(adminProjectsQuery);
  const [editing, setEditing] = useState<Project | "new" | null>(null);
  if (editing) return <Editor key={editing === "new" ? "new" : editing.id} project={editing === "new" ? null : editing} count={q.data?.length ?? 0} onClose={() => setEditing(null)} />;

  return (
    <div className="max-w-5xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-3xl">Projects</h1>
        <Button onClick={() => setEditing("new")}><Plus className="size-4" aria-hidden="true" />New project</Button>
      </div>
      <p className="mt-2 text-ink-soft">These appear in the Work section and on the Work page. Mark one "In progress" to show it as ongoing, with an optional progress bar.</p>
      <div className={`${panelClass} mt-6 overflow-x-auto`}>
        {q.isPending ? (
          <div className="space-y-2 p-4">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-9 w-full" />)}</div>
        ) : q.isError ? (
          <p role="alert" className="p-4">Couldn't load projects: {q.error.message}</p>
        ) : q.data.length === 0 ? (
          <p className="p-4 text-ink-soft">No projects yet.</p>
        ) : (
          <Table className="min-w-[38rem]">
            <TableHeader><TableRow><TableHead>Order</TableHead><TableHead>Title</TableHead><TableHead>Type</TableHead><TableHead>Status</TableHead><TableHead>Visible</TableHead></TableRow></TableHeader>
            <TableBody>
              {q.data.map((p) => (
                <TableRow key={p.id} tabIndex={0} className="cursor-pointer focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-inset focus-visible:ring-ring" onClick={() => setEditing(p)} onKeyDown={(e) => { if (e.key === "Enter") setEditing(p); }}>
                  <TableCell>{p.sort_order}</TableCell>
                  <TableCell className="font-medium">{p.title}</TableCell>
                  <TableCell>{serviceLabels[p.category]}</TableCell>
                  <TableCell>{statusLabel[p.status]}{p.progress !== null && p.status === "ongoing" ? ` · ${p.progress}%` : ""}</TableCell>
                  <TableCell>{p.published ? "Yes" : "Hidden"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}

function Editor({ project, count, onClose }: { project: Project | null; count: number; onClose: () => void }) {
  const qc = useQueryClient();
  const [title, setTitle] = useState(project?.title ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!project);
  const [category, setCategory] = useState<Service>(project?.category ?? "webapp");
  const [summary, setSummary] = useState(project?.summary ?? "");
  const [details, setDetails] = useState(project?.details ?? "");
  const [tags, setTags] = useState((project?.tags ?? []).join(", "));
  const [url, setUrl] = useState(project?.url ?? "");
  const [cover, setCover] = useState<string | null>(project?.cover_url ?? null);
  const [status, setStatus] = useState<Project["status"]>(project?.status ?? "ongoing");
  const [progress, setProgress] = useState(project?.progress === null || project?.progress === undefined ? "" : String(project.progress));
  const [isDemo, setIsDemo] = useState(project?.is_demo ?? true);
  const [published, setPublished] = useState(project?.published ?? true);
  const [order, setOrder] = useState(String(project?.sort_order ?? count + 1));
  const [error, setError] = useState("");

  useEffect(() => { if (!slugTouched) setSlug(slugify(title)); }, [title, slugTouched]);

  const save = useMutation({
    mutationFn: async () => {
      if (!title.trim()) throw new Error("Please add a title.");
      if (!slugPattern.test(slug)) throw new Error("The slug can only use lowercase letters, numbers and dashes.");
      const prog = progress.trim() === "" ? null : Number(progress);
      if (prog !== null && (!Number.isFinite(prog) || prog < 0 || prog > 100)) throw new Error("Progress must be a number from 0 to 100, or left empty.");
      if (url.trim() && !/^https?:\/\//i.test(url.trim())) throw new Error("The link must start with https://");
      const row = {
        title: title.trim(), slug, category, summary: summary.trim(), details,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean), url: url.trim() || null, cover_url: cover,
        status, progress: prog, is_demo: isDemo, published, sort_order: Number(order) || 0,
      };
      const res = project ? await supabase.from("projects").update(row).eq("id", project.id) : await supabase.from("projects").insert(row);
      if (res.error) throw new Error(res.error.code === "23505" ? "Another project already uses that slug." : res.error.message);
    },
    onSuccess: () => { toast.success("Project saved"); void qc.invalidateQueries({ queryKey: ["projects"] }); onClose(); },
    onError: (e) => setError(e.message),
  });

  const remove = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("projects").delete().eq("id", project!.id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => { toast.success("Project deleted"); void qc.invalidateQueries({ queryKey: ["projects"] }); onClose(); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <form className="max-w-3xl space-y-6" noValidate onSubmit={(e) => { e.preventDefault(); setError(""); save.mutate(); }}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl">{project ? "Edit project" : "New project"}</h1>
        <Button type="button" variant="outline" onClick={onClose}>Back to projects</Button>
      </div>
      <div className={`${panelClass} space-y-4 p-5`}>
        <div><Label htmlFor="pr-title">Title</Label><Input id="pr-title" value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1" /></div>
        <div><Label htmlFor="pr-slug">Slug</Label><Input id="pr-slug" value={slug} onChange={(e) => { setSlugTouched(true); setSlug(e.target.value.toLowerCase()); }} className="mt-1" /></div>
        <div>
          <Label htmlFor="pr-cat">Type</Label>
          <select id="pr-cat" className={`${selectClass} mt-1 w-full`} value={category} onChange={(e) => setCategory(e.target.value as Service)}>
            {services.map((s) => <option key={s} value={s}>{serviceLabels[s]}</option>)}
          </select>
        </div>
        <div><Label htmlFor="pr-sum">Short summary</Label><Textarea id="pr-sum" rows={3} maxLength={1000} value={summary} onChange={(e) => setSummary(e.target.value)} className="mt-1" /></div>
        <div><Label htmlFor="pr-det">More details (optional, Markdown)</Label><Textarea id="pr-det" rows={6} value={details} onChange={(e) => setDetails(e.target.value)} className="mt-1 font-mono text-sm" /></div>
        <ImageUpload value={cover} onChange={setCover} folder="projects" label="Cover image" />
        <div className="grid gap-4 sm:grid-cols-2">
          <div><Label htmlFor="pr-tags">Tags (comma separated)</Label><Input id="pr-tags" value={tags} onChange={(e) => setTags(e.target.value)} className="mt-1" /></div>
          <div><Label htmlFor="pr-url">Link (optional)</Label><Input id="pr-url" type="url" placeholder="https://" value={url} onChange={(e) => setUrl(e.target.value)} className="mt-1" /></div>
        </div>
      </div>
      <div className={`${panelClass} grid gap-4 p-5 sm:grid-cols-3`}>
        <div>
          <Label htmlFor="pr-status">Status</Label>
          <select id="pr-status" className={`${selectClass} mt-1 w-full`} value={status} onChange={(e) => setStatus(e.target.value as Project["status"])}>
            <option value="ongoing">In progress</option><option value="completed">Completed</option><option value="paused">Paused</option>
          </select>
        </div>
        <div><Label htmlFor="pr-prog">Progress % (optional)</Label><Input id="pr-prog" inputMode="numeric" value={progress} onChange={(e) => setProgress(e.target.value)} className="mt-1" /></div>
        <div><Label htmlFor="pr-order">Order (1 shows first)</Label><Input id="pr-order" inputMode="numeric" value={order} onChange={(e) => setOrder(e.target.value)} className="mt-1" /></div>
        <div className="flex items-center gap-3"><Switch id="pr-pub" checked={published} onCheckedChange={setPublished} /><Label htmlFor="pr-pub">Visible on the site</Label></div>
        <div className="flex items-center gap-3"><Switch id="pr-demo" checked={isDemo} onCheckedChange={setIsDemo} /><Label htmlFor="pr-demo">In-house demo</Label></div>
      </div>
      {error && <p role="alert" className="border-l-2 border-ink pl-3">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={save.isPending}>{save.isPending ? "Saving..." : "Save project"}</Button>
        {project && (
          <AlertDialog>
            <AlertDialogTrigger asChild><Button type="button" variant="outline">Delete</Button></AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader><AlertDialogTitle>Delete this project?</AlertDialogTitle><AlertDialogDescription>This removes it from the site for good.</AlertDialogDescription></AlertDialogHeader>
              <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => remove.mutate()}>Delete</AlertDialogAction></AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </div>
    </form>
  );
}
