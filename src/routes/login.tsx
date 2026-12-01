import { createFileRoute } from "@tanstack/react-router";
import { AuthCard } from "@/components/auth/AuthCard";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/login")({
  ssr: false,
  head: () => ({ ...pageHead("Log in", "Log in to your Zelvan Labs app.") }),
  component: () => <AuthCard mode="login" />,
});
