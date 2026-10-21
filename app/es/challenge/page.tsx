import type { Metadata } from "next";
import { Challenge } from "@/components/challenge/Challenge";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Vault Challenge — Prompt de Draft diario",
  description: "Cada día una nueva Vault Challenge. Construye bajo una restricción compartida y compara tu resultado con la comunidad en el Leaderboard de HooperVault.",
  keywords: ["hooper vault", "creador de jugadores de baloncesto", "vault challenge", "draft diario", "juego de builds nba"],
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Challenge diaria",
    description: "Cada día un nuevo prompt de Draft. Construye bajo una restricción compartida y compara tu resultado con la comunidad.",
    url: "/es/challenge",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
  alternates: {
    canonical: "/es/challenge",
    languages: {
      en: "/en/challenge",
      "zh-CN": "/zh-CN/challenge",
      fr: "/fr/challenge",
      de: "/de/challenge",
      es: "/es/challenge",
      "x-default": "/en/challenge",
    },
  },
  robots: { index: true, follow: true },
};

export default function DailyChallengePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Inicio", href: "/es" }, { name: "Challenge diaria", href: "/es/challenge" }])} />
      <Challenge lang="es" />
    </>
  );
}
