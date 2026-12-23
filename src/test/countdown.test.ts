import { describe, expect, it } from "vitest";

import { NIKAH_AT, timeLeft } from "@/lib/countdown";

describe("countdown to the Nikah", () => {
  it("counts down to 10th January 2027, 10:30 a.m. India time", () => {
    expect(NIKAH_AT).toBe(new Date("2027-01-10T10:30:00+05:30").getTime());
  });

  it("splits the time left into days, hours, minutes and seconds", () => {
    const now = new Date("2027-01-09T09:28:59+05:30").getTime();
    expect(timeLeft(NIKAH_AT, now)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1 });
  });

  it("stops once the Nikah has started", () => {
    expect(timeLeft(NIKAH_AT, NIKAH_AT)).toBeNull();
    expect(timeLeft(NIKAH_AT, NIKAH_AT + 60_000)).toBeNull();
  });
});
