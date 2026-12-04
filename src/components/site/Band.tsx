import type { CSSProperties, ReactNode } from "react";

type Slant = "u" | "d" | null;

/**
 * A full-width colour band whose edges are cut on a slant: the "seam" from our logo, repeated down the page.
 * Edges alternate direction so the page zig-zags like the Z. `top` must match the `bottom` of the band above it.
 * An amber seam line is drawn along each top edge.
 */
export function Band({ tone, top = null, bottom = null, children, className = "" }: { tone: "night" | "day"; top?: Slant; bottom?: Slant; children: ReactNode; className?: string }) {
  // u: the edge rises to the right; d: it falls to the right. Heights are measured from the band's own top or bottom.
  const tl = top === "u" ? "var(--cut)" : "0px";
  const tr = top === "d" ? "var(--cut)" : "0px";
  const bl = bottom === "d" ? "calc(100% - var(--cut))" : "100%";
  const br = bottom === "u" ? "calc(100% - var(--cut))" : "100%";
  const clip = `polygon(0 ${tl}, 100% ${tr}, 100% ${br}, 0 ${bl})`;
  const style = { "--cut": "clamp(26px, 4.5vw, 68px)", marginTop: top ? "calc(var(--cut) * -1)" : undefined } as CSSProperties;
  return (
    <div className="band relative" style={style}>
      <div className={`band-in ${tone === "day" ? "theme-day" : "theme-night"} ${className}`} style={{ clipPath: clip, paddingTop: top ? "var(--cut)" : undefined, paddingBottom: bottom ? "var(--cut)" : undefined }}>
        {children}
      </div>
      {top && (
        <svg aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 w-full" style={{ height: "var(--cut)" }} viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="0" y1={top === "u" ? 100 : 0} x2="100" y2={top === "u" ? 0 : 100} stroke="#F2A93B" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
      )}
    </div>
  );
}

/** Wraps each child in a Band, alternating dark and cream with slanted edges that zig-zag. The first is always dark. */
export function Bands({ children }: { children: ReactNode }) {
  const items = (Array.isArray(children) ? children.flat(Infinity) : [children]).filter(Boolean) as ReactNode[];
  return (
    <>
      {items.map((child, i) => (
        <Band key={i} tone={i % 2 === 0 ? "night" : "day"} top={i === 0 ? null : i % 2 === 1 ? "u" : "d"} bottom={i === items.length - 1 ? null : i % 2 === 0 ? "u" : "d"}>
          {child}
        </Band>
      ))}
    </>
  );
}
