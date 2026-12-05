import { ContactArt } from "@/components/site/SectionArt";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { useContent } from "@/lib/content";
import { SectionHead } from "@/components/site/Sections";

const needs = ["Chatbot", "AI agent or automation", "AI receptionist", "Not sure yet"] as const;
const field = "mt-2 block w-full rounded-lg border border-input bg-card px-3 py-2.5 text-base text-foreground placeholder:text-night-meta focus-visible:outline-2 focus-visible:outline-ring aria-[invalid=true]:border-destructive";

// Static site: the form opens the visitor's email app with the message filled in.
export function Contact() {
  const c = useContent("site.contact");
  const [name, setName] = useState("");
  const [need, setNeed] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});

  function submit(e: FormEvent) {
    e.preventDefault();
    const errs: { name?: string; message?: string } = {};
    if (!name.trim()) errs.name = "Please tell us your name.";
    if (message.trim().length < 10) errs.message = "A few words about what you need, please.";
    setErrors(errs);
    const first = Object.keys(errs)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    const subject = `Enquiry${need ? `: ${need}` : ""} from ${name.trim()}`;
    const body = `${message.trim()}\n\nName: ${name.trim()}${need ? `\nInterested in: ${need}` : ""}`;
    window.location.href = `mailto:${c.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const err = (k: "name" | "message") => (errors[k] ? <p id={`${k}-err`} className="mt-1.5 text-[0.95rem] text-destructive">{errors[k]}</p> : null);
  const aria = (k: "name" | "message") => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});

  return (
    <section id="contact" aria-labelledby="contact-h" className="hairline relative isolate overflow-hidden">
      <div className="glow-pool pointer-events-none absolute -right-40 bottom-0 -z-10 h-[36rem] w-[36rem] opacity-60" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <div className="md:col-span-5">
          <SectionHead n="04" label="Contact" id="contact-h" title={c.title} />
          <p className="reveal mt-6 max-w-[45ch] text-muted-foreground">{c.text}</p>
          <ul className="reveal mt-8 space-y-3 text-foreground">
            {c.bullets.map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span aria-hidden="true" className="grid size-5 place-items-center rounded-full bg-amber/15 text-xs text-amber">&#10003;</span>
                {t}
              </li>
            ))}
          </ul>
          <p className="reveal mt-8 text-muted-foreground">
            Prefer to write directly?{" "}
            <a href={`mailto:${c.email}`} className="text-amber underline underline-offset-4">{c.email}</a>
          </p>
          <div className="reveal mt-10 hidden max-w-sm md:block"><ContactArt /></div>
        </div>
        <div className="reveal rounded-chat border border-border bg-card p-6 shadow-chat backdrop-blur-md md:col-span-6 md:col-start-7 md:p-9">
          <form noValidate onSubmit={submit} className="space-y-6">
            <div>
              <label htmlFor="name" className="font-medium">Your name</label>
              <input id="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={field} {...aria("name")} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="need" className="font-medium">What do you need? <span className="font-normal text-night-meta">(optional)</span></label>
              <select id="need" value={need} onChange={(e) => setNeed(e.target.value)} className={field}>
                <option value="">Choose one</option>
                {needs.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="font-medium">Message</label>
              <textarea id="message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} className={field} placeholder="What do you want to automate or answer, and who is it for?" {...aria("message")} />
              {err("message")}
            </div>
            <Button type="submit" size="lg" className="rounded-lg font-semibold">Write the email</Button>
            <p className="text-[0.95rem] text-night-meta">This opens your email app with your message ready to send. We reply within one business day.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
