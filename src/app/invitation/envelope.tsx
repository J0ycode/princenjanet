"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Envelope() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open) return;
    const root = document.documentElement;
    const hidden = document.querySelectorAll<HTMLElement>(".invitation > .formal, .invitation > .day, .invitation > .farewell");
    root.classList.add("invitation-locked");
    hidden.forEach((el) => { el.inert = true; });
    window.scrollTo(0, 0);
    return () => {
      root.classList.remove("invitation-locked");
      hidden.forEach((el) => { el.inert = false; });
    };
  }, [open]);

  const openEnvelope = () => {
    document.dispatchEvent(new Event("invitation:open"));
    setOpen(true);
  };
  return (
    <div className="stationery" data-open={open}>
      <div className="paper-layers" aria-hidden="true">
        <span className="envelope-lining" />
        <span className="folded-flap" />
        <Image className="lace" src="/wedding/pj-lace-card.webp" alt="" width={638} height={550} preload unoptimized />
        <Image className="envelope" src="/wedding/pj-envelope.webp" alt="" width={638} height={765} preload unoptimized />
      </div>
      {open ? <a className="envelope-link" href="#formal-invitations">
        <span className="details-caption">View invitation details</span>
      </a> :
        <button type="button" className="open-envelope" onClick={openEnvelope}>
          <span className="tap-prompt">Tap the envelope to open</span>
        </button>}
      <span className="accessible-copy" role="status">{open && "Save the date. Prince and Janet, 25 January 2027, Avittathur, Thrissur."}</span>
    </div>
  );
}
