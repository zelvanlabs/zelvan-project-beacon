// Decorative striped "horizon sun" that sits behind the hero glass and the first row of cards.
// Pure SVG: a circle cut flat at the horizon, with stripes that get thicker towards the bottom.
// It rises once on load and drifts down slowly as you scroll (CSS only, off for reduced motion).

const STRIPES = Array.from({ length: 24 }, (_, i) => ({
  y: 22 + i * 32 + i * i * 0.35,
  h: 3 + (i / 23) * 15,
}));

export function HorizonSun({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={"pointer-events-none absolute " + className}>
      <div className="sun-drift">
        <div className="sun-rise">
          <svg viewBox="0 0 900 760" className="block h-auto w-full" focusable="false">
            <defs>
              <linearGradient id="horizon-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--amber)" stopOpacity="0.6" />
                <stop offset="1" stopColor="var(--horizon-coral)" stopOpacity="0.5" />
              </linearGradient>
              <mask id="horizon-stripes" maskUnits="userSpaceOnUse" x="0" y="0" width="900" height="760">
                <rect width="900" height="760" fill="black" />
                <circle cx="450" cy="450" r="450" fill="white" />
                {STRIPES.map((s, i) => (
                  <rect key={i} x="0" y={s.y} width="900" height={s.h} fill="black" />
                ))}
              </mask>
            </defs>
            <g mask="url(#horizon-stripes)">
              <circle cx="450" cy="450" r="450" fill="url(#horizon-fill)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
