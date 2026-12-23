import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState, type CSSProperties, type ReactNode } from "react";

import { Countdown } from "@/components/Countdown";
import { Envelope } from "@/components/Envelope";
import { Monogram } from "@/components/Monogram";
import { Petals } from "@/components/Petals";

const TITLE = "Imran & Muskan — Wedding Invitation";
const DESCRIPTION =
  "With the blessings of Allah, join us for the Nikah of Mohammad Imran and Muskan on Sunday, 10th January 2027 in Vijayawada, followed by the Valima on 11th January.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const events = [
  {
    name: "Nikah",
    note: "Insha Allah",
    day: "Sunday",
    date: "10th January 2027",
    time: "10:30 a.m.",
    place: ["Near Aqsa Masjid,", "Sanath Nagar, Vijayawada"],
  },
  {
    name: "Lunch",
    note: "After the Nikah",
    day: "Sunday",
    date: "10th January 2027",
    time: "12:30 p.m.",
    place: [] as string[],
  },
  {
    name: "Valima Dinner",
    note: "Reception",
    day: "Monday",
    date: "11th January 2027",
    time: "7:30 p.m.",
    place: ["Saisudha Function Hall,", "Mahadevapuram Colony, Vijayawada"],
  },
];

function Reveal({ i, children, className }: { i: number; children: ReactNode; className?: string }) {
  return (
    <div className={`reveal ${className ?? ""}`} style={{ "--i": i } as CSSProperties}>
      {children}
    </div>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const handleOpened = useCallback(() => setOpen(true), []);

  useEffect(() => {
    if (!open || scrolled) return;
    const onScroll = () => {
      if (window.scrollY > 40) setScrolled(true);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open, scrolled]);

  return (
    <>
      <Envelope onOpened={handleOpened} />
      {open && <Petals />}
      {open && (
        <div
          aria-hidden={scrolled}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center bg-linear-to-t from-wine-deep from-60% to-transparent pt-16 pb-4"
          style={{ opacity: scrolled ? 0 : 1, transition: "opacity 0.6s ease" }}
        >
          <p className="scroll-hint text-center text-lg text-gold-soft italic">
            <span className="eyebrow mb-1 block text-[0.625rem] not-italic opacity-70">Step 3 of 3</span>
            Scroll down to read
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="nudge-down mx-auto mt-1 h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </p>
        </div>
      )}

      <main data-open={open} className="mx-auto max-w-2xl px-4 py-5 text-center sm:py-10">
        <div className="rounded-t-[999px] rounded-b-md border border-primary/80 p-1.5 shadow-(--shadow-soft)">
          <div className="rounded-t-[999px] rounded-b-sm border border-accent/60 bg-(image:--gradient-card) px-6 pt-24 pb-16 sm:px-14 sm:pt-32 sm:pb-20">
            {/* Opening */}
            <header>
              <Reveal i={0}>
                <p lang="ar" dir="rtl" className="font-arabic text-[1.7rem] leading-loose text-accent">
                  بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
                </p>
                <p className="mt-1 text-base text-muted-foreground italic">
                  In the Name of Allah,
                  <br />
                  the Most Beneficent, the Most Merciful
                </p>
              </Reveal>

              <Reveal i={1} className="mt-12">
                <Monogram title="Imran and Muskan monogram" className="mx-auto h-44 text-primary sm:h-52" />
              </Reveal>

              <Reveal i={2} className="mt-10">
                <p className="eyebrow text-accent">Wedding Invitation</p>
                <h1 className="mt-6 font-script text-6xl leading-tight font-normal sm:text-7xl">
                  Imran <span className="mx-2 text-accent">&amp;</span> Muskan
                </h1>
                <p className="mt-5 text-lg tracking-[0.28em]">10 · 01 · 2027</p>
                <p className="eyebrow mt-2 text-xs text-muted-foreground">Vijayawada</p>
              </Reveal>

              <Reveal i={3} className="mt-10">
                <Countdown />
              </Reveal>
            </header>

            <div className="ornament my-14" />

            {/* The invitation */}
            <section aria-label="Invitation" className="mx-auto max-w-md">
              <h2 className="text-2xl font-semibold">Mr. Mohammad Rasheed</h2>
              <p className="mt-3 text-pretty">
                solicits your gracious presence with family &amp; friends on the auspicious occasion
                of the marriage of his elder son
              </p>

              <p className="mt-9 text-base text-muted-foreground italic">Barkhurdar</p>
              <p className="font-script text-5xl leading-snug">Mohammad Imran</p>

              <p className="eyebrow my-5 text-xs text-accent">with</p>

              <p className="text-base text-muted-foreground italic">Noor-e-Chashmi</p>
              <p className="font-script text-5xl leading-snug">Muskan</p>
              <p className="mt-3 text-base text-muted-foreground italic">
                (Elder daughter of Abdul Rehamtunnisa (Late),
                <br />
                Sanath Nagar)
              </p>
            </section>

            <div className="ornament my-14" />

            {/* Events */}
            <section aria-label="Programme">
              <p className="eyebrow text-accent">The Celebrations</p>
              <ul className="mt-8 divide-y divide-border">
                {events.map((e) => (
                  <li key={e.name} className="py-9 first:pt-2 last:pb-2">
                    <p className="text-base text-muted-foreground italic">{e.note}</p>
                    <h3 className="mt-1 font-script text-[2.1rem] leading-tight font-normal">
                      {e.name}
                    </h3>
                    <dl className="mx-auto mt-5 grid max-w-sm grid-cols-[1fr_auto_1fr] items-center gap-x-3 border-y border-accent/60 py-3">
                      <div>
                        <dt className="sr-only">Day</dt>
                        <dd className="eyebrow text-xs tracking-[0.16em] whitespace-nowrap">{e.day}</dd>
                      </div>
                      <div className="border-x border-accent/60 px-3">
                        <dt className="sr-only">Date</dt>
                        <dd className="text-lg leading-tight font-semibold">{e.date}</dd>
                      </div>
                      <div>
                        <dt className="sr-only">Time</dt>
                        <dd className="eyebrow text-xs tracking-[0.16em] whitespace-nowrap">{e.time}</dd>
                      </div>
                    </dl>
                    {e.place.length > 0 && (
                      <p className="mt-4">
                        {e.place.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </section>

            <div className="ornament my-14" />

            <footer>
              <p className="text-muted-foreground italic">With best compliments from near &amp; dear</p>
              <Monogram className="mx-auto mt-8 h-16 text-accent" />
            </footer>
          </div>
        </div>
      </main>
    </>
  );
}
