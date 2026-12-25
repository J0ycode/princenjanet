"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

const photos = [
  { src: "heart", height: 1622, focus: "45% 50%", title: "Two hearts", alt: "Cartoon of the couple making a heart with their hands under a canopy of flowers." },
  { src: "carried", height: 1622, focus: "70% 50%", title: "Swept away", alt: "Cartoon of the groom carrying the laughing bride on a terrace above the sea." },
  { src: "sparkler-walk", height: 1622, focus: "42% 50%", title: "Hand in hand", alt: "Cartoon of the couple walking hand in hand between guests holding sparklers." },
  { src: "nose", height: 1827, focus: "50% 50%", title: "Close to you", alt: "Cartoon of the couple smiling nose to nose in church." },
  { src: "hug", height: 1824, focus: "60% 50%", title: "One journey", alt: "Illustration of the groom hugging the bride from behind, beside hanging green vines." },
  { src: "ballroom", height: 1824, focus: "40% 20%", title: "A golden glow", alt: "Cartoon of the couple in wedding dress and suit beneath chandeliers." },
  { src: "cake", height: 1622, focus: "50% 50%", title: "Sweet beginnings", alt: "Cartoon of the couple laughing as the groom feeds the bride wedding cake." },
];

// Ready-made sizes in /public/wedding/wheel, so no photo waits for the image optimizer.
const srcSet = (src: string, type: string) => [480, 640].map((w) => `/wedding/wheel/${src}-${w}.${type} ${w}w`).join(", ");
const SIZES = "(max-width: 899px) 65vw, 22vw";

export default function PhotoWheel() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [near, setNear] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(rootRef.current);
    // Fetch every photo before the wheel is reached; lazy loading alone leaves the hidden ones blank until they turn into view.
    const preload = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); preload.disconnect(); } }, { rootMargin: "1500px 0px" });
    preload.observe(rootRef.current);
    return () => { observer.disconnect(); preload.disconnect(); };
  }, []);

  useEffect(() => {
    if (!visible || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => setActive((active + 1) % photos.length), 1500);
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
          // Distance from the front photo, from -2 to 3; 3 and beyond are hidden at the back.
          const offset = Math.min(((i - active + 2 + photos.length) % photos.length) - 2, 3);
          return (
            <button type="button" className="wheel-photo" key={photo.src} data-offset={offset} tabIndex={Math.abs(offset) === 1 ? 0 : -1}
              aria-hidden={Math.abs(offset) > 1} aria-label={offset === 0 ? photo.alt : `Show photo: ${photo.title}`} onClick={() => setActive(i)}>
              <picture>
                <source type="image/avif" srcSet={srcSet(photo.src, "avif")} sizes={SIZES} />
                <img loading={near ? "eager" : "lazy"} decoding="async" sizes={SIZES} srcSet={srcSet(photo.src, "webp")} src={`/wedding/wheel/${photo.src}-640.webp`}
                  alt="" width={900} height={photo.height} style={{ objectPosition: photo.focus }} draggable={false} />
              </picture>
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
