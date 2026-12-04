import { useSuspenseQuery } from "@tanstack/react-query";
import { publishedProjectsQuery } from "@/lib/projects-query";
import { serviceLabels } from "@/lib/labels";
import { SectionHead, stagger } from "@/components/site/Sections";
import type { PointerEvent } from "react";
import { ServiceArt } from "@/components/site/Illustrations";
import { Markdown } from "@/lib/markdown";

function track(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function StatusPill({ status }: { status: "ongoing" | "completed" | "paused" }) {
  const label = status === "ongoing" ? "In progress" : status === "completed" ? "Completed" : "Paused";
  return (
    <span className="flex items-center gap-2 text-sm text-foreground">
      <span
        aria-hidden="true"
        className={"size-2 rounded-full " + (status === "ongoing" ? "pulse-dot bg-amber" : status === "completed" ? "bg-emerald-400" : "bg-night-meta")}
      />
      {label}
    </span>
  );
}

const coverIndex: Record<string, number> = { chatbot: 0, website: 1, webapp: 2, other: 3 };
const card = "spot reveal flex flex-col rounded-card border border-border bg-card p-7 backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-border-hi";

export function Work() {
  const { data: projects } = useSuspenseQuery(publishedProjectsQuery);
  return (
    <section id="work" aria-labelledby="work-h" className="hairline relative isolate overflow-hidden">
      <div className="glow-pool pointer-events-none absolute -left-60 top-10 -z-10 h-[34rem] w-[34rem] opacity-50" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHead n="03" label="Selected work" id="work-h" title="Work" />
        {projects.length > 0 ? (
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <li key={p.id} onPointerMove={track} className={card} style={stagger(i)}>
                {p.cover_url ? (
                  <img src={p.cover_url} alt={`Screenshot of ${p.title}`} loading="lazy" width={1200} height={750} className="mb-6 aspect-[16/10] w-full rounded-lg border border-border object-cover" />
                ) : (
                  <div className="mb-6 aspect-[16/10] w-full overflow-hidden rounded-lg border border-border" aria-hidden="true"><ServiceArt index={coverIndex[p.category] ?? 3} /></div>
                )}
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-amber">{serviceLabels[p.category]}</span>
                  <StatusPill status={p.status} />
                </div>
                <h3 className="mt-5 text-2xl md:text-3xl">{p.title}</h3>
                {p.summary && <p className="mt-3 text-muted-foreground">{p.summary}</p>}
                {p.progress !== null && p.status === "ongoing" && (
                  <div className="mt-5">
                    <div className="flex justify-between text-sm text-night-meta"><span>Progress</span><span>{p.progress}%</span></div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuenow={p.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`${p.title} progress`}>
                      <div className="h-full rounded-full bg-gradient-to-r from-amber to-coral" style={{ width: `${p.progress}%` }} />
                    </div>
                  </div>
                )}
                {p.details && <Markdown source={p.details} className="mt-4 space-y-3 text-base" />}
                {p.tags && p.tags.length > 0 && <p className="mt-4 text-[0.95rem] text-night-meta">{p.tags.join(", ")}</p>}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-amber underline underline-offset-4">
                    Visit {p.title}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="reveal mt-8 max-w-[62ch] text-lg text-muted-foreground">We are early. Projects will appear here as we build them.</p>
        )}
      </div>
    </section>
  );
}
