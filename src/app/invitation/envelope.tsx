"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Share of the scroll spent parting the flowers and breaking the seal, before the flap lifts.
const OPEN_START = 0.3;

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** One half of the wax seal; the two halves meet along a jagged crack. */
function WaxSeal({ half }: { half: "left" | "right" }) {
  return (
    <svg className={`seal-half seal-${half}`} viewBox="0 0 120 120" focusable="false">
      <defs>
        <radialGradient id={`wax-${half}`} cx=".36" cy=".28" r=".85">
          <stop className="wax-light" offset="0" /><stop className="wax-mid" offset=".5" /><stop className="wax-dark" offset="1" />
        </radialGradient>
      </defs>
      <path fill={`url(#wax-${half})`} d="M60 5 C73 3 80 11 91 16 C103 22 107 33 112 44 C118 57 112 68 110 80 C106 94 94 99 83 108 C72 116 59 113 46 112 C32 111 24 101 14 91 C4 80 7 68 6 55 C5 41 13 32 23 22 C34 11 46 8 60 5z" />
      <circle className="seal-ring" cx="60" cy="60" r="39" />
      <g className="seal-hearts">
        <path d="M49 79 C34 67 28 58 32 49 C36 41 46 43 49 51 C52 43 62 41 66 49 C70 58 64 67 49 79z" />
        <path d="M71 79 C56 67 50 58 54 49 C58 41 68 43 71 51 C74 43 84 41 88 49 C92 58 86 67 71 79z" />
      </g>
    </svg>
  );
}

export default function Envelope() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const pin = el?.closest<HTMLElement>(".lake-pin");
    if (!el || !pin) return;
    let opened = false;
    let frame = 0;
    const announce = () => {
      if (opened) return;
      opened = true;
      el.dataset.open = "true";
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      frame = 0;
      if (reduced.matches) {
        el.style.removeProperty("--p");
        pin.style.removeProperty("--p");
        pin.style.removeProperty("--z");
        announce();
        return;
      }
      const distance = pin.offsetHeight - window.innerHeight;
      const scrolled = distance > 0 ? clamp(-pin.getBoundingClientRect().top / distance) : 1;
      const z = clamp(scrolled / OPEN_START);
      const p = clamp((scrolled - OPEN_START) / (1 - OPEN_START));
      pin.style.setProperty("--z", z.toFixed(4));
      if (z > 0.6) pin.dataset.seal = "broken";
      else delete pin.dataset.seal;
      el.style.setProperty("--p", p.toFixed(4));
      pin.style.setProperty("--p", p.toFixed(4));
      el.dataset.flap = p > 0.3 ? "back" : "front";
      el.dataset.card = p > 0.3 ? "out" : "in";
      // The flowers burst out as the card rises, and reset once the envelope is closed again.
      if (p > 0.45) pin.dataset.burst = "true";
      else if (p < 0.05) delete pin.dataset.burst;
      if (p >= 1) announce();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <div className="stationery" ref={ref} data-open="false" data-flap="front" data-card="in">
      <div className="paper-layers" aria-hidden="true">
        <span className="envelope-lining" />
        <span className="folded-flap" />
        <div className="lace">
          <Image src="/wedding/pj-lace-card-bright.webp" alt="" width={638} height={550} preload unoptimized />
          <p className="lace-names">Prince &amp; Janat</p>
          <p className="lace-date">26 January 2027</p>
        </div>
        <Image className="envelope" src="/wedding/pj-envelope-bright.webp" alt="" width={1914} height={2295} preload unoptimized />
      </div>
      <span className="seal" aria-hidden="true">
        <WaxSeal half="left" />
        <WaxSeal half="right" />
      </span>
      <span className="scroll-cue" aria-hidden="true">Scroll<span className="scroll-cue-arrow">⌄</span></span>
      <p className="accessible-copy">Save the date. Prince and Janat, 26 January 2027, Avittathur, Thrissur.</p>
    </div>
  );
}
