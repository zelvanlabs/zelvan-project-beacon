import type { Blueprint, BlueprintNode } from "@/lib/brainstorm";

export type Kind = BlueprintNode["kind"];
export type GlyphKey =
  | "ai" | "brain" | "person" | "chat" | "whatsapp" | "phone" | "mail" | "globe" | "calendar" | "bell"
  | "card" | "search" | "contacts" | "database" | "doc" | "chart" | "form" | "cog";

/** Left-to-right column each kind of box lives in. */
export const KIND_COL: Record<Kind, number> = { channel: 0, ai: 1, tool: 2, data: 3, memory: 3, human: 4 };

export const KIND_LABEL: Record<Kind, string> = {
  channel: "Where people reach it",
  ai: "The assistant",
  tool: "Tools and steps",
  data: "Information it uses",
  memory: "Memory",
  human: "Your team",
};

// Order matters: the first match wins. Matched against the box label first, then its detail text.
const RULES: [RegExp, GlyphKey][] = [
  [/whats\s?app/i, "whatsapp"],
  [/\b(phone|voice|call|dial|ivr)\b/i, "phone"],
  [/\b(calendar|book|booking|appointment|schedule|slot|reserv)/i, "calendar"],
  [/\b(remind|notif|alert|follow[- ]?up)/i, "bell"],
  [/\b(e-?mail|inbox|newsletter|smtp)\b/i, "mail"],
  [/\b(pay|payment|invoice|stripe|checkout|billing|quote)/i, "card"],
  [/\b(crm|lead|contact|customer record|pipeline)/i, "contacts"],
  [/\b(report|analytic|dashboard|chart|metric|insight)/i, "chart"],
  [/\b(form|intake|collect|survey|questionnaire)/i, "form"],
  [/\b(faq|hours|knowledge|polic|pdf|document|docs?|content|menu|price list|catalog)/i, "doc"],
  [/\b(search|look ?up|find|retriev)/i, "search"],
  [/\b(sheet|database|records?|storage|store|table)\b/i, "database"],
  [/\b(chat|message|messenger|sms|text|bot|widget)\b/i, "chat"],
  [/\b(web|site|page|browser|online|portal|app)\b/i, "globe"],
];

const KIND_DEFAULT: Record<Kind, GlyphKey> = { ai: "ai", memory: "brain", human: "person", channel: "chat", data: "database", tool: "cog" };

/** Pick the illustrated widget for a box. AI, memory and people always get their own widget. */
export function pickGlyph(n: Pick<BlueprintNode, "kind" | "label" | "detail">): GlyphKey {
  if (n.kind === "ai" || n.kind === "memory" || n.kind === "human") return KIND_DEFAULT[n.kind];
  for (const text of [n.label, n.detail ?? ""]) {
    for (const [re, key] of RULES) if (re.test(text)) return key;
  }
  return KIND_DEFAULT[n.kind];
}

export type BuildStep =
  | { type: "node"; id: string; caption: string }
  | { type: "edge"; index: number; caption: string };

/**
 * The order the diagram is drawn in: each column left to right, and as soon as both ends of an
 * arrow exist, that arrow is drawn. Arrows that point at missing boxes are skipped.
 */
export function buildSteps(bp: Pick<Blueprint, "nodes" | "edges">): BuildStep[] {
  const cols = [...new Set(bp.nodes.map((n) => KIND_COL[n.kind]))].sort((a, b) => a - b);
  const byId = new Map(bp.nodes.map((n) => [n.id, n]));
  const placed = new Set<string>();
  const drawn = new Set<number>();
  const steps: BuildStep[] = [];
  for (const c of cols) {
    for (const n of bp.nodes.filter((x) => KIND_COL[x.kind] === c)) {
      placed.add(n.id);
      steps.push({ type: "node", id: n.id, caption: `Adding ${n.label}` });
    }
    bp.edges.forEach((e, i) => {
      if (drawn.has(i) || !placed.has(e.from) || !placed.has(e.to)) return;
      drawn.add(i);
      steps.push({ type: "edge", index: i, caption: `Connecting ${byId.get(e.from)?.label ?? ""} to ${byId.get(e.to)?.label ?? ""}` });
    });
  }
  return steps;
}

/** Which boxes feed into / are fed by a box, for the detail card. */
export function neighbours(bp: Pick<Blueprint, "nodes" | "edges">, id: string) {
  const byId = new Map(bp.nodes.map((n) => [n.id, n]));
  const from = bp.edges.filter((e) => e.to === id).map((e) => byId.get(e.from)).filter((n): n is BlueprintNode => !!n);
  const to = bp.edges.filter((e) => e.from === id).map((e) => byId.get(e.to)).filter((n): n is BlueprintNode => !!n);
  return { from, to };
}
