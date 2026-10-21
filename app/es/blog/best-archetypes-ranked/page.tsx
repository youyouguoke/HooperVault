import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";
import { ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Ranking de los mejores Arquetipos: ¿qué identidad de jugador gana más?",
  description: "Splash Legend, Floor General, Two-Way Superstar y más. Un vistazo basado en datos a los Arquetipos que producen los mejores récords de temporada en el simulador de 82 partidos de HooperVault.",
  keywords: ["hooper vault", "basketball player builder", "mejor arquetipo de hoopervault", "ranking de arquetipos", "juego de builds de la NBA"],
  alternates: {
    canonical: "/es/blog/best-archetypes-ranked",
    languages: { en: "/en/blog/best-archetypes-ranked", "zh-CN": "/zh-CN/blog/best-archetypes-ranked", fr: "/fr/blog/best-archetypes-ranked", de: "/de/blog/best-archetypes-ranked", es: "/es/blog/best-archetypes-ranked", "x-default": "/en/blog/best-archetypes-ranked" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Ranking de los mejores Arquetipos: ¿qué identidad de jugador gana más?",
    description: "Splash Legend, Floor General, Two-Way Superstar y más. Un vistazo basado en datos a los Arquetipos que producen los mejores récords de temporada.",
    url: "/es/blog/best-archetypes-ranked",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "es_ES",
  },
};

const faqs = [
  { question: "¿Cuál es el mejor Arquetipo en HooperVault?", answer: "Two-Way Superstar y Versatile Wing tienden a los récords de temporada más consistentes, porque equilibran anotación y defensa. El mejor Arquetipo depende de tu modo de Draft y tu estilo de juego. Splash Legend domina en el modo Classic, donde puedes optimizar el apilamiento de tiro." },
  { question: "¿Qué Arquetipo gana más títulos?", answer: "Los Arquetipos con atributos sólidos de Clutch y defensa (Two-Way Superstar y Rim Protector) rinden mejor en simulaciones de Playoffs. Los Builds puramente ofensivos como Splash Legend pueden dominar la temporada regular, pero sufren bajo presión de Playoffs sin inversión en Clutch." },
  { question: "¿Es Versatile Wing el mejor Arquetipo?", answer: "Versatile Wing tiene el mayor potencial de Overall (86), porque no tiene ninguna debilidad. Pero su fortaleza también es su debilidad: no destaca realmente en nada. Un Splash Legend de 80 Overall con coherencia de tiro perfecta puede vencer a un Versatile Wing de 86 Overall en las condiciones adecuadas." },
  { question: "¿Cuál es el peor Arquetipo en HooperVault?", answer: "No existe un peor Arquetipo: cada uno puede producir Builds de campeonato con el draft de Skills correcto. El Arquetipo que rinde peor suele ser aquel drafteado sin identidad clara, con atributos dispersos que no se refuerzan mutuamente." },
  { question: "¿Influye el Arquetipo en la simulación de temporada?", answer: "Sí. Tu Arquetipo determina la elegibilidad de Badges de tu jugador, lo que influye en su rendimiento en situaciones de juego específicas. Un Splash Legend recibe Badges de tiro que potencian el rendimiento perimetral, mientras que un Rim Protector recibe Badges defensivos que mejoran tapones y contestaciones." },
  { question: "¿Puedo cambiar el Arquetipo después del draft?", answer: "No. Tu Arquetipo lo determinan tus 13 picks de Skills y no puede cambiarse después del draft. Si quieres otro Arquetipo, debes empezar un draft nuevo con una estrategia de selección diferente." },
];

// Ranking de Arquetipos basado en coherencia y versatilidad
const RANKINGS = [
  { rank: 1, id: "two-way-superstar", name: "Two-Way Superstar", ovr: 84, verdict: "El Arquetipo más consistente. Equilibra anotación y defensa, lo que significa menos derrotas claras y más partidos ajustados que se deciden por el Clutch. La opción más segura para un récord de temporada fiable.", bestMode: "Classic y Blind" },
  { rank: 2, id: "versatile-wing", name: "Versatile Wing", ovr: 86, verdict: "El mayor potencial de Overall sin ninguna debilidad. El Arquetipo todoterreno. Brilla en el modo Chaos, donde la adaptabilidad pesa más que la especialización.", bestMode: "Chaos" },
  { rank: 3, id: "splash-legend", name: "Splash Legend", ovr: 84, verdict: "El Arquetipo de anotación por excelencia. Domina desde la línea de triple con alcance enorme y liberación rápida. Funciona mejor en el modo Classic, donde puedes apilar los atributos de tiro con precisión.", bestMode: "Classic" },
  { rank: 4, id: "floor-general", name: "Floor General", ovr: 82, verdict: "Un base de élite que mejora a cada compañero. Subestimado en la simulación de temporada, porque el motor premia las asistencias y la visión de juego. Un Floor General con buen Clutch produce resultados sorprendentemente buenos.", bestMode: "Blind" },
  { rank: 5, id: "legendary-slasher", name: "Legendary Slasher", ovr: 80, verdict: "Irresistible cerca del aro con Finishing de élite, Dunk de élite y ritmo de élite. El Arquetipo más divertido de jugar, aunque necesita inversión en Clutch para sobrevivir a los partidos ajustados. Combina bien con una Skill de tiro para abrir la pintura.", bestMode: "Classic y Chaos" },
  { rank: 6, id: "rim-protector", name: "Rim Protector", ovr: 80, verdict: "El ancla defensiva. No anota muchos puntos, pero cierra el aro a los rivales. En la simulación de temporada, la defensa gana títulos: un Rim Protector con una anotación modesta puede producir grandes rachas de Playoffs.", bestMode: "Blind" },
];

export default function BestArchetypesRankedEsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Inicio", href: "/es" },
        { name: "Blog", href: "/es/blog" },
        { name: "Ranking de los mejores Arquetipos", href: "/es/blog/best-archetypes-ranked" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Ranking de los mejores Arquetipos: ¿qué identidad de jugador gana más?",
        description: "Un vistazo basado en datos a los Arquetipos que producen los mejores récords de temporada en el simulador de 82 partidos de HooperVault.",
        url: "/es/blog/best-archetypes-ranked",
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
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Guía de Arquetipos</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Ranking de los mejores Arquetipos
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Seis Arquetipos, una pregunta: ¿cuál gana más partidos? Aquí está el desglose de cada Arquetipo de HooperVault, ordenado por fiabilidad en la simulación de temporada.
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
                  Cada Arquetipo en HooperVault puede producir un Build de campeonato. Pero algunos Arquetipos son más fiables que otros según el modo de Draft y la combinación de Skills. Este ranking se basa en una única métrica: la fiabilidad con la que un Arquetipo produce temporadas ganadoras en el simulador de 82 partidos.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Una aclaración: este ranking no trata sobre el Overall más alto. Trata sobre los Arquetipos que producen los mejores récords de victorias. Un Build de 75 Overall con coherencia interna perfecta vence a un Build de 85 Overall con atributos dispersos. El Arquetipo que hace la coherencia más accesible ocupa el primer puesto.
                </p>
              </div>

              {/* Rankings */}
              {RANKINGS.map((item) => (
                <div key={item.id}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-[family-name:var(--font-anton)] text-5xl text-[#F2CA50]/20">#{item.rank}</span>
                    <div>
                      <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">
                        <Link href={`/es/archetypes/${item.id}`} className="hover:text-[#F2CA50] transition-colors">{item.name}</Link>
                      </h2>
                      <span className="text-sm text-[#A8A8B3]">Potencial de OVR: {item.ovr} · Ideal en: {item.bestMode}</span>
                    </div>
                  </div>
                  <p className="text-[#A8A8B3] leading-relaxed mb-4">{item.verdict}</p>
                  <Link href={`/es/archetypes/${item.id}`} className="inline-flex items-center gap-1 text-sm text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
                    Ver análisis completo del Arquetipo <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}

              {/* Key Insight */}
              <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">El principio de coherencia</h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  El mejor Arquetipo es aquel con el que alcanzas la coherencia interna más fácilmente: donde cada pick de Skill refuerza la misma identidad. Two-Way Superstar ocupa el puesto 1 porque su identidad (anotar + defender) usa de forma natural Skills de varias categorías que se complementan. Splash Legend está en el puesto 3 porque los Builds puramente ofensivos pueden volverse unidimensionales si no inviertes en Creation y Clutch.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  No existe un único mejor Build en HooperVault. El mejor Build es aquel en el que tus 13 picks cuentan una historia coherente. Elige primero tu Arquetipo y luego draftea cada Skill al servicio de esa identidad.
                </p>
              </div>

              {/* Quick Links to all archetypes */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Todos los Arquetipos</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  {ARCHETYPES.map((a) => (
                    <Link key={a.id} href={`/es/archetypes/${a.id}`} className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                      <div>
                        <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">{a.name}</span>
                        <span className="text-xs text-[#A8A8B3] ml-2">OVR {a.potentialOvr}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                    </Link>
                  ))}
                </div>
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
                <Link href="/es/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Cómo conseguir 99 Overall</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/es/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classic vs Blind vs Chaos</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Encuentra tu Arquetipo</h2>
              <p className="text-[#A8A8B3] mb-6">13 picks de Skills determinan tu identidad. ¿Cuál serás tú?</p>
              <Button asChild href="/es/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Empezar el Draft <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
