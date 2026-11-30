import { useSuspenseQuery } from "@tanstack/react-query";
import { publishedProjectsQuery } from "@/lib/projects-query";
import { serviceLabels } from "@/lib/labels";
import { SectionHead, stagger } from "@/components/site/Sections";
import type { PointerEvent } from "react";

const concepts = [
  ["Clinic support chatbot", "Chatbot", "A customer-support bot for a clinic that answers questions about opening hours, services and appointments from the clinic's own documents."],
  ["Local service booking site", "Website", "A fast booking site for a local service business, with a simple calendar and content the owner can edit."],
  ["Lead dashboard", "Web app", "A small web app that collects enquiries, tracks their status and shows how many turn into work each week."],
];

function track(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

const card = "spot reveal flex flex-col rounded-card border border-border bg-card p-7 backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-border-hi";

export function Work() {
  const { data: projects } = useSuspenseQuery(publishedProjectsQuery);
  return (
    <section id="work" aria-labelledby="work-h" className="hairline relative isolate overflow-hidden">
      <div className="glow-pool pointer-events-none absolute -left-60 top-10 -z-10 h-[34rem] w-[34rem] opacity-50" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <SectionHead n="03" label="Selected work" id="work-h" title="Work" />
        {projects.length > 0 ? (
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <li key={p.id} onPointerMove={track} className={card} style={stagger(i)}>
                {p.cover_url && (
                  <img src={p.cover_url} alt={`Screenshot of ${p.title}`} loading="lazy" width={1200} height={750} className="mb-6 aspect-[16/10] w-full rounded-lg border border-border object-cover" />
                )}
                <p className="text-sm text-muted-foreground">
                  {serviceLabels[p.category]}
                  {p.is_demo && <span className="ml-3 rounded-lg border border-border-hi px-2 py-0.5 text-foreground">In-house demo</span>}
                </p>
                <h3 className="mt-3 text-3xl">{p.title}</h3>
                {p.summary && <p className="mt-3 max-w-[62ch] text-muted-foreground">{p.summary}</p>}
                {p.tags && p.tags.length > 0 && <p className="mt-3 text-[0.95rem] text-night-meta">{p.tags.join(", ")}</p>}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-amber underline underline-offset-4">
                    Visit {p.title}<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <>
            <p className="reveal mt-8 max-w-[62ch] text-lg text-muted-foreground">We are early. These are the first things we are building in-house so you can see how we work.</p>
            <ul className="mt-12 grid gap-6 md:grid-cols-3">
              {concepts.map(([t, c, d], i) => (
                <li key={t} onPointerMove={track} className={card} style={stagger(i)}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-amber">{c}</span>
                    <span className="flex items-center gap-2 text-sm text-foreground">
                      <span className="pulse-dot size-2 rounded-full bg-amber" aria-hidden="true" />
                      In progress
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl md:text-3xl">{t}</h3>
                  <p className="mt-3 text-muted-foreground">{d}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
