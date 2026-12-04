import { useEffect, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bot } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Sections";

// Shared frame for every public page: night theme, skip link, header and footer.
export function PageShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const showPill = !["/brainstorm", "/start", "/login", "/register", "/reset-password"].includes(path);
  // Keep overscroll and short pages night-coloured too; undo when leaving the public site.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("night-root");
    return () => root.classList.remove("night-root");
  }, []);

  return (
    <div className="theme-night min-h-screen">
      <a href="#main" className="sr-only z-50 rounded-lg bg-amber px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      {showPill && (
        <Link to="/brainstorm" className="zel-pill fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-amber px-5 py-3 font-semibold text-primary-foreground shadow-chat transition-transform hover:-translate-y-1">
          <Bot className="size-5" aria-hidden="true" />Talk to Zel
        </Link>
      )}
    </div>
  );
}
