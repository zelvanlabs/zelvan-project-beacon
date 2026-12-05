import { Send } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useEffect, useRef, useState } from "react";

type Msg = { from: "visitor" | "zel"; text: string };

const intro: Msg[] = [
  { from: "visitor", text: "Hi, we get the same support questions all day. Could you build us a chatbot, and automate the follow-ups too?" },
  { from: "zel", text: "Yes. We start with a free 30-minute scope call to understand your questions and documents." },
  { from: "zel", text: "Then you get a fixed written quote. While we build, you see a working demo every week." },
  { from: "zel", text: "When it's ready we launch it on your site and stay on for changes. Anything you'd like to know?" },
];

const chips: { q: string; a: string; scroll?: boolean }[] = [
  { q: "How long does a project take?", a: "Typical small projects take 2 to 6 weeks, depending on scope. You get a timeline in the quote before we start." },
  { q: "Who owns the code?", a: "You do. Once the project is paid for, the code and everything we build for it is yours." },
  { q: "Can you work with my existing site?", a: "Yes. We can add to or extend the site you have, or rebuild it if that makes more sense. We'll tell you honestly which." },
  { q: "Talk to a human", a: "Of course. Taking you to the contact form now, a real person reads every message.", scroll: true },
];

export function ChatDemo() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [ready, setReady] = useState(false);
  const [used, setUsed] = useState<string[]>([]);
  const logRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setMsgs(intro);
      setReady(true);
      return;
    }
    let t = 400;
    intro.forEach((m, i) => {
      if (m.from === "zel") {
        timers.current.push(window.setTimeout(() => setTyping(true), t));
        t += 900;
      }
      timers.current.push(
        window.setTimeout(() => {
          setTyping(false);
          setMsgs((prev) => [...prev, m]);
          if (i === intro.length - 1) setReady(true);
        }, t),
      );
      t += m.from === "visitor" ? 700 : 500;
    });
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, typing]);

  function ask(c: (typeof chips)[number]) {
    setUsed((u) => [...u, c.q]);
    setMsgs((prev) => [...prev, { from: "visitor", text: c.q }, { from: "zel", text: c.a }]);
    if (c.scroll) {
      window.setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        document.getElementById("name")?.focus({ preventScroll: true });
      }, 600);
    }
  }

  return (
    <section
      id="demo"
      aria-label="Scripted chat demo"
      className="flex h-[32rem] flex-col rounded-chat border border-border bg-chat text-foreground shadow-chat backdrop-blur-md"
    >
      <div className="flex h-1 overflow-hidden rounded-t-chat" aria-hidden="true"><span className="flex-1 bg-[#8CC3A4]" /><span className="flex-1 bg-amber" /><span className="flex-1 bg-[#E2866A]" /></div>
      <header className="flex items-center justify-between gap-3 border-b border-border px-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#19B8A6]" aria-hidden="true"><Logo size={26} zColor="#0b2229" /></span>
          <div className="min-w-0">
            <p className="truncate font-bold leading-tight">Demo assistant</p>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground"><span className="pulse-dot size-2 rounded-full bg-[#19B8A6]" aria-hidden="true" />Online</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-border-hi px-3 py-1 text-xs text-muted-foreground">Scripted demo</span>
      </header>
      <div ref={logRef} role="log" aria-live="polite" aria-relevant="additions" className="flex-1 space-y-3 overflow-y-auto px-6 py-5">
        {msgs.map((m, i) => (
          <p
            key={i}
            className={
              "msg-in max-w-[85%] rounded-bubble px-4 py-2.5 text-[0.98rem] leading-snug " +
              (m.from === "visitor" ? "ml-auto bg-amber text-primary-foreground" : "border border-border bg-bubble/60 text-foreground")
            }
          >
            <span className="sr-only">{m.from === "visitor" ? "Visitor: " : "Assistant: "}</span>
            {m.text}
          </p>
        ))}
        {typing && (
          <div className="flex w-fit gap-1 rounded-bubble border border-border bg-bubble/60 px-4 py-3" aria-label="Assistant is typing">
            {[0, 1, 2].map((d) => (
              <span key={d} className="typing-dot block size-1.5 rounded-full bg-foreground" style={{ animationDelay: `${d * 150}ms` }} />
            ))}
          </div>
        )}
      </div>
      <div className="border-t border-border px-6 py-4">
        {ready && (
          <ul className="flex flex-wrap gap-2" aria-label="Ask a question">
            {chips.filter((c) => !used.includes(c.q) || c.scroll).map((c) => (
              <li key={c.q}>
                <button
                  type="button"
                  onClick={() => ask(c)}
                  className="rounded-lg border border-border-hi px-3 py-1.5 text-sm text-foreground transition-colors hover:border-amber hover:text-amber focus-visible:outline-amber"
                >
                  {c.q}
                </button>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-3 flex items-center gap-2 rounded-full border border-border-hi px-4 py-2 text-sm text-night-meta" aria-hidden="true">
          Pick a question above<span className="ml-auto grid size-8 place-items-center rounded-full bg-amber text-primary-foreground"><Send className="size-4" /></span>
        </div>
      </div>
    </section>
  );
}
