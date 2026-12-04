import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { LayoutGrid, List, Newspaper, Search } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Bands } from "@/components/site/Band";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import { PostCard } from "@/components/site/PostCards";
import { publishedPostsQuery } from "@/lib/posts-query";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedPostsQuery),
  head: () => pageHead("Blog", "Practical writing on chatbots, websites and web apps for small businesses, from Zelvan Labs."),
  component: Page,
});

type View = "grid" | "list" | "magazine";
const views: { id: View; label: string; icon: typeof LayoutGrid }[] = [
  { id: "grid", label: "Grid", icon: LayoutGrid },
  { id: "list", label: "List", icon: List },
  { id: "magazine", label: "Featured", icon: Newspaper },
];

function Page() {
  const { data: posts } = useSuspenseQuery(publishedPostsQuery);
  const [view, setView] = useState<View>("grid");
  const [tag, setTag] = useState("all");
  const [q, setQ] = useState("");

  const tags = useMemo(() => [...new Set(posts.flatMap((p) => p.tags))].sort(), [posts]);
  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (tag === "all" || p.tags.includes(tag)) &&
        (!needle || p.title.toLowerCase().includes(needle) || p.excerpt.toLowerCase().includes(needle)),
    );
  }, [posts, tag, q]);

  const lead = view === "magazine" ? (shown.find((p) => p.featured) ?? shown[0]) : undefined;
  const rest = lead ? shown.filter((p) => p.id !== lead.id) : shown;

  return (
    <PageShell>
      <Bands>
      <PageHero eyebrow="Blog" title="Practical notes for small businesses." intro="Plain-language writing on chatbots, websites and web apps, and how to decide what is worth building." />
      <section aria-label="Posts" className="hairline">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative min-w-0 grow basis-60 md:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-night-meta" aria-hidden="true" />
              <label htmlFor="post-search" className="sr-only">Search posts</label>
              <input
                id="post-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search posts"
                className="block w-full rounded-lg border border-input bg-card py-2.5 pl-9 pr-3 text-foreground placeholder:text-night-meta focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>
            <div role="group" aria-label="Layout" className="ml-auto flex rounded-lg border border-border p-1">
              {views.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={view === v.id}
                  onClick={() => setView(v.id)}
                  className={"flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors " + (view === v.id ? "bg-amber text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
                >
                  <v.icon className="size-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{v.label}</span>
                  <span className="sr-only sm:hidden">{v.label}</span>
                </button>
              ))}
            </div>
          </div>
          {tags.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Filter by topic">
              {["all", ...tags].map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    aria-pressed={tag === t}
                    onClick={() => setTag(t)}
                    className={"rounded-lg border px-3 py-1.5 text-sm transition-colors " + (tag === t ? "border-amber text-amber" : "border-border-hi text-foreground hover:border-amber hover:text-amber")}
                  >
                    {t === "all" ? "All topics" : t}
                  </button>
                </li>
              ))}
            </ul>
          )}

          {shown.length === 0 ? (
            <p className="mt-12 text-lg text-muted-foreground">{posts.length === 0 ? "No posts yet. Check back soon." : "No posts match that search."}</p>
          ) : (
            <ul className={"mt-10 gap-6 " + (view === "list" ? "flex flex-col" : "grid md:grid-cols-2 lg:grid-cols-3")}>
              {lead && <PostCard post={lead} variant="feature" />}
              {rest.map((p, i) => (
                <PostCard key={p.id} post={p} i={i} variant={view === "list" ? "list" : "grid"} />
              ))}
            </ul>
          )}
        </div>
      </section>
      <CtaBand />
      </Bands>
    </PageShell>
  );
}
