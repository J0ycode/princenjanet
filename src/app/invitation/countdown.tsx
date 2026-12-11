"use client";

import { useEffect, useState } from "react";

// Midnight in Avittathur on the wedding date (India Standard Time).
const wedding = Date.parse("2027-01-25T00:00:00+05:30");
const units = ["Days", "Hours", "Minutes", "Seconds"];

export default function Countdown() {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    function tick() {
      setSeconds(Math.max(0, Math.ceil((wedding - Date.now()) / 1000)));
    }
    const initial = window.setTimeout(tick, 0);
    const timer = window.setInterval(tick, 1000);
    return () => { window.clearTimeout(initial); window.clearInterval(timer); };
  }, []);
  const values = seconds === null ? [] : [
    Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60,
  ];
  return <div className="wedding-countdown" role="timer" aria-label="Time until our wedding in Avittathur">
    {units.map((unit, i) => <span key={unit}><strong>{values[i]?.toString().padStart(2, "0") ?? "––"}</strong>{unit}</span>)}
  </div>;
}
