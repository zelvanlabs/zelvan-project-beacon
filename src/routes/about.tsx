import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Band, CardGrid, CtaBand, PageHero, StartButton } from "@/components/site/Blocks";
import { site } from "@/config/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About", "Zelvan Labs is a small tech studio in Karachi building chatbots, websites and web apps, working remotely with clients worldwide."),
  component: Page,
});

const principles = [
  { t: "Plain language", d: "No jargon and no buzzwords. We explain what we are building and why, in words anyone on your team can follow." },
  { t: "Fixed quotes", d: "A written scope, timeline and price before work starts, so there are no hourly surprises." },
  { t: "Weekly demos", d: "You see working progress every week and can steer while changes are still cheap." },
  { t: "You own it", d: "Once a project is paid for, the code and everything we build for it is yours." },
  { t: "Honest about limits", d: "If something will not work well, or you do not need it, we say so, even when it means a smaller project." },
  { t: "Small on purpose", d: "You deal with the people doing the work, and every project gets real attention." },
];

function Page() {
  return (
    <PageShell>
      <PageHero
        eyebrow="About"
        title="A small studio, on purpose."
        intro="Zelvan Labs is a small tech studio based in Karachi, Pakistan. We design, build and look after chatbots, websites and web apps for businesses, working remotely with clients anywhere."
      >
        <StartButton />
        <a href={`mailto:${site.email}`} className="text-foreground underline underline-offset-4 hover:text-amber">{site.email}</a>
      </PageHero>
      <Band id="how-h" n="01" label="Principles" title="How we work">
        <CardGrid items={principles} cols={3} />
      </Band>
      <Band id="now-h" n="02" label="Right now" title="What we are building">
        <div className="reveal max-w-[62ch] space-y-5 text-lg text-muted-foreground">
          <p>We are early, and we would rather say so than pretend otherwise. Right now we are building our own products and demos in the open, starting with an AI receptionist for clinics and local businesses.</p>
          <p>That means new clients get close attention from the people building their project, and a studio that is still sharpening how it works, fast.</p>
          <p>Clients pay by international bank transfer, and we work in your time zone where we can.</p>
        </div>
      </Band>
      <CtaBand title="Want to work together?" text="Tell us what you are building. We reply within one business day, usually to set up a free scope call." />
    </PageShell>
  );
}
