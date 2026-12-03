import type { ReactNode } from "react";

// Original flat SVG illustrations (no external assets): chunky colour blocks, no outlines.
const AMB = "#F2A93B", COR = "#FF7A59", TEA = "#19B8A6", SND = "#F4EFE6", DEEP = "#0F3A42", INK = "#0b2229", PNK = "#FF9AA9", MINT = "#8EEBDD";

function Frame({ children, label, tint = TEA }: { children: ReactNode; label: string; tint?: string }) {
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label={label} className="h-full w-full">
      <rect width="400" height="240" fill={tint} opacity="0.16" />
      <circle cx="340" cy="30" r="90" fill={tint} opacity="0.14" /><circle cx="40" cy="220" r="80" fill={tint} opacity="0.12" />
      {children}
    </svg>
  );
}
/** Round icon badge: replaces text tags. */
function Badge({ x, y, c, children, cls = "art-float" }: { x: number; y: number; c: string; children: ReactNode; cls?: string }) {
  return <g className={cls}><circle cx={x} cy={y} r="19" fill={c} /><g transform={`translate(${x},${y})`} stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">{children}</g></g>;
}

export function ChatbotArt() {
  return (
    <Frame label="A customer chatting with an assistant that answers instantly" tint={TEA}>
      <g className="art-pop" style={{ animationDelay: "0ms" }}>
        <circle cx="56" cy="62" r="18" fill={COR} /><circle cx="50" cy="59" r="2.6" fill={INK} /><circle cx="62" cy="59" r="2.6" fill={INK} /><path d="M49 67q7 6 14 0" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M92 40h150a24 24 0 0 1 24 24v6a24 24 0 0 1-24 24H110l-18 16V64a24 24 0 0 1 0-24Z" fill={SND} />
        <rect x="112" y="56" width="110" height="9" rx="4.5" fill={INK} opacity="0.28" /><rect x="112" y="74" width="70" height="9" rx="4.5" fill={INK} opacity="0.18" />
      </g>
      <g className="art-pop" style={{ animationDelay: "500ms" }}>
        <circle cx="344" cy="150" r="20" fill={AMB} /><path d="M344 138l3.6 8 8.4 3.6-8.4 3.6-3.6 8-3.6-8-8.4-3.6 8.4-3.6Z" fill={INK} />
        <path d="M308 122H174a24 24 0 0 0-24 24v8a24 24 0 0 0 24 24h118l16 14V146a24 24 0 0 0 0-24Z" fill={AMB} transform="translate(0,-4)" />
        <rect x="172" y="136" width="116" height="9" rx="4.5" fill={INK} opacity="0.4" /><rect x="172" y="154" width="84" height="9" rx="4.5" fill={INK} opacity="0.26" />
      </g>
      <g className="art-typing"><rect x="78" y="186" width="64" height="32" rx="16" fill={DEEP} /><circle cx="97" cy="202" r="4" fill={MINT} /><circle cx="110" cy="202" r="4" fill={MINT} /><circle cx="123" cy="202" r="4" fill={MINT} /></g>
      <Badge x={352} y={44} c={MINT}><circle r="8" /><path d="M0 -4v4l3 2" /></Badge>
    </Frame>
  );
}

export function WebsiteArt() {
  return (
    <Frame label="A website open in a browser window" tint={COR}>
      <rect x="44" y="24" width="312" height="196" rx="16" fill={SND} />
      <path d="M44 40a16 16 0 0 1 16-16h280a16 16 0 0 1 16 16v10H44Z" fill={DEEP} />
      <circle cx="62" cy="38" r="4.5" fill={COR} /><circle cx="78" cy="38" r="4.5" fill={AMB} /><circle cx="94" cy="38" r="4.5" fill={TEA} />
      <rect x="116" y="31" width="150" height="14" rx="7" fill="#fff" opacity="0.14" />
      <rect x="62" y="64" width="276" height="86" rx="12" fill={TEA} />
      <circle cx="294" cy="94" r="20" fill={AMB} /><path d="M200 150l46-52 32 36 22-26 38 42Z" fill={DEEP} opacity="0.55" /><path d="M120 150l38-44 34 44Z" fill={MINT} opacity="0.7" />
      <rect x="78" y="80" width="104" height="12" rx="6" fill={SND} /><rect x="78" y="100" width="76" height="8" rx="4" fill={SND} opacity="0.7" />
      <rect x="78" y="118" width="58" height="20" rx="10" fill={COR} />
      {[COR, AMB, TEA].map((c, i) => <g key={i}><rect x={62 + i * 94} y="162" width="88" height="46" rx="10" fill="#fff" /><rect x={62 + i * 94} y="162" width="88" height="12" rx="6" fill={c} /><rect x={72 + i * 94} y="184" width="52" height="6" rx="3" fill={INK} opacity="0.28" /><rect x={72 + i * 94} y="196" width="34" height="6" rx="3" fill={INK} opacity="0.16" /></g>)}
      <g className="art-cursor"><path d="M232 116l0 30 8.6-8 6.4 14 7.4-3.4-6.4-14 11.6-.6Z" fill={INK} stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" /></g>
      <Badge x={352} y={30} c={AMB}><path d="M-6 3l4-6 3 4 5-7" /></Badge>
    </Frame>
  );
}

export function AppArt() {
  const bars: [number, string][] = [[46, TEA], [70, COR], [54, TEA], [92, AMB], [76, COR], [104, TEA]];
  return (
    <Frame label="A dashboard with stat cards, a bar chart and a donut" tint={AMB}>
      <rect x="36" y="22" width="328" height="198" rx="16" fill={DEEP} />
      <rect x="36" y="22" width="58" height="198" rx="16" fill={INK} opacity="0.55" />
      {[AMB, MINT, COR, MINT].map((c, i) => <rect key={i} x="50" y={44 + i * 30} width="30" height="12" rx="6" fill={c} opacity={i === 0 ? 1 : 0.6} />)}
      {[[AMB, "M0 6l5-5 4 4 6-8"], [TEA, "M0 0v10M-5 5h10"], [COR, "M-6 4l4 4 8-9"]].map(([c, d], i) => <g key={i}><rect x={108 + i * 80} y="38" width="72" height="46" rx="11" fill={c} /><rect x={118 + i * 80} y="64" width="34" height="8" rx="4" fill={INK} opacity="0.4" /><path d={d} transform={`translate(${142 + i * 80},52)`} stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
      <rect x="108" y="96" width="156" height="110" rx="11" fill={INK} opacity="0.5" />
      {bars.map(([h, c], i) => <rect key={i} className="art-bar" style={{ animationDelay: `${i * 120}ms`, transformOrigin: `${126 + i * 23}px 192px` }} x={118 + i * 23} y={192 - h} width="16" height={h} rx="5" fill={c} />)}
      <rect x="274" y="96" width="76" height="110" rx="11" fill={INK} opacity="0.5" />
      <circle cx="312" cy="142" r="24" fill="none" stroke={COR} strokeWidth="11" />
      <circle className="art-ring" cx="312" cy="142" r="24" fill="none" stroke={AMB} strokeWidth="11" strokeDasharray="151" strokeDashoffset="60" transform="rotate(-90 312 142)" />
      <circle cx="312" cy="142" r="24" fill="none" stroke={TEA} strokeWidth="11" strokeDasharray="36 151" strokeDashoffset="-80" transform="rotate(-90 312 142)" />
    </Frame>
  );
}

export function ReceptionistArt() {
  return (
    <Frame label="A phone call turning into a booked appointment on a calendar" tint={COR}>
      <g transform="translate(40,38)">
        <circle cx="62" cy="80" r="56" fill={TEA} />
        <path className="art-pop" d="M44 52l12-4 8 18-9 6a46 46 0 0 0 20 20l6-9 18 8-4 12c-1 5-6 8-11 8C57 107 24 74 25 58c0-5 4-8 9-8Z" fill={SND} style={{ animationDelay: "0ms" }} />
        {[0, 1, 2].map((i) => <path key={i} className="art-typing" style={{ animationDelay: `${i * 220}ms` }} d={`M${96 + i * 12} ${50 - i * 6}a${22 + i * 12} ${22 + i * 12} 0 0 1 0 ${60 + i * 12}`} fill="none" stroke={AMB} strokeWidth="5" strokeLinecap="round" />)}
      </g>
      <rect x="214" y="34" width="150" height="168" rx="16" fill={SND} />
      <path d="M214 50a16 16 0 0 1 16-16h118a16 16 0 0 1 16 16v14H214Z" fill={COR} /><rect x="238" y="26" width="8" height="18" rx="4" fill={INK} /><rect x="332" y="26" width="8" height="18" rx="4" fill={INK} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x="228" y={78 + i * 29} width="122" height="22" rx="7" fill={INK} opacity={i === 2 ? 0 : 0.08} />)}
      <g className="art-pop" style={{ animationDelay: "800ms" }}><rect x="228" y="136" width="122" height="22" rx="7" fill={AMB} /><path d="M240 147l5 5 10-11" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><rect x="266" y="143" width="62" height="7" rx="3.5" fill={INK} opacity="0.4" /></g>
      <Badge x={196} y={40} c={PNK}><path d="M0 -8v16M-8 0h16" strokeWidth="4" /></Badge>
    </Frame>
  );
}

export const serviceArt = [ChatbotArt, WebsiteArt, AppArt, ReceptionistArt];

export function ServiceArt({ index }: { index: number }) {
  const A = serviceArt[index % serviceArt.length] ?? ChatbotArt;
  return <A />;
}

export function ArtCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={"art-card relative aspect-[5/3] overflow-hidden rounded-card border border-border bg-card/60 " + className}>{children}</div>;
}

// Soft generated cover for posts without a thumbnail. Deterministic per title so each post differs.
export function PostArt({ seed }: { seed: string }) {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const dots = Array.from({ length: 7 }, (_, i) => ({ x: 30 + ((h >> (i * 3)) % 340), y: 24 + ((h >> (i * 2 + 1)) % 170), r: 6 + ((h >> i) % 22) }));
  return (
    <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id={`pg${h}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--amber)" stopOpacity="0.35" /><stop offset="1" stopColor="var(--verdigris)" stopOpacity="0.4" /></linearGradient></defs>
      <rect width="400" height="220" fill={`url(#pg${h})`} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M0 ${50 + i * 36} C120 ${20 + i * 30 + (h % 40)}, 260 ${90 + i * 22}, 400 ${40 + i * 38}`} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />)}
      {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.18)" />)}
    </svg>
  );
}
