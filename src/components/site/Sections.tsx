import type { PointerEvent } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { site } from "@/config/site";

const services = [
  {
    name: "Chatbots",
    desc: "Answer repeat questions from your own documents, day and night.",
    items: "support bots, lead qualification, document Q&A, WhatsApp and Slack bots",
  },
  {
    name: "Websites",
    desc: "Fast, clear sites that turn visitors into enquiries.",
    items: "marketing sites, landing pages, content editing, SEO setup, analytics",
  },
  {
    name: "Apps",
    desc: "Custom tools that take manual work off your team.",
    items: "dashboards, client portals, booking systems, internal tools, MVPs",
  },
];

// Feeds the pointer position to the card so its soft amber spotlight can follow the cursor.
function track(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-h" className="mx-auto max-w-7xl px-5 pb-24 md:px-8 md:pb-32">
      <h2 id="services-h" className="sr-only">What we build</h2>
      <ul className="grid gap-6 md:grid-cols-3">
        {services.map((s, i) => (
          <li
            key={s.name}
            onPointerMove={track}
            className="spot rounded-card border border-border bg-card p-8 backdrop-blur-md transition-colors hover:border-border-hi"
          >
            <p className="text-sm font-semibold text-amber" aria-hidden="true">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-5 text-3xl">{s.name}</h3>
            <p className="mt-3 text-muted-foreground">{s.desc}</p>
            <p className="mt-5 text-[0.95rem] text-night-meta">Typical deliverables: {s.items}.</p>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-[62ch] text-muted-foreground">
        Something else? Automations, integrations and APIs are part of the job too.{" "}
        <a href="#contact" className="text-amber underline underline-offset-4">Tell us what you need.</a>
      </p>
    </section>
  );
}

const steps: [string, string][] = [
  ["Scope call", "A free 30-minute conversation about what you need, who it's for and what success looks like."],
  ["Fixed quote", "A written scope, timeline and price you can sign. No hourly surprises."],
  ["Build in the open", "You see a working demo every week, and can steer while it's still cheap to change."],
  ["Launch and support", "We deploy it, hand over everything, and stay on for changes."],
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-h" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <h2 id="process-h" className="text-4xl md:col-span-4 md:text-6xl">How we work</h2>
          <ol className="md:col-span-7 md:col-start-6">
            {steps.map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-4 border-t border-border py-8 md:grid-cols-[5rem_minmax(0,1fr)]">
                <span className="text-4xl font-bold text-amber md:text-5xl" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3 className="text-2xl md:text-3xl"><span className="sr-only">Step {i + 1}: </span>{t}</h3>
                  <p className="mt-2 max-w-[55ch] text-muted-foreground">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const faqs: [string, string][] = [
  ["How much does a project cost?", "It depends on scope. Small websites and chatbots usually need a short call first so we understand what you need. Every project gets a fixed-price written quote before any work starts."],
  ["How long does it take?", "Typical small projects take 2 to 6 weeks depending on scope. Larger web apps take longer, and the timeline is written into your quote."],
  ["Who owns the code?", "You do. Once the project is paid for, the code, designs and everything we build for it belong to you."],
  ["Do you work with clients outside Pakistan?", "Yes. We are remote-first and work with clients worldwide. Payment is by international bank transfer."],
  ["What happens after launch?", "We hand everything over. If you want, we offer optional monthly support for fixes, updates and improvements."],
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-h" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 id="faq-h" className="text-4xl md:col-span-4 md:text-6xl">Questions</h2>
          <Accordion type="single" collapsible className="border-t border-border md:col-span-8">
            {faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q} className="border-border">
                <AccordionTrigger className="py-6 text-left text-xl font-medium hover:no-underline md:text-2xl">{q}</AccordionTrigger>
                <AccordionContent className="max-w-[62ch] pb-6 text-[1.0625rem] leading-relaxed text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-10 text-[0.95rem] text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
        <p>Free scope call. Fixed quote. Weekly demos.</p>
        <p>© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
