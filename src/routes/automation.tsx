import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { loadContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/automation")({
  loader: ({ context }) => loadContent(context.queryClient, "page.automation"),
  head: ({ loaderData }) => pageHead(loaderData?.metaTitle ?? "Agents and automation", loaderData?.description ?? ""),
  component: () => <ServicePage slug="automation" />,
});
