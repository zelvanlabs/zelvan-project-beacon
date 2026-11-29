import { useId } from "react";

// Seam mark: a disc cut into two interlocking halves along a Z-shaped line, with an amber seam.
export function Logo({ zColor = "var(--ink)", size = 32, className }: { zColor?: string; size?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  const m = `seam-${id}`;
  const onDark = zColor.includes("chalk");
  const lower = onDark ? "#4F9AA3" : "#1F5C63";
  return (
    <svg viewBox="8 8 84 84" fill="none" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <defs>
        <mask id={m}>
          <rect width="100" height="100" fill="black" />
          <circle cx="50" cy="50" r="42" fill="white" />
          <polyline points="-5,36 62,36 38,64 105,64" stroke="black" strokeWidth="7" fill="none" />
        </mask>
      </defs>
      <g mask={`url(#${m})`}>
        <polygon points="0,0 100,0 100,64 38,64 62,36 0,36" fill={zColor} />
        <polygon points="0,36 62,36 38,64 100,64 100,100 0,100" fill={lower} />
      </g>
      <path d="M60.5 38L39.5 62" stroke="#F2A33A" strokeWidth="5" />
    </svg>
  );
}

// Wordmark: "zelvan labs" where the "v" is split down the middle: left stroke in the text colour, right stroke amber.
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className} style={{ letterSpacing: "-0.01em", whiteSpace: "nowrap" }} aria-label="zelvan labs">
      <span className="font-bold" aria-hidden="true">zel</span>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 620 546"
        style={{ display: "inline-block", width: "0.6em", height: "0.52em", margin: "0 0.03em 0 0.05em", verticalAlign: "baseline" }}
      >
        <polygon points="0,0 175,0 310,332 310,546 223,546" fill="currentColor" />
        <polygon points="620,0 445,0 310,332 310,546 397,546" fill="#F2A33A" />
      </svg>
      <span className="font-bold" aria-hidden="true">an</span>
      <span className="font-normal" aria-hidden="true">{" "}labs</span>
    </span>
  );
}
