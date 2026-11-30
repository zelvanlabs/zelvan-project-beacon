import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { CtaBand } from "@/components/site/Blocks";
import { posts } from "@/content/posts";
import { site } from "@/config/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = posts.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return pageHead("Post not found", "This post could not be found.");
    const h = pageHead(loaderData.title, loaderData.description);
    return {
      ...h,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: loaderData.title,
            description: loaderData.description,
            datePublished: loaderData.date,
            author: { "@type": "Organization", name: site.name },
            publisher: { "@type": "Organization", name: site.name },
          }),
        },
      ],
    };
  },
  component: Page,
});

function Page() {
  const post = Route.useLoaderData();
  const date = new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-5 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24">
        <Link to="/blog" className="text-sm text-muted-foreground hover:text-amber">&larr; All posts</Link>
        <p className="rise-in mt-8 text-sm text-night-meta">{date}</p>
        <h1 className="rise-in mt-4 text-[clamp(2.2rem,4.6vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.03em]">{post.title}</h1>
        <div className="mt-10 space-y-6 text-[1.125rem] leading-relaxed text-muted-foreground">
          {post.blocks.map((b, i) =>
            b.type === "h2" ? (
              <h2 key={i} className="!mt-12 text-2xl text-foreground md:text-3xl">{b.text}</h2>
            ) : b.type === "ul" ? (
              <ul key={i} className="space-y-3">
                {b.items.map((it) => (
                  <li key={it} className="flex gap-4">
                    <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-amber" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p key={i}>{b.text}</p>
            ),
          )}
        </div>
      </article>
      <CtaBand />
    </PageShell>
  );
}
