"use client";

import dynamic from "next/dynamic";

// teams.ts (~174KB source) is heavy for the homepage initial bundle, so the
// playable demo loads as a split chunk right after hydration. The skeleton
// keeps the hero layout stable (same max-w-md box) while the chunk fetches.
const HeroPlayDemo = dynamic(() => import("./HeroPlayDemo").then((m) => m.HeroPlayDemo), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-md mx-auto glass-card rounded-2xl p-6 min-h-[320px] flex items-center justify-center">
      <div className="inline-block w-8 h-8 border-2 border-[#F2CA50]/30 border-t-[#F2CA50] rounded-full animate-spin" />
    </div>
  ),
});

export function HeroPlayDemoDeferred({ lang = "en" }: { lang?: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  return <HeroPlayDemo lang={lang} />;
}
