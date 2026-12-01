import { createFileRoute } from "@tanstack/react-router";
import { AuthCard } from "@/components/auth/AuthCard";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/register")({
  ssr: false,
  head: () => ({ ...pageHead("Create an account", "Create your Zelvan Labs account to brainstorm with Zel and request services.") }),
  component: () => <AuthCard mode="register" />,
});
