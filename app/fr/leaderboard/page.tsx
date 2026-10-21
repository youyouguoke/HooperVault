import type { Metadata } from "next";
import { Suspense } from "react";
import { Leaderboard } from "@/components/leaderboard/Leaderboard";
import { PageEvent } from "@/components/analytics/PageEvent";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Classement du Vault — Meilleurs Builds Hooper",
  description: "Découvrez les builds Hooper les mieux notés du classement Vault. Comparez les notes globales, les archétypes et les positions. Filtrez par mode de draft.",
  keywords: ["hooper vault", "créateur de joueur de basket", "classement vault", "jeu de build NBA", "meilleurs builds"],
  alternates: {
    canonical: "/fr/leaderboard",
    languages: {
      en: "/en/leaderboard",
      "zh-CN": "/zh-CN/leaderboard",
      fr: "/fr/leaderboard",
      de: "/de/leaderboard",
      es: "/es/leaderboard",
    },
  },
  openGraph: {
    type: "website",
    title: "Classement",
    description: "Les builds Hooper les mieux notés de la communauté.",
    url: "/fr/leaderboard",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
  robots: { index: true, follow: true },
};

export default function LeaderboardPage() {
  return (
    <>
      <PageEvent event="leaderboard_view" data={{ lang: "fr" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "Accueil", href: "/fr" }, { name: "Classement", href: "/fr/leaderboard" }])} />
      {/* Fallback reserves the full leaderboard height (filter + table header +
          20 rows + pagination) so hydration + data swap don't shift layout */}
      <Suspense fallback={<div className="min-h-[1450px]" />}>
        <Leaderboard lang="fr" />
      </Suspense>
    </>
  );
}
