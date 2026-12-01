import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/lib/supabase";
import { useAuthUser } from "@/lib/auth";
import { billingLabel, orderStatusLabel, type OrderRow, type ServiceRow } from "@/lib/app-data";

export const Route = createFileRoute("/app/services")({ component: Page });

function Page() {
  const user = useAuthUser();
  const qc = useQueryClient();
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const services = useQuery({
    queryKey: ["app-services"],
    queryFn: async () => ((await supabase.from("services").select("*").eq("active", true).order("sort_order")).data ?? []) as ServiceRow[],
  });
  const orders = useQuery({
    queryKey: ["app-orders"],
    queryFn: async () => ((await supabase.from("orders").select("*").order("created_at", { ascending: false })).data ?? []) as OrderRow[],
  });
  const request = useMutation({
    mutationFn: async (serviceId: string) => {
      const { error } = await supabase.from("orders").insert({ user_id: user!.id, service_id: serviceId, notes: notes.trim().slice(0, 2000) });
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Request sent. We will reply with scope and a written quote."); setOpenSlug(null); setNotes(""); void qc.invalidateQueries({ queryKey: ["app-orders"] }); },
    onError: () => toast.error("Could not send your request. Please try again."),
  });

  return (
    <div className="px-5 py-8 md:px-8">
      <h1 className="text-3xl md:text-5xl">Services</h1>
      <p className="mt-3 max-w-[60ch] text-muted-foreground">Pick what you need. We reply with scope and a fixed written quote, and your request shows up under My services.</p>
      {services.isLoading && <p className="mt-8 text-muted-foreground">Loading...</p>}
      <ul className="mt-8 grid gap-6 lg:grid-cols-2">
        {(services.data ?? []).map((s) => {
          const open = (orders.data ?? []).find((o) => o.service_id === s.id && ["requested", "invoiced", "active"].includes(o.status));
          return (
            <li key={s.id} id={s.slug} className="rounded-card border border-border bg-card p-6 backdrop-blur-md scroll-mt-24">
              <p className="text-sm font-semibold text-amber">{billingLabel(s.billing, s.price_label)}</p>
              <h2 className="mt-2 text-2xl">{s.name}</h2>
              <p className="mt-1 text-muted-foreground">{s.tagline}</p>
              {s.description && <p className="mt-4 text-[0.98rem] leading-relaxed">{s.description}</p>}
              <ul className="mt-4 space-y-1.5">{s.features.map((f) => <li key={f} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden="true" />{f}</li>)}</ul>
              <div className="mt-6">
                {open ? (
                  <p className="rounded-lg border border-border-hi px-4 py-2.5 text-sm">You already have this: <strong>{orderStatusLabel[open.status]}</strong></p>
                ) : openSlug === s.slug ? (
                  <div className="space-y-3">
                    <label htmlFor={`n-${s.slug}`} className="text-sm text-muted-foreground">Anything we should know? (optional)</label>
                    <Textarea id={`n-${s.slug}`} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={2000} rows={3} />
                    <div className="flex gap-2">
                      <Button className="rounded-lg font-semibold" disabled={request.isPending} onClick={() => request.mutate(s.id)}>{request.isPending ? "Sending..." : "Send request"}</Button>
                      <Button variant="outline" className="rounded-lg" onClick={() => setOpenSlug(null)}>Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <Button className="rounded-lg font-semibold" onClick={() => { setOpenSlug(s.slug); setNotes(""); }}>Request this service</Button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
