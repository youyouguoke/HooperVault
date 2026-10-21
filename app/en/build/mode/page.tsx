import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ModeCards } from "@/components/build/ModeCards";
import { PageEvent } from "@/components/analytics/PageEvent";

export const metadata: Metadata = {
  title: "Build a Hooper – NBA Player Builder",
  description:
    "Build a Hooper from legendary NBA players. Steal iconic skills, create your custom basketball player, and see how your Hooper performs in a full-season simulation.",
  keywords: ["build a hooper", "basketball player builder", "NBA player builder", "custom basketball player", "build a basketball player"],
  alternates: {
    canonical: "/en/build/mode",
    languages: {en: "/en/build/mode", "zh-CN": "/zh-CN/build/mode", fr: "/fr/build/mode", de: "/de/build/mode", es: "/es/build/mode", "x-default": "/en/build/mode"},
  },
};

export default function ModePage() {
  return (
    <>
      <PageEvent event="mode_view" data={{ lang: "en" }} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-8">
        <div className="stadium-glow" />
        <Container>
          <div className="text-center max-w-2xl mx-auto relative z-10">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Step 1 of 5
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Choose Draft Mode
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              How do you want to build your Hooper?
            </p>
          </div>
        </Container>
      </div>

      <Section className="relative">
        <Container>
          <ModeCards />
        </Container>
      </Section>
    </>
  );
}
