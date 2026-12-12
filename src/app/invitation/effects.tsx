import type { CSSProperties } from "react";

// Evenly scattered but repeatable values, so every render gives the same layout.
const scatter = (i: number, seed: number) => {
  const n = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return n - Math.floor(n);
};
const vars = (values: Record<string, string>) => values as CSSProperties;

function Jasmine() {
  return (
    <svg viewBox="-12 -12 24 24" focusable="false">
      {[0, 72, 144, 216, 288].map((turn) => <ellipse key={turn} cy="-6.4" rx="3.5" ry="5.4" transform={`rotate(${turn})`} />)}
      <circle r="2" />
    </svg>
  );
}

const kinds = ["jasmine", "petal", "petal petal-gold"];
const confettiShapes = ["strip", "dot", "strip", "streamer", "strip", "star"];
const confettiColors = ["confetti-red", "confetti-yellow", "confetti-pink", "confetti-blue", "confetti-orange", "confetti-violet", "confetti-red"];

/** Opening screen only: drifting petals, two butterflies, and two party poppers that fire when the card rises. */
export function HeroEffects() {
  return (
    <div className="hero-effects" aria-hidden="true">
      {["left", "right"].map((side) => (
        <svg className={`butterfly butterfly-${side}`} key={side} viewBox="0 0 120 100" focusable="false">
          {["wing wing-left", "wing wing-right"].map((wing) => (
            <g className={wing} key={wing}>
              <path d="M60 48 C50 18 24 2 8 8 C2 28 22 52 60 54z" />
              <path d="M60 54 C36 54 20 68 26 88 C42 94 56 78 60 58z" />
              <path className="wing-veins" d="M58 50 C44 36 28 20 14 14 M58 51 C42 44 24 34 12 24 M58 56 C46 62 36 72 31 84" />
            </g>
          ))}
          <path className="butterfly-body" d="M60 42 V70 M60 42 C58 34 54 30 50 28 M60 42 C62 34 66 30 70 28" />
        </svg>
      ))}
      {Array.from({ length: 14 }, (_, i) => {
        const kind = kinds[i % kinds.length];
        return (
          <span key={i} className={`falling ${kind}`} style={vars({
            "--left": `${(i * 7 + scatter(i, 1) * 5).toFixed(1)}%`,
            "--size": `${(10 + scatter(i, 2) * 10).toFixed(1)}px`,
            "--time": `${(11 + scatter(i, 3) * 9).toFixed(1)}s`,
            "--wait": `${(-scatter(i, 4) * 20).toFixed(1)}s`,
            "--drift": `${(scatter(i, 5) * 160 - 80).toFixed(0)}px`,
          })}>{kind === "jasmine" && <Jasmine />}</span>
        );
      })}
      {["left", "right"].map((side) => (
        <svg className={`popper popper-${side}`} key={side} viewBox="0 0 100 100" focusable="false">
          <path className="popper-cone" d="M6 96 L34 34 Q56 44 68 68z" />
          <path className="popper-stripe" d="M14 78 L21 63 Q33 69 40 81 L24 88 Q20 82 14 78z M28 47 L34 34 Q56 44 68 68 L55 74 Q46 55 28 47z" />
          <ellipse className="popper-mouth" cx="51" cy="51" rx="24" ry="8" transform="rotate(45 51 51)" />
        </svg>
      ))}
      {Array.from({ length: 100 }, (_, i) => {
        const shape = confettiShapes[i % confettiShapes.length];
        const fromLeft = i % 2 === 0;
        // Each popper sprays a cone, up and towards the middle of the screen.
        const angle = Math.PI * (0.2 + scatter(i, 6) * 0.28);
        const reach = 0.4 + scatter(i, 7) * 0.6;
        return (
          <span key={i} className={`confetti confetti-${fromLeft ? "left" : "right"} ${shape}`} style={vars({
            "--x": (Math.cos(angle) * reach * (fromLeft ? 1 : -1)).toFixed(3),
            "--y": (-Math.sin(angle) * reach).toFixed(3),
            "--size": `${(15 + scatter(i, 8) * 11).toFixed(1)}px`,
            "--spin": `${(scatter(i, 9) * 1080 - 540).toFixed(0)}deg`,
            "--time": `${(2.6 + scatter(i, 10) * 1.6).toFixed(2)}s`,
            "--delay": `${(scatter(i, 12) * 0.18).toFixed(2)}s`,
            "--color": `var(--${confettiColors[i % confettiColors.length]})`,
          })}>{shape === "streamer" && <svg viewBox="0 0 12 48" focusable="false"><path d="M6 2 Q14 8 6 14 T6 26 T6 38 T6 47" /></svg>}</span>
        );
      })}
    </div>
  );
}

/** Cream and gold woven border, like the edge of a Kerala kasavu saree. */
export function Kasavu() {
  return <div className="kasavu" aria-hidden="true" />;
}

const bulbs = Array.from({ length: 21 }, (_, i) => {
  const t = ((i % 7) + 0.5) / 7;
  return { x: (Math.floor(i / 7) + t) * 200, y: 10 + 4 * 34 * t * (1 - t) };
});

export function StringLights() {
  return (
    <svg className="string-lights" viewBox="0 0 600 66" aria-hidden="true" focusable="false">
      <path className="light-wire" d="M0 10 Q100 78 200 10 Q300 78 400 10 Q500 78 600 10" />
      {bulbs.map(({ x, y }, i) => (
        <g key={i} className="bulb" style={vars({ "--wait": `${(-scatter(i, 11) * 3).toFixed(2)}s` })}>
          <circle className="bulb-glow" cx={x.toFixed(1)} cy={(y + 8).toFixed(1)} r="11" />
          <circle className="bulb-glass" cx={x.toFixed(1)} cy={(y + 8).toFixed(1)} r="4.4" />
        </g>
      ))}
    </svg>
  );
}
