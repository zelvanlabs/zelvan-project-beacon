const AMB = "#F2A93B", COR = "#FF7A59", TEA = "#19B8A6", SND = "#F4EFE6", DEEP = "#0F3A42", INK = "#0b2229", PNK = "#FF9AA9", MINT = "#8EEBDD";

/** Big flat illustration for the AI receptionist section: a call comes in, it is answered, a slot gets booked. */
export function ClinicScene() {
  const bars = [18, 34, 52, 30, 62, 40, 24, 48, 20];
  return (
    <svg viewBox="0 0 540 420" role="img" aria-label="A phone call being answered by an AI receptionist and turned into a booked clinic appointment" className="h-full w-full">
      <circle cx="300" cy="210" r="188" fill="#1d5a63" opacity="0.7" /><circle cx="448" cy="86" r="78" fill={TEA} opacity="0.3" /><circle cx="110" cy="338" r="52" fill={AMB} opacity="0.22" />
      {/* phone */}
      <g transform="translate(22,34)">
        <rect width="176" height="330" rx="34" fill={INK} /><rect x="8" y="8" width="160" height="314" rx="28" fill={DEEP} />
        <rect x="62" y="16" width="52" height="9" rx="4.5" fill={INK} />
        <circle cx="88" cy="86" r="34" fill={SND} /><rect x="82" y="66" width="12" height="40" rx="3" fill={COR} /><rect x="68" y="80" width="40" height="12" rx="3" fill={COR} />
        <rect x="42" y="138" width="92" height="10" rx="5" fill={SND} opacity="0.85" /><rect x="58" y="156" width="60" height="8" rx="4" fill={SND} opacity="0.4" />
        {bars.map((h, i) => <rect key={i} className="art-wave" style={{ animationDelay: `${i * 0.11}s` }} x={30 + i * 13.5} y={214 - h / 2} width="8" height={h} rx="4" fill={i % 2 ? AMB : MINT} />)}
        <circle cx="52" cy="278" r="22" fill={COR} /><path d="M42 282l20-8" stroke={INK} strokeWidth="4" strokeLinecap="round" />
        <circle cx="124" cy="278" r="22" fill={TEA} /><path d="M114 279l7 7 12-14" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* arrow of data */}
      <path className="art-typing" d="M214 150C236 150 244 130 262 130" fill="none" stroke={AMB} strokeWidth="5" strokeLinecap="round" strokeDasharray="2 12" />
      {/* calendar */}
      <g transform="translate(250,56)">
        <rect width="270" height="214" rx="20" fill={SND} />
        <path d="M0 36a20 20 0 0 1 20-20h230a20 20 0 0 1 20 20v26H0Z" fill={COR} />
        <rect x="52" y="4" width="10" height="24" rx="5" fill={INK} /><rect x="208" y="4" width="10" height="24" rx="5" fill={INK} />
        <rect x="26" y="30" width="96" height="14" rx="7" fill={SND} />
        {Array.from({ length: 21 }, (_, i) => <circle key={i} cx={34 + (i % 7) * 34} cy={90 + Math.floor(i / 7) * 34} r="10" fill={i === 11 ? "none" : INK} opacity={i === 11 ? 1 : 0.1} />)}
        <g className="art-pop" style={{ animationDelay: "700ms" }}><circle cx={34 + 4 * 34} cy={90 + 34} r="17" fill={AMB} /><path d={`M${34 + 4 * 34 - 7} ${90 + 34}l5 5 10-11`} fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></g>
      </g>
      {/* confirmation bubble */}
      <g className="art-pop" style={{ animationDelay: "1200ms" }}>
        <path d="M262 296h200a22 22 0 0 1 22 22v10a22 22 0 0 1-22 22H300l-22 18v-18h-16a22 22 0 0 1-22-22v-10a22 22 0 0 1 22-22Z" fill={TEA} transform="translate(-6,0)" />
        <rect x="270" y="312" width="150" height="10" rx="5" fill={INK} opacity="0.45" /><rect x="270" y="332" width="102" height="10" rx="5" fill={INK} opacity="0.28" />
        <circle cx="448" cy="326" r="14" fill={SND} /><path d="M441 326l5 5 9-10" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* floating icon badges */}
      <g className="art-float"><circle cx="226" cy="60" r="22" fill={PNK} /><rect x="223" y="48" width="6" height="24" rx="2" fill={INK} /><rect x="214" y="57" width="24" height="6" rx="2" fill={INK} /></g>
      <g className="art-float-b"><circle cx="512" cy="300" r="20" fill={AMB} /><path d="M505 307c1-1 2-3 2-6v-3a5 5 0 0 1 10 0v3c0 3 1 5 2 6Zm4 4a3 3 0 0 0 6 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>
    </svg>
  );
}
