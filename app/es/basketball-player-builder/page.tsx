import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";
import { BUILDS, ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Creador de Jugadores de Baloncesto | Crea tu propio jugador estilo NBA",
  description: "Crea un jugador de baloncesto propio drafteando skills legendarios, eligiendo un arquetipo y poniendo a prueba tu creación en una temporada simulada de 82 partidos. Creador de jugadores gratuito en el navegador.",
  keywords: ["creador de jugadores de baloncesto", "crear jugador de baloncesto", "jugador de baloncesto propio", "creador de jugador nba", "simulador de temporada de baloncesto", "juego de creación de jugador"],
  alternates: {
    canonical: "/es/basketball-player-builder",
    languages: { en: "/en/basketball-player-builder", "zh-CN": "/zh-CN/basketball-player-builder", fr: "/fr/basketball-player-builder", de: "/de/basketball-player-builder", es: "/es/basketball-player-builder", "x-default": "/en/basketball-player-builder" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Creador de Jugadores de Baloncesto | Crea tu propio jugador estilo NBA",
    description: "Crea un jugador de baloncesto propio drafteando skills legendarios, eligiendo un arquetipo y poniendo a prueba tu creación en una temporada simulada de 82 partidos.",
    url: "/es/basketball-player-builder",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

const faqs = [
  { question: "¿Qué es un creador de jugadores de baloncesto?", answer: "Un creador de jugadores de baloncesto es una herramienta online que te permite crear tu propio jugador eligiendo skills, atributos y estilos de juego. En HooperVault drafteas 13 skills legendarios, inspirados en las mayores leyendas de la NBA, para construir tu perfil de jugador único." },
  { question: "¿Cómo funciona el creador de jugadores de baloncesto de HooperVault?", answer: "Eliges 13 skills de cinco categorías: Shooting, Finishing, Playmaking, Defense y Mental. Cada skill suma puntos a atributos concretos. Tu combinación final determina tu arquetipo, tus badges y el rendimiento de tu jugador en la temporada simulada de 82 partidos." },
  { question: "¿Puedo crear un jugador de baloncesto gratis?", answer: "Sí, HooperVault es completamente gratuito. No hace falta registro. Puedes draftear skills, construir tu jugador, simular una temporada completa de 82 partidos y compartir tu carta de leyenda — todo sin pagar." },
  { question: "¿Cuál es el mejor creador de jugadores de baloncesto online?", answer: "HooperVault es uno de los pocos creadores de jugadores de baloncesto gratuitos y basados en navegador con un simulador de temporada completa de 82 partidos. A diferencia de otras herramientas que solo reparten puntos de stats, HooperVault aporta profundidad estratégica con su sistema de draft de skills legendarios y descubrimiento de arquetipos." },
  { question: "¿Es un creador de jugadores NBA oficial?", answer: "No. HooperVault es un proyecto de fans independiente, no afiliado, aprobado ni asociado con la NBA, la NBPA, 2K ni ninguna otra organización de baloncesto. Los nombres de jugadores y las referencias de skills solo se utilizan con fines de entretenimiento e información." },
  { question: "¿Qué arquetipos puedo construir?", answer: "HooperVault ofrece 6 arquetipos: Splash Legend (tirador de élite), Floor General (base organizador), Two-Way Superstar (equilibrado), Legendary Slasher (finalizador), Rim Protector (protector del aro) y Versatile Wing (polivalente). Tu arquetipo lo determinan tus 13 elecciones de skills." },
  { question: "¿Puedo construir un jugador estilo NBA?", answer: "Sí. Cada skill de HooperVault está inspirado en una leyenda real del baloncesto. Puedes construir un jugador que combine las fortalezas de Jordan, Curry, Kobe, Shaq, Magic, Bird, Duncan y Hakeem. La combinación de 13 skills crea un perfil de jugador estilo NBA único." },
  { question: "¿Existe un juego de creación de jugadores de baloncesto?", answer: "HooperVault es un juego de creación de jugadores de baloncesto gratuito en el navegador. Drafteas skills, construyes tu jugador, simulas una temporada de 82 partidos y compartes tu carta de leyenda. A diferencia de los simples repartidores de stats, HooperVault usa un sistema de draft estratégico inspirado en leyendas reales de la NBA." },
];

const howToSteps = [
  { name: "Draftea 13 skills", text: "Elige skills legendarios de grandes jugadores en las categorías Shooting, Finishing, Playmaking, Defense y Mental." },
  { name: "Elige tu modo", text: "El modo clásico muestra todas las valoraciones para una optimización estratégica. El modo blind oculta las valoraciones para un reto de puro conocimiento de baloncesto." },
  { name: "Descubre tu arquetipo", text: "Tus 13 elecciones determinan tu identidad de arquetipo: Splash Legend, Floor General, Two-Way Superstar, Legendary Slasher, Rim Protector o Versatile Wing." },
  { name: "Simula 82 partidos", text: "Empieza una temporada completa contra rivales generados. Sigue victorias, stats, duelos contra rivales y ábrete paso a través de cuatro rondas de playoffs." },
  { name: "Comparte tu leyenda", text: "Recibe una página de resultados permanente con tu carta de leyenda completa: atributos, stats de temporada, racha de playoffs y premios." },
];

export default function BasketballPlayerBuilderPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Inicio", href: "/es" },
        { name: "Creador de Jugadores de Baloncesto", href: "/es/basketball-player-builder" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Creador de Jugadores de Baloncesto — Crea tu propio jugador estilo NBA",
        description: "Crea un jugador de baloncesto propio drafteando skills legendarios, eligiendo un arquetipo y poniendo a prueba tu creación en una temporada simulada de 82 partidos.",
        url: "/es/basketball-player-builder",
      })} />
      <JsonLd data={buildFAQSchema(faqs)} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Herramienta gratuita en el navegador</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Creador de Jugadores de Baloncesto
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed mb-8">
              Crea tu propio jugador de baloncesto drafteando skills legendarios, eligiendo un arquetipo y poniendo a prueba tu build en una temporada simulada de 82 partidos. Sin descargas, sin registro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild href="/es/build/mode" variant="primary" size="xl">
                <span className="flex items-center gap-2">Construye ahora <ChevronRight className="h-5 w-5" /></span>
              </Button>
              <Button asChild href="#how-it-works" variant="outline" size="xl">
                <span className="flex items-center gap-2">Cómo funciona <ArrowRight className="h-5 w-5" /></span>
              </Button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-[#A8A8B3]">
              <span>13 skills para elegir</span>
              <span>·</span>
              <span>6 arquetipos</span>
              <span>·</span>
              <span>Temporada de 82 partidos</span>
              <span>·</span>
              <span>Gratis</span>
            </div>
          </div>
        </Container>
      </Section>

      {/* How It Works */}
      <Section id="how-it-works">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Cómo funciona el creador de jugadores</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Cinco pasos de la hoja en blanco a la carta de leyenda. Cada decisión forma la identidad de tu jugador.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {howToSteps.map((step, i) => (
              <div key={step.name} className="glass-card rounded-xl p-6 hover:bg-white/5 transition-colors">
                <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]/30 mb-3">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-2">{step.name}</h3>
                <p className="text-[#A8A8B3] text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Archetypes */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Elige una identidad de jugador</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Tus elecciones de skills determinan tu arquetipo. Cada uno se comporta de forma distinta en la simulación de temporada.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {ARCHETYPES.map((a) => (
              <Link key={a.id} href={`/es/archetypes/${a.id}`} className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-2">{a.name}</h3>
                <p className="text-sm text-[#A8A8B3] line-clamp-2">{a.description}</p>
                <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Ver arquetipo <ChevronRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured Builds */}
      <Section>
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Builds de jugador populares</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Builds optimizados con objetivos de atributos y skills recomendados. Empieza desde una plantilla probada o construye el tuyo propio.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {BUILDS.slice(0, 6).map((build) => (
              <Link key={build.slug} href={`/es/builds/${build.slug}`} className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors">{build.title}</h3>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F2CA50]">{build.potentialOvr}+</span>
                </div>
                <p className="text-sm text-[#A8A8B3]">{build.archetype} · {build.position}</p>
                <p className="text-sm text-[#A8A8B3] mt-2 line-clamp-2">{build.description}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild href="/es/builds" variant="outline" size="lg">
              <span className="flex items-center gap-2">Ver todos los builds <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Strategy Tips */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">Estrategia para el creador de jugadores</h2>

            <div className="space-y-8">
              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Empieza con una identidad de jugador</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Decide antes del draft qué tipo de jugador quieres construir. Un anotador perimetral necesita otros skills que un protector del aro. Una identidad clara evita elecciones dispersas que no se potencian entre sí.</p>
                <p className="text-[#A8A8B3] leading-relaxed">No existe un único mejor build en HooperVault. El mejor build es aquel en el que cada skill refuerza el mismo estilo de juego. Un build de 75 de media con coherencia interna supera a un build de 85 con skills contradictorios.</p>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Lee los atributos en grupos</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">No mires los atributos de forma aislada. Léalos como grupos funcionales que trabajan juntos:</p>
                <ul className="space-y-2 text-[#A8A8B3]">
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Anotación:</strong> 3PT, media distancia, finishing, mate</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Playmaking:</strong> manejo de balón, pase</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Defense:</strong> defensa perimetral, defensa interior, tapón, rebote</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Físico:</strong> velocidad, fuerza</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Mental:</strong> clutch</span></li>
                </ul>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Analiza antes de redraftear</h3>
                <p className="text-[#A8A8B3] leading-relaxed">Después de cada temporada, analiza la página de resultados. Mira qué atributos se correlacionan con las victorias y cuáles con las derrotas. ¿Tu anotación perimetral era alta pero pierdes partidos ajustados? Entonces tu atributo clutch puede ser demasiado bajo. Usa los datos para ajustar tu próximo draft — no solo tu intuición.</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">Preguntas frecuentes</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="group glass-card rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold list-none">
                    {faq.question}
                    <ChevronRight className="h-5 w-5 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="text-[#A8A8B3] leading-relaxed">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Related */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4 text-center">Páginas relacionadas</h2>
            <div className="grid gap-3 md:grid-cols-3">
              <Link href="/es/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Juego NBA Build a Bucket</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/es/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Guía de Draft</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/es/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Clásico vs. Blind vs. Chaos</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">¿Listo para construir tu jugador?</h2>
            <p className="text-lg text-[#A8A8B3] mb-8">13 skills. 6 arquetipos. 82 partidos. Una carta de leyenda.</p>
            <Button asChild href="/es/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">Construye ahora <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
