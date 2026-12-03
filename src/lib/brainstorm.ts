import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL, supabase, type Plan } from "@/lib/supabase";

const ENDPOINT = `${SUPABASE_URL}/functions/v1/brainstorm`;
export const ANON_LIMIT = 5;
export const MAX_FILES = 4;
export const MAX_FILE_BYTES = 8 * 1024 * 1024;
export const ACCEPT =
  "image/png,image/jpeg,image/webp,image/gif,.pdf,.txt,.md,.csv,.json,.xml,.yaml,.yml,.html,.css,.js,.jsx,.ts,.tsx,.py,.java,.c,.cpp,.cs,.go,.rs,.php,.rb,.swift,.kt,.sql,.sh,.toml,.ini,.log";

export type ChatMsg = { id: string; role: "user" | "assistant"; content: string; files?: string[] };

export function anonToken(): string {
  try {
    let t = localStorage.getItem("zl-anon");
    if (!t || t.length < 16) {
      t = Array.from(crypto.getRandomValues(new Uint8Array(16))).map((b) => b.toString(16).padStart(2, "0")).join("");
      localStorage.setItem("zl-anon", t);
    }
    return t;
  } catch {
    return (globalThis as { __zlAnon?: string }).__zlAnon ??= crypto.randomUUID().replace(/-/g, "");
  }
}

async function authHeaders(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  return { apikey: SUPABASE_PUBLISHABLE_KEY, Authorization: `Bearer ${data.session?.access_token ?? SUPABASE_PUBLISHABLE_KEY}` };
}

export type StreamEvent =
  | { type: "session"; session_id: string }
  | { type: "text"; delta: string }
  | { type: "plan"; plan: Plan }
  | { type: "status"; text: string }
  | { type: "contact" }
  | { type: "choices"; question: string; options: string[]; multi: boolean }
  | { type: "review" }
  | { type: "service"; slug: string; name: string; tagline: string }
  | { type: "done" }
  | { type: "error"; message: string };

export class ChatError extends Error {
  constructor(message: string, public code?: "signin_required" | "limit" | "other") { super(message); }
}

export async function streamChat(opts: { message: string; files: File[]; sessionId: string | null; signal: AbortSignal; onEvent: (e: StreamEvent) => void }) {
  const form = new FormData();
  form.set("message", opts.message);
  form.set("anon_token", anonToken());
  if (opts.sessionId) form.set("session_id", opts.sessionId);
  for (const f of opts.files) form.append("files", f);
  const res = await fetch(ENDPOINT, { method: "POST", headers: await authHeaders(), body: form, signal: opts.signal });
  const ct = res.headers.get("content-type") ?? "";
  if (!res.ok || !ct.includes("text/event-stream")) {
    const j = (await res.json().catch(() => ({}))) as { error?: string };
    if (res.status === 401 && j.error === "signin_required") throw new ChatError("Please sign in to keep going.", "signin_required");
    throw new ChatError(j.error ?? "Something went wrong. Please try again.", res.status === 429 || res.status === 503 ? "limit" : "other");
  }
  const reader = res.body!.getReader();
  const dec = new TextDecoder();
  let buf = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += dec.decode(value, { stream: true });
    let i: number;
    while ((i = buf.indexOf("\n\n")) >= 0) {
      const block = buf.slice(0, i);
      buf = buf.slice(i + 2);
      const ev = /^event: (.+)$/m.exec(block)?.[1];
      const data = /^data: (.+)$/m.exec(block)?.[1];
      if (!ev || data === undefined) continue;
      let d: Record<string, unknown> = {};
      try { d = JSON.parse(data); } catch { continue; }
      if (ev === "session") opts.onEvent({ type: "session", session_id: String(d['session_id']) });
      else if (ev === "text") opts.onEvent({ type: "text", delta: String(d['delta'] ?? "") });
      else if (ev === "plan") opts.onEvent({ type: "plan", plan: d as Plan });
      else if (ev === "status") opts.onEvent({ type: "status", text: String(d['text'] ?? "") });
      else if (ev === "contact") opts.onEvent({ type: "contact" });
      else if (ev === "review") opts.onEvent({ type: "review" });
      else if (ev === "choices") opts.onEvent({ type: "choices", question: String(d['question'] ?? ""), options: Array.isArray(d['options']) ? d['options'].map(String) : [], multi: d['multi'] === true });
      else if (ev === "service") opts.onEvent({ type: "service", slug: String(d['slug'] ?? ""), name: String(d['name'] ?? ""), tagline: String(d['tagline'] ?? "") });
      else if (ev === "done") opts.onEvent({ type: "done" });
      else if (ev === "error") opts.onEvent({ type: "error", message: String(d['message'] ?? "Something went wrong.") });
    }
  }
}

async function postJson(body: Record<string, unknown>) {
  const res = await fetch(ENDPOINT, { method: "POST", headers: { ...(await authHeaders()), "Content-Type": "application/json" }, body: JSON.stringify({ ...body, anon_token: anonToken() }) });
  const j = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !j.ok) throw new Error(j.error ?? "Something went wrong.");
}

export const claimAnonChats = () => postJson({ action: "claim" });
export const submitBrainstormLead = (b: { session_id: string; name: string; email: string; company: string; phone: string; preferred_times: string; message?: string }) =>
  postJson({ action: "submit", ...b });

export function planToMarkdown(p: Plan): string {
  const l = (t: string, a?: string[]) => (a && a.length ? `\n## ${t}\n${a.map((x) => `- ${x}`).join("\n")}\n` : "");
  return [
    `# ${p.title ?? "Project plan"}`,
    p.summary ?? "",
    p.audience ? `\n**Audience:** ${p.audience}` : "",
    l("Goals", p.goals),
    l("Features", p.features?.map((f) => `${f.name}${f.priority ? ` (${f.priority})` : ""}${f.note ? `: ${f.note}` : ""}`)),
    ...(p.phases ?? []).map((ph) => l(`Phase: ${ph.name}`, ph.items)),
    l("Integrations", p.integrations),
    l("Risks", p.risks),
    l("Open questions", p.questions),
    "\n_Drafted with Zel at Zelvan Labs. Scope, timeline and quote are confirmed by the team._",
  ].join("\n");
}

export type BlueprintNode = { id: string; label: string; kind: "channel" | "ai" | "tool" | "memory" | "data" | "human"; detail?: string };
export type Blueprint = {
  headline: string; nodes: BlueprintNode[]; edges: { from: string; to: string; label?: string }[];
  memory: { short_term?: string; long_term?: string; privacy?: string; retention?: string };
  journey: string[]; phases: { name: string; items: string[] }[]; needs: string[]; assumptions: string[];
};

export async function buildBlueprint(sessionId: string, refresh = false): Promise<Blueprint> {
  const res = await fetch(ENDPOINT, { method: "POST", headers: { ...(await authHeaders()), "Content-Type": "application/json" }, body: JSON.stringify({ action: "blueprint", session_id: sessionId, refresh, anon_token: anonToken() }) });
  const j = (await res.json().catch(() => ({}))) as { blueprint?: Blueprint; error?: string };
  if (!res.ok || !j.blueprint) throw new Error(j.error ?? "Could not build the blueprint right now.");
  return j.blueprint;
}
