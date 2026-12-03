import { Fragment } from "react";

/** A slow, quiet strip of keywords. The band variant is dark with hairlines; the plain one sits between sections. */
export function Ticker({ items, variant = "plain" }: { items: string[]; variant?: "plain" | "band" }) {
  const band = variant === "band";
  const row = (k: string) => (
    <ul key={k} className="flex shrink-0 items-center gap-9 pr-9" aria-hidden={k === "b" ? "true" : undefined}>
      {items.map((t) => (
        <Fragment key={t}>
          <li className={band ? "flex items-center gap-9 whitespace-nowrap text-[0.8rem] font-medium uppercase tracking-[0.22em] text-chalk/75" : "whitespace-nowrap text-lg text-muted-foreground"}>
            <span aria-hidden="true" className={band ? "inline-block size-1.5 rotate-45 bg-amber" : "inline-block text-amber"}>{band ? "" : "\u25C6"}</span>{t}
          </li>
        </Fragment>
      ))}
    </ul>
  );
  return (
    <div className={"marquee-wrap overflow-hidden " + (band ? "border-y border-border-hi bg-[oklch(0.17_0.03_222)] py-3.5" : "border-y border-border py-4")}>
      <div className="marquee flex w-max">{row("a")}{row("b")}</div>
    </div>
  );
}
