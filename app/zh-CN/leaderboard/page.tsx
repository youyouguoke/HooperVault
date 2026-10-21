import type { Metadata } from "next";
import { Suspense } from "react";
import { Leaderboard } from "@/components/leaderboard/Leaderboard";
import { PageEvent } from "@/components/analytics/PageEvent";

export const metadata: Metadata = {
  title: "排行榜 - 最佳 Hooper 构建",
  description: "查看社区创建的最高评分 Hooper 构建。比较总评、球风和位置。",
  alternates: {
    canonical: "/zh-CN/leaderboard",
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
    title: "排行榜",
    description: "社区最高评分的 Hooper 构建。",
    url: "/zh-CN/leaderboard",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "zh_CN",
  },
  robots: { index: true, follow: true },
};

export default function LeaderboardPage() {
  return (
    <>
      <PageEvent event="leaderboard_view" data={{ lang: "zh-CN" }} />
      {/* Fallback reserves full leaderboard height to prevent layout shift */}
      <Suspense fallback={<div className="min-h-[1450px]" />}><Leaderboard lang="zh-CN" /></Suspense>
    </>
  );
}
