import { useEffect, useState } from "react";

import flap from "@/assets/envelope-flap.webp.asset.json";
import pocket from "@/assets/envelope-pocket.webp.asset.json";
import seal from "@/assets/envelope-seal.webp.asset.json";
import { Monogram } from "@/components/Monogram";

/** Full-screen sealed envelope. Tapping the wax seal opens it and reveals the page beneath. */
export function Envelope({ onOpened }: { onOpened: () => void }) {
  const [stage, setStage] = useState<"closed" | "opening" | "leaving" | "gone">("closed");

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
      const t = setTimeout(() => {
        setStage("leaving");
        onOpened();
      }, 900);
      return () => clearTimeout(t);
    }
    if (stage === "leaving") {
      const t = setTimeout(() => setStage("gone"), 1400);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [stage, onOpened]);

  if (stage === "gone") return null;

  const open = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onOpened();
      setStage("gone");
      return;
    }
    setStage("opening");
  };

  const opened = stage !== "closed";
  const leaving = stage === "leaving";

  return (
    <div
      className="env-layer fixed inset-0 z-50 flex justify-center bg-(image:--gradient-backdrop)"
      style={{ opacity: leaving ? 0 : 1, pointerEvents: leaving ? "none" : "auto" }}
    >
      <div
        className="relative h-dvh w-full max-w-[460px] overflow-hidden bg-(image:--gradient-envelope) shadow-2xl"
        style={{ perspective: "1200px" }}
      >
        <div
          className="env-layer pointer-events-none absolute inset-0 z-10"
          style={{ transform: leaving ? "translateY(60%)" : "none" }}
        >
          <img src={pocket.url} alt="" className="block h-full w-full" fetchPriority="high" />
        </div>

        <div
          className="env-layer pointer-events-none absolute inset-0 z-20 origin-top"
          style={{
            transform: opened ? "rotateX(110deg)" : "none",
            opacity: opened ? 0 : 1,
          }}
        >
          <img src={flap.url} alt="" className="block h-full w-full" fetchPriority="high" />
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
          }}
        >
          <img src={seal.url} alt="" className="block w-full" />
        </button>

        <p
          className="env-layer pointer-events-none absolute inset-x-0 bottom-[11%] z-30 text-center text-xl text-primary-foreground italic"
          style={{
            opacity: opened ? 0 : undefined,
            animation: opened ? "none" : "breathe 2.4s ease-in-out infinite",
          }}
        >
          Tap the seal to open
        </p>
      </div>
    </div>
  );
}
