import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Classic vs Blind vs Chaos: Welchen Draft-Modus solltest du wählen?",
  description: "Vollständiges Scouting, versteckte Werte oder begrenztes Board. Jeder Modus verändert, wie du Skills bewertest und welche Archetypen im Basketball Player Builder HooperVault machbar werden.",
  keywords: ["hooper vault", "basketball player builder", "draft-modi vergleich", "classic blind chaos modus", "NBA build spiel"],
  alternates: {
    canonical: "/de/blog/classic-vs-blind-vs-chaos",
    languages: { en: "/en/blog/classic-vs-blind-vs-chaos", "zh-CN": "/zh-CN/blog/classic-vs-blind-vs-chaos", fr: "/fr/blog/classic-vs-blind-vs-chaos", de: "/de/blog/classic-vs-blind-vs-chaos", es: "/es/blog/classic-vs-blind-vs-chaos", "x-default": "/en/blog/classic-vs-blind-vs-chaos" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Classic vs Blind vs Chaos: Welchen Draft-Modus solltest du wählen?",
    description: "Vollständiges Scouting, versteckte Werte oder begrenztes Board. Jeder Modus verändert, wie du Skills bewertest und welche Archetypen machbar werden.",
    url: "/de/blog/classic-vs-blind-vs-chaos",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

const faqs = [
  { question: "Was ist der Classic-Modus in HooperVault?", answer: "Der Classic-Modus gibt dir vor jeder Wahl vollständige Sicht auf jede Attributsnote und jeden Skill-Wert. Du siehst genau, wie jeder Skill deinen Overall und die Verteilung der Attribute verändert. Das ist der beste Modus, um ein präzises Build-Ziel zu optimieren." },
  { question: "Was ist der Blind-Modus in HooperVault?", answer: "Der Blind-Modus versteckt alle OVR- und Skill-Werte, bis der Build Form annimmt. Du draftest auf Basis von Spielernamen, Skill-Beschreibungen und deinem Basketballwissen. Er belohnt echtes Basketballverständnis statt Tabellenoptimierung." },
  { question: "Was ist der Chaos-Modus in HooperVault?", answer: "Der Chaos-Modus beschränkt jede Runde auf eine kleine Auswahl ungenutzter Skills aus dem gesamten Board. Statt aus allen verfügbaren Skills zu wählen, wählst du aus einer begrenzten Auswahl. Das erzwingt kreative Builds und hindert dich daran, einer starren Draft-Strategie zu folgen." },
  { question: "Welcher Draft-Modus ist der beste für Anfänger?", answer: "Der Classic-Modus ist der beste für Anfänger, weil er alle Zahlen anzeigt. Du kannst lernen, wie Skills Punkte zwischen den Attributen verteilen, indem du zusiehst, wie sich die Noten während des Drafts verändern. Sobald du das System verstanden hast, wird der Blind-Modus zur lohnenderen Herausforderung." },
  { question: "Welcher Draft-Modus liefert den höchsten Overall?", answer: "Der Classic-Modus produziert typischerweise die Builds mit dem höchsten Overall, weil du das Stapeln der Attribute in Echtzeit optimieren kannst. Blind und Chaos liefern im Schnitt niedrigere Overalls, aber oft interessantere und intern kohärentere Builds." },
  { question: "Ist der Blind-Modus schwieriger als der Classic-Modus?", answer: "Ja. Der Blind-Modus verlangt, Skills auf Basis des tatsächlichen Rufs des Spielers und der alleinigen Skill-Beschreibung zu bewerten. Du kannst nicht sehen, wie viele Punkte jeder Skill hinzufügt. Es ist daher schwerer, ein präzises Overall-Ziel zu erreichen — aber befriedigender, wenn der Build funktioniert." },
];

export default function ClassicVsBlindVsChaosDePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Startseite", href: "/de" },
        { name: "Blog", href: "/de/blog" },
        { name: "Classic vs Blind vs Chaos", href: "/de/blog/classic-vs-blind-vs-chaos" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Classic vs Blind vs Chaos: Welchen Draft-Modus solltest du wählen?",
        description: "Vollständiges Scouting, versteckte Werte oder begrenztes Board. Jeder Modus verändert, wie du Skills bewertest und welche Archetypen machbar werden.",
        url: "/de/blog/classic-vs-blind-vs-chaos",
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
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Draft-Modi</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Classic vs Blind vs Chaos
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Drei Draft-Modi, drei völlig unterschiedliche Wege, einen Hooper zu bauen. Vollständiges Scouting, versteckte Werte oder begrenztes Board. Jeder verändert die Skills, die du wählst, und die Archetypen, die machbar werden.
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
                  HooperVault hat drei Draft-Modi: Classic, Blind und Chaos. Alle nutzen denselben Skill-Pool und denselben Saison-Simulator über 82 Spiele, aber das Draft-Erlebnis ist jedes Mal komplett anders. Die Wahl des richtigen Modus verändert, wie du über Builds denkst, welche Archetypen machbar sind und welche Art von Herausforderung du dir stellst.
                </p>
              </div>

              {/* Classic */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Classic-Modus: Vollständiges Scouting</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Der Classic-Modus zeigt dir vor jedem Pick jede Attributsnote und jeden Skill-Wert. Du siehst genau, wie das Hinzufügen eines Skills deinen Overall verändert, welche Attribute er boostet und wie er in dein aktuelles Build-Profil passt.
                </p>
                <div className="glass-card rounded-xl p-5 mb-4">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">Ideal für</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Spieler, die ein präzises Build-Ziel optimieren wollen (z. B. Shooter mit 95+ Overall)</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Anfänger, die lernen, wie das Attributssystem funktioniert</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Spieler, die die höchste Overall-Zahl im Leaderboard anstreben</span></li>
                  </ul>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Der Classic-Modus ist der strategischste, weil du vollständige Informationen hast. Der Nachteil: Er kann sich wie eine Tabellenübung anfühlen. Wenn du alle Zahlen siehst, ist der optimale Pick oft offensichtlich, und der Draft wird eher ein Matheproblem als eine Basketball-Entscheidung.
                </p>
              </div>

              {/* Blind */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Blind-Modus: Vertrau auf dein Lesespiel</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Der Blind-Modus versteckt alle OVR- und Skill-Werte, bis der Build Form annimmt. Du siehst den Spielernamen, die Skill-Beschreibung und die Kategorie — aber nicht, wie viele Punkte er hinzufügt oder wie dein Overall aussieht. Du draftest auf Basis deines Basketballwissens, nicht auf Basis von Optimierung.
                </p>
                <div className="glass-card rounded-xl p-5 mb-4">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">Ideal für</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Basketballfans, die ihr echtes Spielerwissen testen wollen</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Spieler, die den Classic-Modus zu vorhersehbar finden</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Jeder, der überraschende Builds will, die er nie optimiert hätte</span></li>
                  </ul>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Der Blind-Modus liefert oft Builds mit niedrigerem Overall als Classic, aber die Builds tendieren zu mehr interner Kohärenz. Wenn du die Zahlen nicht siehst, wählst du Skills, die gut zusammenpassen — und diese Instinkte erzeugen oft eine bessere Synergie als das reine Jagen der Zahlen.
                </p>
              </div>

              {/* Chaos */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Chaos-Modus: Begrenztes Board</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Der Chaos-Modus beschränkt jede Runde auf eine kleine Auswahl ungenutzter Skills aus dem gesamten Board. Statt aus allen verfügbaren Skills zu wählen, wählst du aus einer begrenzten Auswahl von 4 Optionen pro Runde. Die beste Antwort ist nicht immer der offensichtlichste, am höchsten bewertete Trait.
                </p>
                <div className="glass-card rounded-xl p-5 mb-4">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">Ideal für</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Spieler, die die unvorhersehbarsten und kreativsten Builds wollen</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Wiederspielbarkeit — kein Chaos-Draft gleicht dem anderen</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Spieler, die die Modi Classic und Blind bereits gemeistert haben</span></li>
                  </ul>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Der Chaos-Modus ist am schwersten zu kontrollieren. Du kannst kein präzises Build planen, weil du nicht weißt, welche Skills in jeder Runde erscheinen. Es zwingt dich, im Moment zu reagieren und Synergien zwischen Skills zu finden, die du nie freiwillig kombiniert hättest. Das Ergebnis sind oft die interessantesten Builds in HooperVault.
                </p>
              </div>

              {/* Comparison Table */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Modus-Vergleich</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-3 text-[#A8A8B3] font-medium">Funktion</th>
                        <th className="text-center py-3 text-[#F2CA50] font-medium">Classic</th>
                        <th className="text-center py-3 text-[#F2CA50] font-medium">Blind</th>
                        <th className="text-center py-3 text-[#F2CA50] font-medium">Chaos</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#A8A8B3]">
                      <tr className="border-b border-white/5"><td className="py-3">Attributs-Sichtbarkeit</td><td className="text-center">Vollständig</td><td className="text-center">Versteckt</td><td className="text-center">Vollständig</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Skill-Auswahl</td><td className="text-center">Alle</td><td className="text-center">Alle</td><td className="text-center">4 pro Runde</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Durchschnittlicher Overall</td><td className="text-center">Am höchsten</td><td className="text-center">Mittel</td><td className="text-center">Variabel</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Strategietyp</td><td className="text-center">Optimierung</td><td className="text-center">Intuition</td><td className="text-center">Anpassung</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Wiederspielbarkeit</td><td className="text-center">Mittel</td><td className="text-center">Hoch</td><td className="text-center">Am höchsten</td></tr>
                      <tr><td className="py-3">Ideal zum Einstieg</td><td className="text-center">Ja</td><td className="text-center">Nein</td><td className="text-center">Nein</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Welchen Modus wählen?</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Es gibt keinen einzig besten Modus. Jeder belohnt eine andere Fähigkeit:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">Neu bei HooperVault?</strong> Starte mit Classic. Lerne, wie Skills die Punkte verteilen, und wechsle zum Blind-Modus, sobald du das System verstanden hast.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">Basketballfan, der die Geschichte kennt?</strong> Der Blind-Modus belohnt echtes Spielerwissen. Wenn du das Spiel eines Spielers aus dem Gedächtnis bewerten kannst, fühlt sich Blind natürlich an.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">20+ Drafts und Lust auf Neues?</strong> Der Chaos-Modus erzwingt Kreativität. Jede Runde stellt ein Rätsel, das du so noch nie gesehen hast.</span>
                  </li>
                </ul>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Das Leaderboard kombiniert die Ergebnisse aller drei Modi. Ein Chaos-Build, der auf große Synergie trifft, kann einen sorgfältig optimierten Classic-Build schlagen. Der Saison-Simulator ist es egal, wie du gedraftet hast — nur, was du gedraftet hast.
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
                <Link href="/de/blog/best-archetypes-ranked" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Ranking der besten Archetypen</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">HooperVault Draft-Guide</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Probier alle drei Modi aus</h2>
              <p className="text-[#A8A8B3] mb-6">Classic, Blind oder Chaos — welcher passt zu deinem Stil?</p>
              <Button asChild href="/de/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Wähle deinen Modus <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
