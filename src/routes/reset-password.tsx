import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/reset-password")({
  ssr: false,
  head: () => ({ meta: [{ title: "Reset password | Zelvan Labs" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: Page,
});

function Page() {
  const navigate = useNavigate();
  const [state, setState] = useState<"checking" | "ready" | "expired">("checking");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    // The emailed link signs the visitor in for recovery only; show the form, never the app.
    const { data: sub } = supabase.auth.onAuthStateChange((event) => { if (event === "PASSWORD_RECOVERY") setState("ready"); });
    void supabase.auth.getSession().then(({ data }) => {
      let flagged = false;
      try { flagged = sessionStorage.getItem("zl-recovery") === "1"; } catch { /* ignore */ }
      if (data.session && flagged) setState("ready");
    });
    const t = setTimeout(() => setState((s) => (s === "checking" ? "expired" : s)), 4000);
    return () => { sub.subscription.unsubscribe(); clearTimeout(t); };
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (pw.length < 8) { toast.error("Use at least 8 characters."); return; }
    if (pw !== pw2) { toast.error("The two passwords do not match."); return; }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    try { sessionStorage.removeItem("zl-recovery"); } catch { /* ignore */ }
    toast.success("Password updated.");
    void navigate({ to: "/app" });
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-md px-5 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl">Choose a new password</h1>
        {state === "checking" && <p className="mt-6 text-muted-foreground">Checking your link...</p>}
        {state === "expired" && (
          <div className="mt-6 rounded-card border border-border bg-card p-6">
            <p>This reset link is invalid or has expired.</p>
            <Button asChild className="mt-4 rounded-lg font-semibold"><Link to="/login">Back to log in</Link></Button>
          </div>
        )}
        {state === "ready" && (
          <form onSubmit={(e) => void submit(e)} className="mt-8 space-y-4 rounded-card border border-border bg-card p-6">
            <div><Label htmlFor="rp1">New password</Label><Input id="rp1" type="password" autoComplete="new-password" minLength={8} required value={pw} onChange={(e) => setPw(e.target.value)} className="mt-1.5" /></div>
            <div><Label htmlFor="rp2">Repeat password</Label><Input id="rp2" type="password" autoComplete="new-password" minLength={8} required value={pw2} onChange={(e) => setPw2(e.target.value)} className="mt-1.5" /></div>
            <Button type="submit" disabled={busy} className="w-full rounded-lg font-semibold">{busy ? "Saving..." : "Save password"}</Button>
          </form>
        )}
      </section>
    </PageShell>
  );
}
