import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ModeCards } from "@/components/build/ModeCards";
import { PageEvent } from "@/components/analytics/PageEvent";

export const metadata: Metadata = {
  title: "Créez votre Hooper – Générateur de joueur NBA",
  description:
    "Créez votre Hooper à partir de joueurs NBA légendaires. Volez des compétences iconiques, créez votre joueur de basket personnalisé et découvrez ses performances sur une simulation de saison complète.",
  keywords: ["créer un hooper", "générateur de joueur de basket", "générateur de joueur NBA", "joueur de basket personnalisé", "créer un joueur de basket"],
  alternates: {
    canonical: "/fr/build/mode",
    languages: { en: "/en/build/mode", "zh-CN": "/zh-CN/build/mode", fr: "/fr/build/mode", de: "/de/build/mode", es: "/es/build/mode", "x-default": "/en/build/mode" },
  },
};

export default function ModePage() {
  return (
    <>
      <PageEvent event="mode_view" data={{ lang: "fr" }} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-8">
        <div className="stadium-glow" />
        <Container>
          <div className="text-center max-w-2xl mx-auto relative z-10">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Étape 1 sur 5
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Choisissez le mode de draft
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              Comment voulez-vous construire votre Hooper ?
            </p>
          </div>
        </Container>
      </div>

      <Section className="relative">
        <Container>
          <ModeCards lang="fr" />
        </Container>
      </Section>
    </>
  );
}
