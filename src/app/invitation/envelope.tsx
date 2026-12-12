"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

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
        announce();
        return;
      }
      const distance = pin.offsetHeight - window.innerHeight;
      const p = distance > 0 ? clamp(-pin.getBoundingClientRect().top / distance) : 1;
      el.style.setProperty("--p", p.toFixed(4));
      pin.style.setProperty("--p", p.toFixed(4));
      el.dataset.flap = p > 0.3 ? "back" : "front";
      el.dataset.card = p > 0.3 ? "out" : "in";
      if (p > 0.45) pin.dataset.burst = "true";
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
          <Image src="/wedding/pj-lace-card-v3.webp" alt="" width={638} height={550} preload unoptimized />
          <p className="lace-names">Prince &amp; Janat</p>
          <p className="lace-date">26 January 2027</p>
        </div>
        <Image className="envelope" src="/wedding/pj-envelope.webp" alt="" width={638} height={765} preload unoptimized />
      </div>
      <span className="scroll-cue" aria-hidden="true">Scroll<span className="scroll-cue-arrow">⌄</span></span>
      <p className="accessible-copy">Save the date. Prince and Janat, 26 January 2027, Avittathur, Thrissur.</p>
    </div>
  );
}
