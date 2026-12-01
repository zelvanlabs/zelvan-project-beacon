import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Bot, LayoutGrid, PackageCheck } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { displayName, useAuthUser } from "@/lib/auth";
import { orderStatusLabel, type OrderRow, type ServiceRow } from "@/lib/app-data";
import { ArtCard, serviceArt } from "@/components/site/Illustrations";

export const Route = createFileRoute("/app/")({ component: Page });

function Page() {
  const user = useAuthUser();
  const orders = useQuery({ queryKey: ["app-orders-full"], queryFn: async () => ((await supabase.from("orders").select("*, services(name,tagline)").order("created_at", { ascending: false })).data ?? []) as OrderRow[] });
  const services = useQuery({ queryKey: ["app-services"], queryFn: async () => ((await supabase.from("services").select("*").eq("active", true).order("sort_order")).data ?? []) as ServiceRow[] });
  const od = orders.data ?? [];
  const active = od.filter((o) => o.status === "active");
  const pending = od.filter((o) => o.status === "requested" || o.status === "invoiced");
  const tile = "group rounded-card border border-border bg-card p-5 transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-border-hi";
  return (
    <div className="max-w-6xl px-5 py-8 md:px-8">
      <p className="text-[1.05rem] font-semibold text-amber">Welcome back</p>
      <h1 className="mt-2 text-3xl md:text-5xl">Hi {user ? displayName(user) : ""}.</h1>
      <p className="mt-3 max-w-[60ch] text-muted-foreground">Talk an idea through with Zel, browse what we build, and follow everything you have with us in one place.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <Link to="/app/zel" className={tile}><Bot className="size-6 text-amber" aria-hidden="true" /><h2 className="mt-4 text-xl">Talk to Zel</h2><p className="mt-1 text-sm text-muted-foreground">Think your idea through and get a blueprint.</p><span className="mt-4 inline-flex items-center gap-1 text-sm text-amber">Open chat <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></Link>
        <Link to="/app/subscriptions" className={tile}><PackageCheck className="size-6 text-amber" aria-hidden="true" /><h2 className="mt-4 text-xl">{orders.isLoading ? "..." : active.length} active</h2><p className="mt-1 text-sm text-muted-foreground">{pending.length > 0 ? `${pending.length} request${pending.length === 1 ? "" : "s"} waiting on us` : "Services running for you"}</p><span className="mt-4 inline-flex items-center gap-1 text-sm text-amber">My services <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></Link>
        <Link to="/app/services" className={tile}><LayoutGrid className="size-6 text-amber" aria-hidden="true" /><h2 className="mt-4 text-xl">{services.isLoading ? "..." : (services.data ?? []).length} services</h2><p className="mt-1 text-sm text-muted-foreground">Chatbots, websites and web apps.</p><span className="mt-4 inline-flex items-center gap-1 text-sm text-amber">Browse <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span></Link>
      </div>

      {od.length > 0 && (
        <section className="mt-10" aria-labelledby="rec-h">
          <h2 id="rec-h" className="text-2xl">Your latest requests</h2>
          <ul className="mt-4 space-y-3">{od.slice(0, 3).map((o) => (
            <li key={o.id} className="flex items-center justify-between gap-3 rounded-card border border-border bg-card px-5 py-4"><span className="font-medium">{o.services?.name ?? "Service"}</span><span className="rounded-full border border-amber/60 px-3 py-1 text-sm text-amber">{orderStatusLabel[o.status]}</span></li>
          ))}</ul>
        </section>
      )}

      <section className="mt-10" aria-labelledby="svc-h">
        <div className="flex items-end justify-between gap-3"><h2 id="svc-h" className="text-2xl">What we build</h2><Link to="/app/services" className="text-sm text-amber underline-offset-4 hover:underline">See all</Link></div>
        <ul className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {(services.data ?? []).map((s, i) => { const A = serviceArt[i % serviceArt.length]; return (
            <li key={s.id}><Link to="/app/services" hash={s.slug} className="group block"><ArtCard><A /></ArtCard><h3 className="mt-3 text-lg">{s.name}</h3><p className="text-sm text-muted-foreground">{s.tagline}</p></Link></li>
          ); })}
        </ul>
      </section>
    </div>
  );
}
