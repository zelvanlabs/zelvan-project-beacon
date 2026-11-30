import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { CtaBand } from "@/components/site/Blocks";
import { PostCard, Thumb } from "@/components/site/PostCards";
import { Markdown, readingMinutes } from "@/lib/markdown";
import { fmtDate, publishedPostsQuery } from "@/lib/posts-query";
import { supabase, type Post } from "@/lib/supabase";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params, context }) => {
    const all = await context.queryClient.ensureQueryData(publishedPostsQuery);
    let post: Post | undefined = all.find((p) => p.slug === params.slug);
    if (!post) {
      const { data } = await supabase
        .from("posts")
        .select("*")
        .eq("slug", params.slug)
        .eq("status", "published")
        .lte("published_at", new Date().toISOString())
        .maybeSingle();
      post = (data as Post | null) ?? undefined;
    }
    if (!post) throw notFound();
    const related = all.filter((p) => p.id !== post!.id && p.tags.some((t) => post!.tags.includes(t))).slice(0, 3);
    const more = related.length > 0 ? related : all.filter((p) => p.id !== post!.id).slice(0, 3);
    return { post, more };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return pageHead("Post not found", "This post could not be found.");
    const { post } = loaderData;
    const h = pageHead(post.title, post.excerpt);
    return {
      meta: post.cover_url ? [...h.meta, { property: "og:image", content: post.cover_url }, { name: "twitter:image", content: post.cover_url }] : h.meta,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.published_at,
            dateModified: post.updated_at,
            image: post.cover_url ?? undefined,
            author: { "@type": "Organization", name: post.author },
            publisher: { "@type": "Organization", name: "Zelvan Labs" },
          }),
        },
      ],
    };
  },
  component: Page,
});

function Page() {
  const { post, more } = Route.useLoaderData();
  return (
    <PageShell>
      <article>
        <header className="mx-auto max-w-3xl px-5 pt-16 md:px-8 md:pt-24">
          <Link to="/blog" className="text-sm text-muted-foreground hover:text-amber">&larr; All posts</Link>
          <p className="rise-in mt-8 text-sm text-night-meta">
            {fmtDate(post.published_at)} · {readingMinutes(post.body)} min read · {post.author}
          </p>
          <h1 className="rise-in mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.03em]">{post.title}</h1>
          {post.excerpt && <p className="rise-in mt-6 text-xl text-muted-foreground">{post.excerpt}</p>}
          {post.tags.length > 0 && (
            <p className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((t) => <span key={t} className="rounded-lg border border-border-hi px-2.5 py-1 text-sm text-foreground">{t}</span>)}
            </p>
          )}
        </header>
        {post.cover_url && (
          <div className="mx-auto mt-10 max-w-5xl px-5 md:px-8">
            <div className="overflow-hidden rounded-chat border border-border"><Thumb post={post} className="aspect-[16/8] !transition-none" /></div>
          </div>
        )}
        <div className="mx-auto max-w-3xl px-5 pb-20 pt-10 md:px-8 md:pb-28">
          <Markdown source={post.body} />
        </div>
      </article>
      {more.length > 0 && (
        <section aria-labelledby="more-h" className="hairline">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
            <h2 id="more-h" className="text-3xl md:text-4xl">Keep reading</h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {more.map((p, i) => <PostCard key={p.id} post={p} i={i} />)}
            </ul>
          </div>
        </section>
      )}
      <CtaBand />
    </PageShell>
  );
}
