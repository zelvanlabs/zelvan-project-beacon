import { createFileRoute, Link } from "@tanstack/react-router";
import { ArtCard, ServiceArt } from "@/components/site/Illustrations";
import { PageShell } from "@/components/site/PageShell";
import { Bands } from "@/components/site/Band";
import { CtaBand, PageHero, StartButton } from "@/components/site/Blocks";
import { Process, stagger, track } from "@/components/site/Sections";
import { loadContent, useContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/services")({
  loader: ({ context }) => Promise.all([loadContent(context.queryClient, "home.services"), loadContent(context.queryClient, "home.receptionist")]),
  head: () => pageHead("Services", "Chatbots, websites, web apps and an AI receptionist for small businesses. Built by a small studio in Karachi, with a fixed written quote."),
  component: Page,
});

const links = ["/chatbots", "/websites", "/apps", "/ai-receptionist"] as const;

function Page() {
  const services = useContent("home.services");
  const receptionist = useContent("home.receptionist");
  const cards = [
    ...services.items.map((s) => ({ name: s.name, desc: s.desc, items: s.items })),
    { name: "AI receptionist", desc: receptionist.text, items: "" },
  ];
  return (
    <PageShell>
      <Bands>
      <PageHero eyebrow="Services" title="What we build for small businesses." intro="Chatbots that answer, websites that convert, and apps that take manual work off your team. Pick one, or tell us what you have in mind and we will shape it with you.">
        <StartButton />
        <Link to="/brainstorm" className="text-foreground underline underline-offset-4 hover:text-amber">Talk it through with Zel first</Link>
      </PageHero>

      <section aria-labelledby="all-services-h" className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
        <h2 id="all-services-h" className="sr-only">All services</h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {cards.map((s, i) => (
            <li key={s.name} onPointerMove={track} className="group spot reveal flex flex-col rounded-card border border-border bg-card p-6 backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-border-hi md:p-7" style={{ ...stagger(i), borderTop: `3px solid ${["var(--sage)", "var(--amber)", "var(--clay)", "var(--sand)"][i % 4]}` }}>
              <ArtCard><ServiceArt index={i} /></ArtCard>
              <p className="mt-6 flex items-center gap-3 text-sm font-semibold" style={{ color: ["var(--sage)", "var(--amber)", "var(--clay)", "var(--sand)"][i % 4] }} aria-hidden="true">{String(i + 1).padStart(2, "0")}<span className="h-px w-10 bg-current opacity-60" /></p>
              <h3 className="mt-3 text-3xl">{s.name}</h3>
              <p className="mt-3 text-muted-foreground">{s.desc}</p>
              {s.items && <p className="mt-5 text-[0.95rem] text-night-meta">Typical deliverables: {s.items}.</p>}
              <Link to={links[i] ?? "/contact"} className="group/l mt-auto inline-flex items-center gap-2 pt-6 text-amber hover:underline underline-offset-4">
                Learn more<span className="sr-only"> about {s.name.toLowerCase()}</span>
                <span aria-hidden="true" className="transition-transform group-hover/l:translate-x-1">&rarr;</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[62ch] text-muted-foreground">{services.note} <Link to="/contact" className="text-amber underline underline-offset-4">{services.noteLink}</Link></p>
      </section>

      <Process />
      <CtaBand />
      </Bands>
    </PageShell>
  );
}
