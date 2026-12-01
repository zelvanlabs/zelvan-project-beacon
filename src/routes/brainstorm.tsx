import { createFileRoute } from "@tanstack/react-router";
import { BrainstormChat } from "@/components/brainstorm/BrainstormChat";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/brainstorm")({
  ssr: false,
  head: () => ({ ...pageHead("Brainstorm with Zel", "Think through your project with Zel, our AI brainstorming partner. Share ideas, files and links and get a first plan.") }),
  component: () => <BrainstormChat />,
});
