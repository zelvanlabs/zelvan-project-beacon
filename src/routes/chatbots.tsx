import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { services } from "@/content/services";
import { pageHead } from "@/lib/seo";

const s = services.chatbots;

export const Route = createFileRoute("/chatbots")({
  head: () => pageHead(s.metaTitle, s.description),
  component: () => <ServicePage s={s} />,
});
