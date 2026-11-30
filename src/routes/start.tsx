import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, FileText, MessageSquareText } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { HorizonSun } from "@/components/site/HorizonSun";
import { Logo } from "@/components/Logo";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/start")({
  head: () => pageHead("Start a project", "Tell us what you want built, either by thinking it through with our AI brainstorming partner or by filling in a short form."),
  component: Page,
});

// Fixed positions so server and browser render the same sparkles.
const SPARKS = [
  [8, 22, 0], [15, 68, 1.2], [22, 38, 2.4], [31, 80, 0.6], [38, 15, 3.1], [46, 58, 1.8], [54, 30, 0.3],
  [61, 74, 2.7], [68, 18, 1.5], [74, 52, 3.6], [82, 28, 0.9], [88, 70, 2.1], [93, 44, 3.3], [12, 48, 2.9], [58, 88, 1.1], [77, 10, 2.5],
] as const;

const SEEN = "zl-start-seen";

function Page() {
  const [stage, setStage] = useState<"calm" | "choose">("choose");

  // Show the quiet moment once per visit, and not at all with reduced motion.
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN) === "1"; } catch { /* storage blocked */ }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) return;
    setStage("calm");
  }, []);

  const finish = useCallback(() => {
    try { sessionStorage.setItem(SEEN, "1"); } catch { /* ignore */ }
    setStage("choose");
  }, []);

  useEffect(() => {
    if (stage !== "calm") return;
    const t = window.setTimeout(finish, 2700);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    window.addEventListener("keydown", onKey);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", onKey); };
  }, [stage, finish]);

  return (
    <PageShell>
      {stage === "calm" && (
        <div role="dialog" aria-modal="true" aria-label="Getting ready" className="fixed inset-0 z-[60] overflow-hidden bg-background">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="glow-pool absolute left-1/2 top-1/2 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 opacity-70" />
            <HorizonSun className="left-1/2 top-[34%] w-[34rem] -translate-x-1/2 opacity-60 sm:w-[44rem]" />
            {SPARKS.map(([x, y, d], i) => (
              <span key={i} className="twinkle absolute size-1 rounded-full bg-amber" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} />
            ))}
          </div>
          <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
            <Logo size={44} zColor="var(--chalk)" className="calm-fade" />
            <h1 className="calm-fade mt-8 max-w-[18ch] text-[clamp(2rem,5vw,3.6rem)] font-bold leading-tight tracking-[-0.03em]" style={{ animationDelay: "350ms" }}>
              Let&rsquo;s shape something worth building.
            </h1>
            <p className="calm-fade mt-5 text-lg text-muted-foreground" style={{ animationDelay: "800ms" }}>Taking a moment to get ready for you.</p>
            <div className="mt-10 h-px w-40 bg-border" aria-hidden="true"><div className="calm-bar h-full bg-amber" /></div>
            <button type="button" onClick={finish} className="mt-10 text-sm text-night-meta underline underline-offset-4 hover:text-amber">Skip</button>
          </div>
        </div>
      )}

      <section aria-labelledby="start-h" className="relative isolate overflow-hidden">
        <HorizonSun className="-z-10 right-[-30rem] top-[-2rem] w-[46rem] opacity-60 md:right-[-16rem] md:top-[-5rem]" />
        <div className="mx-auto max-w-5xl px-5 pb-24 pt-16 md:px-8 md:pb-32 md:pt-24">
          <p className="rise-in text-[1.05rem] font-semibold text-amber">Start a project</p>
          <h1 id="start-h" className="rise-in mt-6 max-w-[20ch] text-[clamp(2.4rem,5.4vw,4.4rem)] font-bold leading-[1.04] tracking-[-0.03em]" style={{ "--i": 1 } as React.CSSProperties}>
            How would you like to begin?
          </h1>
          <p className="rise-in mt-6 max-w-[54ch] text-lg text-muted-foreground" style={{ "--i": 2 } as React.CSSProperties}>
            Pick whichever feels easier. Either way, a real person reads everything you send and replies within one business day.
          </p>

          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            <li className="rise-in" style={{ "--i": 3 } as React.CSSProperties}>
              <Link to="/brainstorm" className="spot group flex h-full flex-col rounded-chat border border-border-hi bg-card p-8 shadow-chat backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-amber">
                <MessageSquareText className="size-7 text-amber" aria-hidden="true" />
                <h2 className="mt-6 text-3xl">Think it through with Zel</h2>
                <p className="mt-3 flex-1 text-muted-foreground">Not sure exactly what you need? Zel, our AI brainstorming partner, asks the right questions, reads your files and links, and sketches a plan with you.</p>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold text-amber">Start brainstorming<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            </li>
            <li className="rise-in" style={{ "--i": 4 } as React.CSSProperties}>
              <Link to="/contact" className="spot group flex h-full flex-col rounded-chat border border-border bg-card p-8 backdrop-blur-md transition-[border-color,translate] duration-300 hover:-translate-y-1 hover:border-border-hi">
                <FileText className="size-7 text-amber" aria-hidden="true" />
                <h2 className="mt-6 text-3xl">I know what I need</h2>
                <p className="mt-3 flex-1 text-muted-foreground">Already clear on the project? Fill in a short form and we will reply to set up a free scope call.</p>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold text-foreground group-hover:text-amber">Open the form<ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
