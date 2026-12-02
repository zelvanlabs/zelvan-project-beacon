import type { ReactNode } from "react";

// Original SVG illustrations (no external assets). Colours come from the night theme tokens.
const S = "rgba(255,255,255,0.16)";
const F = "rgba(255,255,255,0.06)";
const T = "rgba(255,255,255,0.5)";

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label={label} className="h-full w-full">
      <defs>
        <linearGradient id="ga" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="var(--amber)" /><stop offset="1" stopColor="var(--coral, var(--amber))" /></linearGradient>
        <radialGradient id="gl" cx="50%" cy="40%" r="60%"><stop offset="0" stopColor="var(--amber)" stopOpacity="0.22" /><stop offset="1" stopColor="var(--amber)" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="400" height="240" fill="url(#gl)" />
      {children}
    </svg>
  );
}

export function ChatbotArt() {
  return (
    <Frame label="A chat window where a bot answers a customer">
      <rect x="70" y="26" width="260" height="188" rx="16" fill={F} stroke={S} />
      <circle cx="92" cy="46" r="6" fill="url(#ga)" /><rect x="106" y="42" width="60" height="8" rx="4" fill={T} opacity="0.5" />
      <g className="art-pop" style={{ animationDelay: "0ms" }}><rect x="96" y="70" width="150" height="30" rx="12" fill={F} stroke={S} /><rect x="108" y="82" width="110" height="6" rx="3" fill={T} opacity="0.6" /></g>
      <g className="art-pop" style={{ animationDelay: "500ms" }}><rect x="160" y="110" width="150" height="30" rx="12" fill="url(#ga)" /><rect x="172" y="122" width="100" height="6" rx="3" fill="#06222A" opacity="0.6" /></g>
      <g className="art-pop" style={{ animationDelay: "1000ms" }}><rect x="96" y="150" width="170" height="30" rx="12" fill={F} stroke={S} /><rect x="108" y="162" width="130" height="6" rx="3" fill={T} opacity="0.6" /></g>
      <g className="art-typing"><circle cx="108" cy="196" r="3" fill={T} /><circle cx="120" cy="196" r="3" fill={T} /><circle cx="132" cy="196" r="3" fill={T} /></g>
      <g className="art-float"><rect x="268" y="30" width="86" height="26" rx="13" fill="#06222A" stroke="var(--amber)" /><text x="311" y="47" textAnchor="middle" fontSize="11" fill="var(--amber)" fontWeight="600">New lead</text></g>
      <g className="art-float-b"><rect x="40" y="170" width="84" height="26" rx="13" fill="#06222A" stroke={S} /><text x="82" y="187" textAnchor="middle" fontSize="11" fill="#fff" opacity="0.85">24/7 answers</text></g>
    </Frame>
  );
}

export function WebsiteArt() {
  return (
    <Frame label="A website in a browser window">
      <rect x="50" y="28" width="300" height="184" rx="14" fill={F} stroke={S} />
      <rect x="50" y="28" width="300" height="26" rx="14" fill="rgba(255,255,255,0.08)" />
      <circle cx="66" cy="41" r="4" fill="#ff6b6b" /><circle cx="80" cy="41" r="4" fill="var(--amber)" /><circle cx="94" cy="41" r="4" fill="#6bd38a" />
      <rect x="116" y="35" width="160" height="12" rx="6" fill="rgba(255,255,255,0.1)" />
      <rect x="70" y="72" width="120" height="12" rx="6" fill="#fff" opacity="0.85" /><rect x="70" y="92" width="150" height="8" rx="4" fill={T} opacity="0.5" /><rect x="70" y="106" width="110" height="8" rx="4" fill={T} opacity="0.5" />
      <rect x="70" y="128" width="64" height="22" rx="11" fill="url(#ga)" />
      <rect x="236" y="72" width="94" height="78" rx="10" fill="rgba(255,255,255,0.08)" stroke={S} />
      <path className="art-draw" d="M244 140 L262 118 L280 128 L302 98 L322 108" fill="none" stroke="var(--amber)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {[0, 1, 2].map((i) => <rect key={i} x={70 + i * 88} y="164" width="76" height="34" rx="8" fill="rgba(255,255,255,0.06)" stroke={S} />)}
      <g className="art-cursor"><path d="M150 150 L150 178 L158 171 L164 184 L170 181 L164 168 L174 168 Z" fill="#fff" stroke="#06222A" /></g>
    </Frame>
  );
}

export function AppArt() {
  const bars = [46, 70, 54, 92, 76, 104];
  return (
    <Frame label="A dashboard with stats and a chart">
      <rect x="40" y="26" width="320" height="190" rx="14" fill={F} stroke={S} />
      <rect x="40" y="26" width="64" height="190" rx="14" fill="rgba(255,255,255,0.06)" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x="54" y={48 + i * 28} width="36" height="10" rx="5" fill={i === 0 ? "var(--amber)" : T} opacity={i === 0 ? 1 : 0.4} />)}
      {[0, 1, 2].map((i) => <g key={i}><rect x={118 + i * 78} y="42" width="68" height="44" rx="9" fill="rgba(255,255,255,0.07)" stroke={S} /><rect x={128 + i * 78} y="52" width="30" height="6" rx="3" fill={T} opacity="0.6" /><rect x={128 + i * 78} y="66" width="44" height="10" rx="5" fill={i === 1 ? "var(--amber)" : "#fff"} opacity="0.9" /></g>)}
      <rect x="118" y="98" width="150" height="104" rx="9" fill="rgba(255,255,255,0.05)" stroke={S} />
      {bars.map((h, i) => <rect key={i} className="art-bar" style={{ animationDelay: `${i * 120}ms`, transformOrigin: `${136 + i * 22}px 190px` }} x={130 + i * 22} y={190 - h} width="14" height={h} rx="4" fill={i === 3 ? "url(#ga)" : "rgba(255,255,255,0.35)"} />)}
      <rect x="278" y="98" width="68" height="104" rx="9" fill="rgba(255,255,255,0.05)" stroke={S} />
      <circle cx="312" cy="140" r="22" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="8" />
      <circle className="art-ring" cx="312" cy="140" r="22" fill="none" stroke="var(--amber)" strokeWidth="8" strokeLinecap="round" strokeDasharray="138" strokeDashoffset="40" transform="rotate(-90 312 140)" />
      <rect x="290" y="176" width="44" height="6" rx="3" fill={T} opacity="0.5" />
    </Frame>
  );
}

export function ReceptionistArt() {
  return (
    <Frame label="A receptionist bot booking an appointment on a calendar">
      <rect x="40" y="30" width="150" height="180" rx="22" fill={F} stroke={S} />
      <rect x="52" y="52" width="104" height="26" rx="11" fill={F} stroke={S} /><rect x="62" y="62" width="70" height="6" rx="3" fill={T} opacity="0.6" />
      <rect x="76" y="88" width="104" height="26" rx="11" fill="url(#ga)" /><rect x="86" y="98" width="70" height="6" rx="3" fill="#06222A" opacity="0.6" />
      <rect x="52" y="124" width="116" height="26" rx="11" fill={F} stroke={S} /><rect x="62" y="134" width="84" height="6" rx="3" fill={T} opacity="0.6" />
      <rect x="64" y="176" width="100" height="22" rx="11" fill="rgba(255,255,255,0.08)" stroke={S} />
      <rect x="214" y="44" width="150" height="152" rx="14" fill={F} stroke={S} />
      <rect x="214" y="44" width="150" height="30" rx="14" fill="rgba(255,255,255,0.08)" /><text x="289" y="64" textAnchor="middle" fontSize="12" fill="#fff" opacity="0.85">Tuesday</text>
      {[0, 1, 2, 3].map((i) => <g key={i}><rect x="226" y={86 + i * 26} width="126" height="20" rx="6" fill={i === 2 ? "none" : "rgba(255,255,255,0.05)"} stroke={i === 2 ? "var(--amber)" : "none"} /></g>)}
      <g className="art-pop" style={{ animationDelay: "800ms" }}><rect x="226" y="138" width="126" height="20" rx="6" fill="url(#ga)" /><path d="M236 148 l5 5 l9 -10" fill="none" stroke="#06222A" strokeWidth="2.5" strokeLinecap="round" /><text x="302" y="152" textAnchor="middle" fontSize="11" fill="#06222A" fontWeight="700">Booked</text></g>
      <g className="art-float"><circle cx="200" cy="40" r="14" fill="#06222A" stroke="var(--amber)" /><path d="M194 40 h12 M200 34 v12" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round" /></g>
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
