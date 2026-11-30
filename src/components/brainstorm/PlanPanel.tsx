import { Download, Sparkles } from "lucide-react";
import type { Plan } from "@/lib/supabase";
import { planToMarkdown } from "@/lib/brainstorm";
import { Button } from "@/components/ui/button";

const prio = { core: "Core", next: "Next", later: "Later" } as const;
const prioStyle = {
  core: "border-amber/60 text-amber",
  next: "border-border-hi text-foreground",
  later: "border-border text-night-meta",
} as const;

export function hasPlan(p: Plan | null | undefined): p is Plan {
  return !!p && !!(p.title || p.summary || p.features?.length || p.phases?.length);
}

export function PlanPanel({ plan, onSend, sent }: { plan: Plan | null; onSend: () => void; sent: boolean }) {
  if (!hasPlan(plan)) {
    return (
      <div className="flex h-full min-h-[22rem] flex-col items-center justify-center rounded-chat border border-dashed border-border-hi p-8 text-center">
        <Sparkles className="size-8 text-amber" aria-hidden="true" />
        <h2 className="mt-5 text-2xl">Your plan appears here</h2>
        <p className="mt-2 max-w-[32ch] text-muted-foreground">As you talk, Zel sketches goals, features and phases so you can see what is taking shape.</p>
        <div className="mt-8 w-full max-w-xs space-y-3" aria-hidden="true">
          {[70, 100, 55].map((w, i) => <div key={i} className="h-2.5 animate-pulse rounded-full bg-border" style={{ width: `${w}%`, animationDelay: `${i * 200}ms` }} />)}
        </div>
      </div>
    );
  }

  const groups = (["core", "next", "later"] as const).map((k) => ({ k, items: (plan.features ?? []).filter((f) => (f.priority ?? "core") === k) })).filter((g) => g.items.length > 0);

  function download() {
    const blob = new Blob([planToMarkdown(plan!)], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(plan!.title ?? "project-plan").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "project-plan"}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <article aria-label="Project plan" className="rise-in rounded-chat border border-border bg-card p-6 shadow-chat backdrop-blur-md md:p-7">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-amber">Project plan</p>
      <h2 className="mt-3 text-3xl leading-tight">{plan.title ?? "Your project"}</h2>
      {plan.summary && <p className="mt-3 text-muted-foreground">{plan.summary}</p>}
      {plan.audience && <p className="mt-3 text-sm text-night-meta"><span className="font-semibold text-foreground">For:</span> {plan.audience}</p>}

      {plan.goals && plan.goals.length > 0 && (
        <section className="mt-6" aria-label="Goals">
          <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-night-meta">Goals</h3>
          <ul className="mt-3 flex flex-wrap gap-2">{plan.goals.map((g) => <li key={g} className="rounded-lg border border-border-hi px-3 py-1.5 text-sm">{g}</li>)}</ul>
        </section>
      )}

      {plan.phases && plan.phases.length > 0 && (
        <section className="mt-7" aria-label="Roadmap">
          <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-night-meta">Roadmap</h3>
          <ol className="relative mt-4">
            <span aria-hidden="true" className="absolute bottom-3 left-[0.8rem] top-3 w-px bg-gradient-to-b from-amber to-coral opacity-70" />
            {plan.phases.map((ph, i) => (
              <li key={ph.name} className="rise-in relative pb-5 pl-11 last:pb-0" style={{ "--i": i } as React.CSSProperties}>
                <span aria-hidden="true" className="absolute left-0 top-1 grid size-[1.65rem] place-items-center rounded-full border border-amber bg-background text-xs font-bold text-amber">{i + 1}</span>
                <h4 className="text-lg font-bold">{ph.name}</h4>
                <ul className="mt-1.5 space-y-1 text-[0.95rem] text-muted-foreground">
                  {ph.items.map((it) => <li key={it} className="flex gap-2"><span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-amber" />{it}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>
      )}

      {groups.length > 0 && (
        <section className="mt-7" aria-label="Features">
          <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-night-meta">Features</h3>
          <div className="mt-3 space-y-4">
            {groups.map((g) => (
              <div key={g.k}>
                <p className={"inline-block rounded-lg border px-2 py-0.5 text-xs font-semibold " + prioStyle[g.k]}>{prio[g.k]}</p>
                <ul className="mt-2 space-y-2">
                  {g.items.map((f) => (
                    <li key={f.name} className="text-[0.95rem]"><span className="font-semibold">{f.name}</span>{f.note && <span className="text-muted-foreground">: {f.note}</span>}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {(["integrations", "risks", "questions"] as const).map((k) =>
        plan[k] && plan[k]!.length > 0 ? (
          <section key={k} className="mt-7" aria-label={k}>
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-night-meta">{k === "questions" ? "Open questions" : k === "integrations" ? "Connects with" : "Things to watch"}</h3>
            <ul className="mt-3 space-y-1.5 text-[0.95rem] text-muted-foreground">{plan[k]!.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-amber" />{x}</li>)}</ul>
          </section>
        ) : null,
      )}

      <div className="mt-8 flex flex-wrap gap-3 border-t border-border pt-6">
        <Button type="button" onClick={onSend} disabled={sent} className="rounded-lg font-semibold">{sent ? "Sent to our team" : "Send this to our team"}</Button>
        <Button type="button" variant="outline" onClick={download} className="rounded-lg"><Download className="size-4" aria-hidden="true" />Download plan</Button>
      </div>
      <p className="mt-4 text-sm text-night-meta">This is a first sketch. Our team confirms scope, timeline and a fixed written quote on a free call.</p>
    </article>
  );
}
