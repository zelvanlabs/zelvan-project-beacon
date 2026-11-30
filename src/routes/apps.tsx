import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { services } from "@/content/services";
import { pageHead } from "@/lib/seo";

const s = services.apps;

export const Route = createFileRoute("/apps")({
  head: () => pageHead(s.metaTitle, s.description),
  component: () => <ServicePage s={s} />,
});
