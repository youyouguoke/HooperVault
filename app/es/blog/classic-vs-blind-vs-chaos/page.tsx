import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Classic vs Blind vs Chaos: ¿qué modo de Draft deberías jugar?",
  description: "Scouting completo, valores ocultos o tablero limitado. Cada modo cambia cómo evalúas las Skills y qué Arquetipos se vuelven viables en el Basketball Player Builder HooperVault.",
  keywords: ["hooper vault", "basketball player builder", "comparación de modos de draft", "modo classic blind chaos", "juego de builds de la NBA"],
  alternates: {
    canonical: "/es/blog/classic-vs-blind-vs-chaos",
    languages: { en: "/en/blog/classic-vs-blind-vs-chaos", "zh-CN": "/zh-CN/blog/classic-vs-blind-vs-chaos", fr: "/fr/blog/classic-vs-blind-vs-chaos", de: "/de/blog/classic-vs-blind-vs-chaos", es: "/es/blog/classic-vs-blind-vs-chaos", "x-default": "/en/blog/classic-vs-blind-vs-chaos" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Classic vs Blind vs Chaos: ¿qué modo de Draft deberías jugar?",
    description: "Scouting completo, valores ocultos o tablero limitado. Cada modo cambia cómo evalúas las Skills y qué Arquetipos se vuelven viables.",
    url: "/es/blog/classic-vs-blind-vs-chaos",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

const faqs = [
  { question: "¿Qué es el modo Classic en HooperVault?", answer: "El modo Classic te da antes de cada elección visión completa de cada nota de atributo y cada valor de Skill. Ves exactamente cómo cada Skill cambia tu Overall y la distribución de atributos. Es el mejor modo para optimizar un objetivo de Build preciso." },
  { question: "¿Qué es el modo Blind en HooperVault?", answer: "El modo Blind oculta todos los valores de OVR y Skills hasta que el Build toma forma. Drafteas basándote en nombres de jugadores, descripciones de Skills y tu conocimiento de baloncesto. Premia el verdadero entendimiento del baloncesto en lugar de la optimización de tablas." },
  { question: "¿Qué es el modo Chaos en HooperVault?", answer: "El modo Chaos limita cada ronda a una pequeña selección de Skills no usadas de todo el tablero. En lugar de elegir entre todas las Skills disponibles, eliges entre una selección limitada. Esto fuerza Builds creativos y evita que sigas una estrategia de draft rígida." },
  { question: "¿Qué modo de Draft es el mejor para principiantes?", answer: "El modo Classic es el mejor para principiantes porque muestra todos los números. Puedes aprender cómo las Skills reparten puntos entre atributos observando cómo cambian las notas durante el draft. Una vez entiendas el sistema, el modo Blind se convierte en el reto más gratificante." },
  { question: "¿Qué modo de Draft produce el Overall más alto?", answer: "El modo Classic produce típicamente los Builds con el Overall más alto, porque puedes optimizar el apilamiento de atributos en tiempo real. Blind y Chaos producen Overalls más bajos de media, pero a menudo Builds más interesantes e internamente coherentes." },
  { question: "¿El modo Blind es más difícil que el modo Classic?", answer: "Sí. El modo Blind exige evaluar Skills basándote en la reputación real del jugador y la descripción de la Skill sola. No puedes ver cuántos puntos añade cada Skill. Por eso es más difícil alcanzar un objetivo de Overall preciso, pero más satisfactorio cuando el Build funciona." },
];

export default function ClassicVsBlindVsChaosEsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Inicio", href: "/es" },
        { name: "Blog", href: "/es/blog" },
        { name: "Classic vs Blind vs Chaos", href: "/es/blog/classic-vs-blind-vs-chaos" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Classic vs Blind vs Chaos: ¿qué modo de Draft deberías jugar?",
        description: "Scouting completo, valores ocultos o tablero limitado. Cada modo cambia cómo evalúas las Skills y qué Arquetipos se vuelven viables.",
        url: "/es/blog/classic-vs-blind-vs-chaos",
      })} />
      <JsonLd data={buildFAQSchema(faqs)} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Link href="/es/blog" className="text-xs uppercase tracking-wider text-[#F2CA50] font-bold font-[family-name:var(--font-space-grotesk)] hover:text-[#F2CA50]/80 transition-colors">Blog</Link>
              <span className="text-[#A8A8B3]">·</span>
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Modos de Draft</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Classic vs Blind vs Chaos
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Tres modos de Draft, tres formas completamente distintas de construir un Hooper. Scouting completo, valores ocultos o tablero limitado. Cada uno cambia las Skills que eliges y los Arquetipos que se vuelven viables.
            </p>
          </div>
        </Container>
      </Section>

      {/* Article */}
      <Section>
        <Container>
          <article className="max-w-3xl mx-auto">
            <div className="prose-invert space-y-8">
              <div>
                <p className="text-[#A8A8B3] text-lg leading-relaxed">
                  HooperVault tiene tres modos de Draft: Classic, Blind y Chaos. Todos usan el mismo pool de Skills y el mismo simulador de temporada de 82 partidos, pero la experiencia de draft es completamente diferente cada vez. Elegir el modo correcto cambia cómo piensas sobre los Builds, qué Arquetipos son viables y qué tipo de reto te planteas.
                </p>
              </div>

              {/* Classic */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Modo Classic: Scouting completo</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  El modo Classic te muestra antes de cada pick cada nota de atributo y cada valor de Skill. Ves exactamente cómo añadir una Skill cambia tu Overall, qué atributos sube y cómo encaja en tu perfil de Build actual.
                </p>
                <div className="glass-card rounded-xl p-5 mb-4">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">Ideal para</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Jugadores que quieren optimizar un objetivo de Build preciso (p. ej., tirador con 95+ de Overall)</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Principiantes que quieren aprender cómo funciona el sistema de atributos</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Jugadores que persiguen la cifra de Overall más alta del Leaderboard</span></li>
                  </ul>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed">
                  El modo Classic es el más estratégico porque tienes información completa. La desventaja: puede sentirse como un ejercicio de hoja de cálculo. Cuando ves todos los números, el pick óptimo suele ser obvio, y el draft se convierte más en un problema de matemáticas que en una decisión de baloncesto.
                </p>
              </div>

              {/* Blind */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Modo Blind: Confía en tu lectura de juego</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  El modo Blind oculta todos los valores de OVR y Skills hasta que el Build toma forma. Ves el nombre del jugador, la descripción de la Skill y la categoría, pero no cuántos puntos añade ni cómo se ve tu Overall. Drafteas basándote en tu conocimiento de baloncesto, no en la optimización.
                </p>
                <div className="glass-card rounded-xl p-5 mb-4">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">Ideal para</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Fans de baloncesto que quieren poner a prueba su conocimiento real de jugadores</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Jugadores que encuentran el modo Classic demasiado predecible</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Cualquiera que quiera Builds sorprendentes que nunca habría optimizado</span></li>
                  </ul>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed">
                  El modo Blind suele producir Builds con Overall más bajo que Classic, pero los Builds tienden a tener más coherencia interna. Cuando no ves los números, eliges Skills que encajan bien entre sí, y esos instintos a menudo generan una mejor sinergia que perseguir cifras.
                </p>
              </div>

              {/* Chaos */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Modo Chaos: Tablero limitado</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  El modo Chaos limita cada ronda a una pequeña selección de Skills no usadas de todo el tablero. En lugar de elegir entre todas las Skills disponibles, eliges entre una selección limitada de 4 opciones por ronda. La mejor respuesta no siempre es el Trait más alto y obvio.
                </p>
                <div className="glass-card rounded-xl p-5 mb-4">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">Ideal para</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Jugadores que quieren los Builds más impredecibles y creativos</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Rejugabilidad: ningún draft de Chaos se parece a otro</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Jugadores que ya dominan los modos Classic y Blind</span></li>
                  </ul>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed">
                  El modo Chaos es el más difícil de controlar. No puedes planificar un Build preciso porque no sabes qué Skills aparecerán en cada ronda. Te obliga a reaccionar en el momento y a encontrar sinergias entre Skills que nunca habrías combinado voluntariamente. El resultado suele ser los Builds más interesantes de HooperVault.
                </p>
              </div>

              {/* Comparison Table */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Comparación de modos</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-3 text-[#A8A8B3] font-medium">Función</th>
                        <th className="text-center py-3 text-[#F2CA50] font-medium">Classic</th>
                        <th className="text-center py-3 text-[#F2CA50] font-medium">Blind</th>
                        <th className="text-center py-3 text-[#F2CA50] font-medium">Chaos</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#A8A8B3]">
                      <tr className="border-b border-white/5"><td className="py-3">Visibilidad de atributos</td><td className="text-center">Completa</td><td className="text-center">Oculta</td><td className="text-center">Completa</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Selección de Skills</td><td className="text-center">Todas</td><td className="text-center">Todas</td><td className="text-center">4 por ronda</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Overall medio</td><td className="text-center">El más alto</td><td className="text-center">Medio</td><td className="text-center">Variable</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Tipo de estrategia</td><td className="text-center">Optimización</td><td className="text-center">Intuición</td><td className="text-center">Adaptación</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Rejugabilidad</td><td className="text-center">Media</td><td className="text-center">Alta</td><td className="text-center">La más alta</td></tr>
                      <tr><td className="py-3">Ideal para empezar</td><td className="text-center">Sí</td><td className="text-center">No</td><td className="text-center">No</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">¿Qué modo elegir?</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  No existe un único mejor modo. Cada uno premia una habilidad distinta:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">¿Nuevo en HooperVault?</strong> Empieza con Classic. Aprende cómo las Skills reparten los puntos y cambia al modo Blind cuando entiendas el sistema.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">¿Fan de baloncesto que conoce la historia?</strong> El modo Blind premia el conocimiento real de jugadores. Si puedes evaluar el juego de un jugador de memoria, Blind se siente natural.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">¿20+ drafts y ganas de algo nuevo?</strong> El modo Chaos fuerza la creatividad. Cada ronda plantea un puzle que nunca antes habías visto.</span>
                  </li>
                </ul>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  El Leaderboard combina los resultados de los tres modos. Un Build de Chaos que encuentra gran sinergia puede vencer a un Build de Classic cuidadosamente optimizado. Al simulador de temporada le da igual cómo drafteaste; solo importa qué drafteaste.
                </p>
              </div>
            </div>

            {/* Internal Links */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">Sigue leyendo</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Link href="/es/blog/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/blog/best-archetypes-ranked" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Ranking de los mejores Arquetipos</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Guía de Draft de HooperVault</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-12">
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6">Preguntas frecuentes</h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      {faq.question}
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#F2CA50]/10 to-[#FF5E07]/10 border border-[#F2CA50]/20 p-8 text-center">
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Prueba los tres modos</h2>
              <p className="text-[#A8A8B3] mb-6">Classic, Blind o Chaos: ¿cuál va contigo?</p>
              <Button asChild href="/es/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Elige tu modo <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
