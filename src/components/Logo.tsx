export function Logo({ zColor = "var(--ink)", size = 32, className }: { zColor?: string; size?: number; className?: string }) {
  return (
    <svg viewBox="14 14 72 72" fill="none" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <rect x="14" y="14" width="72" height="16" fill={zColor} />
      <rect x="14" y="70" width="72" height="16" fill={zColor} />
      <path d="M50 36H86L50 64H14Z" fill="#F2A33A" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className} style={{ letterSpacing: "-0.01em" }}>
      <span className="font-bold">zelvan</span>
      <span className="font-normal">labs</span>
    </span>
  );
}
