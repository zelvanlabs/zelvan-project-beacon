import { useEffect, useRef } from "react";
import { TURNSTILE_SITE_KEY } from "@/config/security";

type TS = { render: (el: HTMLElement, o: Record<string, unknown>) => string; reset: (id?: string) => void; remove: (id?: string) => void };
declare global { interface Window { turnstile?: TS } }

let loader: Promise<void> | null = null;
function load() {
  if (window.turnstile) return Promise.resolve();
  loader ??= new Promise<void>((res, rej) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true; s.onload = () => res(); s.onerror = () => rej(new Error("captcha failed to load"));
    document.head.appendChild(s);
  });
  return loader;
}

export const captchaEnabled = Boolean(TURNSTILE_SITE_KEY);

// Renders the widget and reports a token. Call the returned ref's reset() after each use (tokens are single use).
export function Turnstile({ onToken, resetKey }: { onToken: (t: string) => void; resetKey: number }) {
  const box = useRef<HTMLDivElement>(null);
  const id = useRef<string | undefined>(undefined);
  useEffect(() => {
    if (!captchaEnabled) return;
    let dead = false;
    void load().then(() => {
      if (dead || !box.current || !window.turnstile) return;
      id.current = window.turnstile.render(box.current, {
        sitekey: TURNSTILE_SITE_KEY, theme: "dark", callback: (t: string) => onToken(t),
        "expired-callback": () => onToken(""), "error-callback": () => onToken(""),
      });
    }).catch(() => undefined);
    return () => { dead = true; try { if (id.current) window.turnstile?.remove(id.current); } catch { /* ignore */ } };
  }, [onToken]);
  useEffect(() => { onToken(""); try { if (id.current) window.turnstile?.reset(id.current); } catch { /* ignore */ } }, [resetKey, onToken]);
  return captchaEnabled ? <div ref={box} className="min-h-[65px]" /> : null;
}
