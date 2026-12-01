import { useCallback, useEffect, useRef, useState, type CSSProperties, type DragEvent, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { History, LogOut, Paperclip, Plus, Send, X } from "lucide-react";
import { toast } from "sonner";
import { PageShell } from "@/components/site/PageShell";
import { PlanPanel, hasPlan } from "@/components/brainstorm/PlanPanel";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/lib/markdown";
import { supabase, type Plan } from "@/lib/supabase";
import { ACCEPT, ANON_LIMIT, ChatError, MAX_FILES, MAX_FILE_BYTES, buildBlueprint, claimAnonChats, streamChat, submitBrainstormLead, type Blueprint, type ChatMsg } from "@/lib/brainstorm";
import { BlueprintReport } from "@/components/brainstorm/BlueprintDiagram";

const GREETING: ChatMsg = {
  id: "greeting",
  role: "assistant",
  content: "Hi, I'm Zel, an AI assistant from Zelvan Labs. Tell me what you'd like to build, or what problem you're trying to solve. You can also share files, screenshots or links, and I'll read them.",
};
const STORE = "zl-brainstorm-chat";
const uid = () => crypto.randomUUID();

type Saved = { sessionId: string | null; messages: ChatMsg[]; plan: Plan | null; userCount: number; sent: boolean };
type ChatRow = { id: string; title: string; updated_at: string };

export function BrainstormChat({ embedded = false }: { embedded?: boolean }) {
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([GREETING]);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [userCount, setUserCount] = useState(0);
  const [input, setInput] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [gate, setGate] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [sent, setSent] = useState(false);
  const [tab, setTab] = useState<"chat" | "plan">("chat");
  const [history, setHistory] = useState<ChatRow[] | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [drag, setDrag] = useState(false);
  const [stage, setStage] = useState<"chat" | "building" | "report">("chat");
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [choices, setChoices] = useState<{ question: string; options: string[]; multi: boolean } | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [review, setReview] = useState(false);
  const [cards, setCards] = useState<{ slug: string; name: string; tagline: string }[]>([]);
  const abort = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  // restore an in-progress chat (anonymous chats live in this browser tab only)
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORE);
      if (raw) {
        const s = JSON.parse(raw) as Saved;
        setSessionId(s.sessionId); setMessages(s.messages.length ? s.messages : [GREETING]); setPlan(s.plan); setUserCount(s.userCount); setSent(s.sent);
      }
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    try { sessionStorage.setItem(STORE, JSON.stringify({ sessionId, messages: messages.filter((m) => m.id !== "greeting"), plan, userCount, sent } satisfies Saved)); } catch { /* ignore */ }
  }, [sessionId, messages, plan, userCount, sent]);

  const loadHistory = useCallback(async () => {
    const { data } = await supabase.from("brainstorm_sessions").select("id,title,updated_at").order("updated_at", { ascending: false }).limit(30);
    setHistory((data ?? []) as ChatRow[]);
  }, []);

  // auth
  useEffect(() => {
    const apply = (u: { id: string; email?: string } | null | undefined) => setUser(u ? { id: u.id, email: u.email ?? "" } : null);
    void supabase.auth.getSession().then(({ data }) => { apply(data.session?.user); setAuthReady(true); });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      apply(session?.user);
      if (event === "SIGNED_IN") {
        setTimeout(() => {
          void claimAnonChats().catch(() => undefined).then(() => { setGate(false); void loadHistory(); });
        }, 0);
      }
    });
    return () => sub.subscription.unsubscribe();
  }, [loadHistory]);

  useEffect(() => { if (user) void loadHistory(); }, [user, loadHistory]);
  useEffect(() => { const el = log.current; if (el) el.scrollTop = el.scrollHeight; }, [messages, busy, showContact, gate]);
  useEffect(() => () => abort.current?.abort(), []);

  function addFiles(list: FileList | File[]) {
    const next = [...files];
    for (const f of Array.from(list)) {
      if (f.size > MAX_FILE_BYTES) { toast.error(`${f.name} is over 8 MB.`); continue; }
      if (next.length >= MAX_FILES) { toast.error(`You can attach up to ${MAX_FILES} files per message.`); break; }
      next.push(f);
    }
    setFiles(next);
  }
  const onDrop = (e: DragEvent) => { e.preventDefault(); setDrag(false); if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files); };

  async function send(e?: FormEvent, override?: string) {
    e?.preventDefault();
    const text = (override ?? input).trim();
    if ((!text && files.length === 0) || busy) return;
    if (!user && userCount >= ANON_LIMIT) { setGate(true); return; }
    const sending = files;
    const mine: ChatMsg = { id: uid(), role: "user", content: text || "(attachment)", files: sending.map((f) => f.name) };
    const replyId = uid();
    setMessages((m) => [...m, mine, { id: replyId, role: "assistant", content: "" }]);
    setInput(""); setFiles([]); setBusy(true); setStatus(""); setChoices(null); setPicked([]); setReview(false);
    abort.current = new AbortController();
    let failed = false;
    try {
      await streamChat({
        message: text, files: sending, sessionId, signal: abort.current.signal,
        onEvent: (ev) => {
          if (ev.type === "session") setSessionId(ev.session_id);
          else if (ev.type === "text") { setStatus(""); setMessages((m) => m.map((x) => (x.id === replyId ? { ...x, content: x.content + ev.delta } : x))); }
          else if (ev.type === "plan") { setPlan(ev.plan); }
          else if (ev.type === "status") setStatus(ev.text);
          else if (ev.type === "contact") setShowContact(true);
          else if (ev.type === "choices") setChoices({ question: ev.question, options: ev.options, multi: ev.multi });
          else if (ev.type === "review") setReview(true);
          else if (ev.type === "service") setCards((cs) => (cs.some((c) => c.slug === ev.slug) ? cs : [...cs, { slug: ev.slug, name: ev.name, tagline: ev.tagline }]));
          else if (ev.type === "error") { failed = true; setMessages((m) => m.map((x) => (x.id === replyId ? { ...x, content: ev.message } : x))); }
        },
      });
      if (!failed) setUserCount((c) => c + 1);
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      const ce = err instanceof ChatError ? err : null;
      setMessages((m) => m.filter((x) => x.id !== replyId && x.id !== mine.id));
      setInput(text); setFiles(sending);
      if (ce?.code === "signin_required") setGate(true);
      else toast.error(ce?.message ?? "Something went wrong. Please try again.");
    } finally {
      setBusy(false); setStatus("");
    }
  }

  async function signIn() {
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/app/zel` } });
    if (error) toast.error(error.message.includes("provider") ? "Google sign-in is not switched on yet. Please use the contact form for now." : error.message);
  }

  function newChat() {
    abort.current?.abort();
    setStage("chat"); setBlueprint(null); setChoices(null); setReview(false); setMessages([GREETING]); setCards([]); setPlan(null); setSessionId(null); setUserCount(0); setSent(false); setShowContact(false); setGate(false); setFiles([]); setInput(""); setBusy(false); setShowHistory(false);
  }

  async function openChat(id: string) {
    const [{ data: ms }, { data: s }] = await Promise.all([
      supabase.from("brainstorm_messages").select("id,role,content,attachments").eq("session_id", id).order("created_at", { ascending: true }),
      supabase.from("brainstorm_sessions").select("plan,status,user_message_count").eq("id", id).maybeSingle(),
    ]);
    setMessages([GREETING, ...((ms ?? []) as { id: string; role: "user" | "assistant"; content: string; attachments: { name: string }[] }[]).map((m) => ({ id: m.id, role: m.role, content: m.content, files: m.attachments?.map((a) => a.name) }))]);
    setChoices(null); setReview(false); setPlan((s?.plan as Plan) ?? null); setSessionId(id); setUserCount(s?.user_message_count ?? 0); setSent(s?.status === "submitted"); setShowContact(false); setShowHistory(false);
  }

  async function startBlueprint() {
    if (!sessionId || stage === "building") return;
    setStage("building");
    const t0 = Date.now();
    try {
      const bp = await buildBlueprint(sessionId, true);
      await new Promise((r) => setTimeout(r, Math.max(0, 6500 - (Date.now() - t0))));
      setBlueprint(bp); setStage("report"); window.scrollTo({ top: 0 });
    } catch (e) {
      setStage("chat"); toast.error(e instanceof Error ? e.message : "Could not build the blueprint right now.");
    }
  }

  const canSend = !busy && (input.trim().length > 0 || files.length > 0);
  const left = Math.max(0, ANON_LIMIT - userCount);

  const chatSection = (
      <section aria-labelledby="bs-h" className={embedded ? "px-5 py-6 md:px-8" : "mx-auto max-w-7xl px-5 pb-16 pt-10 md:px-8 md:pt-14"}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[1.05rem] font-semibold text-amber">{embedded ? "Your agent" : "Brainstorm with Zel"}</p>
            <h1 id="bs-h" className="mt-2 text-3xl md:text-5xl">{embedded ? "Talk it through with Zel." : "Think it through, then hand it to us."}</h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {authReady && user && (
              <>
                <Button type="button" variant="outline" className="rounded-lg" onClick={() => { setShowHistory((s) => !s); void loadHistory(); }} aria-expanded={showHistory}><History className="size-4" aria-hidden="true" />Your chats</Button>
                <Button type="button" variant="outline" className="rounded-lg" onClick={() => void supabase.auth.signOut()} title={user.email}><LogOut className="size-4" aria-hidden="true" />Sign out</Button>
              </>
            )}
            <Button type="button" variant="outline" className="rounded-lg" onClick={newChat}><Plus className="size-4" aria-hidden="true" />New chat</Button>
          </div>
        </div>

        {showHistory && (
          <div className="mt-4 rounded-card border border-border bg-card p-4 backdrop-blur-md">
            <h2 className="text-lg">Your saved chats</h2>
            {history === null ? <p className="mt-2 text-muted-foreground">Loading...</p> : history.length === 0 ? <p className="mt-2 text-muted-foreground">No saved chats yet.</p> : (
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {history.map((h) => (
                  <li key={h.id}><button type="button" onClick={() => void openChat(h.id)} className="w-full rounded-lg border border-border px-4 py-3 text-left hover:border-amber">
                    <span className="block truncate font-medium">{h.title}</span><span className="text-sm text-night-meta">{new Date(h.updated_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </button></li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div role="tablist" aria-label="View" className="mt-6 flex gap-2 lg:hidden">
          {(["chat", "plan"] as const).map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} type="button" onClick={() => setTab(t)} className={"rounded-lg border px-4 py-2 text-sm " + (tab === t ? "border-amber text-amber" : "border-border text-muted-foreground")}>
              {t === "chat" ? "Chat" : hasPlan(plan) ? "Plan" : "Plan (empty)"}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className={"lg:col-span-7 " + (tab === "chat" ? "" : "hidden lg:block")}>
            <div
              onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={onDrop}
              className={"relative flex h-[34rem] flex-col rounded-chat border bg-chat shadow-chat backdrop-blur-md transition-colors md:h-[38rem] " + (drag ? "border-amber" : "border-border")}
            >
              <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
                <p className="font-bold">Zel <span className="font-normal text-muted-foreground">· AI assistant</span></p>
                {!user && authReady && !gate && <span className="text-sm text-muted-foreground">{left} free {left === 1 ? "message" : "messages"} left</span>}
              </header>
              <div ref={log} role="log" aria-live="polite" aria-relevant="additions" className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
                {messages.map((m) => (
                  <div key={m.id} className={m.role === "user" ? "flex flex-col items-end" : "flex flex-col items-start"}>
                    <div className={"msg-in max-w-[88%] rounded-bubble px-4 py-3 text-[0.98rem] leading-relaxed " + (m.role === "user" ? "bg-amber text-primary-foreground" : "border border-border bg-bubble/60 text-foreground")}>
                      <span className="sr-only">{m.role === "user" ? "You: " : "Zel: "}</span>
                      {m.role === "assistant" ? (m.content ? <Markdown source={m.content} className="space-y-3 text-[0.98rem] leading-relaxed text-foreground" /> : <TypingDots />) : <span className="whitespace-pre-wrap">{m.content}</span>}
                    </div>
                    {m.files && m.files.length > 0 && <p className="mt-1 text-xs text-night-meta">Attached: {m.files.join(", ")}</p>}
                  </div>
                ))}
                {status && <p className="text-sm text-night-meta">{status}</p>}
                {cards.map((s) => (
                  <Link key={s.slug} to={user ? "/app/services" : "/register"} hash={s.slug} className="rise-in block rounded-card border border-amber/50 bg-card p-4 hover:border-amber">
                    <span className="text-xs font-semibold uppercase tracking-wide text-amber">Suggested service</span>
                    <span className="mt-1 block text-lg font-semibold">{s.name}</span>
                    <span className="block text-sm text-muted-foreground">{s.tagline}</span>
                    <span className="mt-2 block text-sm text-amber">{user ? "View and request it" : "Create a free account to request it"}</span>
                  </Link>
                ))}
                {choices && !busy && (
                  <div className="rise-in rounded-card border border-amber/50 bg-card p-4">
                    <p className="font-semibold">{choices.question}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {choices.options.map((o) => {
                        const on = picked.includes(o);
                        return (
                          <button key={o} type="button" aria-pressed={choices.multi ? on : undefined}
                            onClick={() => (choices.multi ? setPicked((p) => (on ? p.filter((x) => x !== o) : [...p, o])) : void send(undefined, o))}
                            className={"rounded-full border px-4 py-2 text-sm transition-colors hover:border-amber hover:text-amber " + (on ? "border-amber bg-amber/15 text-amber" : "border-border-hi text-foreground")}>{o}</button>
                        );
                      })}
                    </div>
                    {choices.multi && <Button type="button" size="sm" disabled={picked.length === 0} onClick={() => void send(undefined, picked.join(", "))} className="mt-3 rounded-lg font-semibold">Send my answers</Button>}
                    <p className="mt-3 text-xs text-night-meta">Or type your own answer below.</p>
                  </div>
                )}
                {review && !sent && !busy && (
                  <div className="rise-in rounded-card border border-amber/60 bg-card p-4">
                    <p className="font-semibold">Your plan is ready to check</p>
                    <p className="mt-1 text-sm text-muted-foreground">Look at it on the right. If it matches your idea, Zel will turn it into a blueprint with a diagram.</p>
                    <Button type="button" onClick={() => void startBlueprint()} className="btn-shine mt-3 rounded-lg font-semibold">Looks right, build my blueprint</Button>
                  </div>
                )}
                {showContact && !sent && sessionId && (
                  <ContactCard sessionId={sessionId} email={user?.email ?? ""} onDone={() => { setSent(true); setShowContact(false); setMessages((m) => [...m, { id: uid(), role: "assistant", content: "Thank you. Your plan and details are with our team, and a person will reply within one business day." }]); }} />
                )}
                {sent && <p className="rounded-lg border border-border-hi px-4 py-3 text-sm text-foreground">Sent to our team. A person will reply within one business day.</p>}
                {gate && !user && (
                  <div className="rise-in rounded-card border border-amber/60 bg-card p-5">
                    <h2 className="text-xl">Sign in to keep going</h2>
                    <p className="mt-2 text-muted-foreground">Create your free account with Google to continue, save this chat and plan, and pick it up later from any device.</p>
                    <Button type="button" onClick={() => void signIn()} className="mt-4 rounded-lg font-semibold">Continue with Google</Button>
                    <p className="mt-3 text-sm text-night-meta">Prefer not to sign in? <a href="/contact" className="text-amber underline underline-offset-4">Use the short form</a> instead.</p>
                  </div>
                )}
              </div>

              {files.length > 0 && (
                <ul className="flex flex-wrap gap-2 border-t border-border px-5 pt-3" aria-label="Attached files">
                  {files.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 rounded-lg border border-border-hi px-2.5 py-1 text-sm">
                      <span className="max-w-[12rem] truncate">{f.name}</span>
                      <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))} className="text-night-meta hover:text-amber"><X className="size-3.5" /></button>
                    </li>
                  ))}
                </ul>
              )}
              <form onSubmit={(e) => void send(e)} className="flex items-end gap-2 border-t border-border p-4">
                <input ref={fileInput} type="file" multiple accept={ACCEPT} className="sr-only" tabIndex={-1} onChange={(e) => { if (e.target.files) addFiles(e.target.files); e.target.value = ""; }} />
                <button type="button" onClick={() => fileInput.current?.click()} aria-label="Attach files" title="Attach images, PDFs, text or code" className="grid size-11 shrink-0 place-items-center rounded-lg border border-border-hi text-foreground hover:border-amber hover:text-amber"><Paperclip className="size-5" /></button>
                <label htmlFor="bs-input" className="sr-only">Message Zel</label>
                <textarea
                  id="bs-input" rows={1} value={input} onChange={(e) => setInput(e.target.value)} disabled={gate && !user}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(); } }}
                  onPaste={(e) => { const f = Array.from(e.clipboardData.files); if (f.length) { e.preventDefault(); addFiles(f); } }}
                  placeholder="Describe your idea, paste a link, or attach a file"
                  className="max-h-36 min-h-11 flex-1 resize-none rounded-lg border border-input bg-card px-3 py-2.5 text-foreground placeholder:text-night-meta focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-50"
                />
                <Button type="submit" disabled={!canSend || (gate && !user)} aria-label="Send" className="size-11 shrink-0 rounded-lg p-0"><Send className="size-5" /></Button>
              </form>
              {drag && <div className="pointer-events-none absolute inset-0 grid place-items-center rounded-chat bg-background/80 text-lg font-semibold text-amber">Drop files to attach</div>}
            </div>
            <p className="mt-3 text-sm text-night-meta">Zel is an AI assistant and can make mistakes. It will not give prices or promise timelines; our team confirms those on a free call.</p>
          </div>

          <div className={"lg:col-span-5 " + (tab === "plan" ? "" : "hidden lg:block")}>
            <div className="lg:sticky lg:top-6">
              {hasPlan(plan) && sessionId && !sent && (
                <Button type="button" onClick={() => void startBlueprint()} variant={review ? "default" : "outline"} className={"mb-3 w-full rounded-lg font-semibold " + (review ? "btn-shine" : "")}>Looks right? Build my blueprint</Button>
              )}
              <PlanPanel plan={plan} sent={sent} onSend={() => { if (!sessionId) { toast.error("Chat with Zel first, then send your plan."); return; } setShowContact(true); setTab("chat"); }} />
            </div>
          </div>
        </div>
      </section>
  );
  const wrap = embedded ? "px-5 py-8 md:px-8" : "mx-auto max-w-5xl px-5 pb-20 pt-10 md:px-8 md:pt-14";
  const body =
    stage === "building" ? <BuildingScreen /> :
    stage === "report" && blueprint ? (
      <section className={wrap}>
        <BlueprintReport bp={blueprint} title={plan?.title} actions={
          <div className="space-y-4">
            {sent ? (
              <p className="rounded-card border border-border-hi px-5 py-4">Sent to our team. A person will reply within one business day.</p>
            ) : showContact && sessionId ? (
              <ContactCard sessionId={sessionId} email={user?.email ?? ""} onDone={() => { setSent(true); setShowContact(false); }} />
            ) : (
              <div className="flex flex-wrap gap-3">
                <Button type="button" onClick={() => setShowContact(true)} className="btn-shine rounded-lg font-semibold">This is right, send it to our team</Button>
                <Button type="button" variant="outline" onClick={() => setStage("chat")} className="rounded-lg">Change something with Zel</Button>
              </div>
            )}
          </div>
        } />
      </section>
    ) : chatSection;
  return embedded ? body : <PageShell>{body}</PageShell>;
}

function TypingDots() {
  return (
    <span className="flex gap-1 py-1" aria-label="Zel is typing">
      {[0, 1, 2].map((d) => <span key={d} className="typing-dot block size-1.5 rounded-full bg-foreground" style={{ animationDelay: `${d * 150}ms` } as CSSProperties} />)}
    </span>
  );
}

function ContactCard({ sessionId, email, onDone }: { sessionId: string; email: string; onDone: () => void }) {
  const [f, setF] = useState({ name: "", email, company: "", phone: "", times: "" });
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF((x) => ({ ...x, [k]: e.target.value }));
  const field = "mt-1 block w-full rounded-lg border border-input bg-card px-3 py-2 text-foreground placeholder:text-night-meta focus-visible:outline-2 focus-visible:outline-ring";
  async function submit(e: FormEvent) {
    e.preventDefault();
    setErr("");
    if (f.name.trim().length < 2) return setErr("Please tell us your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) return setErr("That email address doesn't look right.");
    setBusy(true);
    try {
      await submitBrainstormLead({ session_id: sessionId, name: f.name.trim(), email: f.email.trim(), company: f.company.trim(), phone: f.phone.trim(), preferred_times: f.times.trim() });
      onDone();
    } catch (x) {
      setErr(x instanceof Error ? x.message : "Something went wrong.");
    } finally { setBusy(false); }
  }
  return (
    <form onSubmit={(e) => void submit(e)} noValidate className="rise-in rounded-card border border-amber/60 bg-card p-5">
      <h2 className="text-xl">Send your plan to our team</h2>
      <p className="mt-1 text-sm text-muted-foreground">We reply within one business day, usually to set up a free scope call.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div><label htmlFor="c-name" className="text-sm font-medium">Name</label><input id="c-name" autoComplete="name" className={field} value={f.name} onChange={set("name")} /></div>
        <div><label htmlFor="c-email" className="text-sm font-medium">Email</label><input id="c-email" type="email" autoComplete="email" className={field} value={f.email} onChange={set("email")} /></div>
        <div><label htmlFor="c-co" className="text-sm font-medium">Company <span className="font-normal text-night-meta">(optional)</span></label><input id="c-co" autoComplete="organization" className={field} value={f.company} onChange={set("company")} /></div>
        <div><label htmlFor="c-ph" className="text-sm font-medium">Phone or WhatsApp <span className="font-normal text-night-meta">(optional)</span></label><input id="c-ph" type="tel" autoComplete="tel" className={field} value={f.phone} onChange={set("phone")} /></div>
      </div>
      <div className="mt-3"><label htmlFor="c-times" className="text-sm font-medium">Best times for a call <span className="font-normal text-night-meta">(optional, with your time zone)</span></label><input id="c-times" className={field} value={f.times} onChange={set("times")} /></div>
      {err && <p role="alert" className="mt-3 text-sm text-destructive">{err}</p>}
      <Button type="submit" disabled={busy} className="mt-4 rounded-lg font-semibold">{busy ? "Sending..." : "Send to our team"}</Button>
    </form>
  );
}

const BUILD_STEPS = ["Reading everything you told Zel", "Turning your thinking into a prototype", "Mapping how people will use it", "Designing what it remembers and what it forgets", "Drawing your diagram"];
function BuildingScreen() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((x) => Math.min(x + 1, BUILD_STEPS.length - 1)), 1400); return () => clearInterval(t); }, []);
  return (
    <section className="relative isolate grid min-h-[70vh] place-items-center overflow-hidden px-5 py-16 text-center" aria-live="polite">
      <div className="glow-pool pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[28rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 opacity-70" aria-hidden="true" />
      {[12, 28, 46, 63, 78, 90].map((l, k) => <span key={k} aria-hidden="true" className="twinkle absolute size-1 rounded-full bg-amber" style={{ left: `${l}%`, top: `${15 + ((k * 37) % 60)}%`, animationDelay: `${k * 0.6}s` }} />)}
      <div>
        <div className="mx-auto grid size-20 place-items-center rounded-full border border-amber/60"><span className="pulse-dot size-4 rounded-full bg-amber" /></div>
        <h1 className="mt-8 text-3xl md:text-4xl">Building your blueprint</h1>
        <p key={i} className="rise-in mt-4 min-h-7 text-lg text-muted-foreground">{BUILD_STEPS[i]}...</p>
        <div className="pre-bar mx-auto mt-8"><span style={{ animationDuration: "7s" }} /></div>
        <p className="mt-6 text-sm text-night-meta">This takes a few seconds. Please stay on this page.</p>
      </div>
    </section>
  );
}
