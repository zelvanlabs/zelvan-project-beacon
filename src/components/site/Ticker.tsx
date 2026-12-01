import { Fragment } from "react";

export function Ticker({ items, variant = "plain" }: { items: string[]; variant?: "plain" | "band" }) {
  const row = (k: string) => (
    <ul key={k} className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={k === "b" ? "true" : undefined}>
      {items.map((t) => (
        <Fragment key={t}>
          <li className={variant === "band" ? "whitespace-nowrap text-lg font-semibold text-primary-foreground" : "whitespace-nowrap text-lg text-muted-foreground"}>
            <span aria-hidden="true" className={"mr-10 inline-block " + (variant === "band" ? "text-primary-foreground/60" : "text-amber")}>&#9670;</span>{t}
          </li>
        </Fragment>
      ))}
    </ul>
  );
  return (
    <div className={"marquee-wrap overflow-hidden py-4 " + (variant === "band" ? "bg-amber" : "border-y border-border")}>
      <div className="marquee flex w-max">{row("a")}{row("b")}</div>
    </div>
  );
}
