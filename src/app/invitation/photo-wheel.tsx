"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const photos = [
  { src: "hands", title: "Hand in hand", alt: "Cartoon of the bride and groom side by side, hand in hand, with hearts above them." },
  { src: "bouquet", title: "In full bloom", alt: "Cartoon of a laughing bride behind a huge bouquet of peach and ivory roses." },
  { src: "promise", title: "One promise", alt: "Cartoon of the groom on one knee, offering a ring to the delighted bride." },
  { src: "candles", title: "A golden glow", alt: "Cartoon of the couple dancing close together by candlelight." },
  { src: "rings", title: "Two rings", alt: "Cartoon of the couple exchanging rings under a rose arch." },
  { src: "sunset", title: "One journey", alt: "Cartoon of the couple among coconut palms and paddy fields at sunset." },
];

export default function PhotoWheel() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((active + 1) % photos.length), 3500);
    return () => window.clearTimeout(timer);
  }, [active, visible]);

  // Touch only: a sideways swipe turns the wheel, an up or down swipe still scrolls the page.
  const endSwipe = (event: PointerEvent) => {
    const distance = swipeStart.current === null ? 0 : event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) > 30) setActive((active + (distance < 0 ? 1 : -1) + photos.length) % photos.length);
  };

  return (
    <div className="wheel" role="group" aria-label="Cartoons of the couple" ref={rootRef}>
      <div className="wheel-stage" onPointerDown={(e) => { if (e.pointerType !== "mouse") swipeStart.current = e.clientX; }}
        onPointerUp={endSwipe} onPointerCancel={() => { swipeStart.current = null; }}>
        {photos.map((photo, i) => {
          // Distance from the front photo, from -2 to 3; 3 is hidden at the back.
          const offset = ((i - active + 2 + photos.length) % photos.length) - 2;
          return (
            <button type="button" className="wheel-photo" key={photo.src} data-offset={offset} tabIndex={Math.abs(offset) === 1 ? 0 : -1}
              aria-hidden={Math.abs(offset) > 1} aria-label={offset === 0 ? photo.alt : `Show photo: ${photo.title}`} onClick={() => setActive(i)}>
              <Image src={`/wedding/toon-${photo.src}.webp`} alt="" width={930} height={1500} loading="lazy" sizes="(max-width: 899px) 48vw, 18vw" draggable={false} />
            </button>
          );
        })}
      </div>
      <div className="wheel-caption">
        <span className="wheel-number">{String(active + 1).padStart(2, "0")}</span>
        <span className="wheel-title">{photos[active].title}</span>
      </div>
    </div>
  );
}
