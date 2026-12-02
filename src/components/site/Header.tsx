import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Bot, ChevronDown, Globe, LayoutDashboard, Menu, PhoneCall, X } from "lucide-react";
import { Logo, Wordmark } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { useAuthUser } from "@/lib/auth";

const navIcons = { "/chatbots": Bot, "/websites": Globe, "/apps": LayoutDashboard, "/ai-receptionist": PhoneCall } as const;
export const serviceLinks = [
  { to: "/chatbots", label: "Chatbots", note: "Answer questions, book, qualify leads" },
  { to: "/websites", label: "Websites", note: "Fast sites that turn visitors into enquiries" },
  { to: "/apps", label: "Apps", note: "Custom tools that remove manual work" },
] as const;

const links = [
  { to: "/ai-receptionist", label: "AI receptionist" },
  { to: "/work", label: "Work" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const user = useAuthUser();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const is = (to: string) => path === to || path.startsWith(to + "/");
  const servicesOn = is("/services") || serviceLinks.some((l) => is(l.to));
  const base = "relative py-1 text-[0.95rem] transition-colors ";
  const underline = (on: boolean) => (
    <span
      aria-hidden="true"
      className={
        "absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-amber transition-transform duration-300 " +
        (on ? "scale-x-100" : "scale-x-0")
      }
    />
  );

  return (
    <header className="sticky top-0 z-40 bg-background/40 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex h-20 items-center justify-between gap-4 border-b border-border">
          <Link to="/" className="flex items-center gap-3 text-2xl" aria-label="Zelvan Labs, home">
            <Logo size={32} zColor="var(--chalk)" />
            <Wordmark />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            <div className="group relative">
              <button
                type="button"
                aria-haspopup="true"
                className={base + "flex items-center gap-1 " + (servicesOn ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                Services
                <ChevronDown className="size-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden="true" />
                {underline(servicesOn)}
              </button>
              <div className="invisible absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <ul className="rounded-card border border-border-hi bg-popover/95 p-2 shadow-chat backdrop-blur-md">
                  {[...serviceLinks, { to: "/ai-receptionist", label: "AI receptionist", note: "Answers and books for clinics and local shops" }].map((l) => {
                    const Icon = navIcons[l.to as keyof typeof navIcons];
                    return (
                      <li key={l.to}>
                        <Link to={l.to} className="group/i flex items-start gap-3 rounded-lg px-4 py-3 transition-colors hover:bg-muted focus-visible:bg-muted">
                          <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-border-hi text-amber transition-transform group-hover/i:scale-110"><Icon className="size-4" aria-hidden="true" /></span>
                          <span><span className="block font-semibold text-foreground">{l.label}</span><span className="block text-sm text-muted-foreground">{l.note}</span></span>
                        </Link>
                      </li>
                    );
                  })}
                  <li className="mt-1 border-t border-border px-4 pb-2 pt-3">
                    <Link to="/services" className="group/a inline-flex items-center gap-2 text-sm font-semibold text-amber hover:underline underline-offset-4">See all services<span aria-hidden="true" className="transition-transform group-hover/a:translate-x-1">&rarr;</span></Link>
                  </li>
                </ul>
              </div>
            </div>
            {links.map((l) => {
              const on = is(l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  aria-current={on ? "page" : undefined}
                  className={base + (on ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
                >
                  {l.label}
                  {underline(on)}
                </Link>
              );
            })}
            {user ? (
              <Button asChild className="h-10 rounded-lg px-5 text-[0.95rem] font-semibold"><Link to="/app">Open app</Link></Button>
            ) : (
              <>
                <Link to="/login" className={base + "text-muted-foreground hover:text-foreground"}>Login</Link>
                <Button asChild className="btn-shine h-10 rounded-lg px-5 text-[0.95rem] font-semibold"><Link to="/register">Register</Link></Button>
              </>
            )}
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
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-border bg-background/95 px-5 pb-6 backdrop-blur-md md:hidden">
          <ul>
            {[{ to: "/services", label: "All services" } as const, ...serviceLinks, ...links].map((l) => (
              <li key={l.to} className="border-b border-border">
                <Link to={l.to} onClick={() => setOpen(false)} className="block py-4 text-2xl font-bold tracking-tight">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          {user ? (
            <Button asChild size="lg" className="mt-6 w-full rounded-lg font-semibold"><Link to="/app" onClick={() => setOpen(false)}>Open app</Link></Button>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button asChild size="lg" variant="outline" className="rounded-lg font-semibold"><Link to="/login" onClick={() => setOpen(false)}>Login</Link></Button>
              <Button asChild size="lg" className="rounded-lg font-semibold"><Link to="/register" onClick={() => setOpen(false)}>Register</Link></Button>
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
