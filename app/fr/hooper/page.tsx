import type { Metadata } from "next";
import { Suspense } from "react";
import { HooperResultClient } from "./ResultClient";

const ogImageMeta = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Un Hooper personnalisé construit à partir de skills NBA légendaires sur HooperVault",
};

export const metadata: Metadata = {
  title: "Créez votre Hooper – Votre joueur de basket personnalisé",
  description:
    "Votre joueur de basket personnalisé, construit à partir de skills NBA légendaires. Consultez l'OVR, le radar des 13 compétences, le bilan de la saison et le récit de légende de votre Hooper.",
  keywords: ["créer un hooper", "joueur de basket personnalisé", "générateur de joueur de basket", "générateur de joueur NBA"],
  alternates: {
    canonical: "/fr/hooper",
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
    title: "Créez votre Hooper – Votre joueur de basket personnalisé | HooperVault",
    description: "Votre joueur de basket personnalisé, construit à partir de skills NBA légendaires. Consultez l'OVR, le radar des 13 compétences, le bilan de la saison et le récit de légende.",
    url: "/fr/hooper",
    images: [ogImageMeta],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Créez votre Hooper – Votre joueur de basket personnalisé | HooperVault",
    description: "Votre joueur de basket personnalisé, construit à partir de skills NBA légendaires.",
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
      <HooperResultClient lang="fr" />
    </Suspense>
  );
}
