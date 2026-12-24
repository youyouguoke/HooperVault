import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema, buildHowToSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Build a Bucket NBA Game: la guía definitiva para draftear un anotador en 2025",
  description: "El mejor rating de tiro no construye un Bucket. Domina el draft de Skills del Basketball Player Builder de HooperVault: orden de picks, Scoring, Creation y Clutch para 82 partidos.",
  keywords: ["build a bucket NBA game", "NBA scorer build", "basketball player builder", "mejor build de tirador", "build de anotador", "simulador de temporada de baloncesto"],
  alternates: {
    canonical: "/es/blog/build-a-bucket-nba-game",
    languages: { en: "/en/blog/build-a-bucket-nba-game", "zh-CN": "/zh-CN/blog/build-a-bucket-nba-game", fr: "/fr/blog/build-a-bucket-nba-game", de: "/de/blog/build-a-bucket-nba-game", es: "/es/blog/build-a-bucket-nba-game", "x-default": "/en/blog/build-a-bucket-nba-game" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Build a Bucket NBA Game: la guía definitiva para draftear un anotador en 2025",
    description: "El mejor rating de tiro no construye un Bucket. Aprende a draftear un anotador con Scoring, Creation y Clutch en el builder de HooperVault.",
    url: "/es/blog/build-a-bucket-nba-game",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

const faqs = [
  { question: "¿Qué es un Build a Bucket NBA Game?", answer: "Un Build a Bucket NBA Game es un basketball player builder en el que creas un anotador a medida drafteando Skills de jugadores legendarios, y luego pones a prueba el Build en una temporada simulada. HooperVault es una versión gratuita y basada en navegador de este concepto." },
  { question: "¿Cómo se construye un Bucket en HooperVault?", answer: "Para construir un Bucket, concéntrate en tres grupos de atributos: Scoring (3PT, tiro de media distancia, Finishing), Creation (Ball Handle, Passing) y Clutch. Draftea 13 Skills que refuercen estos grupos. No desperdicies picks en atributos sin relación entre sí." },
  { question: "¿Es Build a Hooper un Build a Bucket NBA Game?", answer: "HooperVault es un basketball player builder con una simulación de temporada de 82 partidos. Drafteas 13 Skills legendarias, descubres tu Arquetipo, simulas una temporada completa y compartes tu tarjeta de Legacy. El concepto base es el mismo que el de los juegos Build-a-Bucket, con un sistema de draft de Skills propio." },
  { question: "¿Cuál es el mejor Build para un anotador?", answer: "El mejor Build de anotador prioriza tiro (3PT y media distancia), Finishing y Clutch. Entre las Skills recomendadas están Deep Range, Clutch Shooter y Midrange Mastery. Los Arquetipos Splash Legend y Legendary Slasher funcionan mejor para Builds de anotación." },
  { question: "¿Basta con el tiro para tener un buen Build?", answer: "No. Un rating de tiro alto sin Creation ni Clutch significa que tu jugador no puede generar buenos tiros ni rendir bajo presión. Los mejores Builds tienen coherencia interna: Skills de anotación combinadas con Ball Handle y Clutch para resolver los momentos decisivos." },
  { question: "¿Es este un juego oficial de la NBA?", answer: "No. HooperVault es un proyecto fan independiente, no afiliado, aprobado ni patrocinado por la NBA, la NBPA, 2K ni ninguna otra organización de baloncesto. Los nombres de jugadores y las referencias de Skills se usan solo con fines de entretenimiento e información." },
];

export default function BuildABucketNBAGameEsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Inicio", href: "/es" },
        { name: "Blog", href: "/es/blog" },
        { name: "Build a Bucket NBA Game", href: "/es/blog/build-a-bucket-nba-game" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Build a Bucket NBA Game: la guía definitiva para draftear un anotador en 2025",
        description: "El mejor rating de tiro no construye un Bucket. Aprende a draftear un anotador con Scoring, Creation y Clutch en el builder de HooperVault.",
        url: "/es/blog/build-a-bucket-nba-game",
      })} />
      <JsonLd data={buildFAQSchema(faqs)} />
      <JsonLd data={buildHowToSchema(
        "Cómo construir un Bucket en HooperVault",
        "Draftea un anotador que aguante 82 partidos equilibrando tiro, Creation y Clutch.",
        [
          { name: "Elige una identidad de anotador", text: "Decide si quieres ser un tirador perimetral, un asesino de media distancia o un finalizador de interior. Esta decisión guía cada pick posterior." },
          { name: "Draftea primero las Skills de tiro", text: "Usa tus primeros 4-5 picks en 3PT y media distancia. Deep Range, Clutch Shooter y Off-Ball Gravity son excelentes aperturas para un tirador perimetral." },
          { name: "Añade Skills de Creation", text: "Un anotador que no puede generar su propio tiro depende de la simulación. Añade en las rondas 6-8 las Skills Ball Handle y Passing." },
          { name: "Invierte en Clutch", text: "Los partidos ajustados se ganan con el atributo Clutch. Draftea al menos una Skill mental que suba el Clutch para las situaciones de presión en los Playoffs." },
          { name: "Redondea con defensa", text: "Usa los picks restantes en defensa perimetral o interior. Un anotador que concede tantos puntos como anota no sobrevive a la temporada." },
          { name: "Analiza la temporada", text: "Tras la simulación de 82 partidos, examina qué atributos se correlacionaron con las victorias. Si perdiste partidos ajustados, tu Clutch probablemente era demasiado bajo." },
        ]
      )} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Link href="/es/blog" className="text-xs uppercase tracking-wider text-[#F2CA50] font-bold font-[family-name:var(--font-space-grotesk)] hover:text-[#F2CA50]/80 transition-colors">Blog</Link>
              <span className="text-[#A8A8B3]">·</span>
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Estrategia de Draft</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Build a Bucket NBA Game: draftea a tu anotador
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              El mejor rating de tiro no construye un Bucket. Un verdadero anotador necesita Creation, Finishing y Clutch para aguantar 82 partidos. Esta es la guía definitiva para draftearlo en HooperVault.
            </p>
          </div>
        </Container>
      </Section>

      {/* Article Content */}
      <Section>
        <Container>
          <article className="max-w-3xl mx-auto">
            <div className="prose-invert space-y-8">
              {/* Intro */}
              <div>
                <p className="text-[#A8A8B3] text-lg leading-relaxed">
                  La mayoría de los jugadores que se sientan frente a un basketball player builder cometen el mismo error: persiguen el mejor rating de tiro posible. Un rating de 95 en triples se ve dominante en la tarjeta de jugador. Pero en la simulación de temporada de 82 partidos, ese número no significa nada si el Build no puede generar su propio tiro, finalizar cerca del aro ni rendir bajo presión.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Esta guía muestra en detalle cómo construir un Bucket: un anotador que no solo se ve bien sobre el papel, sino que produce victorias reales en una temporada completamente simulada en <Link href="/es" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">HooperVault</Link>.
                </p>
              </div>

              {/* Section 1 */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">El problema de los tiradores puros</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Un Build que concentra todos los puntos en 3PT y tiro de media distancia ignorando Ball Handle, Passing y Clutch sufrirá en la simulación de temporada. El motor evalúa los Builds de forma holística. Un tirador perimetral que no puede generar su propio tiro tendrá peor calidad de tiro. Un tirador que se congela en los momentos Clutch perderá los partidos ajustados.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Los mejores Builds de HooperVault no son los que tienen el atributo individual más alto. Son los en los que cada atributo refuerza el mismo estilo de juego. Ese es el concepto de coherencia interna.
                </p>
              </div>

              {/* Section 2 */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Tres grupos de atributos imprescindibles para un anotador</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  En lugar de mirar los 13 atributos de uno en uno, léelos como tres grupos funcionales:
                </p>

                <div className="space-y-4">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Scoring</h3>
                    <p className="text-sm text-[#A8A8B3]">3PT, tiro de media distancia, Finishing, Dunk. Estos atributos determinan cuántos puntos puede generar tu jugador. Prioriza 2-3 de ellos según la identidad elegida.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Creation</h3>
                    <p className="text-sm text-[#A8A8B3]">Ball Handle, Passing. Estos atributos determinan la calidad de los tiros. Un anotador con alta Creation obtiene mejores ocasiones, lo que se traduce en mayor eficiencia de tiro en la simulación.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Clutch</h3>
                    <p className="text-sm text-[#A8A8B3]">El atributo Clutch. Determina el rendimiento en partidos ajustados y bajo presión de Playoffs. Una sola Skill de Clutch en tu draft puede marcar la diferencia entre una eliminación en primera ronda y un título.</p>
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Builds de anotador recomendados</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-6">
                  Aquí tienes dos Arquetipos de anotación que equilibran tiro con Creation y Clutch:
                </p>

                <div className="grid gap-4 md:grid-cols-2">
                  <Link href="/es/builds/best-shooter-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Mejor Build de tirador</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Splash Legend · SG · 95+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">Triple de élite con tiro Clutch. Ideal para dominar desde el perímetro.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Ver Build <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                  <Link href="/es/builds/elite-scorer-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Build de anotador de élite</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Legendary Slasher · SG · 95+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">Anotación equilibrada en tres niveles con Creation sólida. Perfecto para jugadores ofensivos versátiles.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Ver Build <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                </div>
              </div>

              {/* Section 4 */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Cuando tu anotador no anota</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Si tu Build no produjo las estadísticas de anotación esperadas en la simulación de temporada, no empieces de inmediato un redraft con más puntos de tiro. Busca primero pistas en la página de resultados:
                </p>
                <ul className="space-y-3 mt-4">
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">¿Perdiste partidos ajustados?</strong> Tu Clutch es demasiado bajo. Añade una Skill mental en tu próximo draft.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">¿Mucho volumen pero baja eficiencia?</strong> Tu Ball Handle es demasiado bajo. El motor te fuerza a tiros malos porque no puedes generar espacio.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">¿Buen récord pero eliminación temprana en Playoffs?</strong> Los rivales defienden mejor en Playoffs. Necesitas más Finishing o Dunk para anotar dentro cuando los tiros exteriores son contestados.</span>
                  </li>
                </ul>
              </div>

              {/* Section 5: orden de draft */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Errores comunes y orden de draft ideal</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Incluso drafteando los grupos correctos, muchos Builds fracasan por el orden de las elecciones. Estos son los tres errores que más aparecen en la simulación de temporada:
                </p>
                <ul className="space-y-3 mt-4">
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">Picks de lujo antes que pilares</strong> — elegir Dunk o Athleticism antes de asegurar 3PT y media distancia deja un Build sin identidad clara durante ocho rondas.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">Dejar el Clutch para la última ronda</strong> — si el tablero se agota, no habrá Skills mentales disponibles. Bloquea tu pick de Clutch entre las rondas 9 y 11.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">Perseguir el OVR en vez de la coherencia</strong> — un 95 en un atributo aislado produce menos victorias que cuatro atributos de 85 que se refuerzan entre sí.</span>
                  </li>
                </ul>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  El orden ideal para un anotador: tiro primero (rondas 1-5), Creation después (rondas 6-8), Clutch a continuación (rondas 9-11) y defensa para cerrar (rondas 12-13). Puedes probar este plan de draft ahora mismo en la <Link href="/es/build-a-bucket-nba-game" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">herramienta de construcción de jugadores de HooperVault</Link>.
                </p>
              </div>

              {/* Section 6 */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">No existe un único mejor Build</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Lo más importante que hay que entender sobre HooperVault: no existe un Build objetivamente mejor. Un Build de 75 Overall con coherencia interna perfecta (cada Skill refuerza la misma identidad) vencerá a un Build de 85 Overall con picks contradictorios.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  El Basketball Player Builder premia el pensamiento estratégico, no elegir el número más alto. Lee tus atributos en grupos, comprométete con una identidad y analiza los datos de tu temporada antes de volver a draftear. Así se construye un Bucket que aguanta 82 partidos.
                </p>
              </div>
            </div>

            {/* Internal Links — keyword-rich anchor text */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">Sigue leyendo</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Link href="/es/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Cómo conseguir 99 Overall</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Guía de Draft de HooperVault</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Comparativa: Classic vs Blind vs Chaos</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">¿Listo para construir tu Bucket?</h2>
              <p className="text-[#A8A8B3] mb-6">13 picks de Skills. 82 partidos. Comprueba si tu anotador aguanta la temporada.</p>
              <Button asChild href="/es/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Empezar a construir <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
