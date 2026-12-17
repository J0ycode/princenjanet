"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

// Repeatable pseudo-random values so server and client render the same layout.
const scatter = (i: number, seed: number) => {
  const n = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return n - Math.floor(n);
};
const vars = (v: Record<string, string>) => v as CSSProperties;
const clamp = (n: number) => Math.min(1, Math.max(0, n));

function Jasmine() {
  return (
    <svg viewBox="-12 -12 24 24" focusable="false">
      {[0, 72, 144, 216, 288].map((t) => <ellipse key={t} cy="-6.4" rx="3.4" ry="5.4" transform={`rotate(${t})`} />)}
      <circle r="2" />
    </svg>
  );
}

/** Four-point star used for every sparkle on the page. */
function Star() {
  return <svg viewBox="-10 -10 20 20" focusable="false"><path d="M0 -10C1 -2 2 -1 10 0 2 1 1 2 0 10-1 2-2 1-10 0-2-1-1-2 0-10z" /></svg>;
}

/** Gold stars twinkling and glitter drifting down across the opening screen. */
export function Glitter() {
  return (
    <div className="glitter" aria-hidden="true">
      {Array.from({ length: 26 }, (_, i) => (
        <span key={`s${i}`} className="twinkle" style={vars({
          "--x": `${(scatter(i, 21) * 100).toFixed(1)}%`,
          "--y": `${(scatter(i, 22) * 100).toFixed(1)}%`,
          "--size": `${(8 + scatter(i, 23) * 18).toFixed(1)}px`,
          "--dur": `${(2.4 + scatter(i, 24) * 3).toFixed(2)}s`,
          "--delay": `${(-scatter(i, 25) * 5).toFixed(2)}s`,
        })}><Star /></span>
      ))}
      {Array.from({ length: 40 }, (_, i) => (
        <span key={`g${i}`} className={i % 4 ? "flake" : "flake petal"} style={vars({
          "--x": `${(scatter(i, 31) * 100).toFixed(1)}%`,
          "--size": `${(3 + scatter(i, 32) * 6).toFixed(1)}px`,
          "--dur": `${(9 + scatter(i, 33) * 10).toFixed(2)}s`,
          "--delay": `${(-scatter(i, 34) * 18).toFixed(2)}s`,
          "--sway": `${(scatter(i, 35) * 80 - 40).toFixed(0)}px`,
        })}>{i % 4 ? null : <Jasmine />}</span>
      ))}
    </div>
  );
}

/** A short trail of gold stars behind the mouse pointer (mouse only, motion allowed). */
export function SparkleTrail() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    let last = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.timeStamp - last < 45) return;
      last = e.timeStamp;
      const el = document.createElement("span");
      el.className = "trail";
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      el.style.setProperty("--r", `${Math.round(Math.random() * 180)}deg`);
      el.innerHTML = '<svg viewBox="-10 -10 20 20"><path d="M0 -10C1 -2 2 -1 10 0 2 1 1 2 0 10-1 2-2 1-10 0-2-1-1-2 0-10z"/></svg>';
      document.body.appendChild(el);
      el.addEventListener("animationend", () => el.remove(), { once: true });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}

/** Splits a name into letters that write in one after another. */
export function Letters({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <span className="letters" aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden="true" style={vars({ "--d": `${(delay + i * 0.07).toFixed(2)}s` })}>{ch}</span>
      ))}
    </span>
  );
}

const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeIn = (x: number) => x * x * x;

/** Wax seal: a hand-poured burgundy blob with the couple's interlocked rings and initials pressed into it. */
function WaxSeal() {
  // Uneven poured edge: points round a circle, joined by curves through their midpoints.
  const pts = Array.from({ length: 18 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const r = 90 + (scatter(i, 51) - 0.5) * 14;
    return [100 + Math.cos(a) * r, 100 + Math.sin(a) * r];
  });
  const mid = (i: number) => {
    const [x1, y1] = pts[i % 18], [x2, y2] = pts[(i + 1) % 18];
    return `${((x1 + x2) / 2).toFixed(1)} ${((y1 + y2) / 2).toFixed(1)}`;
  };
  const blob = `M${mid(17)}` + pts.map(([x, y], i) => ` Q${x.toFixed(1)} ${y.toFixed(1)} ${mid(i)}`).join("") + "Z";
  return (
    <svg className="wax" viewBox="0 0 200 200" focusable="false">
      <defs>
        <radialGradient id="wax" cx=".38" cy=".32" r=".75">
          <stop offset="0" stopColor="#b2354a" /><stop offset=".55" stopColor="#8a1f30" /><stop offset="1" stopColor="#5e1220" />
        </radialGradient>
        <linearGradient id="emboss" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dc95" /><stop offset=".5" stopColor="#c8921e" /><stop offset="1" stopColor="#8a5a00" />
        </linearGradient>
      </defs>
      <path d={blob} fill="url(#wax)" stroke="#5e1220" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="100" cy="100" r="68" fill="none" stroke="#5e1220" strokeWidth="5" opacity=".55" />
      <circle cx="100" cy="100" r="68" fill="none" stroke="#c4566a" strokeWidth="1.2" opacity=".6" transform="translate(-1.5 -1.5)" />
      <g className="wax-press">
        <circle cx="86" cy="86" r="22" fill="none" stroke="url(#emboss)" strokeWidth="5" />
        <circle cx="114" cy="86" r="22" fill="none" stroke="url(#emboss)" strokeWidth="5" />
        <text x="100" y="140" textAnchor="middle" className="wax-initials">P &amp; J</text>
      </g>
    </svg>
  );
}

/**
 * Pinned scene, "Set me as a seal upon your heart": an invitation card rises, a satin ribbon
 * unrolls across it, a wax seal drops and is pressed, and the line writes itself in.
 */
export function Rings({ line }: { line: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const pin = ref.current;
    if (!pin) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const span = pin.offsetHeight - window.innerHeight;
      const p = reduced ? 1 : clamp(-pin.getBoundingClientRect().top / Math.max(1, span));
      pin.style.setProperty("--p", p.toFixed(4));
      pin.style.setProperty("--e", easeInOut(clamp(p / 0.32)).toFixed(4));
      pin.style.setProperty("--r", easeInOut(clamp((p - 0.28) / 0.2)).toFixed(4));
      pin.style.setProperty("--d", easeIn(clamp((p - 0.46) / 0.14)).toFixed(4));
      pin.style.setProperty("--k", clamp((p - 0.6) / 0.25).toFixed(4));
      pin.dataset.joined = p > 0.6 ? "true" : "false";
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    // Landing: the first time the section fills a third of the screen, light blooms and petals fall.
    const land = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { pin.dataset.landed = "true"; land.disconnect(); }
    }, { threshold: 0.35 });
    land.observe(pin.querySelector(".rings-stage")!);
    return () => {
      cancelAnimationFrame(raf);
      land.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="rings-pin" ref={ref} aria-label="The promise">
      <div className="rings-stage">
        <span className="land-glow" aria-hidden="true" />
        <Petals />
        <div className="seal-scene">
          <div className="seal-card">
            <p className="seal-kicker">The promise</p>
            <p className="seal-verse">Set me as a seal<br />upon your heart</p>
            <p className="seal-source">Song of Songs 8:6</p>
            <div className="seal-ribbon" aria-hidden="true" />
            <div className="seal-spot" aria-hidden="true">
              <span className="seal-shadow" />
              <span className="seal-ripple" />
              <div className="seal-drop"><WaxSeal /></div>
              <div className="ring-burst">
                {Array.from({ length: 28 }, (_, i) => {
                  const a = scatter(i, 11) * Math.PI * 2;
                  const r = 0.4 + scatter(i, 12) * 0.6;
                  return (
                    <span key={i} className={i % 3 ? "spark" : "spark jasmine"} style={vars({
                      "--x": (Math.cos(a) * r).toFixed(3),
                      "--y": (Math.sin(a) * r).toFixed(3),
                      "--spin": `${(scatter(i, 13) * 540 - 270).toFixed(0)}deg`,
                      "--size": `${(6 + scatter(i, 14) * 12).toFixed(1)}px`,
                    })}>{i % 3 ? null : <Jasmine />}</span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        <p className="rings-line" aria-label={line}>
          {line.split(" ").map((word, i) => (
            <span key={i} aria-hidden="true" style={vars({ "--i": String(i) })}>{word}</span>
          ))}
        </p>
      </div>
    </section>
  );
}

/** Adds .in to every .reveal as it enters the viewport. */
export function Reveals() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.2 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** Days, hours, minutes and seconds until the ceremony. Renders nothing until a real date is set. */
export function Countdown({ iso }: { iso: string }) {
  const target = Date.parse(iso);
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    if (Number.isNaN(target)) return;
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  if (Number.isNaN(target) || now === null) return null;
  const left = Math.max(0, target - now);
  const parts: [string, number][] = [
    ["days", Math.floor(left / 864e5)],
    ["hours", Math.floor(left / 36e5) % 24],
    ["minutes", Math.floor(left / 6e4) % 60],
    ["seconds", Math.floor(left / 1e3) % 60],
  ];
  return (
    <div className="countdown" role="timer" aria-label="Time until the betrothal">
      {parts.map(([label, n]) => (
        <div key={label}><span className="num">{String(n).padStart(2, "0")}</span><span className="unit">{label}</span></div>
      ))}
    </div>
  );
}

/** Ink line drawing of a Kerala church front. */
export function ChurchFront() {
  return (
    <svg className="church" viewBox="0 0 600 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cypress" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3f6b3a" /><stop offset=".55" stopColor="#6f9a55" /><stop offset="1" stopColor="#355c33" />
        </linearGradient>
        <linearGradient id="walk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe6d6" /><stop offset="1" stopColor="#d9ccb4" />
        </linearGradient>
      </defs>
      <g className="church-wall">
        <path d="M230 260V120c0-30 30-40 40-60h60c10 20 40 30 40 60v140z" />
        <path d="M180 260V158l50-26v128zM420 260V158l-50-26v128zM120 260v-70l60-32v102zM480 260v-70l-60-32v102z" />
        <path d="M270 60c0-24 60-24 60 0z" className="church-roof" />
      </g>
      <path d="M272 260h56l42 40H230z" fill="url(#walk)" />
      <path d="M300 260v40" stroke="#c9b892" strokeWidth="1" strokeDasharray="4 5" />
      {[[34, 236, .7], [70, 266, 1], [104, 272, .82], [496, 272, .82], [530, 266, 1], [566, 236, .7]].map(([x, base, s]) => (
        <g key={x} transform={`translate(${x} ${base}) scale(${s})`}>
          <g className="cypress" style={vars({ "--delay": `${(-scatter(x, 61) * 4).toFixed(2)}s` })}>
            <path d="M-2 0h4v10h-4z" fill="#6b4a2b" />
            <path d="M0 -170c-18 40-20 110-14 170h28c6-60 4-130-14-170z" fill="url(#cypress)" />
          </g>
        </g>
      ))}
      <g className="church-lit">
        <path d="M282 92h36v54h-36z M292 150h16v40h-16z" />
        <path d="M196 170h22v34h-22z M382 170h22v34h-22z M150 196h16v26h-16z M434 196h16v26h-16z" />
        <path d="M270 214c0-22 60-22 60 0v46h-60z" />
      </g>
      <g className="church-line">
        <path d="M300 4v28M290 14h20" />
        <path d="M230 260V120c0-30 30-40 40-60h60c10 20 40 30 40 60v140" />
        <path d="M270 60c0-24 60-24 60 0" />
        <path d="M180 260V158l50-26M420 260V158l-50-26" />
        <path d="M120 260v-70l60-32M480 260v-70l-60-32" />
        <path d="M60 260h480" />
        <path d="M230 158h140M230 120h140" />
        <path d="M282 92h36v54h-36zM292 150h16v40h-16zM270 214c0-22 60-22 60 0v46" />
        <path d="M196 170h22v34h-22zM382 170h22v34h-22zM150 196h16v26h-16zM434 196h16v26h-16z" />
      </g>
    </svg>
  );
}

/** The opening screen's sky: a low sun glow, drifting clouds and doves flying past. */
export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <span className="sun" />
      {[0, 1, 2, 3].map((i) => (
        <span key={`c${i}`} className="cloud" style={vars({
          "--y": `${(6 + i * 9 + scatter(i, 71) * 6).toFixed(1)}%`,
          "--w": `${(140 + scatter(i, 72) * 160).toFixed(0)}px`,
          "--dur": `${(70 + scatter(i, 73) * 50).toFixed(0)}s`,
          "--delay": `${(-scatter(i, 74) * 90).toFixed(0)}s`,
        })} />
      ))}
      {[0, 1, 2].map((i) => (
        <span key={`b${i}`} className="dove" style={vars({
          "--y": `${(14 + i * 7 + scatter(i, 81) * 8).toFixed(1)}%`,
          "--size": `${(34 + scatter(i, 82) * 18).toFixed(0)}px`,
          "--dur": `${(22 + scatter(i, 83) * 12).toFixed(1)}s`,
          "--delay": `${(1.5 + i * 6.5).toFixed(1)}s`,
        })}>
          <svg viewBox="0 0 40 20" focusable="false"><path className="wing" d="M2 10Q11 1 20 11Q29 1 38 10Q29 6 20 15Q11 6 2 10z" /></svg>
        </span>
      ))}
    </div>
  );
}

/** Rose petals that drift down once when the promise section lands on screen. */
export function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {Array.from({ length: 22 }, (_, i) => (
        <span key={i} style={vars({
          "--x": `${(scatter(i, 91) * 100).toFixed(1)}%`,
          "--size": `${(10 + scatter(i, 92) * 12).toFixed(1)}px`,
          "--dur": `${(3.2 + scatter(i, 93) * 2.4).toFixed(2)}s`,
          "--delay": `${(scatter(i, 94) * 1.4).toFixed(2)}s`,
          "--sway": `${(scatter(i, 95) * 120 - 60).toFixed(0)}px`,
          "--spin": `${(scatter(i, 96) * 720 - 360).toFixed(0)}deg`,
        })} />
      ))}
    </div>
  );
}

/** Rolling meadow under the church, the full width of the opening screen. */
export function Meadow() {
  return (
    <svg className="meadow" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M0 60C200 20 380 30 600 46s420 0 600-36V120H0z" fill="#b9cf94" />
      <path d="M0 84C240 54 420 60 640 70s400 4 560-24V120H0z" fill="#9dbb77" />
    </svg>
  );
}

/** A leafy branch reaching in from one side of the opening screen. */
export function Branch({ side }: { side: "left" | "right" }) {
  const leaves = [[22, 40, -30], [44, 30, 20], [62, 52, -40], [84, 40, 25], [104, 62, -35], [126, 52, 30], [146, 70, -20]];
  return (
    <svg className={`branch branch-${side}`} viewBox="0 0 170 110" aria-hidden="true" focusable="false">
      <path d="M0 40C50 40 100 52 160 74" fill="none" stroke="#5b7a3f" strokeWidth="2.2" strokeLinecap="round" />
      {leaves.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y + (i % 2 ? -12 : 12)} rx="13" ry="5.5" transform={`rotate(${r} ${x} ${y + (i % 2 ? -12 : 12)})`}
          fill={i % 3 ? "#6f9a55" : "#4f7d45"} />
      ))}
    </svg>
  );
}

