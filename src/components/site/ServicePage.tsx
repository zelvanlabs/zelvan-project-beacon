import { Link } from "@tanstack/react-router";
import type { Service } from "@/content/services";
import { useContent } from "@/lib/content";
import { AppArt, ChatbotArt, WebsiteArt } from "@/components/site/Illustrations";
import { PageShell } from "@/components/site/PageShell";
import { Bands } from "@/components/site/Band";
import { Band, CardGrid, CtaBand, FaqList, MoreLink, PageHero, StartButton, Timeline } from "@/components/site/Blocks";

const slugs = ["chatbots", "websites", "apps"] as const;

export function ServicePage({ slug }: { slug: Service["slug"] }) {
  const all = {
    chatbots: useContent("page.chatbots"),
    websites: useContent("page.websites"),
    apps: useContent("page.apps"),
  };
  const s = all[slug];
  const others = slugs.filter((x) => x !== slug).map((x) => all[x]);
  return (
    <PageShell>
      <Bands>
      <PageHero eyebrow={s.eyebrow} title={s.title} intro={s.intro} art={slug === "chatbots" ? <ChatbotArt /> : slug === "websites" ? <WebsiteArt /> : <AppArt />}>
        <StartButton />
        <Link to="/ai-receptionist" className="text-foreground underline underline-offset-4 hover:text-amber">See our AI receptionist</Link>
      </PageHero>
      <Band id="offers-h" n="01" label="What we build" title="What this covers">
        <CardGrid items={s.offers} cols={s.offers.length % 3 === 0 ? 3 : 2} />
        <div className="reveal mt-10">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-night-meta">Good fit for</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {s.forWho.map((w) => (
              <li key={w} className="rounded-lg border border-border-hi px-4 py-2 text-foreground">{w}</li>
            ))}
          </ul>
        </div>
      </Band>
      <Band id="steps-h" n="02" label="Process" title="How it works">
        <div className="max-w-3xl"><Timeline steps={s.steps} /></div>
      </Band>
      <Band id="faq-h" n="03" label="FAQ" title="Questions">
        <div className="max-w-3xl"><FaqList items={s.faqs} /></div>
      </Band>
      <Band id="more-h" n="04" label="Also" title="Other things we build">
        <ul className="grid gap-6 md:grid-cols-2">
          {others.map((o) => (
            <li key={o.slug} className="reveal rounded-card border border-border bg-card p-7 backdrop-blur-md">
              <h3 className="text-2xl md:text-3xl">{o.name}</h3>
              <p className="mt-3 text-muted-foreground">{o.description}</p>
              <p className="mt-5"><MoreLink to={`/${o.slug}`}>Learn about {o.name.toLowerCase()}</MoreLink></p>
            </li>
          ))}
        </ul>
      </Band>
      <CtaBand />
      </Bands>
    </PageShell>
  );
}
