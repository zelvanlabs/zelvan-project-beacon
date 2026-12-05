import { useEffect, type ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Sections";

// Shared frame for every page: night theme, skip link, header and footer.
export function PageShell({ children }: { children: ReactNode }) {
  // Keep overscroll and short pages night-coloured too.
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
    </div>
  );
}
