import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Bands } from "@/components/site/Band";
import { CtaBand, PageHero, StartButton } from "@/components/site/Blocks";
import { Work } from "@/components/site/Work";
import { publishedProjectsQuery } from "@/lib/projects-query";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/work")({
  loader: ({ context }) => context.queryClient.ensureQueryData(publishedProjectsQuery),
  head: () => pageHead("Work", "Projects and in-house demos from Zelvan Labs: chatbots, websites and web apps."),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <Bands>
      <PageHero eyebrow="Work" title="What we are building and have built." intro="We are early. These are our in-house builds and demos, so you can see how we work before you commit to anything.">
        <StartButton />
      </PageHero>
      <Work />
      <CtaBand />
      </Bands>
    </PageShell>
  );
}
