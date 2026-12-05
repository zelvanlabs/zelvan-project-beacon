import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Bands } from "@/components/site/Band";
import { Band, CardGrid, CtaBand, PageHero, StartButton } from "@/components/site/Blocks";
import { loadContent, useContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  loader: ({ context }) => loadContent(context.queryClient, "page.about"),
  head: () => pageHead("About", "Zelvan Labs is a small tech studio in Karachi building chatbots, AI agents and automations, working remotely with clients worldwide."),
  component: Page,
});

function Page() {
  const c = useContent("page.about");
  const contact = useContent("site.contact");
  return (
    <PageShell>
      <Bands>
      <PageHero eyebrow="About" title={c.title} intro={c.intro}>
        <StartButton />
        <a href={`mailto:${contact.email}`} className="text-foreground underline underline-offset-4 hover:text-amber">{contact.email}</a>
      </PageHero>
      <Band id="how-h" n="01" label="Principles" title="How we work">
        <CardGrid items={c.principles} cols={3} />
      </Band>
      <Band id="now-h" n="02" label="Right now" title="What we are building">
        <div className="reveal max-w-[62ch] space-y-5 text-lg text-muted-foreground">
          {c.now.map((t) => <p key={t}>{t}</p>)}
        </div>
      </Band>
      <CtaBand title="Want to work together?" text="Tell us what you are building. We reply within one business day, usually to set up a free scope call." />
      </Bands>
    </PageShell>
  );
}
