import type { Metadata } from "next";
import { Suspense } from "react";
import { HooperResultClient } from "./ResultClient";

const ogImageMeta = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Un Hooper personalizado, construido con skills legendarias de la NBA en HooperVault",
};

export const metadata: Metadata = {
  title: "Crea tu Hooper – Tu jugador de baloncesto personalizado",
  description:
    "Tu jugador de baloncesto personalizado, construido con skills legendarias de la NBA. Mira el OVR, el radar de 13 skills, el balance de temporada y la historia de leyenda de tu Hooper.",
  keywords: ["crear Hooper", "jugador de baloncesto personalizado", "generador de jugadores de baloncesto", "generador de jugadores NBA"],
  alternates: {
    canonical: "/es/hooper",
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
    title: "Crea tu Hooper – Tu jugador de baloncesto personalizado | HooperVault",
    description: "Tu jugador de baloncesto personalizado, construido con skills legendarias de la NBA. Mira el OVR, el radar de 13 skills, el balance de temporada y la historia de leyenda.",
    url: "/es/hooper",
    images: [ogImageMeta],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Crea tu Hooper – Tu jugador de baloncesto personalizado | HooperVault",
    description: "Tu jugador de baloncesto personalizado, construido con skills legendarias de la NBA.",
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
      <HooperResultClient lang="es" />
    </Suspense>
  );
}
