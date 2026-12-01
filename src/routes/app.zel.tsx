import { createFileRoute } from "@tanstack/react-router";
import { BrainstormChat } from "@/components/brainstorm/BrainstormChat";

export const Route = createFileRoute("/app/zel")({ component: () => <BrainstormChat embedded /> });
