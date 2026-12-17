"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * Photographic journey. Each scene is a real photo layered for depth and driven
 * by scroll progress (0..1): sky + cross, the basilica, carved doors that swing
 * open, the aisle with the couple, then the altar.
 */
type Window4 = [number, number, number, number];

const SCENES: { id: string; win: Window4; zoom: [number, number]; push: [number, number]; origin: string }[] = [
  { id: "sky", win: [-1, 0, 0.18, 0.27], zoom: [1.06, 1.22], push: [0, 0.27], origin: "50% 40%" },
  { id: "exterior", win: [0.18, 0.26, 0.34, 0.43], zoom: [1.0, 2.6], push: [0.3, 0.43], origin: "51% 86%" },
  { id: "aisle", win: [0.4, 0.48, 0.8, 0.88], zoom: [1.02, 1.22], push: [0.44, 0.86], origin: "50% 92%" },
  { id: "altar", win: [0.8, 0.9, 2, 3], zoom: [1.14, 1.04], push: [0.8, 1], origin: "50% 55%" },
];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const fade = (p: number, [a, b, c, d]: Window4) => Math.min(smooth(a, b, p), 1 - smooth(c, d, p));

export default function Stage({ progressRef }: { progressRef: RefObject<number> }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const layers = SCENES.map((s) => el.querySelector<HTMLElement>(`[data-scene="${s.id}"]`));
    const door = el.querySelector<HTMLElement>(".doors");
    const couple = el.querySelector<HTMLElement>(".couple");
    const cross = el.querySelector<HTMLElement>(".sky-cross");
    let eased = progressRef.current;
    let mx = 0, my = 0, px = 0, py = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const frame = () => {
      eased += (progressRef.current - eased) * 0.09;
      px += (mx - px) * 0.05;
      py += (my - py) * 0.05;
      const p = eased;

      SCENES.forEach((s, i) => {
        const layer = layers[i];
        if (!layer) return;
        const o = fade(p, s.win);
        layer.style.opacity = o.toFixed(3);
        layer.style.visibility = o > 0.001 ? "visible" : "hidden";
        if (o <= 0.001) return;
        const t = smooth(s.push[0], s.push[1], p);
        const z = s.zoom[0] + (s.zoom[1] - s.zoom[0]) * t;
        const img = layer.firstElementChild as HTMLElement | null;
        if (img) img.style.transform = `translate3d(${(-px * 14).toFixed(2)}px, ${(-py * 10).toFixed(2)}px, 0) scale(${z.toFixed(4)})`;
      });

      if (cross) cross.style.transform = `translate3d(calc(-50% + ${(px * 10).toFixed(2)}px), ${(py * 8 - smooth(0, 0.25, p) * 60).toFixed(2)}px, 0)`;

      if (door) {
        const show = fade(p, [0.33, 0.37, 0.47, 0.5]);
        door.style.opacity = show.toFixed(3);
        door.style.visibility = show > 0.001 ? "visible" : "hidden";
        door.style.setProperty("--open", smooth(0.39, 0.48, p).toFixed(4));
      }

      if (couple) {
        const t = smooth(0.48, 0.8, p);
        couple.style.transform = `translate3d(calc(-50% + ${(-px * 34).toFixed(2)}px), ${(-py * 14).toFixed(2)}px, 0) scale(${(1 + t * 0.32).toFixed(4)})`;
      }

      raf = requestAnimationFrame(frame);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [progressRef]);

  return (
    <div className="stage" ref={root}>
      {SCENES.map((s) => (
        <div key={s.id} className={`scene scene-${s.id}`} data-scene={s.id}>
          <div className="scene-img" style={{ backgroundImage: `url(/betrothal/scenes/${s.id}.webp)`, transformOrigin: s.origin }} />
          {s.id === "sky" && (
            <svg className="sky-cross" viewBox="0 0 60 90" aria-hidden="true">
              <path d="M26 0h8v24h22v8H34v58h-8V32H4v-8h22z" />
            </svg>
          )}
          {s.id === "aisle" && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="couple" src="/betrothal/scenes/couple.webp" alt="" />
          )}
        </div>
      ))}
      <div className="doors" aria-hidden="true">
        <div className="door-arch">
          <div className="door-light" />
          <div className="leaf leaf-l" />
          <div className="leaf leaf-r" />
        </div>
      </div>
      <div className="grade" />
    </div>
  );
}
