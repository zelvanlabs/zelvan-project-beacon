import type { ReactNode } from "react";
import { PageShell } from "@/components/site/PageShell";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-night-meta">Last updated {updated}</p>
        <div className="mt-10 space-y-5 leading-relaxed text-muted-foreground [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_a]:text-amber [&_a]:underline [&_a]:underline-offset-4">{children}</div>
      </article>
    </PageShell>
  );
}
