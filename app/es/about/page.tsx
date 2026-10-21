import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Sobre nosotros",
  description: "HooperVault es un laboratorio de baloncesto creado por fans, donde drafteas skills legendarios, creas un Hooper único y simulas una temporada de 82 partidos. Sin equipos reales, sin pay-to-win.",
  keywords: ["hooper vault", "creador de jugador de baloncesto", "juego de builds NBA", "simulador de temporada de baloncesto"],
  alternates: {
    canonical: "/es/about",
    languages: { en: "/en/about", "zh-CN": "/zh-CN/about", fr: "/fr/about", de: "/de/about", es: "/es/about", "x-default": "/en/about" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Sobre nosotros",
    description: "HooperVault es un laboratorio de baloncesto creado por fans, donde drafteas skills legendarios, creas un Hooper único y simulas una temporada de 82 partidos.",
    url: "/es/about",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Inicio", href: "/es" }, { name: "Sobre nosotros", href: "/es/about" }])} />
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-8">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Nuestra misión
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Sobre HooperVault
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              HooperVault es un laboratorio de baloncesto creado por fans, donde drafteas skills legendarios, creas un Hooper único y simulas una temporada de 82 partidos. Sin equipos reales. Sin pay-to-win. Solo tus decisiones, tu jugador y las stats que lo demuestran.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto grid gap-12">
            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">¿Qué es HooperVault?</h2>
              <p className="text-[#A8A8B3] leading-relaxed">
                Nos encantan los builds de baloncesto. Pero en vez de encerrarte tras ratings que no controlas, HooperVault te da una mesa de draft limpia: 13 rondas, 3 pools de skills, un Hooper permanente. Cada skill cambia tus atributos, tus badges y tu historia. El resultado es una carta de jugador que realmente construiste tú.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Draft", desc: "Elige 13 skills legendarios de Finishing, Shooting, Playmaking y Defensa." },
                { title: "Build", desc: "Elige una posición y un modo que definan tus atributos base." },
                { title: "Simulación", desc: "Simula una temporada de 82 partidos y mira cómo tus decisiones se convierten en victorias." },
              ].map((item) => (
                <div key={item.title} className="glass-card rounded-xl p-6">
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm uppercase tracking-wider text-[#F2CA50] mb-2">{item.title}</h3>
                  <p className="text-[#A8A8B3] text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">¿Para quién?</h2>
              <p className="text-[#A8A8B3] leading-relaxed">
                Para fans del baloncesto, jugadores de fantasy, adictos a los builds de 2K y cualquiera que alguna vez haya debatido sobre el base perfecto de todos los tiempos. HooperVault está hecho para quienes aman la teoría del baloncesto tanto como el propio juego.
              </p>
            </div>

            <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
              <p className="text-white/90 italic leading-relaxed">
                «No queremos reemplazar a la NBA ni a 2K. Queremos construir la herramienta de builds de baloncesto más simple y rejugable de internet.»
              </p>
              <p className="text-[#F2CA50] text-sm mt-4 font-[family-name:var(--font-space-grotesk)] uppercase tracking-wider">— El equipo de HooperVault</p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
