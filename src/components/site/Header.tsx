import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Logo, Wordmark } from "@/components/Logo";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/chatbots", label: "Chatbots" },
  { to: "/automation", label: "Automation" },
  { to: "/ai-receptionist", label: "AI receptionist" },
  { to: "/about", label: "About" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const is = (to: string) => path === to || path.startsWith(to + "/");
  const base = "relative py-1 text-[0.95rem] transition-colors ";

  return (
    <header className="sticky top-0 z-40 bg-background/40 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex h-20 items-center justify-between gap-4 border-b border-border">
          <Link to="/" className="flex items-center gap-3 text-2xl" aria-label="Zelvan Labs, home">
            <Logo size={32} zColor="var(--chalk)" />
            <Wordmark />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {links.map((l) => {
              const on = is(l.to);
              return (
                <Link key={l.to} to={l.to} aria-current={on ? "page" : undefined} className={base + (on ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                  {l.label}
                  <span aria-hidden="true" className={"absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-amber transition-transform duration-300 " + (on ? "scale-x-100" : "scale-x-0")} />
                </Link>
              );
            })}
            <Button asChild className="btn-shine h-10 rounded-lg px-5 text-[0.95rem] font-semibold"><Link to="/contact">Book a call</Link></Button>
          </nav>
          <button type="button" className="rounded-lg p-2 text-foreground md:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}>
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-border bg-background/95 px-5 pb-6 backdrop-blur-md md:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.to} className="border-b border-border">
                <Link to={l.to} onClick={() => setOpen(false)} className="block py-4 text-2xl font-bold tracking-tight">{l.label}</Link>
              </li>
            ))}
          </ul>
          <Button asChild size="lg" className="mt-6 w-full rounded-lg font-semibold"><Link to="/contact" onClick={() => setOpen(false)}>Book a call</Link></Button>
        </nav>
      )}
    </header>
  );
}
