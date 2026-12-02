import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { PageShell } from "@/components/site/PageShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import { useAuthUser } from "@/lib/auth";
import { Turnstile, captchaEnabled } from "@/components/auth/Turnstile";

export function AuthCard({ mode }: { mode: "login" | "register" }) {
  const reg = mode === "register";
  const user = useAuthUser();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [cKey, setCKey] = useState(0);
  const onToken = useCallback((t: string) => setCaptcha(t), []);

  useEffect(() => { if (user) void navigate({ to: "/app" }); }, [user, navigate]);

  async function google() {
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/app` } });
    if (error) toast.error(error.message.includes("provider") ? "Google sign-in is not switched on yet. Use email for now." : error.message);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;
    if (captchaEnabled && !captcha) { toast.error("Please complete the check first."); return; }
    setBusy(true); setNotice("");
    try {
      if (reg) {
        const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: { emailRedirectTo: `${window.location.origin}/app`, data: { full_name: name.trim() }, ...(captcha ? { captchaToken: captcha } : {}) } });
        if (error) throw error;
        if (!data.session) setNotice("Check your email and click the confirmation link to finish creating your account.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password, options: { ...(captcha ? { captchaToken: captcha } : {}) } });
        if (error) throw error;
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); setCKey((k) => k + 1); }
  }

  async function reset() {
    if (!email.trim()) { toast.error("Type your email first, then press Forgot password."); return; }
    if (captchaEnabled && !captcha) { toast.error("Please complete the check first."); return; }
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${window.location.origin}/reset-password`, ...(captcha ? { captchaToken: captcha } : {}) });
    setCKey((k) => k + 1);
    if (error) toast.error(error.message); else setNotice("If that email has an account, a reset link is on its way.");
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-md px-5 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl">{reg ? "Create your account" : "Welcome back"}</h1>
        <p className="mt-3 text-muted-foreground">{reg ? "One account for Zel, our services and everything you have with us." : "Sign in to your Zelvan Labs app."}</p>
        <div className="mt-8 rounded-card border border-border bg-card p-6 backdrop-blur-md">
          <Button type="button" variant="outline" className="w-full rounded-lg" onClick={() => void google()}>Continue with Google</Button>
          <p className="my-5 text-center text-sm text-night-meta">or use your email</p>
          <form onSubmit={(e) => void submit(e)} className="space-y-4">
            {reg && (
              <div><Label htmlFor="au-name">Your name</Label><Input id="au-name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5" /></div>
            )}
            <div><Label htmlFor="au-email">Email</Label><Input id="au-email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1.5" /></div>
            <div><Label htmlFor="au-pass">Password</Label><Input id="au-pass" type="password" autoComplete={reg ? "new-password" : "current-password"} required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1.5" /></div>
            <Turnstile onToken={onToken} resetKey={cKey} />
            {notice && <p role="status" className="rounded-lg border border-border-hi px-3 py-2 text-sm">{notice}</p>}
            <Button type="submit" disabled={busy} className="w-full rounded-lg font-semibold">{busy ? "Please wait..." : reg ? "Create account" : "Log in"}</Button>
          </form>
          {!reg && <button type="button" onClick={() => void reset()} className="mt-4 text-sm text-amber underline underline-offset-4">Forgot password?</button>}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          {reg ? "Already have an account? " : "New here? "}
          <Link to={reg ? "/login" : "/register"} className="text-amber underline underline-offset-4">{reg ? "Log in" : "Create an account"}</Link>
        </p>
      </section>
    </PageShell>
  );
}
