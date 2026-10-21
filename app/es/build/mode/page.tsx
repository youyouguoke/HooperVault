import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ModeCards } from "@/components/build/ModeCards";
import { PageEvent } from "@/components/analytics/PageEvent";

export const metadata: Metadata = {
  title: "Crea tu Hooper – Generador de jugadores NBA",
  description:
    "Crea tu Hooper a partir de leyendas NBA. Roba skills icónicas, construye tu jugador de baloncesto personalizado y mira cómo rinde en una simulación de temporada completa.",
  keywords: ["crear Hooper", "generador de jugadores de baloncesto", "generador de jugadores NBA", "jugador de baloncesto personalizado", "crear jugador de baloncesto"],
  alternates: {
    canonical: "/es/build/mode",
    languages: { en: "/en/build/mode", "zh-CN": "/zh-CN/build/mode", fr: "/fr/build/mode", de: "/de/build/mode", es: "/es/build/mode", "x-default": "/en/build/mode" },
  },
};

export default function ModePage() {
  return (
    <>
      <PageEvent event="mode_view" data={{ lang: "es" }} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-8">
        <div className="stadium-glow" />
        <Container>
          <div className="text-center max-w-2xl mx-auto relative z-10">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Paso 1 de 5
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Elige tu modo de draft
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              ¿Cómo quieres construir tu Hooper?
            </p>
          </div>
        </Container>
      </div>

      <Section className="relative">
        <Container>
          <ModeCards lang="es" />
        </Container>
      </Section>
    </>
  );
}
