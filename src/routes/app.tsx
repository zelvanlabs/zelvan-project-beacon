import { useEffect, useState } from "react";
import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { Bot, Home, LayoutDashboard, LayoutGrid, LogOut, Menu, PackageCheck, UserRound, X } from "lucide-react";
import { Logo, Wordmark } from "@/components/Logo";
import { supabase } from "@/lib/supabase";
import { displayName, useAuthUser } from "@/lib/auth";

export const Route = createFileRoute("/app")({
  ssr: false,
  head: () => ({ meta: [{ title: "App | Zelvan Labs" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: AppLayout,
});

const nav = [
  { to: "/app", label: "Home", icon: LayoutDashboard, exact: true },
  { to: "/app/zel", label: "Zel, your agent", icon: Bot, exact: false },
  { to: "/app/services", label: "Services", icon: LayoutGrid, exact: false },
  { to: "/app/subscriptions", label: "My services", icon: PackageCheck, exact: false },
  { to: "/app/account", label: "Account", icon: UserRound, exact: false },
] as const;

function AppLayout() {
  const user = useAuthUser();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("night-root");
    return () => root.classList.remove("night-root");
  }, []);
  useEffect(() => { if (user === null) void navigate({ to: "/login" }); }, [user, navigate]);

  if (!user) return <div className="theme-night flex min-h-screen items-center justify-center text-muted-foreground">Loading your app...</div>;

  const links = (
    <nav aria-label="App" className="flex flex-col gap-1">
      {nav.map((n) => (
        <Link key={n.to} to={n.to} activeOptions={{ exact: n.exact }} onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-muted hover:text-foreground data-[status=active]:bg-muted data-[status=active]:text-foreground">
          <n.icon className="size-4" aria-hidden="true" />{n.label}
        </Link>
      ))}
      <Link to="/" className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-muted hover:text-foreground"><Home className="size-4" aria-hidden="true" />zelvanlabs home</Link>
      <button type="button" onClick={() => void supabase.auth.signOut().then(() => navigate({ to: "/" }))} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-muted-foreground hover:bg-muted hover:text-foreground"><LogOut className="size-4" aria-hidden="true" />Sign out</button>
    </nav>
  );

  return (
    <div className="theme-night min-h-screen md:grid md:grid-cols-[16rem_minmax(0,1fr)]">
      <aside className="hidden border-r border-border p-4 md:block">
        <div className="sticky top-4">
          <Link to="/app" className="mb-6 flex items-center gap-2 px-2 text-xl"><Logo size={24} zColor="var(--chalk)" /><Wordmark /></Link>
          <p className="mb-4 truncate px-3 text-sm text-night-meta">Hi, {displayName(user)}</p>
          {links}
        </div>
      </aside>
      <div className="flex items-center justify-between border-b border-border px-4 py-3 md:hidden">
        <Link to="/app" className="flex items-center gap-2 text-lg"><Logo size={20} zColor="var(--chalk)" /><Wordmark /></Link>
        <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>{open ? <X className="size-5" /> : <Menu className="size-5" />}</button>
      </div>
      {open && <div className="border-b border-border px-4 pb-4 md:hidden">{links}</div>}
      <main id="main" className="min-w-0"><Outlet /></main>
    </div>
  );
}
