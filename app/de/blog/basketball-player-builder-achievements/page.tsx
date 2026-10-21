import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Erfolge im Basketball Player Builder: Schalte jedes Badge frei",
  description: "Der komplette Guide zu allen freischaltbaren Erfolgen im Basketball Player Builder HooperVault. Was jedes Badge auslöst, welche es wert sind, verfolgt zu werden, und wie du sie effizient freischaltest.",
  keywords: ["hooper vault", "basketball player builder", "hoopervault erfolge", "badges freischalten", "NBA build spiel"],
  alternates: {
    canonical: "/de/blog/basketball-player-builder-achievements",
    languages: { en: "/en/blog/basketball-player-builder-achievements", "zh-CN": "/zh-CN/blog/basketball-player-builder-achievements", fr: "/fr/blog/basketball-player-builder-achievements", de: "/de/blog/basketball-player-builder-achievements", es: "/es/blog/basketball-player-builder-achievements", "x-default": "/en/blog/basketball-player-builder-achievements" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Erfolge im Basketball Player Builder: Schalte jedes Badge frei",
    description: "Der komplette Guide zu allen freischaltbaren Erfolgen im Basketball Player Builder HooperVault.",
    url: "/de/blog/basketball-player-builder-achievements",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

const faqs = [
  { question: "Wie schaltet man in HooperVault Erfolge frei?", answer: "Erfolge werden freigeschaltet, indem man präzise Herausforderungen während des Drafts und der Saison-Simulation abschließt. Zum Beispiel: einen Titel gewinnen, einen bestimmten Overall erreichen oder einen Draft im Blind-Modus beenden. Jeder Erfolg fügt ein Badge zu deiner Spielerkarte hinzu." },
  { question: "Welche Erfolge gibt es in HooperVault?", answer: "HooperVault bietet Erfolge für Saisonleistung (Titel, Playoff-Läufe), Draft-Meisterschaft (Drafts in allen drei Modi beenden), Overall-Meilensteine (90, 95 und 99 Overall erreichen) und spezielle Herausforderungen (mit bestimmten Archetypen gewinnen)." },
  { question: "Beeinflussen Erfolge das Gameplay?", answer: "Erfolge sind kosmetische Badges auf deiner Spielerkarte und deinem Leaderboard-Profil. Sie verändern weder deine Attributsnoten noch die Ergebnisse der Saison-Simulation. Sie sind eine Möglichkeit, der Community zu zeigen, was du erreicht hast." },
  { question: "Was ist der schwerste freizuschaltende Erfolg?", answer: "Die schwersten Erfolge verlangen typischerweise, mit einem Build mit niedrigem Overall einen Titel zu gewinnen oder einen Chaos-Draft mit 90+ Overall zu beenden. Diese erfordern sowohl Strategie als auch etwas Glück mit dem begrenzten Skill-Board." },
  { question: "Kann ich die Erfolge anderer Spieler sehen?", answer: "Ja. Erfolge erscheinen auf den Spielerkarten im Leaderboard. Wenn du den Build eines anderen Spielers ansiehst, kannst du sehen, welche Badges er gewonnen hat. Die besten Spieler im Leaderboard zeigen oft mehrere seltene Erfolge." },
  { question: "Ist das ein offizielles NBA-Erfolgssystem?", answer: "Nein. HooperVault ist ein unabhängiges Fan-Projekt, nicht mit der NBA, der NBPA, 2K oder einer anderen Basketball-Organisation verbunden, von dieser genehmigt oder unterstützt. Das Erfolgssystem ist HooperVault-eigen." },
];

export default function AchievementsDePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Startseite", href: "/de" },
        { name: "Blog", href: "/de/blog" },
        { name: "Erfolge-Guide", href: "/de/blog/basketball-player-builder-achievements" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Erfolge im Basketball Player Builder: Schalte jedes Badge frei",
        description: "Der komplette Guide zu allen freischaltbaren Erfolgen im Basketball Player Builder HooperVault.",
        url: "/de/blog/basketball-player-builder-achievements",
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
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Erfolge</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Schalte jeden Erfolg frei
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Der komplette Guide zu allen freischaltbaren Erfolgen in HooperVault. Was jedes Badge auslöst, welche es wert sind, verfolgt zu werden, und wie du sie auf deiner Spielerkarte zeigst.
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
                  Erfolge in HooperVault sind Badges, die auf deiner Spielerkarte und deinem Leaderboard-Profil erscheinen. Man verdient sie, indem man präzise Herausforderungen während des Drafts und der Saison-Simulation abschließt. Manche schaltet man beim ersten Spielspielen leicht frei. Andere verlangen dutzende Drafts und ein tiefes Verständnis des Build-Systems.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Dieser Guide behandelt jede Erfolgskategorie, was jedes Badge auslöst und welche du priorisieren solltest, wenn du im Leaderboard glänzen willst.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Saisons-Erfolge</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Diese verdient man durch Leistung in der Saison-Simulation über 82 Spiele:
                </p>
                <div className="space-y-3">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Champion</h3>
                    <p className="text-sm text-[#A8A8B3]">Gewinne den Titel, indem du alle vier Playoff-Runden überstehst. Das am weitesten verbreitete Prestige-Erfolg und das erste, das die meisten Spieler verfolgen.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">MVP</h3>
                    <p className="text-sm text-[#A8A8B3]">Hole die MVP-Trophäe auf Basis deiner Saison-Stats. Erfordert konstant starke Leistungen in mehreren Stat-Kategorien, nicht nur im Scoring.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Hall of Fame</h3>
                    <p className="text-sm text-[#A8A8B3]">Der seltenste Saisons-Erfolg. Erfordert eine Kombination aus Titeln, hohem Overall und außergewöhnlichen Saison-Stats. Die meisten Spieler werden diesen nie freischalten.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Draft-Erfolge</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Diese verdient man, indem man Drafts unter spezifischen Bedingungen beendet:
                </p>
                <div className="space-y-3">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Mode Master</h3>
                    <p className="text-sm text-[#A8A8B3]">Beende mindestens einen Draft in allen drei Modi: Classic, Blind und Chaos. Ein guter erster Erfolg, weil er dir verschiedene Draft-Strategien beibringt.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Perfectionist</h3>
                    <p className="text-sm text-[#A8A8B3]">Erreiche 95+ Overall mit einem einzigen Build. Erfordert sorgfältiges Skill-Stapeln im Classic-Modus. Der Schlüssel ist die Konzentration auf hochgewichtete Attribute (3PT, Mitteldistanz, Ball Handle, Speed).</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Archetype Collector</h3>
                    <p className="text-sm text-[#A8A8B3]">Beende einen Draft mit jedem der 6 Archetypen. Das verlangt zu verstehen, wie verschiedene Skill-Kombinationen verschiedene Archetype-Identitäten erzeugen.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Welche Erfolge du zuerst jagen solltest</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Wenn du neu bei HooperVault bist, starte mit diesen drei Erfolgen in dieser Reihenfolge:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <span className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]/40 mr-2">1</span>
                    <span><strong className="text-white">Mode Master</strong> — Spiele einen Draft in jedem Modus. Das lehrt dich die volle Bandbreite der Draft-Strategien und dauert etwa 15 Minuten.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <span className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]/40 mr-2">2</span>
                    <span><strong className="text-white">Champion</strong> — Gewinne einen Titel im Classic-Modus mit einem 90+ Overall Build. Nutze einen bewährten Build aus den <Link href="/de/builds" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">Build-Guides</Link> als Vorlage.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <span className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]/40 mr-2">3</span>
                    <span><strong className="text-white">Perfectionist</strong> — Erreiche 95+ Overall. Nutze den <Link href="/de/blog/how-to-get-99-overall" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">99-Overall-Guide</Link>, um das Attributstapeln zu verstehen.</span>
                  </li>
                </ul>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Erfolge sind kosmetisch</h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Erfolge ändern weder deine Attributsnoten noch die Ergebnisse der Saison-Simulation. Es sind Badges auf deiner Spielerkarte, die der Community zeigen, was du erreicht hast. Ein Spieler mit 5 Erfolgen und einem 75-Overall-Build ist nicht stärker als ein Spieler mit 0 Erfolgen und einem 75-Overall-Build — aber er hat mehr zu zeigen.
                </p>
              </div>
            </div>

            {/* Internal Links */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">Weiterlesen</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Link href="/de/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">So bekommst du 99 Overall</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/blog/best-archetypes-ranked" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Ranking der besten Archetypen</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classic vs Blind vs Chaos</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Fang an, Erfolge zu sammeln</h2>
              <p className="text-[#A8A8B3] mb-6">Drafte, simuliere und sammle Badges. Wie viele kannst du freischalten?</p>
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
