import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif, Noto_Serif_Malayalam } from "next/font/google";
import Story from "./story";
import "./betrothal.css";

const display = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-display", display: "swap" });
const text = Geist({ subsets: ["latin"], variable: "--f-text", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });
const malayalam = Noto_Serif_Malayalam({ subsets: ["malayalam"], weight: ["400", "600"], variable: "--f-ml", display: "swap" });

// Link previews need a full address; Vercel provides the production one at build time.
const SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "princenjanet-draft.vercel.app"}`;
const TITLE = "Prince & Janat: betrothal invitation";
const DESCRIPTION = "Prince and Janat invite you to their betrothal at Holy Family Church, Avittathur, Thrissur.";
const PREVIEW = { url: "/betrothal/couple/link-preview-couple.jpg", width: 1200, height: 630, alt: "Cartoon of Prince and Janat hand in hand." };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { type: "website", url: "/betrothal", title: TITLE, description: DESCRIPTION, images: [PREVIEW] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [PREVIEW] },
  icons: { icon: "/betrothal/couple/pj-monogram.webp" },
};

export default function Page() {
  return (
    <div className={`betrothal ${display.variable} ${text.variable} ${mono.variable} ${malayalam.variable}`}>
      <Story />
    </div>
  );
}
