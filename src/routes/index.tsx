import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site/PageShell";
import { MoreLink } from "@/components/site/Blocks";
import { ChatDemo } from "@/components/site/ChatDemo";
import { HorizonSun } from "@/components/site/HorizonSun";
import { Services, Process, Faq } from "@/components/site/Sections";
import { Work } from "@/components/site/Work";
import { Contact } from "@/components/site/Contact";
import { publishedProjectsQuery } from "@/lib/projects-query";
import { site } from "@/config/site";

const title = "Zelvan Labs | Chatbots, websites and web apps";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedProjectsQuery),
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

function Index() {
  return (
    <PageShell>
      <div className="relative isolate overflow-x-clip">
        <HorizonSun className="-z-10 right-[-34rem] top-[44rem] w-[56rem] md:right-[-20rem] md:top-[11rem] lg:right-[-15rem]" />
        <section id="top" aria-labelledby="hero-h" className="mx-auto grid max-w-7xl gap-14 px-5 pb-16 pt-16 md:grid-cols-12 md:px-8 md:pb-24 md:pt-24">
          <div className="md:col-span-7">
            <p className="rise-in text-[1.05rem] font-semibold text-amber" style={rise(0)}>Small tech studio</p>
            <h1 id="hero-h" className="mt-6 text-[clamp(2.8rem,6.4vw,5.4rem)] font-bold leading-none tracking-[-0.03em]">
              <span className="rise-in block" style={rise(1)}>Chatbots that answer.</span>
              <span className="rise-in block" style={rise(2)}>Websites that load.</span>
              <span className="rise-in block text-amber" style={rise(3)}>Apps that work.</span>
            </h1>
            <p className="rise-in mt-8 max-w-[52ch] text-lg text-muted-foreground" style={rise(4)}>
              Zelvan Labs is a small tech studio. We design, build and look after the digital side of your business, from the first sketch to launch and after.
            </p>
            <div className="rise-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-4" style={rise(5)}>
              <Button asChild size="lg" className="rounded-lg font-semibold"><a href="#contact">Start a project</a></Button>
              <a href="#demo" className="text-foreground underline underline-offset-4 hover:text-amber">Talk to our demo bot</a>
            </div>
          </div>
          <div className="md:col-span-5 md:pt-10">
            <ChatDemo />
          </div>
        </section>
        <Services />
      </div>
      <section aria-labelledby="receptionist-h" className="hairline">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <div className="spot reveal grid gap-8 rounded-chat border border-border bg-card p-8 shadow-chat backdrop-blur-md md:grid-cols-12 md:p-12">
            <div className="md:col-span-7">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-amber">Our first product</p>
              <h2 id="receptionist-h" className="mt-4 text-3xl md:text-5xl">An AI receptionist for clinics and local businesses.</h2>
              <p className="mt-5 max-w-[52ch] text-lg text-muted-foreground">It answers common questions, books appointments into your calendar and hands anything tricky to a person. Open about being a bot, and honest about what it cannot do.</p>
              <p className="mt-8"><MoreLink to="/ai-receptionist">See how it works</MoreLink></p>
            </div>
          </div>
        </div>
      </section>
      <Process />
      <Work />
      <Faq />
      <Contact />
    </PageShell>
  );
}
