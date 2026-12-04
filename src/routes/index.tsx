import type { CSSProperties } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site/PageShell";
import { MoreLink } from "@/components/site/Blocks";
import { ChatDemo } from "@/components/site/ChatDemo";
import { Services, Process, Faq } from "@/components/site/Sections";
import { ClinicScene } from "@/components/site/ClinicScene";
import { CalendarCheck, Clock, UserRound } from "lucide-react";
import { Band } from "@/components/site/Band";
import { HeroStage } from "@/components/site/HeroStage";
import { Preloader } from "@/components/site/Preloader";
import { Ticker } from "@/components/site/Ticker";
import { Work } from "@/components/site/Work";
import { Contact } from "@/components/site/Contact";
import { publishedProjectsQuery } from "@/lib/projects-query";
import { publishedPostsQuery } from "@/lib/posts-query";
import { useContent } from "@/lib/content";
import { useSuspenseQuery } from "@tanstack/react-query";
import { PostCard } from "@/components/site/PostCards";
import { site } from "@/config/site";

const title = "Zelvan Labs | Chatbots, websites and web apps";

export const Route = createFileRoute("/")({
  loader: ({ context }) =>
    Promise.all([context.queryClient.ensureQueryData(publishedProjectsQuery), context.queryClient.ensureQueryData(publishedPostsQuery)]),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: site.description },
      { name: "theme-color", content: "#06222A" },
      { property: "og:title", content: title },
      { property: "og:description", content: site.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: site.description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: site.url,
          email: site.email,
          logo: `${site.url}/favicon.svg`,
          description: site.description,
        }),
      },
    ],
  }),
  component: Index,
});

const rise = (i: number) => ({ "--i": i }) as CSSProperties;

function LatestPosts() {
  const { data: posts } = useSuspenseQuery(publishedPostsQuery);
  if (posts.length === 0) return null;
  return (
    <section aria-labelledby="latest-h" className="hairline">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="latest-h" className="reveal text-4xl md:text-5xl">From the blog</h2>
          <MoreLink to="/blog">All posts</MoreLink>
        </div>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => <PostCard key={p.id} post={p} i={i} />)}
        </ul>
      </div>
    </section>
  );
}

function Index() {
  const hero = useContent("home.hero");
  const rec = useContent("home.receptionist");
  return (
    <PageShell>
      <Preloader />
      <Band tone="night" bottom="u">
        <div className="relative isolate overflow-x-clip">
          <div className="grid-floor" aria-hidden="true" />
          <section id="top" aria-labelledby="hero-h" className="mx-auto grid max-w-7xl gap-14 px-5 pb-16 pt-16 md:grid-cols-12 md:px-8 md:pb-20 md:pt-24">
            <div className="md:col-span-7">
              <p className="rise-in text-[1.05rem] font-semibold text-amber" style={rise(0)}>{hero.eyebrow}</p>
              <h1 id="hero-h" className="mt-6 text-[clamp(2.8rem,6.4vw,5.4rem)] font-bold leading-none tracking-[-0.03em]">
                <span className="rise-in block" style={rise(1)}>{hero.line1}</span>
                <span className="rise-in block" style={rise(2)}>{hero.line2}</span>
                <span className="rise-in block text-amber" style={rise(3)}>{hero.line3}</span>
              </h1>
              <p className="rise-in mt-8 max-w-[52ch] text-lg text-muted-foreground" style={rise(4)}>{hero.intro}</p>
              <div className="rise-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={rise(5)}>
                <Button asChild size="lg" className="btn-shine rounded-lg font-semibold"><Link to="/start">{hero.cta}</Link></Button>
                <a href="#demo" className="text-foreground underline underline-offset-4 hover:text-amber">{hero.demoLink}</a>
              </div>
            </div>
            <div className="relative md:col-span-5 md:pt-10">
              <span title="Answers 24/7" role="img" aria-label="Answers 24/7" className="float-chip absolute -left-5 top-2 z-10 hidden size-12 place-items-center rounded-2xl bg-[#8EEBDD] text-[#0b2229] shadow-lg md:grid"><Clock className="size-6" aria-hidden="true" /></span>
              <span title="Books appointments" role="img" aria-label="Books appointments" className="float-chip absolute -right-4 top-1/2 z-10 hidden size-12 place-items-center rounded-2xl bg-amber text-[#0b2229] shadow-lg md:grid" style={{ animationDelay: "-1.5s" }}><CalendarCheck className="size-6" aria-hidden="true" /></span>
              <span title="Hands over to a person" role="img" aria-label="Hands over to a person" className="float-chip absolute -bottom-4 left-8 z-10 hidden size-12 place-items-center rounded-2xl bg-[#FF7A59] text-[#0b2229] shadow-lg md:grid" style={{ animationDelay: "-3s" }}><UserRound className="size-6" aria-hidden="true" /></span>
              <ChatDemo />
            </div>
          </section>
          <Ticker variant="band" items={["Chatbots and AI agents", "AI receptionist", "Business websites", "Web apps and dashboards", "Fixed written quotes", "Weekly demos"]} />
          <section aria-labelledby="stage-h" className="mx-auto max-w-7xl px-5 pb-8 pt-16 md:px-8 md:pt-24">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber">How we start</p>
            <h2 id="stage-h" className="mt-3 max-w-[22ch] text-3xl md:text-5xl">Tell Zel what you need. Watch the plan get drawn.</h2>
            <p className="mt-4 max-w-[58ch] text-lg text-muted-foreground">Before you spend anything, Zel turns your idea into a blueprint you can click through. This is a sample of what it draws.</p>
            <div className="mt-10"><HeroStage /></div>
          </section>
        </div>
      </Band>
      <Band tone="day" top="u" bottom="d">
        <Services />
        <Ticker items={["Clinics and salons", "Local service businesses", "Online shops", "Agencies", "Real estate", "Restaurants and cafes", "Law firms and consultants"]} />
      </Band>
      <Band tone="night" top="d" bottom="u">
        <section aria-labelledby="receptionist-h">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <div className="spot reveal grid items-center gap-10 overflow-hidden rounded-chat border border-border bg-card p-8 shadow-chat backdrop-blur-md md:grid-cols-12 md:p-12">
              <div className="md:col-span-6">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber">{rec.eyebrow}</p>
                <h2 id="receptionist-h" className="mt-4 text-3xl md:text-5xl">{rec.title}</h2>
                <p className="mt-5 max-w-[52ch] text-lg text-muted-foreground">{rec.text}</p>
                <p className="mt-8"><MoreLink to="/ai-receptionist">{rec.cta}</MoreLink></p>
              </div>
              <div className="md:col-span-6"><div className="mx-auto aspect-[9/7] w-full max-w-xl"><ClinicScene /></div></div>
            </div>
          </div>
        </section>
      </Band>
      <Band tone="day" top="u" bottom="d"><Process /></Band>
      <Band tone="night" top="d" bottom="u"><Work /><LatestPosts /></Band>
      <Band tone="day" top="u" bottom="d"><Faq /></Band>
      <Band tone="night" top="d"><Contact /></Band>
    </PageShell>
  );
}
