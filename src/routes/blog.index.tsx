import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { CtaBand, MoreLink, PageHero } from "@/components/site/Blocks";
import { posts } from "@/content/posts";
import { stagger, track } from "@/components/site/Sections";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () => pageHead("Blog", "Practical writing on chatbots, websites and web apps for small businesses, from Zelvan Labs."),
  component: Page,
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Page() {
  return (
    <PageShell>
      <PageHero eyebrow="Blog" title="Practical notes for small businesses." intro="Plain-language writing on chatbots, websites and web apps, and how to decide what is worth building." />
      <section aria-label="Posts" className="hairline">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <ul className="grid gap-6 md:grid-cols-3">
            {posts.map((p, i) => (
              <li key={p.slug} onPointerMove={track} style={stagger(i)} className="spot reveal flex flex-col rounded-card border border-border bg-card p-7 backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-border-hi">
                <p className="text-sm text-night-meta">{fmt(p.date)}</p>
                <h2 className="mt-4 text-2xl leading-tight md:text-[1.7rem]">
                  <Link to="/blog/$slug" params={{ slug: p.slug }} className="hover:text-amber">{p.title}</Link>
                </h2>
                <p className="mt-3 flex-1 text-muted-foreground">{p.description}</p>
                <p className="mt-6"><MoreLink to={`/blog/${p.slug}`}>Read post</MoreLink></p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}
