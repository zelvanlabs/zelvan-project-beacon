import { useMemo, useState, type ReactNode } from "react";
import type { Blueprint, BlueprintNode } from "@/lib/brainstorm";

const COLS: Record<BlueprintNode["kind"], number> = { channel: 0, ai: 1, tool: 2, data: 3, memory: 3, human: 4 };
const KIND_LABEL: Record<BlueprintNode["kind"], string> = { channel: "Where people reach it", ai: "The assistant", tool: "Tools and steps", data: "Information it uses", memory: "Memory", human: "Your team" };
const W = 172, H = 60, GX = 78, GY = 26, PAD = 24;

function wrap(label: string) {
  const words = label.split(" "); const lines: string[] = []; let cur = "";
  for (const w of words) { if ((cur + " " + w).trim().length > 19 && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }
  if (cur) lines.push(cur);
  return lines.slice(0, 2);
}

export function BlueprintDiagram({ bp }: { bp: Blueprint }) {
  const [sel, setSel] = useState<string | null>(null);
  const g = useMemo(() => {
    const used = [...new Set(bp.nodes.map((n) => COLS[n.kind]))].sort((a, b) => a - b);
    const colOf = (n: BlueprintNode) => used.indexOf(COLS[n.kind]);
    const byCol = used.map((_, c) => bp.nodes.filter((n) => colOf(n) === c));
    const rows = Math.max(...byCol.map((c) => c.length));
    const height = PAD * 2 + rows * H + (rows - 1) * GY;
    const width = PAD * 2 + used.length * W + (used.length - 1) * GX;
    const pos = new Map<string, { x: number; y: number; col: number }>();
    byCol.forEach((nodes, c) => {
      const colH = nodes.length * H + (nodes.length - 1) * GY;
      nodes.forEach((n, i) => pos.set(n.id, { x: PAD + c * (W + GX), y: (height - colH) / 2 + i * (H + GY), col: c }));
    });
    return { pos, width, height, used };
  }, [bp]);

  const selected = bp.nodes.find((n) => n.id === sel);
  const kinds = [...new Set(bp.nodes.map((n) => n.kind))];
  return (
    <div>
      <div className="overflow-x-auto rounded-card border border-border bg-card/60 p-2" role="group" aria-label="Diagram, scrolls sideways on small screens" tabIndex={0}>
        <svg viewBox={`0 0 ${g.width} ${g.height}`} style={{ minWidth: Math.min(g.width, 900) }} className="h-auto w-full" role="img" aria-label="Diagram of how the system will work">
          <defs>
            <marker id="bp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--amber)" /></marker>
            <linearGradient id="bp-ai" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--amber)" /><stop offset="1" stopColor="var(--coral, var(--amber))" /></linearGradient>
          </defs>
          {bp.edges.map((e, i) => {
            const a = g.pos.get(e.from), b = g.pos.get(e.to); if (!a || !b) return null;
            let d: string; let lx: number; let ly: number;
            if (b.col > a.col) { const x1 = a.x + W, y1 = a.y + H / 2, x2 = b.x, y2 = b.y + H / 2, dx = (x2 - x1) / 2; d = `M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`; lx = (x1 + x2) / 2; ly = (y1 + y2) / 2; }
            else if (b.col < a.col) { const x1 = a.x, y1 = a.y + 8, x2 = b.x + W, y2 = b.y + 8, dx = (x1 - x2) / 2; d = `M${x1} ${y1} C${x1 - dx} ${y1 - 34}, ${x2 + dx} ${y2 - 34}, ${x2} ${y2}`; lx = (x1 + x2) / 2; ly = Math.min(y1, y2) - 18; }
            else { const x = a.x + W / 2, down = b.y > a.y, y1 = down ? a.y + H : a.y, y2 = down ? b.y : b.y + H; d = `M${x} ${y1} L${x} ${y2}`; lx = x + 6; ly = (y1 + y2) / 2; }
            return (
              <g key={i}>
                <path d={d} fill="none" stroke="var(--amber)" strokeOpacity="0.85" strokeWidth="1.8" strokeDasharray="6 6" className="bp-flow" markerEnd="url(#bp-arrow)" />
                {e.label && (<g><rect x={lx - e.label.length * 3.4 - 5} y={ly - 9} width={e.label.length * 6.8 + 10} height="16" rx="8" fill="#06222A" stroke="rgba(255,255,255,0.15)" /><text x={lx} y={ly + 3} textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.85)">{e.label}</text></g>)}
              </g>
            );
          })}
          {bp.nodes.map((n) => {
            const p = g.pos.get(n.id)!; const lines = wrap(n.label); const on = sel === n.id;
            const isAi = n.kind === "ai", isMem = n.kind === "memory", isHuman = n.kind === "human";
            return (
              <g key={n.id} transform={`translate(${p.x} ${p.y})`} onClick={() => setSel(on ? null : n.id)} className="cursor-pointer bp-node" tabIndex={0} role="button" aria-label={`${n.label}. ${n.detail ?? ""}`} onKeyDown={(ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); setSel(on ? null : n.id); } }}>
                <title>{n.detail ?? n.label}</title>
                <rect width={W} height={H} rx="12" fill={isAi ? "url(#bp-ai)" : "rgba(255,255,255,0.07)"} stroke={isMem ? "var(--amber)" : isHuman ? "#ff8a7a" : on ? "var(--amber)" : "rgba(255,255,255,0.22)"} strokeWidth={on || isMem ? 2 : 1.2} strokeDasharray={isMem ? "5 4" : undefined} />
                {lines.map((t, i) => <text key={i} x={W / 2} y={(lines.length === 1 ? H / 2 + 4 : H / 2 - 4 + i * 16)} textAnchor="middle" fontSize="14" fontWeight="600" fill={isAi ? "#06222A" : "#fff"}>{t}</text>)}
                {isMem && <text x={W - 4} y="-6" textAnchor="end" fontSize="10" fill="var(--amber)" fontWeight="700" letterSpacing="0.5">MEMORY</text>}
              </g>
            );
          })}
        </svg>
      </div>
      <p className="mt-2 text-sm text-night-meta md:hidden">Swipe sideways to see the whole diagram.</p>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-night-meta">{kinds.map((k) => <li key={k}>{KIND_LABEL[k]}</li>)}</ul>
      <p className="mt-2 min-h-6 text-sm text-muted-foreground" aria-live="polite">{selected ? <><strong className="text-foreground">{selected.label}:</strong> {selected.detail}</> : "Tap any box to see what it does."}</p>
    </div>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return <div className="rounded-card border border-border bg-card p-5"><h3 className="text-lg">{title}</h3><div className="mt-2 text-[0.97rem] leading-relaxed text-muted-foreground">{children}</div></div>;
}

export function BlueprintReport({ bp, title, actions }: { bp: Blueprint; title?: string | undefined; actions?: ReactNode }) {
  const m = bp.memory;
  const mem: [string, string | undefined][] = [["Remembered during a conversation", m.short_term], ["Remembered between visits", m.long_term], ["Privacy", m.privacy], ["How long it is kept (to confirm)", m.retention]];
  return (
    <div className="space-y-10">
      <header>
        <p className="text-[1.05rem] font-semibold text-amber">Your build blueprint</p>
        <h1 className="mt-2 text-3xl md:text-5xl">{title || "What we would build"}</h1>
        {bp.headline && <p className="mt-3 max-w-[62ch] text-lg text-muted-foreground">{bp.headline}</p>}
      </header>
      <section aria-labelledby="bp-d"><h2 id="bp-d" className="mb-4 text-2xl">How it fits together</h2><BlueprintDiagram bp={bp} /></section>
      {bp.journey.length > 0 && (
        <section aria-labelledby="bp-j"><h2 id="bp-j" className="mb-4 text-2xl">What your customer experiences</h2>
          <ol className="grid gap-3 md:grid-cols-2">{bp.journey.map((s, i) => <li key={i} className="flex gap-3 rounded-card border border-border bg-card p-4"><span className="grid size-7 shrink-0 place-items-center rounded-full border border-amber/60 text-sm font-bold text-amber">{i + 1}</span><span className="text-muted-foreground">{s}</span></li>)}</ol>
        </section>
      )}
      {mem.some(([, v]) => v) && (
        <section aria-labelledby="bp-m"><h2 id="bp-m" className="mb-4 text-2xl">Memory and privacy</h2>
          <div className="grid gap-4 md:grid-cols-2">{mem.filter(([, v]) => v).map(([t, v]) => <Card key={t} title={t}>{v}</Card>)}</div>
        </section>
      )}
      {bp.phases.length > 0 && (
        <section aria-labelledby="bp-p"><h2 id="bp-p" className="mb-4 text-2xl">Suggested build phases</h2>
          <div className="grid gap-4 md:grid-cols-3">{bp.phases.map((p) => <Card key={p.name} title={p.name}><ul className="list-disc space-y-1 pl-5">{p.items.map((x) => <li key={x}>{x}</li>)}</ul></Card>)}</div>
        </section>
      )}
      {(bp.needs.length > 0 || bp.assumptions.length > 0) && (
        <section className="grid gap-4 md:grid-cols-2">
          {bp.needs.length > 0 && <Card title="What we would need from you"><ul className="list-disc space-y-1 pl-5">{bp.needs.map((x) => <li key={x}>{x}</li>)}</ul></Card>}
          {bp.assumptions.length > 0 && <Card title="Assumptions to confirm on the call"><ul className="list-disc space-y-1 pl-5">{bp.assumptions.map((x) => <li key={x}>{x}</li>)}</ul></Card>}
        </section>
      )}
      <p className="text-sm text-night-meta">This is a design sketch generated from your conversation. It is not a quote or a promise. Our team confirms scope, timeline and price in writing.</p>
      {actions}
    </div>
  );
}
