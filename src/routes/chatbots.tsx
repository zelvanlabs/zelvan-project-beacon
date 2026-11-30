import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { loadContent } from "@/lib/content";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/chatbots")({
  loader: ({ context }) => loadContent(context.queryClient, "page.chatbots"),
  head: ({ loaderData }) => pageHead(loaderData?.metaTitle ?? "Chatbots", loaderData?.description ?? ""),
  component: () => <ServicePage slug="chatbots" />,
});
