import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Download, FastForward, RotateCcw } from "lucide-react";
import type { Blueprint, BlueprintNode } from "@/lib/brainstorm";
import { KIND_COL, KIND_LABEL, buildSteps, neighbours, pickGlyph, type Kind } from "@/lib/blueprint-viz";
import { Glyph, NODE_H as H, NODE_W as W, SHAPES } from "@/components/brainstorm/BlueprintWidgets";

const GX = 70, GY = 26, PAD = 28;
// --verdigris is a dark teal and --coral is not defined, so the diagram uses its own readable colours.
const ACCENTS = ["#7FD6C8", "#F5B54A", "#FF8A7A", "#9DB8FF"];
const TEAL = "#7FD6C8", CORAL = "#FF8A7A";
const KIND_COLOR: Record<Kind, string> = { channel: TEAL, ai: "var(--amber)", tool: "var(--chalk)", data: TEAL, memory: "var(--amber)", human: CORAL };
const NODE_MS = 540, EDGE_MS = 480;

type Pos = { x: number; y: number; col: number };

function wrap(label: string) {
  const words = label.split(" "); const lines: string[] = []; let cur = "";
  for (const w of words) { if ((cur + " " + w).trim().length > 15 && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); }
  if (cur) lines.push(cur);
  if (lines.length > 3) { lines.length = 3; lines[2] = (lines[2] ?? "").replace(/.{0,2}$/, "") + "…"; }
  return lines;
}

function layout(nodes: { id: string; kind: Kind }[]) {
  const used = [...new Set(nodes.map((n) => KIND_COL[n.kind]))].sort((a, b) => a - b);
  const byCol = used.map((c) => nodes.filter((n) => KIND_COL[n.kind] === c));
  const rows = Math.max(1, ...byCol.map((c) => c.length));
  const height = PAD * 2 + rows * H + (rows - 1) * GY;
  const width = PAD * 2 + used.length * W + (used.length - 1) * GX;
  const pos = new Map<string, Pos>();
  byCol.forEach((col, c) => {
    const colH = col.length * H + (col.length - 1) * GY;
    col.forEach((n, i) => pos.set(n.id, { x: PAD + c * (W + GX), y: (height - colH) / 2 + i * (H + GY), col: c }));
  });
  return { pos, width, height };
}

function edgePath(a: Pos, b: Pos) {
  if (b.col > a.col) {
    const x1 = a.x + W, y1 = a.y + H / 2, x2 = b.x, y2 = b.y + H / 2, dx = (x2 - x1) / 2;
    // put the label in the gap just before the target box, where there is always room
    const gapX = x2 - GX / 2; let best = { lx: (x1 + x2) / 2, ly: (y1 + y2) / 2, off: Infinity };
    for (let k = 1; k < 60; k++) {
      const t = k / 60, u = 1 - t;
      const px = u ** 3 * x1 + 3 * u * u * t * (x1 + dx) + 3 * u * t * t * (x2 - dx) + t ** 3 * x2;
      const py = u ** 3 * y1 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y2;
      if (Math.abs(px - gapX) < best.off) best = { lx: px, ly: py, off: Math.abs(px - gapX) };
    }
    return { d: `M${x1} ${y1} C${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`, lx: best.lx, ly: best.ly };
  }
  if (b.col < a.col) {
    const x1 = a.x, y1 = a.y + 14, x2 = b.x + W, y2 = b.y + 14, dx = (x1 - x2) / 2;
    return { d: `M${x1} ${y1} C${x1 - dx} ${y1 - 34}, ${x2 + dx} ${y2 - 34}, ${x2} ${y2}`, lx: (x1 + x2) / 2, ly: Math.min(y1, y2) - 18 };
  }
  const x = a.x + W / 2, down = b.y > a.y, y1 = down ? a.y + H : a.y, y2 = down ? b.y : b.y + H;
  return { d: `M${x} ${y1} L${x} ${y2}`, lx: x + 6, ly: (y1 + y2) / 2 };
}

function usePrefersReduced() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setR(m.matches);
    const f = () => setR(m.matches);
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return r;
}

function Defs() {
  return (
    <defs>
      <marker id="bp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="var(--amber)" /></marker>
      <linearGradient id="bp-ai" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--amber)" /><stop offset="1" stopColor="#FF8A5B" /></linearGradient>
    </defs>
  );
}

/** The little "Zel" pointer that moves around while the diagram is being drawn. */
function Cursor({ x, y, snap }: { x: number; y: number; snap: boolean }) {
  return (
    <g className="bp-cursor" style={{ transform: `translate(${x}px, ${y}px)`, transition: snap ? "none" : "transform 460ms cubic-bezier(.3,.7,.2,1)", pointerEvents: "none" }}>
      <path d="M0 0 L0 17 L4.6 13 L7.5 19.5 L10 18.4 L7.2 12 L13 12 Z" fill="#fff" stroke="#06222A" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="12" y="17" width="34" height="18" rx="9" fill="var(--amber)" />
      <text x="29" y="29.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="#06222A">Zel</text>
    </g>
  );
}

function EdgeView({ d, lx, ly, label, animate, flow, index, dim }: { d: string; lx: number; ly: number; label: string | undefined; animate: boolean; flow: boolean; index: number; dim: boolean }) {
  const [go, setGo] = useState(!animate);
  useEffect(() => { if (!animate) return; const r = requestAnimationFrame(() => requestAnimationFrame(() => setGo(true))); return () => cancelAnimationFrame(r); }, [animate]);
  return (
    <g style={{ opacity: dim ? 0.18 : 1, transition: "opacity 200ms" }}>
      <path d={d} fill="none" stroke="var(--amber)" strokeOpacity={flow ? 0.28 : 0.9} strokeWidth="1.8" pathLength={1} strokeDasharray="1" strokeDashoffset={go ? 0 : 1} style={{ transition: animate ? `stroke-dashoffset ${EDGE_MS - 60}ms ease-out` : "none" }} />
      {flow && <path d={d} fill="none" stroke="var(--amber)" strokeOpacity="0.85" strokeWidth="1.8" strokeDasharray="6 6" className="bp-flow" />}
      <path d={d} fill="none" stroke="transparent" markerEnd="url(#bp-arrow)" style={{ opacity: go ? 1 : 0, transition: animate ? `opacity 120ms ${EDGE_MS - 120}ms` : "none" }} />
      {flow && <circle className="bp-particle" r="3" fill="var(--amber)"><animateMotion dur={`${2.6 + (index % 3) * 0.5}s`} begin={`${(index % 4) * 0.45}s`} repeatCount="indefinite" path={d} /></circle>}
      {label && (
        <g style={{ opacity: go ? 1 : 0, transition: animate ? `opacity 200ms ${EDGE_MS - 100}ms` : "none" }}>
          <rect x={lx - label.length * 3.4 - 5} y={ly - 9} width={label.length * 6.8 + 10} height="16" rx="8" fill="#06222A" stroke="rgba(255,255,255,0.15)" />
          <text x={lx} y={ly + 3} textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.85)">{label}</text>
        </g>
      )}
    </g>
  );
}

function NodeView({ n, p, selected, dim, pop, onSelect }: { n: BlueprintNode; p: Pos; selected: boolean; dim: boolean; pop: boolean; onSelect: () => void }) {
  const shape = SHAPES[n.kind]; const color = KIND_COLOR[n.kind]; const isAi = n.kind === "ai"; const lines = wrap(n.label); const cy = shape.cy;
  const stroke = selected ? "var(--amber)" : n.kind === "human" ? CORAL : n.kind === "memory" ? "var(--amber)" : isAi ? "transparent" : "rgba(255,255,255,0.3)";
  return (
    <g transform={`translate(${p.x} ${p.y})`} style={{ opacity: dim ? 0.3 : 1, transition: "opacity 200ms" }} onClick={onSelect} className="cursor-pointer bp-node" tabIndex={0} role="button" aria-pressed={selected} aria-label={`${n.label}. ${n.detail ?? ""}`} onKeyDown={(ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); onSelect(); } }}>
      <title>{n.detail ?? n.label}</title>
      <g className={pop ? "bp-pop" : undefined}>
        <path className="bp-shape" d={shape.d} fill={isAi ? "url(#bp-ai)" : "rgba(255,255,255,0.07)"} stroke={stroke} strokeWidth={selected ? 2.4 : 1.4} strokeDasharray={n.kind === "memory" ? "5 4" : undefined} strokeLinejoin="round" />
        {shape.lip && <path d={shape.lip} fill="none" stroke={stroke} strokeWidth="1.4" />}
        <circle cx="36" cy={cy} r="21" fill={isAi ? "#06222A" : "rgba(255,255,255,0.08)"} stroke={color} strokeOpacity={isAi ? 0 : 0.5} />
        <Glyph k={pickGlyph(n)} x={23} y={cy - 13} size={26} color={isAi ? "var(--amber)" : color} />
        {lines.map((t, i) => <text key={i} x="65" y={cy - (lines.length - 1) * 8 + 5 + i * 16} fontSize="14" fontWeight="600" fill={isAi ? "#06222A" : "#fff"}>{t}</text>)}
        {pop && <circle className="bp-ping" cx="36" cy={cy} r="21" fill="none" stroke={color} strokeWidth="2" />}
      </g>
    </g>
  );
}

const FALLBACK: Record<string, string> = { "--amber": "#F5A524", "--chalk": "#E8EFEA", "--verdigris": "#4FB3A5", "--coral": "#FF8A7A" };

async function saveImage(svg: SVGSVGElement, w: number, h: number) {
  const cs = getComputedStyle(svg);
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.querySelectorAll(".bp-cursor, .bp-particle, .bp-ping").forEach((e) => e.remove());
  clone.removeAttribute("class"); clone.removeAttribute("style");
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg"); clone.setAttribute("width", String(w * 2)); clone.setAttribute("height", String(h * 2)); clone.setAttribute("font-family", "system-ui, -apple-system, Segoe UI, sans-serif");
  let xml = new XMLSerializer().serializeToString(clone);
  xml = xml.replace(/var\((--[\w-]+)\)/g, (_m, name: string) => cs.getPropertyValue(name).trim() || FALLBACK[name] || "#F5A524");
  xml = xml.replace(/(<svg[^>]*>)/, `$1<rect x="0" y="0" width="${w}" height="${h}" fill="#06222A"/>`);
  const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const img = new Image(); img.src = url; await img.decode();
    const canvas = document.createElement("canvas"); canvas.width = w * 2; canvas.height = h * 2;
    canvas.getContext("2d")?.drawImage(img, 0, 0, w * 2, h * 2);
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/png"));
    if (!blob) return;
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "zelvan-blueprint.png"; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  } finally { URL.revokeObjectURL(url); }
}

export function BlueprintDiagram({ bp, live = false, onBuilt }: { bp: Blueprint; live?: boolean; onBuilt?: () => void }) {
  const reduced = usePrefersReduced();
  const steps = useMemo(() => buildSteps(bp), [bp]);
  const g = useMemo(() => layout(bp.nodes), [bp]);
  const [sel, setSel] = useState<string | null>(null);
  const [i, setI] = useState(live ? 0 : steps.length);   // how many steps are on screen
  const [done, setDone] = useState(!live);
  const [cur, setCur] = useState<{ x: number; y: number; snap: boolean } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const building = !done;

  // the clock: reveal one step at a time
  useEffect(() => {
    if (done) return;
    if (reduced) { setI(steps.length); setDone(true); return; }
    const t = setTimeout(() => {
      if (i >= steps.length) setDone(true); else setI(i + 1);
    }, i === 0 ? 500 : i > steps.length - 1 ? 600 : (steps[i - 1]?.type === "node" ? NODE_MS : EDGE_MS));
    return () => clearTimeout(t);
  }, [i, done, steps, reduced]);

  useEffect(() => { if (done && live) onBuilt?.(); }, [done]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (done) scrollRef.current?.scrollTo({ left: 0, behavior: "smooth" }); }, [done]);

  // the pointer follows the step that is being drawn
  useEffect(() => {
    const step = steps[i - 1];
    if (done || !step) { setCur(null); return; }
    if (step.type === "node") {
      const p = g.pos.get(step.id); if (p) setCur({ x: p.x + W * 0.62, y: p.y + H * 0.6, snap: false });
      return;
    }
    const e = bp.edges[step.index]; const a = e && g.pos.get(e.from); const b = e && g.pos.get(e.to);
    if (!a || !b) return;
    setCur({ x: a.x + W - 4, y: a.y + H / 2 - 2, snap: true });
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setCur({ x: b.x - 2, y: b.y + H / 2 - 2, snap: false })));
    return () => cancelAnimationFrame(r);
  }, [i, done, steps, g, bp.edges]);

  // on a phone the diagram scrolls sideways, so keep the action in view
  useEffect(() => {
    const box = scrollRef.current; const step = steps[i - 1];
    if (!box || done || !step || box.scrollWidth <= box.clientWidth + 2) return;
    const id = step.type === "node" ? step.id : bp.edges[step.index]?.to;
    const p = id ? g.pos.get(id) : undefined; if (!p) return;
    const k = box.scrollWidth / g.width;
    box.scrollTo({ left: Math.max(0, (p.x + W / 2) * k - box.clientWidth / 2), behavior: "smooth" });
  }, [i, done, steps, g, bp.edges]);

  const shownNodes = new Set<string>(); const shownEdges = new Set<number>();
  steps.slice(0, i).forEach((s) => { if (s.type === "node") shownNodes.add(s.id); else shownEdges.add(s.index); });
  const current = steps[i - 1];
  const popId = building && current?.type === "node" ? current.id : null;

  const focus = sel && done ? sel : null;
  const near = focus ? neighbours(bp, focus) : null;
  const linked = new Set<string>(focus ? [focus, ...(near?.from ?? []).map((n) => n.id), ...(near?.to ?? []).map((n) => n.id)] : []);
  const selected = bp.nodes.find((n) => n.id === focus);
  const kinds = [...new Set(bp.nodes.map((n) => n.kind))];

  function replay() { setSel(null); setDone(false); setI(0); }
  function skip() { setI(steps.length); setDone(true); }

  return (
    <div>
      <div ref={scrollRef} className="overflow-x-auto rounded-card border border-border bg-card/60 p-2" role="group" aria-label="Diagram, scrolls sideways on small screens" tabIndex={0}>
        <svg ref={svgRef} viewBox={`0 0 ${g.width} ${g.height}`} style={{ minWidth: Math.min(g.width, 900) }} className="h-auto w-full" role="img" aria-label="Diagram of how the system will work">
          <Defs />
          {bp.edges.map((e, k) => {
            const a = g.pos.get(e.from), b = g.pos.get(e.to);
            if (!a || !b || !shownEdges.has(k)) return null;
            const { d, lx, ly } = edgePath(a, b);
            const dim = !!focus && !(e.from === focus || e.to === focus);
            return <EdgeView key={k} d={d} lx={lx} ly={ly} label={e.label} animate={building} flow={done && !reduced} index={k} dim={dim} />;
          })}
          {bp.nodes.map((n) => {
            const p = g.pos.get(n.id); if (!p || !shownNodes.has(n.id)) return null;
            return <NodeView key={n.id} n={n} p={p} selected={focus === n.id} dim={!!focus && !linked.has(n.id)} pop={popId === n.id} onSelect={() => done && setSel(sel === n.id ? null : n.id)} />;
          })}
          {cur && building && <Cursor x={cur.x} y={cur.y} snap={cur.snap} />}
        </svg>
      </div>
      <p className="mt-2 text-sm text-night-meta md:hidden">Swipe sideways to see the whole diagram.</p>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        {building ? (
          <div className="min-w-0 flex-1" aria-hidden="true">
            <p key={i} className="rise-in truncate text-sm font-semibold text-amber">{current?.caption ?? "Getting the canvas ready"}...</p>
            <div className="mt-2 h-1 max-w-sm overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-amber transition-[width] duration-500" style={{ width: `${Math.round((i / Math.max(1, steps.length)) * 100)}%` }} /></div>
          </div>
        ) : (
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-night-meta">{kinds.map((k) => <li key={k}>{KIND_LABEL[k]}</li>)}</ul>
        )}
        <div className="flex flex-wrap gap-2">
          {building ? (
            <button type="button" onClick={skip} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-border-hi hover:text-foreground"><FastForward className="size-4" aria-hidden="true" />Skip</button>
          ) : (
            <>
              {!reduced && <button type="button" onClick={replay} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-border-hi hover:text-foreground"><RotateCcw className="size-4" aria-hidden="true" />Replay build</button>}
              <button type="button" onClick={() => svgRef.current && void saveImage(svgRef.current, g.width, g.height)} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-border-hi hover:text-foreground"><Download className="size-4" aria-hidden="true" />Save as image</button>
            </>
          )}
        </div>
      </div>
      <span className="sr-only" role="status">{building ? "Drawing the diagram" : "Diagram ready"}</span>

      <div className="mt-3 min-h-[3.5rem] rounded-card border border-border bg-card/40 p-4 text-sm" aria-live="polite">
        {selected ? (
          <div className="flex gap-3">
            <svg width="40" height="40" viewBox="0 0 40 40" className="shrink-0" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="rgba(255,255,255,0.06)" stroke={KIND_COLOR[selected.kind]} strokeOpacity=".5" /><Glyph k={pickGlyph(selected)} x={8} y={8} size={24} color={KIND_COLOR[selected.kind]} /></svg>
            <div className="min-w-0">
              <p><strong className="text-base text-foreground">{selected.label}</strong> <span className="text-night-meta">· {KIND_LABEL[selected.kind]}</span></p>
              {selected.detail && <p className="mt-1 text-muted-foreground">{selected.detail}</p>}
              {near && (near.from.length > 0 || near.to.length > 0) && (
                <p className="mt-2 text-night-meta">
                  {near.from.length > 0 && <>Gets input from <span className="text-foreground">{near.from.map((n) => n.label).join(", ")}</span>. </>}
                  {near.to.length > 0 && <>Passes work to <span className="text-foreground">{near.to.map((n) => n.label).join(", ")}</span>.</>}
                </p>
              )}
            </div>
          </div>
        ) : (
          <p className="text-muted-foreground">{building ? "Zel is drawing this live. You can skip ahead any time." : "Tap any box to see what it does and what it connects to."}</p>
        )}
      </div>
    </div>
  );
}

/** Faint placeholder drawn while Zel is still working out the blueprint. */
export function BlueprintGhost() {
  const nodes = useMemo(() => [
    { id: "g1", kind: "channel" as Kind }, { id: "g2", kind: "ai" as Kind }, { id: "g3", kind: "tool" as Kind }, { id: "g4", kind: "tool" as Kind },
    { id: "g5", kind: "data" as Kind }, { id: "g6", kind: "human" as Kind },
  ], []);
  const g = useMemo(() => layout(nodes), [nodes]);
  const links: [string, string][] = [["g1", "g2"], ["g2", "g3"], ["g2", "g4"], ["g3", "g5"], ["g4", "g5"], ["g2", "g6"]];
  const [k, setK] = useState(0);
  useEffect(() => { const t = setInterval(() => setK((x) => (x + 1) % nodes.length), 1000); return () => clearInterval(t); }, [nodes.length]);
  const at = g.pos.get(nodes[k]?.id ?? "g1");
  return (
    <div className="overflow-hidden rounded-card border border-border bg-card/60 p-2" aria-hidden="true">
      <svg viewBox={`0 0 ${g.width} ${g.height}`} className="h-auto w-full">
        <Defs />
        {links.map(([a, b], n) => { const pa = g.pos.get(a), pb = g.pos.get(b); if (!pa || !pb) return null; return <path key={n} d={edgePath(pa, pb).d} fill="none" stroke="var(--amber)" strokeOpacity="0.3" strokeWidth="1.6" strokeDasharray="4 8" className="bp-flow" />; })}
        {nodes.map((n, idx) => { const p = g.pos.get(n.id); if (!p) return null; return (
          <g key={n.id} transform={`translate(${p.x} ${p.y})`}><path className="bp-ghost" style={{ animationDelay: `${idx * 0.25}s` }} d={SHAPES[n.kind].d} fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.4" strokeDasharray="6 6" /></g>
        ); })}
        {at && <Cursor x={at.x + W * 0.6} y={at.y + H * 0.55} snap={false} />}
      </svg>
    </div>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  const accent = ACCENTS[[...title].reduce((a, c) => a + c.charCodeAt(0), 0) % ACCENTS.length]!;
  return <div className="overflow-hidden rounded-card border border-border bg-card" style={{ borderTop: `3px solid ${accent}` }}><div className="p-5"><h3 className="text-lg" style={{ color: accent }}>{title}</h3><div className="mt-2 text-[0.97rem] leading-relaxed text-muted-foreground">{children}</div></div></div>;
}

export function BlueprintReport({ bp, title, actions, live = false }: { bp: Blueprint | null; title?: string | undefined; actions?: ReactNode; live?: boolean }) {
  const [built, setBuilt] = useState(!live);
  if (!bp) {
    return (
      <div className="space-y-8" aria-busy="true">
        <header>
          <p className="text-[1.05rem] font-semibold text-amber">Building your blueprint</p>
          <h1 className="mt-2 text-3xl md:text-5xl">{title || "What we would build"}</h1>
          <p className="mt-3 max-w-[62ch] text-lg text-muted-foreground">Zel is working out the parts and how they connect. The diagram draws itself here in a moment.</p>
        </header>
        <BlueprintGhost />
        <div className="pre-bar max-w-sm" aria-hidden="true"><span style={{ animationDuration: "6s" }} /></div>
        <p className="text-sm text-night-meta" role="status">This takes a few seconds. Please stay on this page.</p>
      </div>
    );
  }
  const m = bp.memory;
  const mem: [string, string | undefined][] = [["Remembered during a conversation", m.short_term], ["Remembered between visits", m.long_term], ["Privacy", m.privacy], ["How long it is kept (to confirm)", m.retention]];
  return (
    <div className="space-y-10">
      <header>
        <p className="text-[1.05rem] font-semibold text-amber">{built ? "Your build blueprint" : "Drawing your blueprint"}</p>
        <h1 className="mt-2 text-3xl md:text-5xl">{title || "What we would build"}</h1>
        {bp.headline && <p className="mt-3 max-w-[62ch] text-lg text-muted-foreground">{bp.headline}</p>}
      </header>
      <section aria-labelledby="bp-d"><h2 id="bp-d" className="mb-4 text-2xl">How it fits together</h2><BlueprintDiagram bp={bp} live={live} onBuilt={() => setBuilt(true)} /></section>
      {built && (
        <div className="rise-in space-y-10">
      {bp.journey.length > 0 && (
        <section aria-labelledby="bp-j"><h2 id="bp-j" className="mb-4 text-2xl">What your customer experiences</h2>
          <ol className="grid gap-3 md:grid-cols-2">{bp.journey.map((s, i) => <li key={i} className="flex gap-3 rounded-card border border-border bg-card p-4"><span className="grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold" style={{ background: `${ACCENTS[i % ACCENTS.length]}26`, border: `1px solid ${ACCENTS[i % ACCENTS.length]}99`, color: ACCENTS[i % ACCENTS.length] }}>{i + 1}</span><span className="text-muted-foreground">{s}</span></li>)}</ol>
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
      )}
    </div>
  );
}
