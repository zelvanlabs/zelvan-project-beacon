import { useEffect, useState } from "react";
import { Logo, Wordmark } from "@/components/Logo";

// Short intro on the first home visit of a session. Pure CSS animation, so it never blocks the page for long.
export function Preloader() {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    try {
      if (sessionStorage.getItem("zl-pre") === "1") { setGone(true); return; }
      sessionStorage.setItem("zl-pre", "1");
    } catch { /* ignore */ }
    const t = setTimeout(() => setGone(true), 2300);
    return () => clearTimeout(t);
  }, []);
  if (gone) return null;
  return (
    <div className="preloader theme-night" aria-hidden="true">
      <div className="relative grid place-items-center">
        <span className="pre-chip" style={{ left: "-9rem", top: "-3rem", animationDelay: "0.1s" }}>Chatbots</span>
        <span className="pre-chip" style={{ right: "-8rem", top: "-1.5rem", animationDelay: "0.25s" }}>Websites</span>
        <span className="pre-chip" style={{ left: "-7rem", bottom: "-2.5rem", animationDelay: "0.4s" }}>Web apps</span>
        <span className="pre-chip" style={{ right: "-8.5rem", bottom: "-3rem", animationDelay: "0.55s" }}>AI agents</span>
        <div className="pre-logo"><Logo size={72} zColor="var(--chalk)" /></div>
      </div>
      <p className="mt-8 text-3xl"><Wordmark /></p>
      <div className="pre-bar mt-6"><span /></div>
    </div>
  );
}
