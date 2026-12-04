import { ProcessArt, FaqArt } from "@/components/site/SectionArt";
import type { CSSProperties, PointerEvent } from "react";
import { Link } from "@tanstack/react-router";
import { Logo, Wordmark } from "@/components/Logo";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useContent } from "@/lib/content";
import { ArtCard, ServiceArt } from "@/components/site/Illustrations";

const serviceLinks = ["/chatbots", "/websites", "/apps"] as const;

export const stagger = (i: number) => ({ animationDelay: `${i * 70}ms` }) as CSSProperties;

export function SectionHead({ n, label, id, title, className = "" }: { n: string; label: string; id: string; title: string; className?: string }) {
  return (
    <div className={className}>
      <p className="reveal flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.16em] text-amber" aria-hidden="true">
        <span>{n}</span>
        <span className="draw-x h-px w-12 bg-amber/60" />
        <span>{label}</span>
      </p>
      <h2 id={id} className="reveal mt-5 text-4xl md:text-6xl">{title}</h2>
    </div>
  );
}

// Feeds the pointer position to the card so its soft amber spotlight can follow the cursor.
export function track(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Services() {
  const c = useContent("home.services");
  return (
    <section id="services" aria-labelledby="services-h" className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
      <h2 id="services-h" className="sr-only">What we build</h2>
      <ul className="grid gap-6 md:grid-cols-3">
        {c.items.map((s, i) => (
          <li
            key={s.name}
            onPointerMove={track}
            className="group spot reveal rounded-card border border-border bg-card p-6 backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-border-hi md:p-7"
            style={{ ...stagger(i), borderTop: `3px solid ${["var(--sage)", "var(--amber)", "var(--clay)", "var(--sand)"][i % 4]}` }}
          >
            <ArtCard><ServiceArt index={i} /></ArtCard>
            <p className="mt-6 flex items-center gap-3 text-sm font-semibold" style={{ color: ["var(--sage)", "var(--amber)", "var(--clay)", "var(--sand)"][i % 4] }} aria-hidden="true">{String(i + 1).padStart(2, "0")}<span className="h-px w-10 bg-current opacity-60" /></p>
            <h3 className="mt-3 text-3xl">{s.name}</h3>
            <p className="mt-3 text-muted-foreground">{s.desc}</p>
            <p className="mt-5 text-[0.95rem] text-night-meta">Typical deliverables: {s.items}.</p>
            <Link to={serviceLinks[i] ?? "/contact"} className="group mt-6 inline-flex items-center gap-2 text-amber hover:underline underline-offset-4">
              Learn more<span className="sr-only"> about {s.name.toLowerCase()}</span>
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-[62ch] text-muted-foreground">
        {c.note}{" "}
        <a href="#contact" className="text-amber underline underline-offset-4">{c.noteLink}</a>
      </p>
    </section>
  );
}

export function Process() {
  const c = useContent("home.process");
  return (
    <section id="process" aria-labelledby="process-h" className="hairline relative isolate overflow-hidden">
      <div className="grid-fade pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-14 md:grid-cols-12">
          <SectionHead n="02" label="Process" id="process-h" title={c.title} className="md:sticky md:top-28 md:col-span-4 md:self-start" />
          <ol className="relative md:col-span-7 md:col-start-6">
            <span aria-hidden="true" className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-border" />
            <span aria-hidden="true" className="timeline-fill absolute bottom-6 left-[1.375rem] top-6 w-px bg-gradient-to-b from-amber to-coral" />
            {c.steps.map(([t, d], i) => (
              <li key={t} className="reveal relative pb-6 pl-16 last:pb-0" style={stagger(i)}>
                <span aria-hidden="true" className="absolute left-0 top-6 grid size-11 place-items-center rounded-full border border-border-hi bg-background font-bold text-amber shadow-[0_0_0_6px_var(--background)]">
                  {i + 1}
                </span>
                <div onPointerMove={track} className="spot rounded-card border border-border bg-card p-6 backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-border-hi md:p-7">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-2xl md:text-3xl"><span className="sr-only">Step {i + 1}: </span>{t}</h3>
                      <p className="mt-2 max-w-[55ch] text-muted-foreground">{d}</p>
                    </div>
                    <div className="h-24 w-36 shrink-0" aria-hidden="true"><ProcessArt step={i} /></div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const c = useContent("home.faq");
  return (
    <section id="faq" aria-labelledby="faq-h" className="hairline">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4"><SectionHead n="04" label="FAQ" id="faq-h" title={c.title} /><div className="reveal mt-8 hidden max-w-xs md:block"><FaqArt /></div></div>
          <Accordion type="single" collapsible className="space-y-3 md:col-span-8">
            {c.items.map(([q, a], i) => (
              <AccordionItem
                key={q}
                value={q}
                style={stagger(i)}
                className="reveal rounded-card border border-border bg-card px-6 backdrop-blur-md transition-colors duration-300 hover:border-border-hi data-[state=open]:border-amber/50 data-[state=open]:bg-card"
              >
                <AccordionTrigger className="py-5 text-left text-lg font-medium hover:no-underline md:text-xl [&>svg]:size-5 [&>svg]:text-amber">{q}</AccordionTrigger>
                <AccordionContent className="max-w-[62ch] pb-5 text-[1.0625rem] leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const c = useContent("site.footer");
  const contact = useContent("site.contact");
  const col = "space-y-3";
  const a = "text-muted-foreground transition-colors hover:text-amber";
  return (
    <footer className="hairline relative overflow-hidden">
      <div className="glow-pool pointer-events-none absolute -bottom-40 left-1/2 h-72 w-[48rem] -translate-x-1/2 opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-3 text-2xl" aria-label="Zelvan Labs, home">
              <Logo size={32} zColor="var(--chalk)" />
              <Wordmark />
            </Link>
            <p className="mt-5 max-w-[34ch] text-muted-foreground">{c.blurb}</p>
            <a href={`mailto:${contact.email}`} className="mt-5 inline-block text-amber underline underline-offset-4">{contact.email}</a>
          </div>
          <nav aria-label="Services" className="md:col-span-3 md:col-start-7">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-night-meta">Services</p>
            <ul className={col + " mt-5"}>
              <li><Link to="/services" className={a}>All services</Link></li>
              <li><Link to="/chatbots" className={a}>Chatbots</Link></li>
              <li><Link to="/websites" className={a}>Websites</Link></li>
              <li><Link to="/apps" className={a}>Web apps</Link></li>
              <li><Link to="/ai-receptionist" className={a}>AI receptionist</Link></li>
            </ul>
          </nav>
          <nav aria-label="Company" className="md:col-span-3">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-night-meta">Company</p>
            <ul className={col + " mt-5"}>
              <li><Link to="/about" className={a}>About</Link></li>
              <li><Link to="/work" className={a}>Work</Link></li>
              <li><Link to="/blog" className={a}>Blog</Link></li>
              <li><Link to="/contact" className={a}>Contact</Link></li>
              <li><Link to="/login" className={a}>Log in</Link></li>
            </ul>
          </nav>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-8 text-[0.95rem] text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            {c.promises.map((t, i) => (
              <span key={t} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-amber" />}
                <span>{t}</span>
              </span>
            ))}
          </p>
          <p className="flex flex-wrap items-center gap-x-4"><Link to="/privacy" className={a}>Privacy</Link><Link to="/terms" className={a}>Terms</Link><span>&copy; {new Date().getFullYear()} Zelvan Labs</span></p>
        </div>
      </div>
    </footer>
  );
}
