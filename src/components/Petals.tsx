import type { CSSProperties } from "react";

// Fixed values (no randomness) so the server and the browser draw the same petals.
const petals = [
  { left: 8, size: 11, dur: 13, delay: 0, drift: 50 },
  { left: 22, size: 14, dur: 16, delay: 5, drift: -30 },
  { left: 37, size: 10, dur: 12, delay: 2.5, drift: 40 },
  { left: 52, size: 13, dur: 15, delay: 8, drift: -45 },
  { left: 66, size: 11, dur: 14, delay: 1, drift: 30 },
  { left: 79, size: 15, dur: 17, delay: 6.5, drift: -55 },
  { left: 91, size: 10, dur: 13, delay: 3.5, drift: -25 },
];

/** A light scattering of rose petals drifting down the screen. Decorative only. */
export function Petals() {
  return (
    <div
      aria-hidden="true"
      data-testid="petals"
      className="petals pointer-events-none fixed inset-0 z-40 overflow-hidden"
    >
      {petals.map((p) => (
        <span
          key={p.left}
          className="petal"
          style={
            {
              left: `${p.left}%`,
              "--size": `${p.size}px`,
              "--dur": `${p.dur}s`,
              "--delay": `${p.delay}s`,
              "--drift": `${p.drift}px`,
            } as CSSProperties
          }
        >
          <span />
        </span>
      ))}
    </div>
  );
}
