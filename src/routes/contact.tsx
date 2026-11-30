import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Contact } from "@/components/site/Contact";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Tell Zelvan Labs what you are building. We reply within one business day, usually to set up a free scope call."),
  component: () => (
    <PageShell>
      <Contact />
    </PageShell>
  ),
});
