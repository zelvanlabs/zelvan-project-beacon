import { createFileRoute, Link } from "@tanstack/react-router";
import { ReceptionistArt } from "@/components/site/Illustrations";
import { PageShell } from "@/components/site/PageShell";
import { Bands } from "@/components/site/Band";
import { Band, CardGrid, CtaBand, FaqList, PageHero, StartButton, Timeline } from "@/components/site/Blocks";
import { loadContent, useContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ai-receptionist")({
  loader: ({ context }) => loadContent(context.queryClient, "page.receptionist"),
  head: ({ loaderData }) => pageHead(loaderData?.metaTitle ?? "AI receptionist", loaderData?.description ?? ""),
  component: Page,
});

function Page() {
  const c = useContent("page.receptionist");
  return (
    <PageShell>
      <Bands>
      <PageHero eyebrow={c.eyebrow} title={c.title} intro={c.intro} art={<ReceptionistArt />}>
        <StartButton label="Book a free scope call" />
        <Link to="/chatbots" className="text-foreground underline underline-offset-4 hover:text-amber">Looking for a custom chatbot?</Link>
      </PageHero>
      <Band id="does-h" n="01" label="What it does" title="What it does">
        <CardGrid items={c.does} />
      </Band>
      <Band id="how-h" n="02" label="Setup" title="How we set it up">
        <div className="max-w-3xl"><Timeline steps={c.steps} /></div>
      </Band>
      <Band id="limits-h" n="03" label="Honest limits" title="What it will not do">
        <ul className="grid gap-4 md:grid-cols-2">
          {c.limits.map((l) => (
            <li key={l} className="reveal flex gap-4 rounded-card border border-border bg-card p-6 backdrop-blur-md">
              <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-amber" />
              <span className="text-foreground">{l}</span>
            </li>
          ))}
        </ul>
      </Band>
      <Band id="faq-h" n="04" label="FAQ" title="Questions">
        <div className="max-w-3xl"><FaqList items={c.faqs} /></div>
      </Band>
      <CtaBand title="See it with your own details" text="Book a free 30-minute call. We will walk through how it would work for your business and give you a fixed written quote." />
      </Bands>
    </PageShell>
  );
}
