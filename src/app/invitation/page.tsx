import type { Metadata } from "next";
import Image from "next/image";

import Envelope from "./envelope";
import Countdown from "./countdown";
import "./invitation.css";

export const metadata: Metadata = {
  title: "Prince & Janet · Save the Date",
  description: "Join Prince and Janet in Lyon, France on 25 January 2027.",
  icons: { icon: "/wedding/pj-monogram.webp" },
};

const schedule = [
  { time: "2027-01-25T09:00", label: "9:00 AM", event: "Wedding Ceremony", place: "Cathédrale Saint-Jean-Baptiste, Lyon" },
  { time: "2027-01-25T12:00", label: "12:00 PM", event: "Wedding Lunch" },
  { time: "2027-01-25T18:00", label: "6:00 PM", event: "Reception" },
];

export default function Invitation() {
  return (
    <main className="invitation" id="invitation">
      <section className="lake" aria-labelledby="invitation-title">
        <h1 className="accessible-copy" id="invitation-title">Save the date for Prince &amp; Janet’s wedding</h1>
        <p className="dateline lake-date">
          <time dateTime="2027-01-25">25 • 01 • 2027</time>
          <span>Lyon, France</span>
        </p>
        <Envelope />
        <p className="lake-message">We can’t wait to celebrate with you!<br />We hope to see you there.</p>
      </section>
      <section className="formal" id="formal-invitations" aria-labelledby="formal-title">
        <p className="dateline formal-date"><span>Lyon, France</span><time dateTime="2027-01-25">25.01.2027</time></p>
        <Countdown />
        <Image className="portrait" src="/wedding/pj-portrait.webp" width={269} height={301} alt="A black-and-white keepsake photograph of Prince and Janet embracing." unoptimized />
        <h2 id="formal-title"><Image src="/wedding/formal-invitations.webp" width={370} height={108} alt="Formal invitations to come" unoptimized /></h2>
        <p className="address-note">We are overjoyed to invite you and your family<br />to the most beautiful occasion of our lives.</p>
        <a className="address-button" href="/wedding/Prince-and-Janet-Save-the-Date.png" download="Prince-and-Janet-Save-the-Date.png">Get the invite</a>
      </section>
      <section className="day" aria-labelledby="day-title">
        <div className="day-schedule">
          <p className="dateline"><time dateTime="2027-01-25">25 January 2027</time></p>
          <h2 id="day-title">Order of the Day</h2>
          <ol className="day-list">
            {schedule.map((item) => (
              <li key={item.time}>
                <time className="day-time" dateTime={item.time}>{item.label}</time>
                <span className="day-event">{item.event}</span>
                {item.place && <span className="day-place">{item.place}</span>}
              </li>
            ))}
          </ol>
        </div>
        <a className="day-map" href="https://www.google.com/maps/search/?api=1&query=Cath%C3%A9drale+Saint-Jean-Baptiste+Lyon" target="_blank" rel="noopener noreferrer" aria-label="Open venue location in Google Maps">
          <svg viewBox="0 0 400 300" role="img" aria-hidden="true" focusable="false">
            <rect x="6" y="6" width="388" height="288" fill="none" stroke="#b89b74" strokeWidth="1.5" strokeDasharray="6 4" />
            <path d="M120 0 C140 60 90 110 130 170 S110 260 150 300" fill="none" stroke="#b89b74" strokeOpacity=".45" strokeWidth="22" strokeLinecap="round" />
            <path d="M330 0 C300 70 350 140 300 200 S320 270 290 300" fill="none" stroke="#b89b74" strokeOpacity=".3" strokeWidth="26" strokeLinecap="round" />
            <g fill="none" stroke="#4c1012" strokeOpacity=".6" strokeWidth="2" strokeLinecap="round">
              <path d="M20 60 Q120 70 220 55 T390 65" />
              <path d="M15 230 Q150 220 260 238 T392 228" />
              <path d="M200 10 Q190 120 210 290" />
              <path d="M40 140 Q70 150 100 135" />
              <path d="M150 120 Q190 112 260 125 T380 115" />
            </g>
            <text x="85" y="285" fill="#6f5430" fontSize="13" fontStyle="italic" fontFamily="Times New Roman, serif">Saône</text>
            <text x="315" y="285" fill="#6f5430" fontSize="13" fontStyle="italic" fontFamily="Times New Roman, serif">Rhône</text>
            <path d="M75 175 c0 -18 -26 -18 -26 0 c0 12 13 26 13 26 s13 -14 13 -26z" fill="#b89b74" stroke="#4c1012" strokeWidth="1.5" transform="translate(-2 -2)" />
            <circle cx="60" cy="173" r="4" fill="#f4ead7" />
            <text x="40" y="218" fill="#4c1012" fontSize="12" letterSpacing="1.5" fontFamily="Times New Roman, serif">CATHÉDRALE</text>
            <text x="40" y="233" fill="#4c1012" fontSize="12" letterSpacing="1.5" fontFamily="Times New Roman, serif">ST-JEAN</text>
          </svg>
          <span className="day-map-caption">Tap to open in Maps</span>
        </a>
      </section>
      <footer className="farewell">
        <Image className="monogram" src="/wedding/pj-monogram.webp" width={104} height={111} alt="" unoptimized />
        <p className="farewell-message">We can’t wait to celebrate with you!<br />More details to come.</p>
        <p className="signoff">All of our love,</p>
        <Image className="signature" src="/wedding/pj-signature.webp" width={444} height={87} alt="Prince & Janet" unoptimized />
        <a className="return-link" href="#invitation"><span aria-hidden="true">‹</span> Back to invitation</a>
      </footer>
    </main>
  );
}

