import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Logros del Basketball Player Builder: desbloquea cada Badge",
  description: "La guía completa de todos los logros desbloqueables en el Basketball Player Builder HooperVault. Qué activa cada Badge, cuáles merece la pena perseguir y cómo desbloquearlos de forma eficiente.",
  keywords: ["hooper vault", "basketball player builder", "logros de hoopervault", "desbloquear badges", "juego de builds de la NBA"],
  alternates: {
    canonical: "/es/blog/basketball-player-builder-achievements",
    languages: { en: "/en/blog/basketball-player-builder-achievements", "zh-CN": "/zh-CN/blog/basketball-player-builder-achievements", fr: "/fr/blog/basketball-player-builder-achievements", de: "/de/blog/basketball-player-builder-achievements", es: "/es/blog/basketball-player-builder-achievements", "x-default": "/en/blog/basketball-player-builder-achievements" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Logros del Basketball Player Builder: desbloquea cada Badge",
    description: "La guía completa de todos los logros desbloqueables en el Basketball Player Builder HooperVault.",
    url: "/es/blog/basketball-player-builder-achievements",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

const faqs = [
  { question: "¿Cómo se desbloquean logros en HooperVault?", answer: "Los logros se desbloquean completando retos precisos durante el draft y la simulación de temporada. Por ejemplo: ganar un título, alcanzar un Overall concreto o terminar un draft en el modo Blind. Cada logro añade un Badge a tu tarjeta de jugador." },
  { question: "¿Qué logros hay en HooperVault?", answer: "HooperVault ofrece logros de rendimiento de temporada (títulos, rachas de Playoffs), maestría de draft (terminar drafts en los tres modos), hitos de Overall (alcanzar 90, 95 y 99 de Overall) y retos especiales (ganar con Arquetipos concretos)." },
  { question: "¿Los logros influyen en el gameplay?", answer: "Los logros son Badges cosméticos en tu tarjeta de jugador y tu perfil del Leaderboard. No alteran tus notas de atributos ni los resultados de la simulación de temporada. Son una forma de mostrar a la comunidad lo que has conseguido." },
  { question: "¿Cuál es el logro más difícil de desbloquear?", answer: "Los logros más difíciles suelen exigir ganar un título con un Build de Overall bajo o terminar un draft de Chaos con 90+ de Overall. Estos requieren tanto estrategia como algo de suerte con el tablero limitado de Skills." },
  { question: "¿Puedo ver los logros de otros jugadores?", answer: "Sí. Los logros aparecen en las tarjetas de jugador del Leaderboard. Cuando ves el Build de otro jugador, puedes ver qué Badges ha ganado. Los mejores jugadores del Leaderboard suelen mostrar varios logros raros." },
  { question: "¿Es este un sistema de logros oficial de la NBA?", answer: "No. HooperVault es un proyecto fan independiente, no afiliado, aprobado ni patrocinado por la NBA, la NBPA, 2K ni ninguna otra organización de baloncesto. El sistema de logros es propio de HooperVault." },
];

export default function AchievementsEsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Inicio", href: "/es" },
        { name: "Blog", href: "/es/blog" },
        { name: "Guía de logros", href: "/es/blog/basketball-player-builder-achievements" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Logros del Basketball Player Builder: desbloquea cada Badge",
        description: "La guía completa de todos los logros desbloqueables en el Basketball Player Builder HooperVault.",
        url: "/es/blog/basketball-player-builder-achievements",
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
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Logros</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Desbloquea cada logro
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              La guía completa de todos los logros desbloqueables en HooperVault. Qué activa cada Badge, cuáles merece la pena perseguir y cómo mostrarlos en tu tarjeta de jugador.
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
                  Los logros en HooperVault son Badges que aparecen en tu tarjeta de jugador y tu perfil del Leaderboard. Se ganan completando retos precisos durante el draft y la simulación de temporada. Algunos se desbloquean fácilmente en las primeras partidas. Otros exigen docenas de drafts y una comprensión profunda del sistema de Builds.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Esta guía cubre cada categoría de logros, qué activa cada Badge y cuáles deberías priorizar si quieres brillar en el Leaderboard.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Logros de temporada</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Estos se ganan por rendimiento en la simulación de temporada de 82 partidos:
                </p>
                <div className="space-y-3">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Champion</h3>
                    <p className="text-sm text-[#A8A8B3]">Gana el título superando las cuatro rondas de Playoffs. El logro de prestigio más extendido y el primero que la mayoría persigue.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">MVP</h3>
                    <p className="text-sm text-[#A8A8B3]">Consigue el trofeo de MVP según tus estadísticas de temporada. Requiere un rendimiento constantemente alto en varias categorías estadísticas, no solo anotación.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Hall of Fame</h3>
                    <p className="text-sm text-[#A8A8B3]">El logro de temporada más raro. Exige una combinación de títulos, Overall alto y estadísticas de temporada excepcionales. La mayoría de los jugadores nunca lo desbloquearán.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Logros de draft</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Estos se ganan terminando drafts bajo condiciones específicas:
                </p>
                <div className="space-y-3">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Mode Master</h3>
                    <p className="text-sm text-[#A8A8B3]">Termina al menos un draft en cada uno de los tres modos: Classic, Blind y Chaos. Un buen primer logro, porque te enseña distintas estrategias de draft.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Perfectionist</h3>
                    <p className="text-sm text-[#A8A8B3]">Alcanza 95+ de Overall con un único Build. Requiere apilar Skills con cuidado en el modo Classic. La clave es concentrarse en atributos con mucho peso (3PT, media distancia, Ball Handle, Speed).</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Archetype Collector</h3>
                    <p className="text-sm text-[#A8A8B3]">Termina un draft con cada uno de los 6 Arquetipos. Esto exige entender cómo distintas combinaciones de Skills producen distintas identidades de Arquetipo.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Qué logros perseguir primero</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Si eres nuevo en HooperVault, empieza por estos tres logros en este orden:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <span className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]/40 mr-2">1</span>
                    <span><strong className="text-white">Mode Master</strong> — Juega un draft en cada modo. Esto te enseña toda la gama de estrategias de draft y toma unos 15 minutos.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <span className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]/40 mr-2">2</span>
                    <span><strong className="text-white">Champion</strong> — Gana un título en el modo Classic con un Build de 90+ Overall. Usa uno de los Builds probados de las <Link href="/es/builds" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">guías de Builds</Link> como plantilla.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <span className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]/40 mr-2">3</span>
                    <span><strong className="text-white">Perfectionist</strong> — Alcanza 95+ Overall. Usa la <Link href="/es/blog/how-to-get-99-overall" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">guía del 99 Overall</Link> para entender el apilamiento de atributos.</span>
                  </li>
                </ul>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Los logros son cosméticos</h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Los logros no cambian tus notas de atributos ni los resultados de la simulación de temporada. Son Badges en tu tarjeta de jugador que muestran a la comunidad lo que has conseguido. Un jugador con 5 logros y un Build de 75 Overall no es más fuerte que un jugador con 0 logros y un Build de 75 Overall, pero tiene más que enseñar.
                </p>
              </div>
            </div>

            {/* Internal Links */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">Sigue leyendo</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Link href="/es/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Cómo conseguir 99 Overall</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/blog/best-archetypes-ranked" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Ranking de los mejores Arquetipos</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classic vs Blind vs Chaos</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Empieza a coleccionar logros</h2>
              <p className="text-[#A8A8B3] mb-6">Draftea, simula y colecciona Badges. ¿Cuántos puedes desbloquear?</p>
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
