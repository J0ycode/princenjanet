import Image from "next/image";
import Music from "./music";
import { Actions, PhotoWheel } from "./moments";
import { couple, event, families, quote } from "./details";
import { Branch, ChurchFront, Countdown, Glitter, Letters, Meadow, Reveals, Rings, Sky, SparkleTrail } from "./effects";

/** Mar Thoma (Nasrani) cross: flared arms ending in buds, rising from a lotus. Drawn once on load. */
function NasraniCross() {
  return (
    <svg className="cross" viewBox="0 0 120 170" aria-hidden="true">
      <g className="cross-draw">
        <path d="M60 14v96M26 46h68" />
        <path d="M60 14c-6-8 6-8 0 0M60 14c6-8-6-8 0 0" />
        <path d="M26 46c-8-6-8 6 0 0M94 46c8-6 8 6 0 0" />
        <circle cx="60" cy="8" r="4" />
        <circle cx="20" cy="46" r="4" />
        <circle cx="100" cy="46" r="4" />
        <path d="M60 110c-10 10-26 12-38 8 8 10 24 14 38 10 14 4 30 0 38-10-12 4-28 2-38-8z" />
        <path d="M60 124c-6 10-6 20 0 30 6-10 6-20 0-30z" />
        <path d="M30 150c16 8 44 8 60 0" />
      </g>
    </svg>
  );
}

const GLASS = ["#b3263a", "#1f4e9a", "#d9a53a", "#2f7a4f"];

/** Gothic arch framing the opening screen, with a stained-glass rose window at its apex. */
function Cathedral() {
  return (
    <svg className="cathedral" viewBox="0 0 400 600" aria-hidden="true" focusable="false">
      <path className="arch" d="M20 600V232A240 240 0 0 1 200 10 240 240 0 0 1 380 232V600" />
      <path className="arch arch-in" d="M44 600V238A216 216 0 0 1 200 40 216 216 0 0 1 356 238V600" />
      <path className="arch arch-fine" d="M20 232h24M356 232h24M14 600h32M354 600h32" />
      <g className="rose-glass" transform="translate(200 100) scale(.62)">
        <g className="rose-turn">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 30})`} d="M0 -16C10 -30 10 -52 0 -66 -10 -52 -10 -30 0 -16z" fill={GLASS[i % GLASS.length]} />
          ))}
          <circle r="70" className="rose-rim" />
          <circle r="16" fill="#d9a53a" />
        </g>
      </g>
    </svg>
  );
}

const arrow = (
  <span className="btn-icon" aria-hidden="true">
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M4 12 12 4M6 4h6v6" /></svg>
  </span>
);

export default function Story() {
  const { groom, bride } = families;
  return (
    <main>
      <Reveals />
      <SparkleTrail />
      <div className="light" aria-hidden="true" />
      <div className="rays" aria-hidden="true" />

      <header className="hero">
        <Cathedral />
        <Glitter />
        <Sky />
        <Branch side="left" />
        <Branch side="right" />
        <NasraniCross />
        <p className="verse">“{quote.text}” <cite>{quote.source}</cite></p>
        <p className="tag"><span lang="ml">മനസ്സമ്മതം</span><span aria-hidden="true" className="tag-dot" />Betrothal</p>
        <h1 className="names">
          <Letters text={couple.groom} delay={1.4} />
          <span className="amp" aria-label="and">&amp;</span>
          <Letters text={couple.bride} delay={1.8} />
        </h1>
        <p className="meta">
          <span>{event.date}</span>
          <span>{event.venue}, {event.place}</span>
        </p>
        <Countdown iso={event.iso} />
        <Meadow />
        <ChurchFront />
      </header>

      <Rings line="Two hearts, one promise, before God." />

      <section className="letter-wrap" aria-labelledby="invite-title">
        <p className="kicker reveal">An invitation</p>
        <h2 id="invite-title" className="letter reveal">
          With grateful hearts and the blessing of God, our families invite you to the betrothal of
          their children, {couple.groom} and {couple.bride}. Come pray with us as they make their
          promise before the altar, and stay to celebrate with us after.
        </h2>
      </section>

      <section className="bento" aria-label="Families and ceremony details">
        <article className="tile tile-families reveal">
          <p className="kicker">The families</p>
          <div className="families">
            <div className="family">
              <p className="role">{groom.role}</p>
              <h3>{groom.name}</h3>
              <p className="rel">{groom.parentsLabel}</p>
              <p className="parents">{groom.parents}</p>
              <p className="house">{groom.house}</p>
            </div>
            <div className="family">
              <p className="role">{bride.role}</p>
              <h3>{bride.name}</h3>
              <p className="rel">{bride.parentsLabel}</p>
              <p className="parents">{bride.parents}</p>
              <p className="house">{bride.house}</p>
            </div>
          </div>
        </article>
        <article className="tile tile-date reveal">
          <p className="kicker">Date</p>
          <p className="fact">{event.date}</p>
        </article>
        <article className="tile tile-time reveal">
          <p className="kicker">Time</p>
          <p className="fact">{event.time}</p>
        </article>
        <article className="tile tile-church reveal">
          <p className="kicker">Church</p>
          <p className="fact">{event.venue}</p>
          <p className="sub">{event.place}</p>
          <a className="btn btn-solid" href={event.mapUrl} target="_blank" rel="noreferrer">
            <span>Open in Google Maps</span>
            <span className="sr-only"> (opens in a new tab)</span>
            {arrow}
          </a>
        </article>
        <article className="tile tile-after reveal">
          <p className="kicker">After the ceremony</p>
          <p className="fact fact-sm">{event.note}</p>
        </article>
      </section>

      <section className="moments" aria-labelledby="moments-title">
        <div className="moments-copy reveal">
          <p className="kicker">The promise</p>
          <h2 id="moments-title">Before the altar, a promise</h2>
          <p>
            Two families, one blessing. On the day of our betrothal we promise ourselves to each
            other before God, and we would love you to be there.
          </p>
          <Actions
            iso={event.iso}
            title={`${couple.groom} & ${couple.bride}: betrothal`}
            location={`${event.venue}, ${event.place}, Kerala`}
            details={`Betrothal of ${couple.groom} and ${couple.bride} at ${event.venue}, ${event.place}.`}
          />
        </div>
        <PhotoWheel />
      </section>

      <footer className="closing reveal">
        <blockquote>
          <p>{quote.text}</p>
          <cite>{quote.source}</cite>
        </blockquote>
        <Image className="monogram" src="/betrothal/couple/pj-monogram.webp" width={104} height={111} alt="" />
        <p className="sign">{couple.groom} &amp; {couple.bride}</p>
      </footer>
      <Music />
    </main>
  );
}
