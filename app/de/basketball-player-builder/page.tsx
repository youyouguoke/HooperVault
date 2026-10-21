import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";
import { BUILDS, ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Basketball-Spieler-Builder | Erstelle deinen eigenen NBA-Style-Spieler",
  description: "Erstelle einen eigenen Basketball-Spieler, indem du legendäre Skills draftest, einen Archetyp wählst und deine Kreation in einer simulierten 82-Spiele-Saison testest. Kostenloser Spieler-Builder im Browser.",
  keywords: ["basketball spieler builder", "basketball spieler erstellen", "eigener basketball spieler", "nba spieler ersteller", "basketball saison simulator", "spielerbau spiel"],
  alternates: {
    canonical: "/de/basketball-player-builder",
    languages: { en: "/en/basketball-player-builder", "zh-CN": "/zh-CN/basketball-player-builder", fr: "/fr/basketball-player-builder", de: "/de/basketball-player-builder", es: "/es/basketball-player-builder", "x-default": "/en/basketball-player-builder" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Basketball-Spieler-Builder | Erstelle deinen eigenen NBA-Style-Spieler",
    description: "Erstelle einen eigenen Basketball-Spieler, indem du legendäre Skills draftest, einen Archetyp wählst und deine Kreation in einer simulierten 82-Spiele-Saison testest.",
    url: "/de/basketball-player-builder",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

const faqs = [
  { question: "Was ist ein Basketball-Spieler-Builder?", answer: "Ein Basketball-Spieler-Builder ist ein Online-Tool, mit dem du einen eigenen Basketball-Spieler erstellst, indem du Skills, Attribute und Spielstile wählst. In HooperVault draftest du 13 legendäre Skills, inspiriert von den größten NBA-Legenden, um dein einzigartiges Spielerprofil zu bauen." },
  { question: "Wie funktioniert der Basketball-Spieler-Builder von HooperVault?", answer: "Du wählst 13 Skills aus fünf Kategorien: Shooting, Finishing, Playmaking, Defense und Mental. Jeder Skill fügt bestimmten Attributen Punkte hinzu. Deine finale Kombination bestimmt deinen Archetyp, deine Badges und die Leistung deines Spielers in der simulierten 82-Spiele-Saison." },
  { question: "Kann ich einen Basketball-Spieler kostenlos erstellen?", answer: "Ja, HooperVault ist komplett kostenlos. Keine Anmeldung nötig. Du kannst Skills draften, deinen Spieler bauen, eine komplette Saison mit 82 Spielen simulieren und deine Legenden-Karte teilen — alles ohne zu zahlen." },
  { question: "Was ist der beste Basketball-Spieler-Builder online?", answer: "HooperVault ist einer der wenigen kostenlosen, browserbasierten Basketball-Spieler-Builder mit einem kompletten 82-Spiele-Saison-Simulator. Anders als andere Tools, die nur Stat-Punkte verteilen, bringt HooperVault strategische Tiefe durch sein Draft-System mit legendären Skills und Archetyp-Entdeckung." },
  { question: "Ist das ein offizieller NBA-Spielerersteller?", answer: "Nein. HooperVault ist ein unabhängiges Fan-Projekt, nicht mit der NBA, der NBPA, 2K oder einer anderen Basketball-Organisation verbunden, von ihr genehmigt oder assoziiert. Spielernamen und Skill-Referenzen werden nur zu Unterhaltungs- und Informationszwecken verwendet." },
  { question: "Welche Archetypen kann ich bauen?", answer: "HooperVault bietet 6 Archetypen: Splash Legend (Elite-Shooter), Floor General (spielmachender Point Guard), Two-Way Superstar (ausgewogen), Legendary Slasher (Finisher), Rim Protector (Korbverteidiger) und Versatile Wing (vielseitig). Dein Archetyp wird durch deine 13 Skill-Wahlen bestimmt." },
  { question: "Kann ich einen NBA-Style-Spieler bauen?", answer: "Ja. Jeder Skill in HooperVault ist von einer echten Basketball-Legende inspiriert. Du kannst einen Spieler bauen, der die Stärken von Jordan, Curry, Kobe, Shaq, Magic, Bird, Duncan und Hakeem vereint. Die Kombination aus 13 Skills erschafft ein einzigartiges NBA-Style-Spielerprofil." },
  { question: "Gibt es ein Basketball-Spielerbau-Spiel?", answer: "HooperVault ist ein kostenloses Basketball-Spielerbau-Spiel im Browser. Du draftest Skills, baust deinen Spieler, simulierst eine Saison mit 82 Spielen und teilst deine Legenden-Karte. Anders als reine Stat-Verteiler nutzt HooperVault ein strategisches Draft-System, inspiriert von echten NBA-Legenden." },
];

const howToSteps = [
  { name: "Drafte 13 Skills", text: "Wähle legendäre Skills großer Spieler aus den Kategorien Shooting, Finishing, Playmaking, Defense und Mental." },
  { name: "Wähle deinen Modus", text: "Der klassische Modus zeigt alle Wertungen für strategische Optimierung. Der Blind-Modus versteckt die Wertungen für eine reine Basketball-Wissens-Challenge." },
  { name: "Entdecke deinen Archetyp", text: "Deine 13 Wahlen bestimmen deine Archetyp-Identität: Splash Legend, Floor General, Two-Way Superstar, Legendary Slasher, Rim Protector oder Versatile Wing." },
  { name: "Simuliere 82 Spiele", text: "Starte eine komplette Saison gegen generierte Gegner. Verfolge Siege, Stats, Rivalenduelle und kämpfe dich durch vier Playoff-Runden." },
  { name: "Teile deine Legende", text: "Erhalte eine permanente Ergebnisseite mit deiner kompletten Legenden-Karte: Attribute, Saison-Stats, Playoff-Lauf und Auszeichnungen." },
];

export default function BasketballPlayerBuilderPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Startseite", href: "/de" },
        { name: "Basketball-Spieler-Builder", href: "/de/basketball-player-builder" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Basketball-Spieler-Builder — Erstelle deinen eigenen NBA-Style-Spieler",
        description: "Erstelle einen eigenen Basketball-Spieler, indem du legendäre Skills draftest, einen Archetyp wählst und in einer simulierten 82-Spiele-Saison testest.",
        url: "/de/basketball-player-builder",
      })} />
      <JsonLd data={buildFAQSchema(faqs)} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Kostenloses Tool im Browser</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Basketball-Spieler-Builder
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed mb-8">
              Erstelle deinen eigenen Basketball-Spieler, indem du legendäre Skills draftest, einen Archetyp wählst und deinen Build in einer simulierten 82-Spiele-Saison testest. Kein Download, keine Anmeldung.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild href="/de/build/mode" variant="primary" size="xl">
                <span className="flex items-center gap-2">Jetzt bauen <ChevronRight className="h-5 w-5" /></span>
              </Button>
              <Button asChild href="#how-it-works" variant="outline" size="xl">
                <span className="flex items-center gap-2">So funktioniert&apos;s <ArrowRight className="h-5 w-5" /></span>
              </Button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-[#A8A8B3]">
              <span>13 Skills zur Wahl</span>
              <span>·</span>
              <span>6 Archetypen</span>
              <span>·</span>
              <span>82-Spiele-Saison</span>
              <span>·</span>
              <span>Kostenlos</span>
            </div>
          </div>
        </Container>
      </Section>

      {/* How It Works */}
      <Section id="how-it-works">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">So funktioniert der Spieler-Builder</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Fünf Schritte vom leeren Blatt zur Legenden-Karte. Jede Entscheidung formt die Identität deines Spielers.</p>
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
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Wähle eine Spieler-Identität</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Deine Skill-Wahlen bestimmen deinen Archetyp. Jeder spielt sich in der Saison-Simulation anders.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {ARCHETYPES.map((a) => (
              <Link key={a.id} href={`/de/archetypes/${a.id}`} className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-2">{a.name}</h3>
                <p className="text-sm text-[#A8A8B3] line-clamp-2">{a.description}</p>
                <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Archetyp ansehen <ChevronRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured Builds */}
      <Section>
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Beliebte Spieler Builds</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Optimierte Builds mit Attribut-Zielen und empfohlenen Skills. Starte von einem bewährten Template oder baue deinen eigenen.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {BUILDS.slice(0, 6).map((build) => (
              <Link key={build.slug} href={`/de/builds/${build.slug}`} className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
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
            <Button asChild href="/de/builds" variant="outline" size="lg">
              <span className="flex items-center gap-2">Alle Builds ansehen <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Strategy Tips */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">Strategie für den Spieler-Builder</h2>

            <div className="space-y-8">
              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Starte mit einer Spieler-Identität</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Entscheide vor dem Draft, welchen Spielertyp du bauen willst. Ein Perimeter-Scorer braucht andere Skills als ein Korbverteidiger. Eine klare Identität verhindert verstreute Wahlen, die sich nicht gegenseitig verstärken.</p>
                <p className="text-[#A8A8B3] leading-relaxed">Es gibt keinen einzigen besten Build in HooperVault. Der beste Build ist der, bei dem jeder Skill denselben Spielstil verstärkt. Ein Build mit 75 Overall und innerer Konsistenz schlägt einen 85er Build mit widersprüchlichen Skills.</p>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Lies Attribute in Gruppen</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Betrachte Attribute nicht isoliert. Lies sie als funktionale Gruppen, die zusammenarbeiten:</p>
                <ul className="space-y-2 text-[#A8A8B3]">
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Scoring:</strong> 3PT, Mitteldistanz, Finishing, Dunk</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Playmaking:</strong> Ballhandling, Passen</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Defense:</strong> Perimeter-Defense, Interior-Defense, Blocken, Rebound</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Physis:</strong> Speed, Stärke</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Mental:</strong> Money-Time</span></li>
                </ul>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Analysiere vor dem Redraft</h3>
                <p className="text-[#A8A8B3] leading-relaxed">Analysiere nach jeder Saison die Ergebnisseite. Schau, welche Attribute mit Siegen korrelieren und welche mit Niederlagen. War dein Perimeter-Score hoch, aber du verlierst knappe Spiele? Dann ist dein Money-Time-Attribut vielleicht zu schwach. Nutze die Daten, um deinen nächsten Draft anzupassen — nicht nur dein Bauchgefühl.</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">Häufige Fragen</h2>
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
            <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4 text-center">Verwandte Seiten</h2>
            <div className="grid gap-3 md:grid-cols-3">
              <Link href="/de/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">NBA Build a Bucket Spiel</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/de/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Draft-Guide</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/de/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Klassisch vs. Blind vs. Chaos</span>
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
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">Bereit, deinen Spieler zu bauen?</h2>
            <p className="text-lg text-[#A8A8B3] mb-8">13 Skills. 6 Archetypen. 82 Spiele. Eine Legenden-Karte.</p>
            <Button asChild href="/de/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">Jetzt bauen <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
