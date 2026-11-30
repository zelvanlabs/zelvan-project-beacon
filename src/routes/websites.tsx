import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { loadContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/websites")({
  loader: ({ context }) => loadContent(context.queryClient, "page.websites"),
  head: ({ loaderData }) => pageHead(loaderData?.metaTitle ?? "Websites", loaderData?.description ?? ""),
  component: () => <ServicePage slug="websites" />,
});
