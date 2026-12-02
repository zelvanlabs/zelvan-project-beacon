import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { HorizonSun } from "@/components/site/HorizonSun";
import { SectionHead, stagger, track } from "@/components/site/Sections";

export function PageHero({ eyebrow, title, intro, children, art }: { eyebrow: string; title: string; intro: string; children?: ReactNode; art?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden">
      <HorizonSun className="-z-10 right-[-30rem] top-[-2rem] w-[46rem] opacity-25 md:opacity-70 md:right-[-16rem] md:top-[-5rem]" />
      <div className="grid-floor" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-16 md:grid-cols-12 md:px-8 md:pb-24 md:pt-24">
        <div className={art ? "md:col-span-7" : "md:col-span-12"}>
        <p className="rise-in text-[1.05rem] font-semibold text-amber" style={{ "--i": 0 } as CSSProperties}>{eyebrow}</p>
        <h1 className="rise-in mt-6 max-w-[20ch] text-[clamp(2.5rem,5.6vw,4.8rem)] font-bold leading-[1.02] tracking-[-0.03em]" style={{ "--i": 1 } as CSSProperties}>
          {title}
        </h1>
        <p className="rise-in mt-8 max-w-[58ch] text-lg text-muted-foreground" style={{ "--i": 2 } as CSSProperties}>{intro}</p>
        {children && <div className="rise-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={{ "--i": 3 } as CSSProperties}>{children}</div>}
        </div>
        {art && <div className="rise-in md:col-span-5" style={{ "--i": 3 } as CSSProperties}><div className="art-card relative aspect-[5/3] overflow-hidden rounded-chat border border-border bg-card/60 shadow-chat">{art}</div></div>}
      </div>
    </section>
  );
}

export function StartButton({ label = "Start a project" }: { label?: string }) {
  return (
    <Button asChild size="lg" className="btn-shine rounded-lg font-semibold">
      <Link to="/start">{label}</Link>
    </Button>
  );
}

export function CardGrid({ items, cols = 2 }: { items: { t: string; d: string }[]; cols?: 2 | 3 }) {
  return (
    <ul className={"grid gap-6 " + (cols === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
      {items.map((it, i) => (
        <li
          key={it.t}
          onPointerMove={track}
          style={stagger(i)}
          className="spot reveal rounded-card border border-border bg-card p-7 backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-border-hi"
        >
          <p className="text-sm font-semibold text-amber" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-4 text-2xl md:text-3xl">{it.t}</h3>
          <p className="mt-3 text-muted-foreground">{it.d}</p>
        </li>
      ))}
    </ul>
  );
}

export function Timeline({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="relative">
      <span aria-hidden="true" className="absolute bottom-6 left-[1.375rem] top-6 w-px bg-border" />
      <span aria-hidden="true" className="timeline-fill absolute bottom-6 left-[1.375rem] top-6 w-px bg-gradient-to-b from-amber to-coral" />
      {steps.map(([t, d], i) => (
        <li key={t} className="reveal relative pb-6 pl-16 last:pb-0" style={stagger(i)}>
          <span aria-hidden="true" className="absolute left-0 top-6 grid size-11 place-items-center rounded-full border border-border-hi bg-background font-bold text-amber shadow-[0_0_0_6px_var(--background)]">
            {i + 1}
          </span>
          <div onPointerMove={track} className="spot rounded-card border border-border bg-card p-6 backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-0.5 hover:border-border-hi md:p-7">
            <h3 className="text-2xl md:text-3xl"><span className="sr-only">Step {i + 1}: </span>{t}</h3>
            <p className="mt-2 max-w-[55ch] text-muted-foreground">{d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function FaqList({ items }: { items: [string, string][] }) {
  return (
    <Accordion type="single" collapsible className="space-y-3">
      {items.map(([q, a], i) => (
        <AccordionItem
          key={q}
          value={q}
          style={stagger(i)}
          className="reveal rounded-card border border-border bg-card px-6 backdrop-blur-md transition-colors duration-300 hover:border-border-hi data-[state=open]:border-amber/50"
        >
          <AccordionTrigger className="py-5 text-left text-lg font-medium hover:no-underline md:text-xl [&>svg]:size-5 [&>svg]:text-amber">{q}</AccordionTrigger>
          <AccordionContent className="max-w-[62ch] pb-5 text-[1.0625rem] leading-relaxed text-muted-foreground">{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function Band({ id, n, label, title, children, border = true }: { id: string; n: string; label: string; title: string; children: ReactNode; border?: boolean }) {
  return (
    <section aria-labelledby={id} className={border ? "hairline" : ""}>
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <SectionHead n={n} label={label} id={id} title={title} />
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "Tell us what you need", text = "A free 30-minute scope call, then a fixed written quote. No pressure, no jargon." }: { title?: string; text?: string }) {
  return (
    <section className="hairline relative isolate overflow-hidden">
      <div className="glow-pool pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 opacity-60" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="reveal rounded-chat border border-border bg-card p-8 text-center shadow-chat backdrop-blur-md md:p-14">
          <h2 className="mx-auto max-w-[22ch] text-4xl md:text-6xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-[48ch] text-lg text-muted-foreground">{text}</p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <StartButton />
            <a href="mailto:zelvanlabs@gmail.com" className="text-foreground underline underline-offset-4 hover:text-amber">Or email us</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MoreLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="group inline-flex items-center gap-2 text-amber underline-offset-4 hover:underline">
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}
