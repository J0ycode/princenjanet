"use client";

import { useEffect, useState } from "react";

// The ceremony in Avittathur (India Standard Time).
const CEREMONY = Date.parse("2027-01-26T11:30:00+05:30");
const units = ["Days", "Hours", "Minutes", "Seconds"];

function useCountdown() {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setSeconds(Math.max(0, Math.ceil((CEREMONY - Date.now()) / 1000)));
    const initial = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => { window.clearTimeout(initial); window.clearInterval(timer); };
  }, []);
  return seconds === null ? null : [
    Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60,
  ];
}

const pad = (value?: number) => value?.toString().padStart(2, "0") ?? "––";

export default function Countdown({ label }: { label: string }) {
  const values = useCountdown();
  return (
    <div className="live-countdown" role="timer" aria-label={label}>
      {units.map((unit, i) => <span key={unit}><strong>{pad(values?.[i])}</strong>{unit}</span>)}
    </div>
  );
}

/** Days on a large note pinned to the calendar; hours, minutes and seconds on small notes. */
export function PinnedCountdown() {
  const values = useCountdown();
  const days = values?.[0];
  return (
    <div className="pinned" role="timer" aria-label="Time until the wedding ceremony at 11:30 AM IST">
      <div className="note note-days">
        <i className="pin" aria-hidden="true" />
        <strong>{days ?? "––"}</strong>
        <span className="note-unit">{days === 1 ? "day to go" : "days to go"}</span>
        <span className="note-ribbon">26 January 2027</span>
      </div>
      <div className="note-row">
        {units.slice(1).map((unit, i) => (
          <div className="note note-small" key={unit}>
            <i className="pin" aria-hidden="true" />
            <strong>{pad(values?.[i + 1])}</strong>
            <span className="note-unit">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
