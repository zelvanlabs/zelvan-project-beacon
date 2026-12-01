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
import { orderStatusLabel, type OrderRow, type OrderStatus } from "@/lib/app-data";

export const Route = createFileRoute("/admin/orders")({ component: Page });

function Row({ o }: { o: OrderRow }) {
  const qc = useQueryClient();
  const [status, setStatus] = useState<OrderStatus>(o.status);
  const [msg, setMsg] = useState(o.admin_notes ?? "");
  const [start, setStart] = useState(o.starts_on ?? "");
  const [renew, setRenew] = useState(o.renews_on ?? "");
  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("orders").update({ status, admin_notes: msg.trim() || null, starts_on: start || null, renews_on: renew || null }).eq("id", o.id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Saved"); void qc.invalidateQueries({ queryKey: ["admin-orders"] }); },
    onError: () => toast.error("Could not save."),
  });
  return (
    <li className={panelClass + " space-y-3 p-5"}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div><p className="font-semibold">{o.services?.name ?? "Service"}</p><p className="text-sm text-ink-soft">{o.customer_name || "Customer"} · {o.customer_email} · {new Date(o.created_at).toLocaleDateString("en-GB")}</p></div>
        <select aria-label="Status" className={selectClass} value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)}>
          {(Object.keys(orderStatusLabel) as OrderStatus[]).map((s) => <option key={s} value={s}>{orderStatusLabel[s]}</option>)}
        </select>
      </div>
      {o.notes && <p className="whitespace-pre-wrap rounded-[2px] bg-muted px-3 py-2 text-sm">{o.notes}</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        <div><Label htmlFor={`st-${o.id}`}>Started on</Label><Input id={`st-${o.id}`} type="date" value={start} onChange={(e) => setStart(e.target.value)} /></div>
        <div><Label htmlFor={`rn-${o.id}`}>Renews on</Label><Input id={`rn-${o.id}`} type="date" value={renew} onChange={(e) => setRenew(e.target.value)} /></div>
      </div>
      <div><Label htmlFor={`m-${o.id}`}>Message to customer (they see this, e.g. invoice and bank details)</Label><Textarea id={`m-${o.id}`} rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} /></div>
      <Button size="sm" disabled={save.isPending} onClick={() => save.mutate()}>Save</Button>
    </li>
  );
}

function Page() {
  const q = useQuery({ queryKey: ["admin-orders"], queryFn: async () => ((await supabase.from("orders").select("*, services(name,tagline)").order("created_at", { ascending: false })).data ?? []) as OrderRow[] });
  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl">Orders</h1>
      <p className="mt-2 text-sm text-ink-soft">Customer requests and subscriptions. Set the status to Active when a service goes live; customers see it in their app.</p>
      {q.isLoading && <p className="mt-6">Loading...</p>}
      {q.data && q.data.length === 0 && <p className="mt-6 text-ink-soft">No orders yet.</p>}
      <ul className="mt-6 space-y-4">{(q.data ?? []).map((o) => <Row key={o.id + o.status + (o.admin_notes ?? "")} o={o} />)}</ul>
    </div>
  );
}
