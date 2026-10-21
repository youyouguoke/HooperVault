import type { Metadata } from "next";
import { Suspense } from "react";
import { Leaderboard } from "@/components/leaderboard/Leaderboard";
import { PageEvent } from "@/components/analytics/PageEvent";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Leaderboard del Vault — Los mejores Builds de Hooper",
  description: "Mira los Builds de Hooper mejor valorados en el Leaderboard del Vault. Compara valoraciones generales, arquetipos y posiciones. Filtra por modo de Draft.",
  keywords: ["hooper vault", "creador de jugadores de baloncesto", "leaderboard del vault", "juego de builds nba", "mejores builds"],
  alternates: {
    canonical: "/es/leaderboard",
    languages: {
      en: "/en/leaderboard",
      "zh-CN": "/zh-CN/leaderboard",
      fr: "/fr/leaderboard",
      de: "/de/leaderboard",
      es: "/es/leaderboard",
      "x-default": "/en/leaderboard",
    },
  },
  openGraph: {
    type: "website",
    title: "Leaderboard",
    description: "Los Builds de Hooper mejor valorados de la comunidad.",
    url: "/es/leaderboard",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
  robots: { index: true, follow: true },
};

export default function LeaderboardPage() {
  return (
    <>
      <PageEvent event="leaderboard_view" data={{ lang: "es" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "Inicio", href: "/es" }, { name: "Leaderboard", href: "/es/leaderboard" }])} />
      {/* Fallback reserves the full leaderboard height (filter + table header +
          20 rows + pagination) so hydration + data swap don't shift layout */}
      <Suspense fallback={<div className="min-h-[1450px]" />}>
        <Leaderboard lang="es" />
      </Suspense>
    </>
  );
}
