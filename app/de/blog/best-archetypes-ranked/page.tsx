import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";
import { ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Ranking der besten Archetypen: Welche Spieler-Identität gewinnt am meisten?",
  description: "Splash Legend, Floor General, Two-Way Superstar und mehr. Ein datengestützter Blick auf die Archetypen, die die besten Saisonbilanzen im 82-Spiele-Simulator von HooperVault liefern.",
  keywords: ["hooper vault", "basketball player builder", "bester hoopervault archetype", "archetype ranking", "NBA build spiel"],
  alternates: {
    canonical: "/de/blog/best-archetypes-ranked",
    languages: { en: "/en/blog/best-archetypes-ranked", "zh-CN": "/zh-CN/blog/best-archetypes-ranked", fr: "/fr/blog/best-archetypes-ranked", de: "/de/blog/best-archetypes-ranked", es: "/es/blog/best-archetypes-ranked", "x-default": "/en/blog/best-archetypes-ranked" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Ranking der besten Archetypen: Welche Spieler-Identität gewinnt am meisten?",
    description: "Splash Legend, Floor General, Two-Way Superstar und mehr. Ein datengestützter Blick auf die Archetypen, die die besten Saisonbilanzen liefern.",
    url: "/de/blog/best-archetypes-ranked",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

const faqs = [
  { question: "Was ist der beste Archetype in HooperVault?", answer: "Two-Way Superstar und Versatile Wing neigen zu den gleichmäßigsten Saisonbilanzen, weil sie Scoring und Defense balancieren. Der beste Archetype hängt aber von deinem Draft-Modus und deinem Spielstil ab. Splash Legend dominiert im Classic-Modus, wo du das Wurfstapeln optimieren kannst." },
  { question: "Welcher Archetype gewinnt die meisten Titel?", answer: "Archetypen mit soliden Clutch- und Defensivattributen — Two-Way Superstar und Rim Protector — schneiden in Playoff-Simulationen am besten ab. Rein offensive Builds wie Splash Legend können die reguläre Saison dominieren, aber ohne Clutch-Investition unter Playoff-Druck leiden." },
  { question: "Ist Versatile Wing der beste Archetype?", answer: "Versatile Wing hat das höchste Overall-Potenzial (86), weil er keine Schwäche hat. Aber seine Stärke ist auch seine Schwäche: Er ist in nichts wirklich exzellent. Ein Splash Legend mit 80 Overall und perfekter Wurf-Kohärenz kann einen Versatile Wing mit 86 Overall unter den richtigen Bedingungen schlagen." },
  { question: "Was ist der schlechteste Archetype in HooperVault?", answer: "Es gibt keinen schlechtesten Archetype — jeder kann mit der richtigen Skill-Draft Champion-Builds produzieren. Der Archetype, der am schlechtesten abschneidet, ist in der Regel der ohne klare Identität gedraftete, mit verstreuten Attributen, die sich nicht gegenseitig verstärken." },
  { question: "Beeinflusst der Archetype die Saison-Simulation?", answer: "Ja. Dein Archetype bestimmt die Badge-Eignung deines Spielers, was dessen Leistung in spezifischen Spielsituationen beeinflusst. Ein Splash Legend erhält Shooting-Badges, die Perimeter-Leistungen boosten, während ein Rim Protector defensive Badges erhält, die Blocks und Contests verbessern." },
  { question: "Kann ich nach dem Draft den Archetype wechseln?", answer: "Nein. Dein Archetype wird durch deine 13 Skill-Picks bestimmt und kann nach dem Draft nicht geändert werden. Wenn du einen anderen Archetype willst, musst du einen neuen Draft mit anderer Auswahlstrategie starten." },
];

// Ranking der Archetypen basierend auf Kohärenz und Vielseitigkeit
const RANKINGS = [
  { rank: 1, id: "two-way-superstar", name: "Two-Way Superstar", ovr: 84, verdict: "Der gleichmäßigste Archetype. Balanciert Scoring und Defense, was weniger deutliche Niederlagen und mehr enge Spiele bedeutet, die vom Clutch entschieden werden. Die sicherste Wahl für eine zuverlässige Saisonbilanz.", bestMode: "Classic & Blind" },
  { rank: 2, id: "versatile-wing", name: "Versatile Wing", ovr: 86, verdict: "Das höchste Overall-Potenzial ohne jede Schwäche. Der Alleskönner-Archetype. Glänzt im Chaos-Modus, wo Anpassungsfähigkeit mehr zählt als Spezialisierung.", bestMode: "Chaos" },
  { rank: 3, id: "splash-legend", name: "Splash Legend", ovr: 84, verdict: "Der Scoring-Archetype schlechthin. Dominiert von der Dreierlinie mit enormer Reichweite und schnellem Release. Am besten im Classic-Modus, wo du die Wurfattribute präzise stapeln kannst.", bestMode: "Classic" },
  { rank: 4, id: "floor-general", name: "Floor General", ovr: 82, verdict: "Ein Elite-Point-Guard, der jeden Mitspieler besser macht. In der Saison-Simulation unterschätzt, weil die Engine Assists und Spielübersicht belohnt. Ein Floor General mit gutem Clutch liefert überraschende Siegsergebnisse.", bestMode: "Blind" },
  { rank: 5, id: "legendary-slasher", name: "Legendary Slasher", ovr: 80, verdict: "Am Korb unwiderstehlich mit Elite-Finishing, Elite-Dunk und Elite-Tempo. Der spaßigste Archetype zum Spielen, der aber Clutch-Investition braucht, um enge Spiele zu überstehen. Paart gut mit einem Shooting-Skill, um den Floor zu spreizen.", bestMode: "Classic & Chaos" },
  { rank: 6, id: "rim-protector", name: "Rim Protector", ovr: 80, verdict: "Der defensive Anker. Erzielt nicht viele Punkte, sperrt aber die Gegner zu. In der Saison-Simulation gewinnt Defense Titel — ein Rim Protector mit auch nur bescheidenem Scoring kann große Playoff-Läufe produzieren.", bestMode: "Blind" },
];

export default function BestArchetypesRankedDePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Startseite", href: "/de" },
        { name: "Blog", href: "/de/blog" },
        { name: "Ranking der besten Archetypen", href: "/de/blog/best-archetypes-ranked" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Ranking der besten Archetypen: Welche Spieler-Identität gewinnt am meisten?",
        description: "Ein datengestützter Blick auf die Archetypen, die die besten Saisonbilanzen im 82-Spiele-Simulator von HooperVault liefern.",
        url: "/de/blog/best-archetypes-ranked",
      })} />
      <JsonLd data={buildFAQSchema(faqs)} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Link href="/de/blog" className="text-xs uppercase tracking-wider text-[#F2CA50] font-bold font-[family-name:var(--font-space-grotesk)] hover:text-[#F2CA50]/80 transition-colors">Blog</Link>
              <span className="text-[#A8A8B3]">·</span>
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Archetype-Guide</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Ranking der besten Archetypen
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Sechs Archetypen, eine Frage: Welcher gewinnt die meisten Spiele? Hier ist die Aufschlüsselung jedes HooperVault-Archetyps, sortiert nach Zuverlässigkeit in der Saison-Simulation.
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
                  Jeder Archetype in HooperVault kann einen Champion-Build produzieren. Aber manche Archetypen sind je nach Draft-Modus und Skill-Kombination zuverlässiger als andere. Dieses Ranking basiert auf einer einzigen Metrik: der Zuverlässigkeit, mit der ein Archetype Siegessaisons im 82-Spiele-Simulator liefert.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Eine kurze Anmerkung: Dieses Ranking geht nicht um den höchsten Overall. Es geht um die Archetypen, die die besten Sieg-Niederlagen-Bilanzen produzieren. Ein Build mit 75 Overall und perfekter interner Kohärenz schlägt einen Build mit 85 Overall und verstreuten Attributen. Der Archetype, der Kohärenz am leichtesten erreichbar macht, steht ganz oben.
                </p>
              </div>

              {/* Rankings */}
              {RANKINGS.map((item) => (
                <div key={item.id}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-[family-name:var(--font-anton)] text-5xl text-[#F2CA50]/20">#{item.rank}</span>
                    <div>
                      <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">
                        <Link href={`/de/archetypes/${item.id}`} className="hover:text-[#F2CA50] transition-colors">{item.name}</Link>
                      </h2>
                      <span className="text-sm text-[#A8A8B3]">OVR-Potenzial: {item.ovr} · Ideal in: {item.bestMode}</span>
                    </div>
                  </div>
                  <p className="text-[#A8A8B3] leading-relaxed mb-4">{item.verdict}</p>
                  <Link href={`/de/archetypes/${item.id}`} className="inline-flex items-center gap-1 text-sm text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
                    Vollständige Archetype-Analyse ansehen <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}

              {/* Key Insight */}
              <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Das Kohärenz-Prinzip</h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Der beste Archetype ist der, mit dem du am leichtesten interne Kohärenz erreichen kannst — wo jeder Skill-Pick dieselbe Identität verstärkt. Two-Way Superstar steht auf Platz 1, weil seine Identität (punkten + verteidigen) naturgemäß Skills aus mehreren Kategorien nutzt, die sich ergänzen. Splash Legend steht auf Platz 3, weil rein offensive Builds eindimensional werden können, wenn du nicht in Creation und Clutch investierst.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Es gibt keinen einen besten Build in HooperVault. Der beste Build ist der, bei dem deine 13 Picks eine kohärente Geschichte erzählen. Wähle zuerst deinen Archetype, dann drafte jeden Skill im Dienst dieser Identität.
                </p>
              </div>

              {/* Quick Links to all archetypes */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Alle Archetypen</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  {ARCHETYPES.map((a) => (
                    <Link key={a.id} href={`/de/archetypes/${a.id}`} className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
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
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">Weiterlesen</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Link href="/de/blog/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">So bekommst du 99 Overall</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classic vs Blind vs Chaos</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-12">
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6">Häufige Fragen</h2>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Finde deinen Archetype</h2>
              <p className="text-[#A8A8B3] mb-6">13 Skill-Picks bestimmen deine Identität. Welcher wirst du?</p>
              <Button asChild href="/de/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Draft starten <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
