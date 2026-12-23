import { useEffect, useRef, useState } from "react";

import flap from "@/assets/envelope-flap.webp.asset.json";
import pocket from "@/assets/envelope-pocket.webp.asset.json";
import seal from "@/assets/envelope-seal.webp.asset.json";
import { Monogram } from "@/components/Monogram";

type Stage = "closed" | "opening" | "peek" | "sliding" | "leaving" | "gone";

/** How far (px) the card must be pulled up before it lets go and opens: a small slide is enough. */
export const SLIDE_THRESHOLD = 24;

/** If the guest hasn't slid the card after this long (ms), it opens by itself. */
export const AUTO_OPEN_MS = 6000;

/**
 * Full-screen sealed envelope, opened in steps: (1) tapping the wax seal lifts the flap and the
 * card peeks out, (2) the guest slides the card up out of the pocket, then the envelope fades
 * away to reveal the page beneath, which the guest scrolls (3).
 */
export function Envelope({ onOpened }: { onOpened: () => void }) {
  const [stage, setStage] = useState<Stage>("closed");
  const [dragging, setDragging] = useState(false);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (stage === "gone") return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [stage]);

  useEffect(() => {
    if (stage === "opening") {
      const t = setTimeout(() => setStage("peek"), 1000);
      return () => clearTimeout(t);
    }
    if (stage === "sliding") {
      const t = setTimeout(() => {
        setStage("leaving");
        onOpened();
      }, 900);
      return () => clearTimeout(t);
    }
    if (stage === "leaving") {
      const t = setTimeout(() => setStage("gone"), 1100);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stage, onOpened]);

  // Step 2: the card follows the finger anywhere on the screen. The pull is written straight to a
  // CSS variable so the card moves with the finger without re-drawing the whole envelope.
  useEffect(() => {
    const layer = layerRef.current;
    if (stage !== "peek" || !layer) return undefined;
    let active = false;
    let id = -1;
    let startY = 0;
    let pull = 0;
    const down = (e: PointerEvent) => {
      if (active) return;
      active = true;
      id = e.pointerId;
      startY = e.clientY;
      pull = 0;
      setDragging(true);
    };
    const move = (e: PointerEvent) => {
      if (!active || e.pointerId !== id) return;
      pull = Math.max(-320, Math.min(12, e.clientY - startY));
      layer.style.setProperty("--pull", `${pull}px`);
    };
    const end = (e: PointerEvent) => {
      if (!active || e.pointerId !== id) return;
      active = false;
      setDragging(false);
      if (pull <= -SLIDE_THRESHOLD) setStage("sliding");
      else layer.style.setProperty("--pull", "0px");
    };
    layer.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    return () => {
      layer.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
    };
  }, [stage]);

  // The timer: a guest who doesn't slide still gets to the card. It waits while a finger is down.
  useEffect(() => {
    if (stage !== "peek" || dragging) return undefined;
    const t = setTimeout(() => setStage("sliding"), AUTO_OPEN_MS);
    return () => clearTimeout(t);
  }, [stage, dragging]);

  if (stage === "gone") return null;

  const open = () => {
    setStage("opening");
  };

  const opened = stage !== "closed";
  const slid = stage === "sliding" || stage === "leaving";
  const leaving = stage === "leaving";
  const peek = stage === "peek";
  const cardShift = slid ? "translateY(-3%)" : peek ? "translateY(calc(20% + var(--pull, 0px)))" : "translateY(26%)";
  const pocketShift = slid ? "translateY(78%)" : peek ? "translateY(calc(var(--pull, 0px) * -0.35))" : "none";

  return (
    <div
      ref={layerRef}
      data-stage={stage}
      className="env-layer fixed inset-0 z-50 flex touch-none justify-center bg-(image:--gradient-backdrop) select-none"
      style={{
        opacity: leaving ? 0 : 1,
        pointerEvents: leaving ? "none" : "auto",
        ...(peek ? { cursor: dragging ? "grabbing" : "grab" } : {}),
      }}
    >
      <div
        className="relative h-dvh w-full max-w-[460px] overflow-hidden bg-(image:--gradient-envelope) shadow-2xl"
        style={{ perspective: "1200px" }}
      >
        {/* The card, tucked inside the pocket until the envelope opens */}
        <div
          aria-hidden="true"
          className="env-card absolute inset-x-[7%] top-[12%] z-[5] h-[80%] rounded-t-[999px] rounded-b-md border border-primary/80 p-1.5 shadow-(--shadow-soft)"
          style={{ transform: cardShift, ...(dragging ? { transition: "none" } : {}) }}
        >
          <div className="flex h-full flex-col items-center rounded-t-[999px] rounded-b-sm border border-accent/60 bg-(image:--gradient-card) px-4 pt-[9vh] text-center">
            <p lang="ar" dir="rtl" className="font-arabic text-[1.35rem] leading-loose text-accent">
              بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
            <Monogram className="mt-[4vh] h-[17vh] text-primary" />
            <p className="eyebrow mt-[4vh] text-[0.6875rem] text-accent">Wedding Invitation</p>
            <p className="mt-[2vh] font-script text-[2.6rem] leading-tight">
              Imran <span className="mx-1.5 text-accent">&amp;</span> Muskan
            </p>
            <p className="mt-[2vh] text-base tracking-[0.28em]">10 · 01 · 2027</p>
          </div>
        </div>

        <div
          className="env-pocket pointer-events-none absolute inset-0 z-10"
          style={{ transform: pocketShift, ...(dragging ? { transition: "none" } : {}) }}
        >
          <img
            src={pocket.url}
            alt=""
            className="block h-full w-full brightness-[0.8]"
            fetchPriority="high"
          />
        </div>

        <div
          className="env-layer pointer-events-none absolute inset-0 z-20 origin-top"
          style={{
            transform: opened ? "rotateX(110deg)" : "none",
            opacity: opened ? 0 : 1,
          }}
        >
          <img
            src={flap.url}
            alt=""
            className="block h-full w-full brightness-[0.8]"
            fetchPriority="high"
          />
          <div className="absolute inset-x-0 top-[6%] flex flex-col items-center text-gold-soft">
            <Monogram
              title="Imran and Muskan"
              className="h-[27vh] drop-shadow-[0_2px_2px_rgb(0_0_0/0.45)]"
            />
            <p className="eyebrow mt-[2.2vh] text-[0.6875rem] opacity-85">Imran &amp; Muskan</p>
          </div>
        </div>

        <button
          type="button"
          onClick={open}
          aria-label="Open the invitation"
          disabled={opened}
          className="env-layer absolute top-[59%] left-1/2 z-30 aspect-square w-[min(62%,30vh,280px)] cursor-pointer rounded-full drop-shadow-[0_10px_12px_rgb(0_0_0/0.55)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft hover:brightness-110"
          style={{
            transform: `translate(-50%, -50%) scale(${opened ? 1.3 : 1})`,
            opacity: opened ? 0 : 1,
            pointerEvents: opened ? "none" : "auto",
          }}
        >
          <img src={seal.url} alt="" className="block w-full brightness-[0.85]" />
        </button>

        <p
          className="env-layer pointer-events-none absolute inset-x-0 bottom-[11%] z-30 text-center text-xl text-gold-soft italic"
          style={{
            opacity: opened ? 0 : undefined,
            animation: opened ? "none" : "breathe 2.4s ease-in-out infinite",
          }}
        >
          <span className="eyebrow mb-1 block text-[0.625rem] not-italic opacity-70">Step 1 of 3</span>
          Tap the seal to open
        </p>

        <button
          type="button"
          onClick={() => setStage("sliding")}
          disabled={!peek}
          tabIndex={peek ? 0 : -1}
          aria-hidden={!peek}
          className="env-layer absolute bottom-[8%] left-1/2 z-30 -translate-x-1/2 cursor-pointer rounded-md px-4 py-2 text-center text-xl text-gold-soft italic focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft"
          style={{ opacity: peek ? 1 : 0, pointerEvents: peek ? "auto" : "none" }}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="nudge-up mx-auto mb-1 h-8 w-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 11l6-6 6 6M6 18l6-6 6 6" />
          </svg>
          <span className="eyebrow mb-1 block text-[0.625rem] not-italic opacity-70">Step 2 of 3</span>
          Slide the card up
        </button>
      </div>
    </div>
  );
}
