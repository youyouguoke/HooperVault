import type { Metadata } from "next";
import { Suspense } from "react";
import { HooperResultClient } from "./ResultClient";

const ogImageMeta = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Ein individueller Hooper, gebaut aus legendären NBA-Skills auf HooperVault",
};

export const metadata: Metadata = {
  title: "Erstelle deinen Hooper – Dein individueller Basketball-Spieler",
  description:
    "Dein individueller Basketball-Spieler, gebaut aus legendären NBA-Skills. Sieh OVR, das Radar der 13 Skills, die Saisonbilanz und die Legenden-Story deines Hoopers.",
  keywords: ["Hooper erstellen", "individueller Basketball-Spieler", "Basketball-Spielergenerator", "NBA-Spielergenerator"],
  alternates: {
    canonical: "/de/hooper",
    languages: {
      en: "/en/hooper",
      "zh-CN": "/zh-CN/hooper",
      fr: "/fr/hooper",
      de: "/de/hooper",
      es: "/es/hooper",
      "x-default": "/en/hooper",
    },
  },
  openGraph: {
    type: "website",
    title: "Erstelle deinen Hooper – Dein individueller Basketball-Spieler | HooperVault",
    description: "Dein individueller Basketball-Spieler, gebaut aus legendären NBA-Skills. Sieh OVR, das Radar der 13 Skills, die Saisonbilanz und die Legenden-Story.",
    url: "/de/hooper",
    images: [ogImageMeta],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erstelle deinen Hooper – Dein individueller Basketball-Spieler | HooperVault",
    description: "Dein individueller Basketball-Spieler, gebaut aus legendären NBA-Skills.",
    images: ["/images/og-default.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// NOTE: This is a temporary static-export result page. Per-slug dynamic OG images
// require Cloudflare Pages Functions + HTMLRewriter + workers-og (the "C" option)
// and will be handled in a follow-up infrastructure spike.
export default function HooperPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111317]" />}>
      <HooperResultClient lang="de" />
    </Suspense>
  );
}
