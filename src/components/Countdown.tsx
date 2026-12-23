import { useEffect, useState } from "react";

import { NIKAH_AT, timeLeft, type TimeLeft } from "@/lib/countdown";

const pad = (n: number) => String(n).padStart(2, "0");

/** Live countdown to the Nikah. Starts ticking in the browser; hides itself once the time has come. */
export function Countdown() {
  // undefined until the browser has mounted, so the server and browser draw the same thing first
  const [left, setLeft] = useState<TimeLeft | null | undefined>(undefined);

  useEffect(() => {
    const tick = () => setLeft(timeLeft(NIKAH_AT, Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  if (left === null) return null;

  const parts = [
    { label: "Days", value: left ? String(left.days) : "--" },
    { label: "Hours", value: left ? pad(left.hours) : "--" },
    { label: "Mins", value: left ? pad(left.minutes) : "--" },
    { label: "Secs", value: left ? pad(left.seconds) : "--" },
  ];

  return (
    <div role="timer" aria-label="Time left until the Nikah" className="mx-auto max-w-xs">
      <p className="eyebrow text-xs text-accent">Counting down to the Nikah</p>
      <dl className="mt-4 grid grid-cols-4 divide-x divide-accent/60 border-y border-accent/60 py-3">
        {parts.map((p) => (
          <div key={p.label} className="flex flex-col-reverse px-1">
            <dt className="eyebrow text-[0.625rem] tracking-[0.16em] text-muted-foreground">
              {p.label}
            </dt>
            <dd className="text-3xl leading-tight font-semibold tabular-nums">{p.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
