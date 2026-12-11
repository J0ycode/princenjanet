import type { Metadata } from "next";
import Image from "next/image";

import Envelope from "./envelope";
import Countdown from "./countdown";
import Music from "./music";
import "./invitation.css";

export const metadata: Metadata = {
  title: "Prince & Janet · Save the Date",
  description: "Join Prince and Janet in Avittathur, Thrissur, Kerala, India on 25 January 2027.",
  icons: { icon: "/wedding/pj-monogram.webp" },
};

const schedule = [
  { time: "2027-01-25T09:00", label: "9:00 AM", event: "Wedding Ceremony", place: "Avittathur, Thrissur" },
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
          <span>Avittathur, Thrissur</span>
        </p>
        <Envelope />
        <p className="lake-message">We can’t wait to celebrate with you!<br />We hope to see you there.</p>
      </section>
      <section className="formal" id="formal-invitations" aria-labelledby="formal-title">
        <p className="dateline formal-date"><span>Avittathur, Thrissur</span><time dateTime="2027-01-25">25.01.2027</time></p>
        <Countdown />
        <Image className="portrait" loading="lazy" src="/wedding/pj-portrait.webp" width={269} height={301} alt="A black-and-white keepsake photograph of Prince and Janet embracing." unoptimized />
        <h2 id="formal-title"><Image loading="lazy" src="/wedding/formal-invitations.webp" width={370} height={108} alt="Formal invitations to come" unoptimized /></h2>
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
        <a className="day-map" href="https://www.google.com/maps/search/?api=1&query=Avittathur%2C+Thrissur%2C+Kerala" target="_blank" rel="noopener noreferrer" aria-label="Open Avittathur, Thrissur in Google Maps">
          <svg viewBox="0 0 400 300" role="img" aria-hidden="true" focusable="false">
            <rect x="6" y="6" width="388" height="288" fill="none" stroke="#b89b74" strokeWidth="1.5" strokeDasharray="6 4" />
            <g fill="#b89b74" fillOpacity=".18" stroke="#b89b74" strokeOpacity=".6">
              <path d="M20 30 h110 v70 h-110z M140 30 h90 v70 h-90z M240 200 h140 v80 h-140z" />
            </g>
            <g stroke="#b89b74" strokeOpacity=".5" strokeWidth="1">
              <path d="M30 45 h90 M30 60 h90 M30 75 h90 M30 90 h90 M150 45 h70 M150 60 h70 M150 75 h70 M150 90 h70 M250 215 h120 M250 230 h120 M250 245 h120 M250 260 h120" />
            </g>
            <path d="M260 0 C240 60 300 110 270 160 S300 230 380 210" fill="none" stroke="#b89b74" strokeOpacity=".45" strokeWidth="10" strokeLinecap="round" />
            <path d="M10 250 C80 230 100 170 150 160 S230 120 260 60 S330 30 392 40" fill="none" stroke="#4c1012" strokeOpacity=".6" strokeWidth="3" strokeDasharray="10 6" strokeLinecap="round" />
            <g fill="none" stroke="#4c1012" strokeOpacity=".7" strokeWidth="1.5" strokeLinecap="round">
              <path d="M330 120 v40 M330 120 c-10 -8 -20 -4 -24 4 M330 120 c10 -8 20 -4 24 4 M330 120 c-4 -12 -14 -16 -20 -12 M330 120 c4 -12 14 -16 20 -12" />
              <path d="M60 150 v40 M60 150 c-10 -8 -20 -4 -24 4 M60 150 c10 -8 20 -4 24 4 M60 150 c-4 -12 -14 -16 -20 -12 M60 150 c4 -12 14 -16 20 -12" />
              <path d="M110 220 v34 M110 220 c-9 -7 -18 -3 -21 3 M110 220 c9 -7 18 -3 21 3" />
            </g>
            <text x="300" y="185" fill="#6f5430" fontSize="13" fontStyle="italic" fontFamily="Times New Roman, serif">stream</text>
            <text x="40" y="122" fill="#6f5430" fontSize="13" fontStyle="italic" fontFamily="Times New Roman, serif">paddy fields</text>
            <path d="M190 135 c0 -18 -26 -18 -26 0 c0 12 13 26 13 26 s13 -14 13 -26z" fill="#b89b74" stroke="#4c1012" strokeWidth="1.5" />
            <circle cx="177" cy="133" r="4" fill="#f4ead7" />
            <text x="177" y="185" textAnchor="middle" fill="#4c1012" fontSize="12" letterSpacing="1.5" fontFamily="Times New Roman, serif">AVITTATHUR</text>
          </svg>
          <span className="day-map-caption">Tap to open in Maps</span>
        </a>
      </section>
      <footer className="farewell">
        <Image className="monogram" loading="lazy" src="/wedding/pj-monogram.webp" width={104} height={111} alt="" unoptimized />
        <p className="farewell-message">We can’t wait to celebrate with you!<br />More details to come.</p>
        <p className="signoff">All of our love,</p>
        <Image className="signature" loading="lazy" src="/wedding/pj-signature.webp" width={444} height={87} alt="Prince & Janet" unoptimized />
        <a className="return-link" href="#invitation"><span aria-hidden="true">‹</span> Back to invitation</a>
      </footer>
      <Music />
    </main>
  );
}

