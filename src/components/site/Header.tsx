import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo, Wordmark } from "@/components/Logo";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "How we work" },
  { href: "#work", label: "Work" },
  { href: "#faq", label: "FAQ" },
];

const sectionIds = ["top", "services", "process", "work", "faq", "contact"];

// Tracks which section is in the middle of the viewport so the nav can underline it.
function useActiveSection() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const els = sectionIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  return (
    <header className="sticky top-0 z-40 bg-background/40 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex h-20 items-center justify-between gap-4 border-b border-border">
          <a href="#top" className="flex items-center gap-3 text-2xl" aria-label="Zelvan Labs, back to top">
            <Logo size={32} zColor="var(--chalk)" />
            <Wordmark />
          </a>
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {links.map((l) => {
              const on = active === l.href.slice(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={on ? "location" : undefined}
                  className={
                    "relative py-1 text-[0.95rem] transition-colors " +
                    (on ? "text-foreground" : "text-muted-foreground hover:text-foreground")
                  }
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={
                      "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-amber transition-transform duration-300 " +
                      (on ? "scale-x-100" : "scale-x-0")
                    }
                  />
                </a>
              );
            })}
            <Button asChild className="h-10 rounded-lg px-5 text-[0.95rem] font-semibold">
              <a href="#contact">Start a project</a>
            </Button>
          </nav>
          <button
            type="button"
            className="rounded-lg p-2 text-foreground md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-b border-border bg-background/95 px-5 pb-6 backdrop-blur-md md:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.href} className="border-b border-border">
                <a href={l.href} onClick={() => setOpen(false)} className="block py-4 text-2xl font-bold tracking-tight">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-6 w-full rounded-lg font-semibold">
            <a href="#contact" onClick={() => setOpen(false)}>Start a project</a>
          </Button>
        </nav>
      )}
    </header>
  );
}
