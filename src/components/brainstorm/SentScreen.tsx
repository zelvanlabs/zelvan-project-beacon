import { useEffect, useMemo } from "react";
import { Link } from "@tanstack/react-router";

const COLORS = ["#7FD6C8", "#F5B54A", "#FF8A7A", "#F4EFE6", "#9DB8FF"];
const QUOTES = [
  "Every great product starts as a plan someone cared enough to write down.",
  "The best time to start building was yesterday. The next best time is now.",
  "Big things are built one clear step at a time.",
];

/** Full-screen "sent" moment: rings, a drawn check, falling sparkles and staged text. */
export function SentScreen({ name, onClose }: { name: string; onClose: () => void }) {
  const quote = useMemo(() => QUOTES[Math.floor(Math.random() * QUOTES.length)]!, []);
  const bits = useMemo(() => Array.from({ length: 34 }, (_, i) => ({
    left: (i * 29 + (i % 5) * 7) % 100, delay: (i % 11) * 0.18, dur: 3.4 + (i % 7) * 0.45, size: 5 + (i % 4) * 3, c: COLORS[i % COLORS.length]!, round: i % 3 === 0, drift: ((i % 9) - 4) * 14,
  })), []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label="Your plan was sent" className="sent-screen fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto px-6 py-10">
      <div className="sent-aurora" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {bits.map((b, i) => (
          <span key={i} className="sent-bit" style={{ left: `${b.left}%`, width: b.size, height: b.round ? b.size : b.size * 1.8, background: b.c, borderRadius: b.round ? "999px" : "2px", animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s`, ["--dx" as string]: `${b.drift}px` }} />
        ))}
      </div>
      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="relative grid size-40 place-items-center">
          {[0, 1, 2].map((r) => <span key={r} className="sent-ring" style={{ animationDelay: `${0.2 + r * 0.55}s` }} aria-hidden="true" />)}
          <svg viewBox="0 0 80 80" className="sent-badge size-28" aria-hidden="true">
            <defs><linearGradient id="sent-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7FD6C8" /><stop offset="1" stopColor="#F5B54A" /></linearGradient></defs>
            <circle cx="40" cy="40" r="36" fill="rgba(127,214,200,.12)" stroke="url(#sent-g)" strokeWidth="3" />
            <path className="sent-check" pathLength={1} d="M24 41l11 11 21-24" fill="none" stroke="url(#sent-g)" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="sent-line mt-6 text-sm font-semibold uppercase tracking-[0.22em] text-[#7FD6C8]" style={{ animationDelay: "0.9s" }}>Sent to our team</p>
        <h2 className="sent-line mt-3 text-4xl leading-tight md:text-5xl" style={{ animationDelay: "1.15s" }}>
          {name ? <>Thank you, {name}.</> : <>Thank you.</>}<br />
          <span className="sent-grad">Your project is underway.</span>
        </h2>
        <p className="sent-line mt-5 max-w-md text-base text-muted-foreground md:text-lg" style={{ animationDelay: "1.5s" }}>
          Our team has your plan and blueprint and is already looking at how to build it. A real person will contact you within one business day.
        </p>
        <blockquote className="sent-line mt-8 border-l-2 border-[#F5B54A] pl-4 text-left text-base italic text-foreground/90" style={{ animationDelay: "1.9s" }}>
          “{quote}”
        </blockquote>
        <div className="sent-line mt-9 flex flex-wrap justify-center gap-3" style={{ animationDelay: "2.3s" }}>
          <Link to="/app" className="btn-shine inline-flex items-center rounded-lg bg-amber px-5 py-2.5 font-semibold text-[#1b1a17]">Go to my dashboard</Link>
          <button type="button" onClick={onClose} className="rounded-lg border border-border-hi px-5 py-2.5 font-medium text-foreground hover:bg-card">Back to my plan</button>
        </div>
      </div>
    </div>
  );
}
