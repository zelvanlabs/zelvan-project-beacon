import { createFileRoute } from "@tanstack/react-router";
import { BrainstormChat } from "@/components/brainstorm/BrainstormChat";

export const Route = createFileRoute("/app/")({ component: () => <BrainstormChat embedded /> });
