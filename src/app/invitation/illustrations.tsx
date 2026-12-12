// Leaves and flowers placed along the arch above the couple.
const garland = Array.from({ length: 25 }, (_, i) => {
  const a = Math.PI * (1.04 + (i / 24) * 0.92);
  return { x: 160 + 74 * Math.cos(a), y: 100 + 74 * Math.sin(a), turn: (a * 180) / Math.PI + 90, flower: i % 4 === 2 };
});

function Bloom({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${size})`}>
      {[0, 60, 120, 180, 240, 300].map((turn) => <ellipse key={turn} cy="-4.2" rx="2.9" ry="4.2" transform={`rotate(${turn})`} fill="var(--petal-art)" stroke="var(--gold)" strokeWidth=".4" />)}
      <circle r="2.2" fill="var(--gold-400)" />
    </g>
  );
}

export function CoupleArt() {
  return (
    <svg className="live-art" viewBox="40 8 240 212" aria-hidden="true" focusable="false" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M86 210 V100 A74 74 0 0 1 234 100 V210" stroke="var(--gold)" strokeWidth="2" />
      <path d="M92 210 V100 A68 68 0 0 1 228 100 V210" stroke="var(--gold)" strokeWidth=".7" strokeOpacity=".6" />
      {garland.map(({ x, y, turn }, i) => (
        <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${turn.toFixed(1)})`} fill={i % 2 ? "var(--leaf-500)" : "var(--leaf-300)"}>
          <path d="M0 0 C3 -7 10 -10 15 -9 C13 -3 7 1 0 0z" />
          <path d="M0 0 C-2 6 2 12 7 14 C9 8 6 2 0 0z" />
        </g>
      ))}
      {garland.filter((item) => item.flower).map(({ x, y }, i) => <Bloom key={i} x={x} y={y} size={i % 2 ? 1 : 1.35} />)}

      <g>
        <path d="M128 148 L126 209 H138 L141 160 L144 209 H156 L155 148z" fill="var(--umber-700)" />
        <path d="M123 108 Q141 97 159 108 L160 156 Q141 162 122 156z" fill="var(--umber-700)" />
        <path d="M134 103 L141 124 L148 103z" fill="var(--white)" />
        <path d="M134 103 L141 126 L130 114z M148 103 L141 126 L152 114z" fill="var(--shade-990)" />
        <path d="M137 106 l4 2 l4 -2 v5 l-4 -2 l-4 2z" fill="var(--gold-400)" />
        <path d="M125 112 C119 126 119 140 124 152" stroke="var(--shade-990)" strokeWidth="7" />
        <path d="M137 92 h8 v10 q-4 4 -8 0z" fill="var(--skin-500)" />
        <ellipse cx="141" cy="84" rx="10.5" ry="12.5" fill="var(--skin-400)" />
        <path d="M130 84 C127 66 154 62 153 82 C150 76 144 75 138 76 C134 77 132 80 130 84z" fill="var(--ink)" />
      </g>

      <path d="M180 74 C206 76 220 146 232 209 H188 C198 160 192 112 184 88z" fill="var(--white)" fillOpacity=".75" stroke="var(--gold)" strokeWidth=".7" />
      <path d="M174 92 C170 104 196 106 192 90z" fill="var(--ink)" />
      <path d="M178 94 h7 v11 h-7z" fill="var(--skin-500)" />
      <path d="M172 136 H191 C198 160 211 188 216 209 H150 C154 188 166 160 172 136z" fill="var(--white)" stroke="var(--gold)" strokeWidth=".9" />
      <path d="M181 140 C180 164 174 188 168 208 M185 140 C190 164 194 188 197 208" stroke="var(--gold)" strokeOpacity=".45" strokeWidth=".8" />
      <path d="M152 203 q4 5 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t7 0" stroke="var(--gold)" strokeWidth=".8" />
      <path d="M170 109 Q181 103 193 109 L191 137 H172z" fill="var(--white)" stroke="var(--gold)" strokeWidth=".9" />
      <path d="M192 112 C197 126 186 136 168 140" stroke="var(--skin-400)" strokeWidth="4.6" />
      <ellipse cx="181" cy="87" rx="9.6" ry="11.5" fill="var(--skin-400)" />
      <path d="M171 88 C167 68 196 66 192 90 C191 82 186 77 181 77 C176 78 173 82 171 88z" fill="var(--ink)" />
      <path d="M173 77 Q181 70 190 77" stroke="var(--gold-300)" strokeWidth="2.2" />

      <path d="M157 113 C164 124 163 134 163 140" stroke="var(--umber-700)" strokeWidth="7" />
      <path d="M163 146 L160 164 M166 146 L166 166 M169 146 L172 163" stroke="var(--leaf-500)" strokeWidth="1.4" />
      <Bloom x={160} y={142} size={1} /><Bloom x={171} y={142} size={1} /><Bloom x={166} y={135} size={1.15} />
      <path d="M52 210 H268" stroke="var(--gold)" strokeWidth="1" />
    </svg>
  );
}

export function RingsIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="18.5" cy="28" r="9.5" /><circle cx="29.5" cy="28" r="9.5" />
      <path d="M15 14 L18.5 18.5 L22 14 L20 11 H17z M15 14 H22" />
    </svg>
  );
}

/** A banana leaf set for lunch. */
export function LeafMealIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M6 26 C10 13 34 12 43 24 C35 37 11 38 6 26z M6 26 C18 24 32 23 43 24" />
      <path d="M18 24.5 L15 18 M26 24 L24 16 M34 24 L33 17" strokeOpacity=".5" />
      <path d="M18 31 q5 -6 10 0z" fill="currentColor" fillOpacity=".25" />
      <circle cx="33" cy="30" r="1.6" fill="currentColor" /><circle cx="13" cy="29" r="1.6" fill="currentColor" />
    </svg>
  );
}
