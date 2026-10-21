import type { Metadata } from "next";
import { Suspense } from "react";
import { Leaderboard } from "@/components/leaderboard/Leaderboard";
import { PageEvent } from "@/components/analytics/PageEvent";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Vault Leaderboard — Top Hooper Builds",
  description: "See the highest-rated Hooper builds on the Vault Leaderboard. Compare Overall ratings, archetypes, and positions. Filter by draft mode.",
  keywords: ["hooper vault", "basketball player builder", "vault leaderboard", "NBA build game", "top builds"],
  alternates: {
    canonical: "/en/leaderboard",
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
    title: "Leaderboard",
    description: "The highest-rated Hooper builds from the community.",
    url: "/en/leaderboard",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function LeaderboardPage() {
  return (
    <>
      <PageEvent event="leaderboard_view" data={{ lang: "en" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "Home", href: "/en" }, { name: "Leaderboard", href: "/en/leaderboard" }])} />
      {/* Fallback reserves the full leaderboard height (filter + table header +
          20 rows + pagination) so hydration + data swap don't shift layout */}
      <Suspense fallback={<div className="min-h-[1450px]" />}>
        <Leaderboard lang="en" />
      </Suspense>
    </>
  );
}
