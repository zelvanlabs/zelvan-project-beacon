import { useEffect, useState, type FormEvent } from "react";
import { Check, Pencil, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitBrainstormLead } from "@/lib/brainstorm";
import { displayName } from "@/lib/auth";
import { supabase } from "@/lib/supabase";

type Profile = { name: string; email: string; phone: string };
const field = "mt-1 block w-full rounded-lg border border-input bg-card px-3 py-2 text-foreground placeholder:text-night-meta focus-visible:outline-2 focus-visible:outline-ring";

/** Asks "is your profile information correct?", sends on Yes, offers a small edit form on No. */
export function SendToTeam({ sessionId, fallbackEmail, onDone }: { sessionId: string; fallbackEmail: string; onDone: (name: string) => void }) {
  const [p, setP] = useState<Profile | null>(null);
  const [step, setStep] = useState<"confirm" | "edit">("confirm");
  const [f, setF] = useState({ name: "", phone: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    let live = true;
    void supabase.auth.getUser().then(({ data }) => {
      if (!live) return;
      const u = data.user;
      const meta = u?.user_metadata ?? {};
      const raw = u ? ((meta["full_name"] as string | undefined) || (meta["name"] as string | undefined) || "") : "";
      const phone = u ? ((meta["phone"] as string | undefined) || u.phone || "") : "";
      const prof = { name: raw.trim() || (u ? displayName(u) : ""), email: u?.email ?? fallbackEmail, phone };
      setP(prof);
      setF((x) => ({ ...x, name: prof.name, phone: prof.phone }));
    }).catch(() => { if (live) { setP({ name: "", email: fallbackEmail, phone: "" }); } });
    return () => { live = false; };
  }, [fallbackEmail]);

  async function send(name: string, phone: string, message: string) {
    setErr("");
    if (name.trim().length < 2) { setStep("edit"); return setErr("Please tell us your name."); }
    if (!p || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) return setErr("We could not find an email address on your profile. Please sign in again.");
    setBusy(true);
    try {
      const note = message.trim();
      await submitBrainstormLead({ session_id: sessionId, name: name.trim(), email: p.email, company: "", phone: phone.trim(), preferred_times: note ? `Message: ${note}` : "", ...(note ? { message: note } : {}) });
      onDone(name.trim().split(/\s+/)[0] ?? name.trim());
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  if (!p) return <div className="rounded-card border border-border-hi bg-card p-5 text-sm text-muted-foreground" aria-busy="true">One moment…</div>;

  const row = "flex items-baseline justify-between gap-4 border-b border-border-hi/60 py-2 text-sm last:border-0";
  if (step === "confirm") {
    return (
      <div className="rise-in overflow-hidden rounded-card border border-amber/60 bg-card">
        <div className="flex h-1" aria-hidden="true"><span className="flex-1 bg-[#8CC3A4]" /><span className="flex-1 bg-amber" /><span className="flex-1 bg-[#E2866A]" /></div>
        <div className="p-5">
          <h2 className="text-xl">Is your information on your profile correct?</h2>
          <p className="mt-1 text-sm text-muted-foreground">Our team will use these details to reply to you.</p>
          <dl className="mt-4 rounded-lg border border-border-hi/70 px-4 py-1">
            <div className={row}><dt className="text-night-meta">Name</dt><dd className="font-medium">{p.name || "Not added"}</dd></div>
            <div className={row}><dt className="text-night-meta">Email</dt><dd className="break-all font-medium">{p.email}</dd></div>
            <div className={row}><dt className="text-night-meta">Phone</dt><dd className="font-medium">{p.phone || "Not added"}</dd></div>
          </dl>
          {err && <p role="alert" className="mt-3 text-sm text-destructive">{err}</p>}
          <div className="mt-4 flex flex-wrap gap-3">
            <Button type="button" disabled={busy} onClick={() => void send(p.name, p.phone, "")} className="btn-shine rounded-lg font-semibold"><Check className="size-4" aria-hidden="true" />{busy ? "Sending…" : "Yes, send it"}</Button>
            <Button type="button" variant="outline" disabled={busy} onClick={() => { setErr(""); setStep("edit"); }} className="rounded-lg"><Pencil className="size-4" aria-hidden="true" />No, edit my details</Button>
          </div>
        </div>
      </div>
    );
  }
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  return (
    <form onSubmit={(e: FormEvent) => { e.preventDefault(); void send(f.name, f.phone, f.message); }} noValidate className="rise-in overflow-hidden rounded-card border border-amber/60 bg-card">
      <div className="flex h-1" aria-hidden="true"><span className="flex-1 bg-[#8CC3A4]" /><span className="flex-1 bg-amber" /><span className="flex-1 bg-[#E2866A]" /></div>
      <div className="p-5">
        <h2 className="text-xl">Your details</h2>
        <p className="mt-1 text-sm text-muted-foreground">We will reply to <span className="break-all text-foreground">{p.email}</span>.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div><label htmlFor="st-name" className="text-sm font-medium">Name</label><input id="st-name" autoComplete="name" className={field} value={f.name} onChange={set("name")} /></div>
          <div><label htmlFor="st-ph" className="text-sm font-medium">Phone <span className="font-normal text-night-meta">(optional)</span></label><input id="st-ph" type="tel" autoComplete="tel" className={field} value={f.phone} onChange={set("phone")} /></div>
        </div>
        <div className="mt-3"><label htmlFor="st-msg" className="text-sm font-medium">Short message <span className="font-normal text-night-meta">(optional)</span></label><textarea id="st-msg" rows={3} maxLength={500} className={field} value={f.message} onChange={set("message")} /></div>
        {err && <p role="alert" className="mt-3 text-sm text-destructive">{err}</p>}
        <div className="mt-4 flex flex-wrap gap-3">
          <Button type="submit" disabled={busy} className="btn-shine rounded-lg font-semibold"><Send className="size-4" aria-hidden="true" />{busy ? "Sending…" : "Send to our team"}</Button>
          <Button type="button" variant="ghost" disabled={busy} onClick={() => { setErr(""); setStep("confirm"); }} className="rounded-lg">Back</Button>
        </div>
      </div>
    </form>
  );
}
