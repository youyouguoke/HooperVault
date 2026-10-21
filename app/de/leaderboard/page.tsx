import type { Metadata } from "next";
import { Suspense } from "react";
import { Leaderboard } from "@/components/leaderboard/Leaderboard";
import { PageEvent } from "@/components/analytics/PageEvent";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Vault-Leaderboard — Die besten Hooper Builds",
  description: "Sieh die am höchsten bewerteten Hooper Builds im Vault-Leaderboard. Vergleiche Gesamtwertungen, Archetypen und Positionen. Filtere nach Draft-Modus.",
  keywords: ["hooper vault", "basketball spieler builder", "vault leaderboard", "nba build game", "beste builds"],
  alternates: {
    canonical: "/de/leaderboard",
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
    description: "Die am höchsten bewerteten Hooper Builds der Community.",
    url: "/de/leaderboard",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
  robots: { index: true, follow: true },
};

export default function LeaderboardPage() {
  return (
    <>
      <PageEvent event="leaderboard_view" data={{ lang: "de" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "Startseite", href: "/de" }, { name: "Leaderboard", href: "/de/leaderboard" }])} />
      {/* Fallback reserves the full leaderboard height (filter + table header +
          20 rows + pagination) so hydration + data swap don't shift layout */}
      <Suspense fallback={<div className="min-h-[1450px]" />}>
        <Leaderboard lang="de" />
      </Suspense>
    </>
  );
}
