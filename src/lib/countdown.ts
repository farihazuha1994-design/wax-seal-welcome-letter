/** The Nikah: Sunday 10th January 2027, 10:30 a.m. in Vijayawada (India time, UTC+5:30). */
export const NIKAH_AT = Date.UTC(2027, 0, 10, 5, 0, 0);

export type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

/** Whole days, hours, minutes and seconds from `now` until `target`; null once it has passed. */
export function timeLeft(target: number, now: number): TimeLeft | null {
  const total = Math.floor((target - now) / 1000);
  if (total <= 0) return null;
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}
