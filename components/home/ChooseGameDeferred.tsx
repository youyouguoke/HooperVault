"use client";

import dynamic from "next/dynamic";
import { DeferredSection } from "@/components/ui/DeferredSection";

const ChooseGameInner = dynamic(
  () => import("@/components/home/ChooseGame").then((m) => m.ChooseGame),
  { ssr: false, loading: () => <div style={{ minHeight: 320 }} /> }
);

/** Below-hero section: chunk + mount deferred until the hero has loaded. */
export function ChooseGameDeferred({ lang }: { lang: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  return (
    <DeferredSection minHeight={320}>
      <ChooseGameInner lang={lang} />
    </DeferredSection>
  );
}
