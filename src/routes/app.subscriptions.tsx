import { createFileRoute, Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";
import { orderStatusHelp, orderStatusLabel, type OrderRow } from "@/lib/app-data";

export const Route = createFileRoute("/app/subscriptions")({ component: Page });

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function Page() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["app-orders-full"],
    queryFn: async () => ((await supabase.from("orders").select("*, services(name,tagline)").order("created_at", { ascending: false })).data ?? []) as OrderRow[],
  });
  const cancel = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from("orders").update({ status: "cancelled" }).eq("id", id); if (error) throw error; },
    onSuccess: () => { toast.success("Request cancelled."); void qc.invalidateQueries({ queryKey: ["app-orders-full"] }); void qc.invalidateQueries({ queryKey: ["app-orders"] }); },
    onError: () => toast.error("Could not cancel. Please try again."),
  });
  const rows = q.data ?? [];
  const group = (t: string, list: OrderRow[]) => list.length === 0 ? null : (
    <section className="mt-10">
      <h2 className="text-xl">{t}</h2>
      <ul className="mt-4 space-y-4">
        {list.map((o) => (
          <li key={o.id} className="rounded-card border border-border bg-card p-5 backdrop-blur-md">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-lg font-semibold">{o.services?.name ?? "Service"}</p>
                <p className="text-sm text-night-meta">Requested {fmt(o.created_at)}{o.starts_on ? ` · started ${fmt(o.starts_on)}` : ""}{o.renews_on ? ` · renews ${fmt(o.renews_on)}` : ""}</p>
              </div>
              <span className="rounded-full border border-amber/60 px-3 py-1 text-sm text-amber">{orderStatusLabel[o.status]}</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{orderStatusHelp[o.status]}</p>
            {o.admin_notes && <p className="mt-3 whitespace-pre-wrap rounded-lg border border-border-hi px-4 py-3 text-sm"><strong>From Zelvan Labs: </strong>{o.admin_notes}</p>}
            {o.status === "requested" && <Button variant="outline" size="sm" className="mt-4 rounded-lg" disabled={cancel.isPending} onClick={() => cancel.mutate(o.id)}>Cancel request</Button>}
          </li>
        ))}
      </ul>
    </section>
  );
  return (
    <div className="max-w-3xl px-5 py-8 md:px-8">
      <h1 className="text-3xl md:text-5xl">My services</h1>
      <p className="mt-3 text-muted-foreground">Everything you have asked for or have running with us.</p>
      {q.isLoading && <p className="mt-8 text-muted-foreground">Loading...</p>}
      {!q.isLoading && rows.length === 0 && (
        <div className="mt-8 rounded-card border border-border bg-card p-6"><p>Nothing here yet.</p><Button asChild className="mt-4 rounded-lg font-semibold"><Link to="/app/services">Browse services</Link></Button></div>
      )}
      {group("Active", rows.filter((o) => o.status === "active"))}
      {group("In progress", rows.filter((o) => o.status === "requested" || o.status === "invoiced"))}
      {group("Past", rows.filter((o) => o.status === "completed" || o.status === "cancelled"))}
    </div>
  );
}
