import type { ReactNode } from "react";
import type { GlyphKey, Kind } from "@/lib/blueprint-viz";

/** Box size every node is drawn in. Arrows attach to the middle of the left and right edge. */
export const NODE_W = 196;
export const NODE_H = 78;

/** Outline of each kind of box. None of them is a plain rectangle. */
export const SHAPES: Record<Kind, { d: string; lip?: string; cy: number }> = {
  // speech bubble with a tail
  channel: { d: "M22 0H174Q196 0 196 22V44Q196 66 174 66H50L32 78L34 66H22Q0 66 0 44V22Q0 0 22 0Z", cy: 33 },
  // hexagonal chip
  ai: { d: "M20 0H176L196 39L176 78H20L0 39Z", cy: 39 },
  // ticket with a notch on each side where the arrows plug in
  tool: { d: "M16 0H180Q196 0 196 16V30a9 9 0 0 0 0 18V62Q196 78 180 78H16Q0 78 0 62V48a9 9 0 0 0 0-18V16Q0 0 16 0Z", cy: 39 },
  // database cylinder
  data: { d: "M0 10A98 10 0 0 1 196 10V68A98 10 0 0 1 0 68Z", lip: "M0 10A98 10 0 0 0 196 10", cy: 42 },
  // cloud
  memory: { d: "M44 72C16 72 6 46 26 38C16 16 46 6 62 21C72 0 114 -2 126 21C142 8 172 14 170 37C194 38 200 68 172 72Z", cy: 38 },
  // rounded pill
  human: { d: "M39 0H157A39 39 0 0 1 157 78H39A39 39 0 0 1 39 0Z", cy: 39 },
};

const S = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Each widget is drawn in a 24 x 24 box and animates a little (see the bp-w-* rules in styles.css). */
const ART: Record<GlyphKey, ReactNode> = {
  ai: (
    <>
      <path className="bp-w-spin" style={{ transformOrigin: "12px 12px" }} d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" {...S} strokeOpacity={0.55} />
      <path className="bp-w-twinkle" style={{ transformOrigin: "12px 12px" }} d="M12 7l1.5 3.5L17 12l-3.5 1.5L12 17l-1.5-3.5L7 12l3.5-1.5z" {...S} fill="currentColor" fillOpacity={0.25} />
    </>
  ),
  brain: (
    <>
      <path d="M12 5.2C11 3.6 8.3 3.6 7.2 5.2 5.3 5.4 4.2 7.2 4.8 8.8 3.5 9.8 3.5 11.8 4.8 12.8 4.4 14.6 5.8 16.2 7.6 16 8.5 17.6 11 17.7 12 16.1V5.2Z" {...S} />
      <path d="M12 5.2C13 3.6 15.7 3.6 16.8 5.2 18.7 5.4 19.8 7.2 19.2 8.8 20.5 9.8 20.5 11.8 19.2 12.8 19.6 14.6 18.2 16.2 16.4 16 15.5 17.6 13 17.7 12 16.1" {...S} />
      <path d="M8 9.2c1 .1 1.8.8 2 1.8M16 9.2c-1 .1-1.8.8-2 1.8M8.4 13c.9-.2 1.7.1 2.3.8M15.6 13c-.9-.2-1.7.1-2.3.8" {...S} strokeOpacity={0.7} />
      <circle className="bp-w-pulse" cx="9.6" cy="7.4" r="0.9" fill="currentColor" />
      <circle className="bp-w-pulse bp-w-d2" cx="14.6" cy="10.2" r="0.9" fill="currentColor" />
      <circle className="bp-w-pulse bp-w-d3" cx="9.4" cy="14" r="0.9" fill="currentColor" />
      <path d="M12 17.5v3M9.5 20.5h5" {...S} />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8.2" r="3.4" {...S} />
      <path d="M5.2 20c.4-3.8 3.2-6 6.8-6s6.4 2.2 6.8 6" {...S} />
    </>
  ),
  chat: (
    <>
      <path d="M4 6.5C4 5.1 5.1 4 6.5 4h11C18.9 4 20 5.1 20 6.5v7c0 1.4-1.1 2.5-2.5 2.5H11l-4.5 4v-4h0C5.1 16 4 14.9 4 13.5z" {...S} />
      <circle className="bp-w-dot" cx="8.5" cy="10" r="1" fill="currentColor" />
      <circle className="bp-w-dot bp-w-d2" cx="12" cy="10" r="1" fill="currentColor" />
      <circle className="bp-w-dot bp-w-d3" cx="15.5" cy="10" r="1" fill="currentColor" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5z" {...S} />
      <path d="M9 8.6c-.3.6-.2 1.6.6 2.9s1.9 2.1 3 2.6c.7.3 1.4.1 1.7-.4l.2-.7-1.6-.8-.6.6c-.8-.4-1.6-1.2-2-2l.6-.6-.8-1.6z" fill="currentColor" stroke="none" />
    </>
  ),
  phone: (
    <path className="bp-w-wiggle" style={{ transformOrigin: "12px 12px" }} d="M6.6 3.8 9 3.5l1.6 4-1.7 1.3c.9 1.8 2.3 3.3 4.2 4.3l1.4-1.6 3.8 1.7-.3 2.4c-.1.9-.9 1.6-1.8 1.6C9.7 17.2 4.8 12 4.8 5.6c0-.9.8-1.7 1.8-1.8z" {...S} />
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" {...S} />
      <path className="bp-w-flap" d="M4 7l8 6 8-6" {...S} />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" {...S} />
      <path d="M3.5 12h17" {...S} strokeOpacity={0.7} />
      <ellipse className="bp-w-globe" cx="12" cy="12" rx="3.6" ry="8.5" {...S} />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2.2" {...S} />
      <path d="M4 10h16M8.5 3.5v3.5M15.5 3.5v3.5" {...S} />
      <path className="bp-w-check" pathLength={1} d="M8.6 15l2.3 2.3 4.6-4.8" {...S} strokeWidth={1.9} />
    </>
  ),
  bell: (
    <>
      <g className="bp-w-wiggle" style={{ transformOrigin: "12px 4px" }}>
        <path d="M6 16.5c1-1 1.4-2.3 1.4-4V10a4.6 4.6 0 0 1 9.2 0v2.5c0 1.7.4 3 1.4 4z" {...S} />
        <path d="M10.2 19.4a2 2 0 0 0 3.6 0" {...S} />
      </g>
      <path className="bp-w-pulse" d="M4 8.5a8.5 8.5 0 0 1 2-3M20 8.5a8.5 8.5 0 0 0-2-3" {...S} strokeOpacity={0.6} />
    </>
  ),
  card: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.2" {...S} />
      <path d="M3.5 10h17" {...S} strokeWidth={2.4} />
      <path d="M7 15h3.5" {...S} />
      <rect className="bp-w-pulse" x="15" y="13.4" width="2.6" height="2" rx=".5" fill="currentColor" stroke="none" />
    </>
  ),
  search: (
    <g className="bp-w-scan" style={{ transformOrigin: "12px 12px" }}>
      <circle cx="10.5" cy="10.5" r="5.6" {...S} />
      <path d="m15 15 5 5" {...S} strokeWidth={2} />
      <path d="M8 10.5h5" {...S} strokeOpacity={0.6} />
    </g>
  ),
  contacts: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2.2" {...S} />
      <circle cx="9" cy="10.6" r="2.1" {...S} />
      <path d="M5.8 16c.4-1.7 1.6-2.5 3.2-2.5s2.8.8 3.2 2.5M14.5 10h3.5M14.5 13.5h3.5" {...S} />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6.2" rx="7" ry="2.7" {...S} />
      <path d="M5 6.2v11.6c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7V6.2M5 12c0 1.5 3.1 2.7 7 2.7s7-1.2 7-2.7" {...S} />
      <circle className="bp-w-pulse" cx="16.2" cy="17.8" r=".9" fill="currentColor" />
    </>
  ),
  doc: (
    <>
      <path d="M6.5 3.5h7.6l4.4 4.4v11.1c0 .8-.7 1.5-1.5 1.5H6.5c-.8 0-1.5-.7-1.5-1.5V5c0-.8.7-1.5 1.5-1.5z" {...S} />
      <path d="M14 3.7V8h4.3" {...S} />
      <path className="bp-w-lines" d="M8.5 12h7M8.5 15h7M8.5 18h4" {...S} />
    </>
  ),
  chart: (
    <>
      <path d="M4 20h16" {...S} />
      <rect className="bp-w-bar" x="6" y="12" width="3" height="8" rx=".6" fill="currentColor" fillOpacity={0.3} {...{ stroke: "currentColor", strokeWidth: 1.4 }} />
      <rect className="bp-w-bar bp-w-d2" x="10.5" y="7" width="3" height="13" rx=".6" fill="currentColor" fillOpacity={0.3} {...{ stroke: "currentColor", strokeWidth: 1.4 }} />
      <rect className="bp-w-bar bp-w-d3" x="15" y="9.5" width="3" height="10.5" rx=".6" fill="currentColor" fillOpacity={0.3} {...{ stroke: "currentColor", strokeWidth: 1.4 }} />
    </>
  ),
  form: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" {...S} />
      <path d="M9 4V3h6v1" {...S} />
      <path d="m8 10 1.2 1.2L11 9.4M8 15l1.2 1.2L11 14.4M13 10.4h3M13 15.4h3" {...S} />
    </>
  ),
  cog: (
    <>
      <circle className="bp-w-spin" style={{ transformOrigin: "12px 12px" }} cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" strokeWidth={3} strokeDasharray="2.4 2.26" strokeOpacity={0.9} />
      <circle cx="12" cy="12" r="5.4" {...S} />
      <circle cx="12" cy="12" r="2.1" {...S} />
    </>
  ),
};

/** A widget drawn at (x, y) with the given size. Colour comes from `color`. */
export function Glyph({ k, x, y, size, color }: { k: GlyphKey; x: number; y: number; size: number; color: string }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 24 24" style={{ color, overflow: "visible" }} aria-hidden="true">
      {ART[k]}
    </svg>
  );
}
