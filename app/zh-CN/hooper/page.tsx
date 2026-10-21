import type { Metadata } from "next";
import { Suspense } from "react";
import { HooperResultClient } from "./ResultClient";

const ogImageMeta = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "HooperVault 上由传奇 NBA 技能打造的自定义 Hooper",
};

export const metadata: Metadata = {
  title: "Build a Hooper – 你的自定义篮球球员",
  description: "你的自定义篮球球员，由传奇 NBA 技能打造而成。查看 Hooper 的总评、13 项技能雷达、赛季战绩与传奇故事。",
  keywords: ["build a hooper", "自定义篮球球员", "篮球球员生成器", "NBA 球员生成器"],
  alternates: {
    canonical: "/zh-CN/hooper",
    languages: {
      en: "/en/hooper",
      "zh-CN": "/zh-CN/hooper",
      fr: "/fr/hooper",
      de: "/de/hooper",
    es: "/es/hooper",
    },
  },
  openGraph: {
    type: "website",
    title: "Build a Hooper – 你的自定义篮球球员 | HooperVault",
    description: "你的自定义篮球球员，由传奇 NBA 技能打造而成。查看总评、13 项技能雷达、赛季战绩与传奇故事。",
    url: "/zh-CN/hooper",
    images: [ogImageMeta],
    locale: "zh_CN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Build a Hooper – 你的自定义篮球球员 | HooperVault",
    description: "你的自定义篮球球员，由传奇 NBA 技能打造而成。",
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
      <HooperResultClient lang="zh-CN" />
    </Suspense>
  );
}
