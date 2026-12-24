import type { Metadata } from "next";
import Image from "next/image";
import { Cormorant_Garamond, EB_Garamond, Pinyon_Script } from "next/font/google";

import Envelope from "./envelope";
import Countdown, { PinnedCountdown } from "./countdown";
import { HeroEffects, Kasavu, StringLights } from "./effects";
import { LeafMealIcon, RingsIcon } from "./illustrations";
import Music from "./music";
import PhotoWheel from "./photo-wheel";
import LiveActions from "./live-actions";
import "./invitation.css";

// Link previews need a full address; Vercel provides the production one at build time.
const SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "princenjanet-draft.vercel.app"}`;
const TITLE = "Prince & Janat · Wedding Invitation";
const DESCRIPTION = "Two hearts, one beautiful journey. Join us as we begin our forever. 26 January 2027, 11:30 AM, Holy Family Church, Avittathur, Thrissur.";
const PREVIEW = { url: "/wedding/link-preview-hug.jpg", width: 1200, height: 630, alt: "Illustration of Prince hugging Janat from behind, beside hanging green vines." };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { type: "website", url: "/", title: TITLE, description: DESCRIPTION, images: [PREVIEW] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [PREVIEW] },
  icons: { icon: "/wedding/pj-monogram.webp" },
};

const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--nf-display", display: "swap" });
const body = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--nf-body", display: "swap" });
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--nf-script", display: "swap" });

function Sprig({ className = "sprig" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
      <path d="M4 12 H48 M72 12 H116" strokeOpacity=".7" />
      <path d="M60 4 C66 8 66 16 60 20 C54 16 54 8 60 4z" fill="currentColor" fillOpacity=".25" />
      <path d="M48 12 C50 7 54 6 56 7 C54 10 52 12 48 12z M48 12 C50 17 54 18 56 17 C54 14 52 12 48 12z" fill="currentColor" fillOpacity=".35" />
      <path d="M72 12 C70 7 66 6 64 7 C66 10 68 12 72 12z M72 12 C70 17 66 18 64 17 C66 14 68 12 72 12z" fill="currentColor" fillOpacity=".35" />
      <circle cx="40" cy="12" r="1.4" fill="currentColor" /><circle cx="80" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}

const schedule = [
  { time: "2027-01-26T11:30+05:30", label: "11:30 AM", event: "Wedding Ceremony", place: "Holy Family Church, Avittathur", Icon: RingsIcon },
  { time: "2027-01-26T13:00+05:30", label: "1:00 PM", event: "Lunch", place: "", Icon: LeafMealIcon },
];

const GOOGLE_CALENDAR_URL = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Prince+%26+Janat%E2%80%99s+Wedding&dates=20270126T060000Z/20270126T090000Z&location=Holy+Family+Church%2C+Avittathur%2C+Thrissur%2C+Kerala&details=Wedding+ceremony+at+11%3A30+AM+IST%2C+Holy+Family+Church%2C+Avittathur.";

// YouTube video id or watch URL for the live stream; leave empty to show the placeholder.
const LIVE_STREAM_URL = "";

function youTubeId(value: string) {
  const match = value.match(/(?:v=|youtu\.be\/|embed\/|live\/)([\w-]{11})/);
  if (match) return match[1];
  return /^[\w-]{11}$/.test(value) ? value : "";
}

export default function Invitation() {
  const liveId = youTubeId(LIVE_STREAM_URL.trim());
  return (
    <main className={`invitation ${display.variable} ${body.variable} ${script.variable}`} id="invitation">
      <div className="lake-pin">
      <section className="lake" aria-labelledby="invitation-title">
        <h1 className="accessible-copy" id="invitation-title">Save the date for Prince &amp; Janat’s wedding</h1>
        <div className="hero-intro">
          <p className="hero-line">Two hearts, one beautiful journey. Join us as we begin our forever.</p>
        </div>
        <span className="garden" aria-hidden="true" />
        <HeroEffects />
        <Envelope />
        <span className="front-flowers" aria-hidden="true"><i /><i /><i /><i /></span>
        <p className="lake-message">We can’t wait to celebrate with you!<br />We hope to see you there.</p>
      </section>
      </div>
      <section className="formal" id="formal-invitations" aria-labelledby="formal-title">
        <div className="formal-grid">
          <PhotoWheel />
          <div className="formal-copy">
            <p className="eyebrow formal-eyebrow">The wedding of</p>
            <h2 className="names foil" id="formal-title">Prince <span className="amp">&amp;</span> Janat</h2>
            <span className="formal-rule" aria-hidden="true"></span>
            <p className="address-note">We are overjoyed to invite you and your family to the most beautiful occasion of our lives.</p>
            <p className="dateline formal-date"><span>Tuesday</span><span aria-hidden="true">·</span><time dateTime="2027-01-26">26 January 2027</time><span aria-hidden="true">·</span><span>Avittathur, Thrissur</span></p>
            <div className="formal-actions">
              <a className="btn" href="/wedding/Prince-and-Janat-Wedding-Card.jpg" download="Prince-and-Janat-Wedding-Card.jpg">Get the invite</a>
              <a className="btn btn-solid" href={GOOGLE_CALENDAR_URL} target="_blank" rel="noopener noreferrer">Add to Google Calendar</a>
            </div>
          </div>
        </div>
      </section>
      <section className="count" aria-labelledby="count-title">
        <div className="calendar-wall" aria-hidden="true">
          {["18", "19", "20", "25", "26", "27"].map((day) => (
            <span key={day} data-wedding={day === "26" || undefined}>{day}<small>Jan</small></span>
          ))}
        </div>
        <StringLights />
        <div className="count-head">
          <p className="eyebrow">Counting the moments</p>
          <h2 id="count-title">Until we say “I do”</h2>
        </div>
        <PinnedCountdown />
      </section>
      <Kasavu />
      <section className="day" aria-labelledby="day-title">
        <div className="day-schedule">
          <p className="eyebrow">The beginning of forever</p>
          <p className="day-intro">A beautiful day is made even more meaningful by the people we share it with. Please join us as we say “I do.”</p>
          <Sprig />
          <p className="dateline"><time dateTime="2027-01-26">Tuesday, 26 January 2027</time></p>
          <h2 id="day-title">Order of the Day</h2>
          <ol className="day-list">
            {schedule.map((item) => (
              <li key={item.time}>
                <span className="day-icon"><item.Icon /></span>
                <time className="day-time" dateTime={item.time}>{item.label}</time>
                <span className="day-event">{item.event}</span>
                {item.place && <span className="day-place">{item.place}</span>}
              </li>
            ))}
          </ol>
        </div>
        <div className="venue">
        <h3 className="venue-title">Our wedding venue</h3>
        <a className="day-map" href="https://maps.app.goo.gl/BGK6ykncc6yJRbpQ8" target="_blank" rel="noopener noreferrer" aria-label="Open Holy Family Church, Avittathur in Google Maps">
          <span className="venue-model">
            <Image src="/wedding/venue-map.webp" alt="Cartoon 3D map: Holy Family Church stands beside the Parish Hall and the LP School, just off the Oorakam road." width={1400} height={1060} unoptimized />
            <svg className="venue-pin" viewBox="0 0 40 52" aria-hidden="true" focusable="false">
              <path className="venue-pin-body" d="M20 51 C14 39 2 32 2 19 A18 18 0 0 1 38 19 C38 32 26 39 20 51z" />
              <path className="venue-pin-heart" d="M20 29 C10 22 9 17 11 14 C14 10 19 12 20 16 C21 12 26 10 29 14 C31 17 30 22 20 29z" />
            </svg>
          </span>
          <span className="day-map-caption">Open in Google Maps</span>
        </a>
        </div>
      </section>
      <Kasavu />
      <section className="live" aria-labelledby="live-title">
        <div className="live-copy">
        <p className="eyebrow">Live stream</p>
        <h2 id="live-title">Watch our wedding live</h2>
        <Sprig />
        <p className="live-lead">Can’t join us in person? Celebrate our special moment with us online — watch our wedding ceremony live from wherever you are.</p>
        <p className="live-when">Streaming from Holy Family Church, Avittathur on <time dateTime="2027-01-26T11:30+05:30">26 January 2027, 11:30 AM IST</time></p>
        </div>
        <div className="live-stage">
          {liveId ? (
            <>
              <span className="live-badge"><span className="live-dot" aria-hidden="true" />Live</span>
              <iframe src={`https://www.youtube-nocookie.com/embed/${liveId}`} title="Prince &amp; Janat wedding live stream" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            </>
          ) : (
            <div className="live-soon">
              <picture>
                <source type="image/avif" srcSet="/wedding/wheel/hug-center-800.avif 800w, /wedding/wheel/hug-center-1600.avif 1600w" sizes="(max-width: 899px) 92vw, 50vw" />
                <img className="live-photo" src="/wedding/wheel/hug-center-1600.webp" srcSet="/wedding/wheel/hug-center-800.webp 800w, /wedding/wheel/hug-center-1600.webp 1600w" sizes="(max-width: 899px) 92vw, 50vw" width={1600} height={900}
                  alt="Illustration of Prince hugging Janat from behind, beside hanging green vines." loading="lazy" decoding="async" />
              </picture>
              <p className="soon-badge">Coming soon</p>
              <p className="soon-label">Ceremony begins in</p>
              <Countdown label="Time until the live ceremony begins" />
            </div>
          )}
        </div>
        <div className="live-foot">
        {!liveId && (
          <div className="live-note">
            <p className="live-note-lead">Our ceremony, shared with you wherever you are.</p>
            <p>The live-streaming link will be available here soon. Please visit again.</p>
          </div>
        )}
        <LiveActions watchUrl={liveId ? `https://www.youtube.com/watch?v=${liveId}` : ""} />
        </div>
      </section>
      <Kasavu />
      <footer>
      <div className="farewell">
        <Sprig />
        <Image className="monogram" loading="lazy" src="/wedding/pj-monogram.webp" width={104} height={111} alt="" unoptimized />
        <p className="farewell-message">We can’t wait to celebrate with you!</p>
        <p className="signoff">With love,</p>
        <p className="signature foil">Prince <span className="amp">&amp;</span> Janat</p>
        <a className="return-link" href="#invitation"><span aria-hidden="true">‹</span> Back to invitation</a>
      </div>
      <p className="maker">
        <span>Designed by</span>
        <Image src="/wedding/n8labs-logo.webp" alt="N8labs" width={308} height={182} loading="lazy" unoptimized />
      </p>
      </footer>
      <Music />
    </main>
  );
}

