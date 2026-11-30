import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { loadContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/apps")({
  loader: ({ context }) => loadContent(context.queryClient, "page.apps"),
  head: ({ loaderData }) => pageHead(loaderData?.metaTitle ?? "Apps", loaderData?.description ?? ""),
  component: () => <ServicePage slug="apps" />,
});
