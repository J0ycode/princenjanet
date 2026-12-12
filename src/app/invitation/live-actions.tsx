"use client";

import { useState, useSyncExternalStore } from "react";
import { readPageUrl, serverPageUrl, shareOrCopy, subscribePageUrl } from "./share";

function reminderUrl(pageUrl: string) {
  const details = `The live stream of Prince & Janat’s wedding starts at 11:30 AM IST from Holy Family Church, Avittathur.${pageUrl ? ` Watch here: ${pageUrl}` : ""}`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Prince & Janat — Live stream",
    dates: "20270126T054500Z/20270126T090000Z",
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function LiveActions({ watchUrl }: { watchUrl: string }) {
  const pageUrl = useSyncExternalStore(subscribePageUrl, readPageUrl, serverPageUrl);
  const [status, setStatus] = useState("");

  const share = async () => {
    setStatus(await shareOrCopy({ title: "Prince & Janat — Live stream", text: "Watch Prince & Janat’s wedding live on 26 January 2027.", url: pageUrl || window.location.href }));
    window.setTimeout(() => setStatus(""), 4000);
  };

  return (
    <div className="live-notify">
      <p className="live-notify-title">Get notified</p>
      <div className="live-actions">
        <a className="btn btn-solid" href={reminderUrl(pageUrl)} target="_blank" rel="noopener noreferrer">Remind me<span className="accessible-copy"> (adds a Google Calendar event, opens in a new tab)</span></a>
        {watchUrl && (
          <a className="btn" href={watchUrl} target="_blank" rel="noopener noreferrer">Notify me on YouTube<span className="accessible-copy"> (opens in a new tab)</span></a>
        )}
        <button type="button" className="btn" onClick={share}>Share</button>
      </div>
      <p className="live-status" aria-live="polite">{status}</p>
    </div>
  );
}
