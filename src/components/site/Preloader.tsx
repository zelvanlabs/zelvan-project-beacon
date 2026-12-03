import { useEffect, useState } from "react";
import { Logo, Wordmark } from "@/components/Logo";

/**
 * Intro on the first home visit of a session: a tiny three-step flow draws itself around the logo,
 * the caption moves from "Planning" to "Launching", then the screen splits along the seam and opens.
 * Pure CSS, about 2.8 seconds, skipped for reduced motion.
 */
export function Preloader() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    try {
      if (sessionStorage.getItem("zl-pre") === "1") { setGone(true); return; }
      sessionStorage.setItem("zl-pre", "1");
    } catch { /* ignore */ }
    const t = setTimeout(() => setGone(true), 3000);
    return () => clearTimeout(t);
  }, []);
  if (gone) return null;
  return (
    <div className="preloader theme-night" aria-hidden="true">
      <div className="pre-half pre-l" /><div className="pre-half pre-r" />
      <div className="pre-seam" />
      <div className="pre-core">
        <div className="relative grid size-40 place-items-center">
          <svg viewBox="0 0 160 160" className="absolute inset-0">
            <circle cx="80" cy="80" r="70" fill="none" stroke="oklch(1 0 0 / 0.1)" strokeWidth="2" />
            <circle className="pre-ring" cx="80" cy="80" r="70" fill="none" stroke="var(--amber)" strokeWidth="3" strokeLinecap="round" strokeDasharray="440" transform="rotate(-90 80 80)" />
          </svg>
          <div className="pre-logo"><Logo size={72} zColor="var(--chalk)" /></div>
        </div>
        <svg viewBox="0 0 220 24" className="mt-8 w-56">
          <path className="pre-line" style={{ animationDelay: "0.7s" }} d="M14 12H108" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round" fill="none" pathLength={1} />
          <path className="pre-line" style={{ animationDelay: "1.2s" }} d="M118 12H206" stroke="var(--amber)" strokeWidth="2" strokeLinecap="round" fill="none" pathLength={1} />
          {[14, 112, 206].map((x, i) => <circle key={x} className="pre-node" style={{ animationDelay: `${0.5 + i * 0.5}s` }} cx={x} cy="12" r="6" fill="var(--chalk)" />)}
        </svg>
        <p className="mt-6 text-2xl"><Wordmark /></p>
        <p className="pre-caps mt-3 text-[0.78rem] font-medium uppercase tracking-[0.28em] text-chalk/70">
          <span style={{ animationDelay: "0s" }}>Planning</span><span style={{ animationDelay: "0.9s" }}>Connecting</span><span style={{ animationDelay: "1.8s" }}>Launching</span>
        </p>
      </div>
    </div>
  );
}
