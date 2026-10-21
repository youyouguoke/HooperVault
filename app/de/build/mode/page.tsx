import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ModeCards } from "@/components/build/ModeCards";
import { PageEvent } from "@/components/analytics/PageEvent";

export const metadata: Metadata = {
  title: "Erstelle deinen Hooper – NBA-Spielergenerator",
  description:
    "Erstelle deinen Hooper aus legendären NBA-Spielern. Klau ikonische Skills, baue deinen individuellen Basketball-Spieler und sieh, wie er sich in einer kompletten Saison-Simulation schlägt.",
  keywords: ["Hooper erstellen", "Basketball-Spielergenerator", "NBA-Spielergenerator", "individueller Basketball-Spieler", "Basketball-Spieler erstellen"],
  alternates: {
    canonical: "/de/build/mode",
    languages: { en: "/en/build/mode", "zh-CN": "/zh-CN/build/mode", fr: "/fr/build/mode", de: "/de/build/mode", es: "/es/build/mode", "x-default": "/en/build/mode" },
  },
};

export default function ModePage() {
  return (
    <>
      <PageEvent event="mode_view" data={{ lang: "de" }} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-8">
        <div className="stadium-glow" />
        <Container>
          <div className="text-center max-w-2xl mx-auto relative z-10">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Schritt 1 von 5
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Wähle deinen Draft-Modus
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              Wie willst du deinen Hooper bauen?
            </p>
          </div>
        </Container>
      </div>

      <Section className="relative">
        <Container>
          <ModeCards lang="de" />
        </Container>
      </Section>
    </>
  );
}
