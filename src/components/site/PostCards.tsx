import { Link } from "@tanstack/react-router";
import type { Post } from "@/lib/supabase";
import { fmtDate } from "@/lib/posts-query";
import { readingMinutes } from "@/lib/markdown";
import { stagger, track } from "@/components/site/Sections";

export function Thumb({ post, className = "" }: { post: Post; className?: string }) {
  return post.cover_url ? (
    <img
      src={post.cover_url}
      alt={post.cover_alt}
      loading="lazy"
      width={1200}
      height={750}
      className={"aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] " + className}
    />
  ) : (
    <div
      aria-hidden="true"
      className={"relative grid aspect-[16/10] w-full place-items-center overflow-hidden bg-gradient-to-br from-muted to-card " + className}
    >
      <div className="absolute -right-10 -top-10 size-40 rounded-full bg-gradient-to-b from-amber/60 to-coral/40 opacity-70" />
      <span className="relative text-6xl font-bold text-foreground/80">{post.title.slice(0, 1)}</span>
    </div>
  );
}

export function PostCard({ post, i = 0, variant = "grid" }: { post: Post; i?: number; variant?: "grid" | "list" | "feature" }) {
  const meta = (
    <p className="text-sm text-night-meta">
      {fmtDate(post.published_at)} · {readingMinutes(post.body)} min read
    </p>
  );
  const tags = post.tags.length > 0 && (
    <p className="mt-3 flex flex-wrap gap-2">
      {post.tags.slice(0, 3).map((t) => (
        <span key={t} className="rounded-lg border border-border-hi px-2 py-0.5 text-xs text-foreground">{t}</span>
      ))}
    </p>
  );
  const link = (
    <Link to="/blog/$slug" params={{ slug: post.slug }} className="after:absolute after:inset-0 hover:text-amber focus-visible:outline-amber">
      {post.title}
    </Link>
  );

  if (variant === "list") {
    return (
      <li onPointerMove={track} style={stagger(i)} className="group spot reveal relative grid gap-5 rounded-card border border-border bg-card p-4 backdrop-blur-md transition-colors hover:border-border-hi sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-center">
        <div className="overflow-hidden rounded-lg"><Thumb post={post} /></div>
        <div>
          {meta}
          <h2 className="mt-2 text-2xl leading-tight">{link}</h2>
          <p className="mt-2 text-muted-foreground">{post.excerpt}</p>
          {tags}
        </div>
      </li>
    );
  }
  if (variant === "feature") {
    return (
      <li onPointerMove={track} style={stagger(i)} className="group spot reveal relative grid gap-8 rounded-chat border border-border bg-card p-5 shadow-chat backdrop-blur-md transition-colors hover:border-border-hi md:col-span-3 md:grid-cols-2 md:p-6">
        <div className="overflow-hidden rounded-card"><Thumb post={post} /></div>
        <div className="flex flex-col justify-center md:pr-6">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-amber">Featured</p>
          <div className="mt-3">{meta}</div>
          <h2 className="mt-3 text-3xl leading-tight md:text-4xl">{link}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>
          {tags}
        </div>
      </li>
    );
  }
  return (
    <li onPointerMove={track} style={stagger(i)} className="group spot reveal relative flex flex-col overflow-hidden rounded-card border border-border bg-card backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-border-hi">
      <div className="overflow-hidden"><Thumb post={post} /></div>
      <div className="flex flex-1 flex-col p-6">
        {meta}
        <h2 className="mt-3 text-2xl leading-tight">{link}</h2>
        <p className="mt-3 flex-1 text-muted-foreground">{post.excerpt}</p>
        {tags}
      </div>
    </li>
  );
}
