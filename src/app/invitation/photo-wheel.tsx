"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const photos = [
  { src: "hands", title: "Hand in hand", alt: "A couple’s hands with wedding rings, resting beside peach roses." },
  { src: "bouquet", title: "In full bloom", alt: "A bouquet of peach and ivory roses tied with white ribbon." },
  { src: "promise", title: "One promise", alt: "A bride and groom holding hands in soft light." },
  { src: "candles", title: "A golden glow", alt: "Candles and white roses on gold stands." },
  { src: "rings", title: "Two rings", alt: "Two hands wearing wedding rings beside coral flowers." },
  { src: "sunset", title: "One journey", alt: "A couple walking hand in hand at sunset." },
];

export default function PhotoWheel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (paused || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((n) => (n + 1) % photos.length), 3500);
    return () => window.clearInterval(timer);
  }, [paused, held]);

  return (
    <div className="wheel" role="group" aria-label="Wedding photos" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
      <div className="wheel-stage">
        {photos.map((photo, i) => {
          // Distance from the front photo, from -2 to 3; 3 is hidden at the back.
          const offset = ((i - active + 2 + photos.length) % photos.length) - 2;
          return (
            <button type="button" className="wheel-photo" key={photo.src} data-offset={offset} tabIndex={Math.abs(offset) === 1 ? 0 : -1}
              aria-hidden={Math.abs(offset) > 1} aria-label={offset === 0 ? photo.alt : `Show photo: ${photo.title}`} onClick={() => setActive(i)}>
              <Image src={`/wedding/wheel-${photo.src}.webp`} alt="" width={1000} height={800} loading="lazy" unoptimized />
            </button>
          );
        })}
      </div>
      <div className="wheel-caption">
        <span className="wheel-number">{String(active + 1).padStart(2, "0")}</span>
        <span className="wheel-title">{photos[active].title}</span>
        <button type="button" className="wheel-pause" aria-label={paused ? "Play photos" : "Pause photos"} onClick={() => setPaused(!paused)}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d={paused ? "M8 5v14l11-7z" : "M7 5h3v14H7zM14 5h3v14h-3z"} /></svg>
        </button>
      </div>
    </div>
  );
}
