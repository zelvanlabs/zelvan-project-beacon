import type { ReactNode } from "react";

const AMB = "#F2A93B", COR = "#FF7A59", TEA = "#19B8A6", SND = "#F4EFE6", DEEP = "#0F3A42", INK = "#0b2229", PNK = "#FF9AA9", MINT = "#8EEBDD";

function Tile({ children, label, vb = "0 0 160 110", tint = TEA }: { children: ReactNode; label?: string; vb?: string; tint?: string }) {
  return (
    <svg viewBox={vb} className="h-full w-full" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : "true"}>
      <rect width="100%" height="100%" fill={tint} opacity="0.16" rx="14" />
      {children}
    </svg>
  );
}

/** A small flat picture for each step of "How we work". */
export function ProcessArt({ step }: { step: number }) {
  const k = step % 4;
  if (k === 0) return (
    <Tile tint={TEA}>
      <path d="M22 22h66a14 14 0 0 1 14 14v12a14 14 0 0 1-14 14H44l-14 12V62a14 14 0 0 1-8-14Z" fill={SND} /><rect x="36" y="34" width="46" height="7" rx="3.5" fill={INK} opacity="0.28" /><rect x="36" y="48" width="30" height="7" rx="3.5" fill={INK} opacity="0.18" />
      <path d="M138 52H92a12 12 0 0 0-12 12v8a12 12 0 0 0 12 12h26l12 10V84a12 12 0 0 0 8-12Z" fill={AMB} transform="translate(0,-4)" />
      <circle cx="98" cy="72" r="3.5" fill={INK} /><circle cx="109" cy="72" r="3.5" fill={INK} /><circle cx="120" cy="72" r="3.5" fill={INK} />
    </Tile>
  );
  if (k === 1) return (
    <Tile tint={AMB}>
      <rect x="40" y="14" width="80" height="84" rx="10" fill={SND} />
      <rect x="52" y="28" width="40" height="7" rx="3.5" fill={INK} opacity="0.3" /><rect x="52" y="42" width="56" height="6" rx="3" fill={INK} opacity="0.15" /><rect x="52" y="54" width="48" height="6" rx="3" fill={INK} opacity="0.15" />
      <rect x="52" y="72" width="34" height="12" rx="6" fill={COR} />
      <circle cx="116" cy="82" r="20" fill={TEA} /><path d="M106 82l7 7 13-15" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  );
  if (k === 2) return (
    <Tile tint={COR}>
      <rect x="24" y="16" width="112" height="78" rx="10" fill={SND} /><path d="M24 26a10 10 0 0 1 10-10h92a10 10 0 0 1 10 10v6H24Z" fill={DEEP} />
      <circle cx="34" cy="24" r="3" fill={COR} /><circle cx="44" cy="24" r="3" fill={AMB} /><circle cx="54" cy="24" r="3" fill={TEA} />
      <rect x="36" y="42" width="48" height="14" rx="5" fill={TEA} /><rect x="90" y="42" width="34" height="14" rx="5" fill={AMB} /><rect x="36" y="60" width="30" height="14" rx="5" fill={COR} />
      <rect x="36" y="82" width="88" height="6" rx="3" fill={INK} opacity="0.15" /><rect x="36" y="82" width="58" height="6" rx="3" fill={TEA} />
    </Tile>
  );
  return (
    <Tile tint={PNK}>
      <path d="M80 12c16 14 22 34 18 56H62c-4-22 2-42 18-56Z" fill={SND} /><circle cx="80" cy="42" r="9" fill={TEA} />
      <path d="M62 56l-16 18 16-4Zm36 0l16 18-16-4Z" fill={COR} /><path d="M70 68h20l-10 22Z" fill={AMB} />
      <circle cx="30" cy="30" r="3" fill={SND} opacity="0.7" /><circle cx="132" cy="22" r="4" fill={SND} opacity="0.7" /><circle cx="124" cy="82" r="3" fill={SND} opacity="0.6" />
    </Tile>
  );
}

export function FaqArt() {
  return (
    <Tile vb="0 0 300 200" label="A friendly question mark in a speech bubble" tint={AMB}>
      <circle cx="226" cy="40" r="52" fill={AMB} opacity="0.25" />
      <path d="M70 30h140a26 26 0 0 1 26 26v52a26 26 0 0 1-26 26h-60l-34 28v-28H70a26 26 0 0 1-26-26V56a26 26 0 0 1 26-26Z" fill={SND} />
      <path d="M128 78c0-14 10-22 22-22s22 8 22 20c0 18-22 16-22 36" fill="none" stroke={INK} strokeWidth="11" strokeLinecap="round" />
      <circle cx="150" cy="122" r="7" fill={COR} />
      <g className="art-float"><circle cx="248" cy="148" r="22" fill={TEA} /><path d="M238 148l8 8 14-16" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></g>
      <g className="art-float-b"><circle cx="44" cy="150" r="14" fill={PNK} /></g>
    </Tile>
  );
}

export function ContactArt() {
  return (
    <Tile vb="0 0 300 180" label="A paper plane flying over an envelope" tint={COR}>
      <rect x="70" y="86" width="160" height="82" rx="12" fill={SND} /><path d="M72 92l78 48 78-48" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5" />
      <path className="art-typing" d="M30 140C50 110 70 100 104 84" fill="none" stroke={AMB} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
      <g className="art-float"><path d="M130 62l112-46-30 86-30-26-20 22-4-32Z" fill={TEA} /><path d="M126 62l86 12-62 4Z" fill={MINT} /><path d="M154 94l-4 30 20-22Z" fill={AMB} /></g>
      <circle cx="252" cy="140" r="22" fill={AMB} /><circle cx="252" cy="140" r="12" fill="none" stroke={INK} strokeWidth="4" /><path d="M252 133v8l5 3" stroke={INK} strokeWidth="4" fill="none" strokeLinecap="round" />
    </Tile>
  );
}
