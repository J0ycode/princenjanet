"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { readPageUrl, serverPageUrl, shareOrCopy, subscribePageUrl } from "./share";

const photos = [
  { src: "hands", title: "Hand in hand", alt: "Cartoon of Prince and Janat side by side, hand in hand, with hearts above them." },
  { src: "promise", title: "One promise", alt: "Cartoon of Prince on one knee, offering a ring to a delighted Janat." },
  { src: "rings", title: "Two rings", alt: "Cartoon of the couple exchanging rings under a rose arch." },
  { src: "candles", title: "A golden glow", alt: "Cartoon of the couple dancing close together by candlelight." },
  { src: "bouquet", title: "In full bloom", alt: "Cartoon of a laughing Janat behind a huge bouquet of peach and ivory roses." },
  { src: "sunset", title: "One journey", alt: "Cartoon of the couple among coconut palms and paddy fields at sunset." },
];

/** Six cartoons on a 3D wheel: the front one faces you, the rest tilt away above and below. */
export function PhotoWheel() {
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
              <Image src={`/betrothal/couple/toon-${photo.src}.webp`} alt="" width={930} height={1500} loading="lazy" sizes="(max-width: 899px) 72vw, 360px" draggable={false} />
            </button>
          );
        })}
      </div>
      <p className="wheel-caption" aria-live="polite">{photos[active].title}</p>
    </div>
  );
}

/** Google Calendar wants UTC as YYYYMMDDTHHMMSSZ. */
const calStamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, "");

export function Actions({ iso, title, location, details }: { iso: string; title: string; location: string; details: string }) {
  const pageUrl = useSyncExternalStore(subscribePageUrl, readPageUrl, serverPageUrl);
  const [status, setStatus] = useState("");
  const start = Date.parse(iso);

  const share = async () => {
    setStatus(await shareOrCopy({ title, text: details, url: pageUrl || window.location.href }));
    window.setTimeout(() => setStatus(""), 4000);
  };

  const calendar = Number.isNaN(start)
    ? ""
    : `https://calendar.google.com/calendar/render?${new URLSearchParams({
        action: "TEMPLATE",
        text: title,
        dates: `${calStamp(start)}/${calStamp(start + 2 * 3600_000)}`,
        location,
        details: pageUrl ? `${details} ${pageUrl}` : details,
      })}`;

  return (
    <div className="actions">
      {calendar && (
        <a className="btn btn-solid" href={calendar} target="_blank" rel="noopener noreferrer">
          <span>Add to Google Calendar</span><span className="sr-only"> (opens in a new tab)</span><span className="btn-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"><path d="M4 12 12 4M6 4h6v6" /></svg></span>
        </a>
      )}
      <button type="button" className="btn" onClick={share}><span>Share the invitation</span><span className="btn-icon" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"><path d="M4 12 12 4M6 4h6v6" /></svg></span></button>
      <p className="action-status" aria-live="polite">{status}</p>
    </div>
  );
}
