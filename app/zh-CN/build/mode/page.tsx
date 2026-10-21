import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ModeCards } from "@/components/build/ModeCards";
import { PageEvent } from "@/components/analytics/PageEvent";

export const metadata: Metadata = {
  title: "Build a Hooper – NBA 球员生成器",
  description:
    "从 NBA 传奇球员打造你的 Hooper：偷师标志性技能，创建你的自定义篮球球员，并模拟完整赛季表现。",
  keywords: ["build a hooper", "篮球球员生成器", "NBA 球员生成器", "自定义篮球球员", "打造篮球球员"],
  alternates: {
    canonical: "/zh-CN/build/mode",
    languages: {en: "/en/build/mode", "zh-CN": "/zh-CN/build/mode", fr: "/fr/build/mode", de: "/de/build/mode", es: "/es/build/mode", "x-default": "/en/build/mode"},
  },
};

export default function ModePage() {
  return (
    <>
      <PageEvent event="mode_view" data={{ lang: "zh-CN" }} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-8">
        <div className="stadium-glow" />
        <Container>
          <div className="text-center max-w-2xl mx-auto relative z-10">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Step 1 of 5
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              选择选秀模式
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              你想怎样构建你的 Hooper？
            </p>
          </div>
        </Container>
      </div>

      <Section className="relative">
        <Container>
          <ModeCards lang="zh-CN" />
        </Container>
      </Section>
    </>
  );
}
