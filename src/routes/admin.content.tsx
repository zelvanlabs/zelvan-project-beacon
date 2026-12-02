import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/lib/supabase";
import { mergeContent, siteContentQuery } from "@/lib/content";
import { defaults, type ContentKey } from "@/content/defaults";
import { groups } from "@/content/schema";
import { FieldEditor } from "@/components/admin/FieldEditor";
import { panelClass } from "@/components/admin/fields";
import { useAdminSession } from "@/components/admin/AdminContext";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/admin/content")({ component: Page });

function Page() {
  const q = useQuery({ ...siteContentQuery, staleTime: 0 });
  const [key, setKey] = useState(groups[0]?.key ?? "");
  const sections = useMemo(() => [...new Set(groups.map((g) => g.section))], []);
  const group = groups.find((g) => g.key === key) ?? groups[0]!;

  return (
    <div className="max-w-5xl">
      <h1 className="text-3xl">Site content</h1>
      <p className="mt-2 text-ink-soft">Edit the words on the public site. Changes go live as soon as you save. Layout and design stay as they are.</p>
      <div className="mt-6 grid gap-6 md:grid-cols-[16rem_minmax(0,1fr)]">
        <nav aria-label="Content groups" className={`${panelClass} h-fit p-2`}>
          {sections.map((s) => (
            <div key={s} className="mb-2">
              <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-ink-soft">{s}</p>
              {groups.filter((g) => g.section === s).map((g) => (
                <button key={g.key} type="button" aria-current={g.key === key ? "true" : undefined} onClick={() => setKey(g.key)}
                  className={"block w-full rounded-[2px] px-3 py-2 text-left text-sm " + (g.key === key ? "bg-ink text-chalk" : "hover:bg-muted")}>
                  {g.title}
                </button>
              ))}
            </div>
          ))}
        </nav>
        {q.isPending ? <Skeleton className="h-64 w-full" /> : q.isError ? <p role="alert">Couldn't load content.</p> : <GroupForm key={key} groupKey={key} rows={q.data} title={group.title} description={group.description} />}
      </div>
    </div>
  );
}

function GroupForm({ groupKey, rows, title, description }: { groupKey: string; rows: Record<string, unknown>; title: string; description: string }) {
  const qc = useQueryClient();
  const session = useAdminSession();
  const group = groups.find((g) => g.key === groupKey)!;
  const saved = rows[groupKey] !== undefined;
  const [draft, setDraft] = useState<Record<string, unknown>>(() => structuredClone(mergeContent(groupKey as ContentKey, rows)) as Record<string, unknown>);
  useEffect(() => setDraft(structuredClone(mergeContent(groupKey as ContentKey, rows)) as Record<string, unknown>), [groupKey, rows]);

  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("site_content").upsert({ key: groupKey, value: draft, updated_by: session.user.id });
      if (error) throw new Error(error.message);
    },
    onSuccess: () => { toast.success("Saved. The site now shows this text."); void qc.invalidateQueries({ queryKey: ["site_content"] }); },
    onError: (e) => toast.error(e.message),
  });
  const reset = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("site_content").delete().eq("key", groupKey);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => { toast.success("Back to the original text"); void qc.invalidateQueries({ queryKey: ["site_content"] }); },
    onError: (e) => toast.error(e.message),
  });

  return (
    <form className={`${panelClass} space-y-6 p-5`} noValidate onSubmit={(e) => { e.preventDefault(); save.mutate(); }}>
      <div>
        <h2 className="text-xl">{title}</h2>
        <p className="mt-1 text-sm text-ink-soft">{description}{saved ? " You have edited this group." : " Showing the original text."}</p>
      </div>
      {group.fields.map((f) => (
        <FieldEditor key={f.name} field={f} idBase={groupKey} value={draft[f.name]} onChange={(v) => setDraft((d) => ({ ...d, [f.name]: v }))} />
      ))}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={save.isPending}>{save.isPending ? "Saving..." : "Save changes"}</Button>
        {saved && <Button type="button" variant="outline" disabled={reset.isPending} onClick={() => reset.mutate()}>Reset to original text</Button>}
      </div>
    </form>
  );
}
void defaults;
