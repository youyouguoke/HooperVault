import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "So bekommst du einen Hooper mit 99 Overall — die komplette Attributs-Aufschlüsselung",
  description: "Finde heraus, wie der Overall aus dem Gesamtbonus der Skills berechnet wird und welche Strategien in HooperVault die besten Noten liefern.",
  keywords: ["hooper 99 overall", "bester overall basketballspieler", "bester hoopervault build", "höchst bewerteter build", "99 overall build", "max rating basketball player builder"],
  alternates: {
    canonical: "/de/blog/how-to-get-99-overall",
    languages: { en: "/en/blog/how-to-get-99-overall", "zh-CN": "/zh-CN/blog/how-to-get-99-overall", fr: "/fr/blog/how-to-get-99-overall", de: "/de/blog/how-to-get-99-overall", es: "/es/blog/how-to-get-99-overall", "x-default": "/en/blog/how-to-get-99-overall" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "So bekommst du einen Hooper mit 99 Overall — die komplette Attributs-Aufschlüsselung",
    description: "Der Weg zum 99 Overall besteht nicht darin, die am höchsten bewerteten Skills zu wählen. Finde heraus, wie das Attributssystem die Punkte auf 13 Picks verteilt.",
    url: "/de/blog/how-to-get-99-overall",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

const faqs = [
  { question: "Wie erreicht man in HooperVault 99 Overall?", answer: "Um 99 Overall zu erreichen, braucht man einen Gesamtskillbonus von 156 oder mehr — also im Schnitt 12+ Bonus pro Skill über 13 Picks. Legendäre Skills tragen die höchsten Boni (10-16), sie zu priorisieren ist daher entscheidend. Es ist möglich, erfordert aber bewusstes Cherry-Picking der besten legendären Skills in jeder Runde." },
  { question: "Was ist der höchste mögliche Overall in HooperVault?", answer: "Das theoretische Maximum ist 99 Overall (Gesamtbonus von 156). Zufällige Builds erreichen typischerweise 70 Overall. Sorgfältig gewählte epische Builds kommen auf ~82, und fokussierte legendäre Builds können über 90 hinausgehen. 99 zu erreichen erfordert im Schnitt 12+ Bonus pro Skill über 13 Runden." },
  { question: "Ist 99 Overall der beste Build?", answer: "Nicht unbedingt. Ein Build mit 75 Overall und perfekter interner Kohärenz — jeder Skill verstärkt denselben Spielstil — kann einen Build mit 85 Overall und verstreuten Attributen schlagen. Die Saison-Simulation belohnt Kohärenz statt roher Zahlen." },
  { question: "Welche Attribute zählen am meisten für einen hohen Overall?", answer: "Der Overall wird aus dem Gesamtbonus aller gestohlenen Skills berechnet: Gesamtbonus ÷ 156 × 99. Alle 13 Attribute haben dasselbe Gewicht — es gibt keine versteckten Gewichte. Ein legendärer +16-Skill trägt genauso viel zum Overall bei, egal welches Attribut er boostet. Konzentriere dich auf die Skills mit dem höchsten Bonus." },
  { question: "Kann man 99 Overall im Blind-Modus erreichen?", answer: "Es ist im Blind-Modus schwieriger, weil du die Skill-Boni während des Drafts nicht siehst. Der Classic-Modus zeigt dir den Bonus jedes Skills und lässt dich die höchsten wählen. Die meisten Builds mit 85+ Overall entstehen im Classic-Modus." },
];

export default function HowToGet99OverallDePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Startseite", href: "/de" },
        { name: "Blog", href: "/de/blog" },
        { name: "So bekommst du 99 Overall", href: "/de/blog/how-to-get-99-overall" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "So bekommst du einen Hooper mit 99 Overall — die komplette Attributs-Aufschlüsselung",
        description: "Der Weg zum 99 Overall besteht nicht darin, die am höchsten bewerteten Skills zu wählen. Finde heraus, wie das Attributssystem die Punkte auf 13 Picks verteilt.",
        url: "/de/blog/how-to-get-99-overall",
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
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Zahlen-Guide</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              So bekommst du einen Hooper mit 99 Overall
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Der Weg zum 99 Overall besteht darin, über 13 Runden die Skills mit dem höchsten Bonus zu wählen. Legendäre Skills tragen die größten Boni.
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
                  Jeder will einen Hooper mit 99 Overall. Das goldene Badge auf der Spielerkarte. Die höchste Zahl im Leaderboard. Aber die meisten Spieler, die dem 99 Overall hinterherjagen, machen einen kritischen Fehler: Sie wählen die einzeln am höchsten bewerteten Skills, ohne darüber nachzudenken, wie diese Skills miteinander interagieren.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Dieser Guide erklärt, wie die Overall-Berechnung funktioniert, welche Attributskombinationen die höchsten Noten liefern und warum ein niedrigerer Overall mit besserer Kohärenz oft mehr Spiele gewinnt.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Wie der Overall berechnet wird</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Deine Overall-Note basiert auf dem Gesamtbonus deiner 13 gestohlenen Skills. Jeder Skill fügt einem Attribut einen festen Bonus hinzu — seltene Skills geben +6-7, epische +8-10 und legendäre +10-16. Alle Attribute haben dasselbe Gewicht. Die Formel ist einfach:
                </p>
                <div className="glass-card rounded-xl p-5 mt-6 text-center">
                  <div className="text-sm text-[#A8A8B3] mb-2">OVR = Gesamtbonus ÷ 156 × 99</div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div><div className="text-lg font-bold text-white">+6-7</div><div className="text-xs text-[#A8A8B3]">Selten</div></div>
                    <div><div className="text-lg font-bold text-[#6CB9FF]">+8-10</div><div className="text-xs text-[#A8A8B3]">Episch</div></div>
                    <div><div className="text-lg font-bold text-[#F2CA50]">+10-16</div><div className="text-xs text-[#A8A8B3]">Legendär</div></div>
                  </div>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed mt-6">
                  Das heißt: Jeder Pick trägt gleich viel zum Overall bei, egal welches Attribut er boostet. Ein legendärer +16-Skill für Block trägt genauso viel bei wie ein legendärer +16-Skill für 3PT. Der Schlüssel ist, in jeder Runde die Skills mit dem höchsten verfügbaren Bonus zu wählen.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">So maximierst du deinen Overall</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Da der Overall nur vom Gesamtbonus abhängt, ist die Strategie einfach: Wähle in jeder Runde die Skills mit dem höchsten Bonus. So geht's:
                </p>
                <div className="space-y-4">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Schritt 1: Priorisiere legendäre Skills</h3>
                    <p className="text-sm text-[#A8A8B3]">Legendäre Skills tragen die höchsten Boni (10-16). Wähle immer die legendäre Option, wenn sie verfügbar ist. Ein einziger legendärer +16-Skill bringt 10 OVR-Punkte.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Schritt 2: Vergleiche die Bonuswerte</h3>
                    <p className="text-sm text-[#A8A8B3]">Wenn du zwischen mehreren Skills schwankst, wähle immer den mit dem höchsten Bonus. Ein epischer +10-Skill auf irgendeinem Attribut ist mehr wert als ein seltener +6-Skill — egal, welches Attribut für den Overall geboostet wird.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Schritt 3: Kohärenz zählt trotzdem</h3>
                    <p className="text-sm text-[#A8A8B3]">Auch wenn der Overall die Zahl liefert, belohnt die Saison-Simulation Builds, bei denen die Skills einen kohärenten Spielstil verstärken. Ein fokussierter Build mit 80 OVR kann einen verstreuten Build mit 85 OVR in der Saison über 82 Spiele schlagen.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Empfohlene Builds für maximalen Overall</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-6">
                  Diese Builds balancieren die Overall-Note mit interner Kohärenz für starke Leistungen in der Saison-Simulation:
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <Link href="/de/builds/complete-superstar-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Kompletter Superstar-Build</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Two-Way Superstar · 85+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">Der Build mit dem höchsten Overall. Balanciert alle Attributsgruppen für eine maximale Note. Perfekt für alle, die das goldene Badge wollen.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Build ansehen <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                  <Link href="/de/builds/two-way-star-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Two-Way-Star-Build</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Two-Way Superstar · 80+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">Hoher Overall mit starkem defensiven Beitrag. Gewinnt in der Saison-Simulation mehr Spiele als rein offensive Builds.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Build ansehen <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Die 99-Overall-Falle</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Hier ist die gegenintuitive Wahrheit: Ein Build mit 99 Overall gewinnt nicht immer die meisten Spiele. Die Overall-Note ist eine einzelne Zahl, die 13 verschiedene Attribute zu einem Score verdichtet. Sie erfasst keine interne Kohärenz — die Art und Weise, wie diese Attribute als System zusammenarbeiten.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Ein Build mit 75 Overall, bei dem jeder Skill eine Perimeter-Shooter-Identität verstärkt — 3PT, Mitteldistanz, Ball Handle, Clutch — liefert oft eine bessere Saisonbilanz als ein Build mit 85 Overall, der zwar gut werfen kann, aber auch Rebounding und Interior-Defense hat, die nichts zur Scoring-Identität beitragen.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Die beste Basketball-Player-Builder-Strategie lautet nicht &ldquo;Overall maximieren.&rdquo; Sie lautet: &ldquo;Kohärenz in einer gewählten Identität maximieren und den Overall diese Kohärenz widerspiegeln lassen.&rdquo;
                </p>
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
                <Link href="/de/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/builds" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Alle Build-Guides</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/leaderboard" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">HooperVault Leaderboard</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Ziele auf die 99</h2>
              <p className="text-[#A8A8B3] mb-6">13 Picks. Gestapelte Attribute. Sieh, wie hoch dein Overall steigen kann.</p>
              <Button asChild href="/de/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Mit dem Bauen starten <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
