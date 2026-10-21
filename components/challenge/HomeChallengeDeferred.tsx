"use client";

import dynamic from "next/dynamic";
import { DeferredSection } from "@/components/ui/DeferredSection";

const HomeChallengeInner = dynamic(
  () => import("@/components/challenge/HomeChallenge").then((m) => m.HomeChallenge),
  { ssr: false, loading: () => <div style={{ minHeight: 220 }} /> }
);

/** Below-hero section: chunk + mount deferred until the hero has loaded. */
export function HomeChallengeDeferred({ lang }: { lang: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  return (
    <DeferredSection minHeight={220}>
      <HomeChallengeInner lang={lang} />
    </DeferredSection>
  );
}
