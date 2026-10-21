import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Cómo conseguir un Hooper con 99 Overall: el desglose completo de atributos",
  description: "Descubre cómo se calcula el Overall a partir del bonus total de las Skills y qué estrategias producen las mejores notas en HooperVault.",
  keywords: ["hooper 99 overall", "mejor overall de baloncesto", "mejor build de hoopervault", "build con rating más alto", "99 overall build", "max rating basketball player builder"],
  alternates: {
    canonical: "/es/blog/how-to-get-99-overall",
    languages: { en: "/en/blog/how-to-get-99-overall", "zh-CN": "/zh-CN/blog/how-to-get-99-overall", fr: "/fr/blog/how-to-get-99-overall", de: "/de/blog/how-to-get-99-overall", es: "/es/blog/how-to-get-99-overall", "x-default": "/en/blog/how-to-get-99-overall" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Cómo conseguir un Hooper con 99 Overall: el desglose completo de atributos",
    description: "El camino al 99 Overall no consiste en elegir las Skills más valoradas. Descubre cómo el sistema de atributos reparte los puntos entre 13 picks.",
    url: "/es/blog/how-to-get-99-overall",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

const faqs = [
  { question: "¿Cómo se consigue 99 Overall en HooperVault?", answer: "Para conseguir 99 Overall necesitas un bonus total de Skills de 156 o más, es decir, una media de 12+ de bonus por Skill entre 13 picks. Las Skills legendarias aportan los bonos más altos (10-16), por lo que priorizarlas es clave. Es posible, pero requiere cherry-picking consciente de las mejores Skills legendarias en cada ronda." },
  { question: "¿Cuál es el Overall máximo posible en HooperVault?", answer: "El máximo teórico es 99 Overall (bonus total de 156). Los Builds aleatorios suelen alcanzar 70 Overall. Los Builds épicos bien elegidos llegan a ~82, y los Builds legendarios enfocados pueden superar 90. Conseguir 99 exige una media de 12+ de bonus por Skill a lo largo de 13 rondas." },
  { question: "¿Es 99 Overall el mejor Build?", answer: "No necesariamente. Un Build de 75 Overall con coherencia interna perfecta (cada Skill refuerza el mismo estilo de juego) puede vencer a un Build de 85 Overall con atributos dispersos. La simulación de temporada premia la coherencia, no las cifras brutas." },
  { question: "¿Qué atributos cuentan más para un Overall alto?", answer: "El Overall se calcula a partir del bonus total de todas las Skills robadas: bonus total ÷ 156 × 99. Los 13 atributos tienen el mismo peso: no hay pesos ocultos. Una Skill legendaria de +16 aporta lo mismo al Overall sin importar qué atributo suba. Concéntrate en las Skills con el bonus más alto." },
  { question: "¿Se puede conseguir 99 Overall en el modo Blind?", answer: "Es más difícil en el modo Blind, porque no ves los bonos de las Skills durante el draft. El modo Classic muestra el bonus de cada Skill y te deja elegir los más altos. La mayoría de Builds de 85+ Overall se crean en el modo Classic." },
];

export default function HowToGet99OverallEsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Inicio", href: "/es" },
        { name: "Blog", href: "/es/blog" },
        { name: "Cómo conseguir 99 Overall", href: "/es/blog/how-to-get-99-overall" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Cómo conseguir un Hooper con 99 Overall: el desglose completo de atributos",
        description: "El camino al 99 Overall no consiste en elegir las Skills más valoradas. Descubre cómo el sistema de atributos reparte los puntos entre 13 picks.",
        url: "/es/blog/how-to-get-99-overall",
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
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Guía de números</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Cómo conseguir un Hooper con 99 Overall
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              El camino al 99 Overall consiste en elegir las Skills con el bonus más alto durante 13 rondas. Las Skills legendarias aportan los bonos más grandes.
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
                  Todo el mundo quiere un Hooper con 99 Overall. El Badge dorado en la tarjeta de jugador. La cifra más alta del Leaderboard. Pero la mayoría de los jugadores que persiguen el 99 Overall cometen un error crítico: eligen las Skills individualmente más valoradas sin pensar en cómo interactúan entre ellas.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Esta guía explica cómo funciona el cálculo del Overall, qué combinaciones de atributos producen las notas más altas y por qué un Overall más bajo con mejor coherencia a menudo gana más partidos.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Cómo se calcula el Overall</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Tu nota de Overall se basa en el bonus total de tus 13 Skills robadas. Cada Skill añade un bonus fijo a un atributo: las raras dan +6-7, las épicas +8-10 y las legendarias +10-16. Todos los atributos tienen el mismo peso. La fórmula es sencilla:
                </p>
                <div className="glass-card rounded-xl p-5 mt-6 text-center">
                  <div className="text-sm text-[#A8A8B3] mb-2">OVR = bonus total ÷ 156 × 99</div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div><div className="text-lg font-bold text-white">+6-7</div><div className="text-xs text-[#A8A8B3]">Rara</div></div>
                    <div><div className="text-lg font-bold text-[#6CB9FF]">+8-10</div><div className="text-xs text-[#A8A8B3]">Épica</div></div>
                    <div><div className="text-lg font-bold text-[#F2CA50]">+10-16</div><div className="text-xs text-[#A8A8B3]">Legendaria</div></div>
                  </div>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed mt-6">
                  Esto significa que cada pick aporta lo mismo al Overall sin importar qué atributo suba. Una Skill legendaria de +16 en Block aporta lo mismo que una legendaria de +16 en 3PT. La clave es elegir en cada ronda las Skills con el bonus más alto disponible.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Cómo maximizar tu Overall</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Dado que el Overall solo depende del bonus total, la estrategia es simple: elige en cada ronda las Skills con el bonus más alto. Así se hace:
                </p>
                <div className="space-y-4">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Paso 1: Prioriza las Skills legendarias</h3>
                    <p className="text-sm text-[#A8A8B3]">Las Skills legendarias aportan los bonos más altos (10-16). Elige siempre la opción legendaria cuando esté disponible. Una sola Skill legendaria de +16 aporta 10 puntos de OVR.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Paso 2: Compara los valores de bonus</h3>
                    <p className="text-sm text-[#A8A8B3]">Cuando dudes entre varias Skills, elige siempre la de bonus más alto. Una Skill épica de +10 en cualquier atributo vale más que una rara de +6, sin importar qué atributo suba para el Overall.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Paso 3: La coherencia sigue contando</h3>
                    <p className="text-sm text-[#A8A8B3]">Aunque el Overall da la cifra, la simulación de temporada premia Builds en los que las Skills refuerzan un estilo de juego coherente. Un Build enfocado de 80 OVR puede vencer a un Build disperso de 85 OVR a lo largo de una temporada de 82 partidos.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Builds recomendados para Overall máximo</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-6">
                  Estos Builds equilibran la nota de Overall con coherencia interna para un gran rendimiento en la simulación de temporada:
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <Link href="/es/builds/complete-superstar-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Build de Superestrella completa</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Two-Way Superstar · 85+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">El Build con el Overall más alto. Equilibra todos los grupos de atributos para una nota máxima. Perfecto para quien quiere el Badge dorado.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Ver Build <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                  <Link href="/es/builds/two-way-star-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Build de estrella bidireccional</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Two-Way Superstar · 80+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">Overall alto con gran aporte defensivo. Gana más partidos en la simulación de temporada que los Builds puramente ofensivos.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Ver Build <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">La trampa del 99 Overall</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Aquí está la verdad contraintuitiva: un Build de 99 Overall no siempre gana la mayoría de partidos. La nota de Overall es una cifra única que condensa 13 atributos distintos en un solo número. No captura la coherencia interna: la forma en que esos atributos funcionan juntos como sistema.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Un Build de 75 Overall en el que cada Skill refuerza una identidad de tirador perimetral (3PT, media distancia, Ball Handle, Clutch) suele producir un mejor récord de temporada que un Build de 85 Overall que tira bien pero también tiene Rebounding y defensa interior, que no aportan nada a la identidad de anotación.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  La mejor estrategia de Basketball Player Builder no es &ldquo;maximizar el Overall&rdquo;. Es: &ldquo;maximiza la coherencia dentro de una identidad elegida y deja que el Overall refleje esa coherencia&rdquo;.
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
                <Link href="/es/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/builds" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Todas las guías de Builds</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/leaderboard" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Leaderboard de HooperVault</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Apunta a la 99</h2>
              <p className="text-[#A8A8B3] mb-6">13 picks. Atributos apilados. Mira hasta dónde puede llegar tu Overall.</p>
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
