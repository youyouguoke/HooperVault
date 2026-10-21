"use client";

import dynamic from "next/dynamic";
import { DeferredSection } from "@/components/ui/DeferredSection";

const FeaturedHoopersInner = dynamic(
  () => import("@/components/leaderboard/FeaturedHoopers").then((m) => m.FeaturedHoopers),
  { ssr: false, loading: () => <div style={{ minHeight: 420 }} /> }
);

/** Below-hero section: chunk + mount deferred until the hero has loaded. */
export function FeaturedHoopersDeferred({ lang }: { lang: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  return (
    <DeferredSection minHeight={420}>
      <FeaturedHoopersInner lang={lang} />
    </DeferredSection>
  );
}
