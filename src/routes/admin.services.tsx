import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { panelClass, selectClass } from "@/components/admin/fields";
import { supabase } from "@/lib/supabase";
import type { ServiceRow } from "@/lib/app-data";

export const Route = createFileRoute("/admin/services")({ component: Page });

const blank = { slug: "", name: "", tagline: "", description: "", category: "other", billing: "quote", price_label: "", features: "", active: true, sort_order: 0 };
type Form = typeof blank;
const toForm = (s: ServiceRow): Form => ({ ...s, price_label: s.price_label ?? "", features: s.features.join("\n") } as Form);

function Page() {
  const qc = useQueryClient();
  const [editing, setEditing] = useState<{ id: string | null; f: Form } | null>(null);
  const q = useQuery({ queryKey: ["admin-services"], queryFn: async () => ((await supabase.from("services").select("*").order("sort_order")).data ?? []) as ServiceRow[] });
  const save = useMutation({
    mutationFn: async () => {
      if (!editing) return;
      const f = editing.f;
      const row = { slug: f.slug.trim(), name: f.name.trim(), tagline: f.tagline.trim(), description: f.description.trim(), category: f.category, billing: f.billing, price_label: f.price_label.trim() || null, features: f.features.split("\n").map((x) => x.trim()).filter(Boolean), active: f.active, sort_order: Number(f.sort_order) || 0 };
      const { error } = editing.id ? await supabase.from("services").update(row).eq("id", editing.id) : await supabase.from("services").insert(row);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Saved"); setEditing(null); void qc.invalidateQueries({ queryKey: ["admin-services"] }); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Could not save. Slugs use lowercase letters, numbers and dashes."),
  });
  const set = (k: keyof Form, v: string | boolean | number) => setEditing((e) => (e ? { ...e, f: { ...e.f, [k]: v } } : e));

  return (
    <div className="max-w-4xl">
      <div className="flex items-end justify-between gap-3">
        <h1 className="text-3xl">Services</h1>
        <Button onClick={() => setEditing({ id: null, f: blank })}>Add service</Button>
      </div>
      <p className="mt-2 text-sm text-ink-soft">These are listed in the customer app and Zel recommends them in chat. Prices are shown only if you fill the price label.</p>
      {editing && (
        <div className={panelClass + " mt-6 space-y-4 p-5"}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><Label htmlFor="s-name">Name</Label><Input id="s-name" value={editing.f.name} onChange={(e) => set("name", e.target.value)} /></div>
            <div><Label htmlFor="s-slug">Slug</Label><Input id="s-slug" value={editing.f.slug} onChange={(e) => set("slug", e.target.value.toLowerCase())} placeholder="ai-receptionist" /></div>
          </div>
          <div><Label htmlFor="s-tag">Tagline</Label><Input id="s-tag" value={editing.f.tagline} maxLength={200} onChange={(e) => set("tagline", e.target.value)} /></div>
          <div><Label htmlFor="s-desc">Description</Label><Textarea id="s-desc" rows={4} value={editing.f.description} onChange={(e) => set("description", e.target.value)} /></div>
          <div><Label htmlFor="s-feat">Features (one per line)</Label><Textarea id="s-feat" rows={4} value={editing.f.features} onChange={(e) => set("features", e.target.value)} /></div>
          <div className="grid gap-4 sm:grid-cols-4">
            <div><Label htmlFor="s-cat">Category</Label><select id="s-cat" className={selectClass} value={editing.f.category} onChange={(e) => set("category", e.target.value)}>{["chatbot", "website", "webapp", "other"].map((c) => <option key={c}>{c}</option>)}</select></div>
            <div><Label htmlFor="s-bill">Billing</Label><select id="s-bill" className={selectClass} value={editing.f.billing} onChange={(e) => set("billing", e.target.value)}>{["quote", "one_time", "monthly", "yearly"].map((c) => <option key={c}>{c}</option>)}</select></div>
            <div><Label htmlFor="s-price">Price label</Label><Input id="s-price" value={editing.f.price_label} onChange={(e) => set("price_label", e.target.value)} placeholder="optional" /></div>
            <div><Label htmlFor="s-ord">Order</Label><Input id="s-ord" type="number" value={editing.f.sort_order} onChange={(e) => set("sort_order", Number(e.target.value))} /></div>
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={editing.f.active} onChange={(e) => set("active", e.target.checked)} />Visible to customers</label>
          <div className="flex gap-2"><Button disabled={save.isPending || !editing.f.name || !editing.f.slug} onClick={() => save.mutate()}>Save</Button><Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button></div>
        </div>
      )}
      <ul className="mt-6 space-y-3">
        {(q.data ?? []).map((s) => (
          <li key={s.id} className={panelClass + " flex items-center justify-between gap-3 p-4"}>
            <div className="min-w-0"><p className="font-semibold">{s.name} {!s.active && <span className="text-sm font-normal text-ink-soft">(hidden)</span>}</p><p className="truncate text-sm text-ink-soft">{s.tagline}</p></div>
            <Button variant="secondary" size="sm" onClick={() => setEditing({ id: s.id, f: toForm(s) })}>Edit</Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
