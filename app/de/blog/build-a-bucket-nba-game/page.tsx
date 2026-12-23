import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema, buildHowToSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Build a Bucket NBA Game: So draftest du einen Scorer, der 82 Spiele durchhält",
  description: "Das beste Wurfrating zu jagen macht noch keinen Scorer. Lerne, wie du im Basketball Player Builder HooperVault einen Spieler mit Shot Creation, Finishing und Clutch draftest.",
  keywords: ["build a bucket NBA game", "NBA scorer build", "basketball player builder", "bester shooter build", "scorer builden", "basketball saison simulator"],
  alternates: {
    canonical: "/de/blog/build-a-bucket-nba-game",
    languages: { en: "/en/blog/build-a-bucket-nba-game", "zh-CN": "/zh-CN/blog/build-a-bucket-nba-game", fr: "/fr/blog/build-a-bucket-nba-game", de: "/de/blog/build-a-bucket-nba-game", es: "/es/blog/build-a-bucket-nba-game", "x-default": "/en/blog/build-a-bucket-nba-game" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Build a Bucket NBA Game: So draftest du einen Scorer, der 82 Spiele durchhält",
    description: "Das beste Wurfrating zu jagen macht noch keinen Scorer. Lerne, wie du einen Spieler mit Shot Creation, Finishing und Clutch draftest.",
    url: "/de/blog/build-a-bucket-nba-game",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

const faqs = [
  { question: "Was ist ein Build a Bucket NBA Game?", answer: "Ein Build a Bucket NBA Game ist ein Basketball Player Builder, in dem du einen Scorer nach Maß erstellst, indem du Skills legendärer Spieler draftest, und den Build dann in einer simulierten Saison testest. HooperVault ist eine kostenlose, browserbasierte Version dieses Konzepts." },
  { question: "Wie baut man in HooperVault einen Bucket?", answer: "Um einen Bucket zu bauen, konzentriere dich auf drei Attributsgruppen: Scoring (3PT, Mitteldistanz, Finishing), Creation (Ball Handle, Passing) und Clutch. Drafte 13 Skills, die diese Gruppen stärken. Streue deine Picks nicht auf zusammenhanglose Attribute." },
  { question: "Ist Build a Hooper ein Build a Bucket NBA Game?", answer: "HooperVault ist ein Basketball Player Builder mit einer Saison-Simulation über 82 Spiele. Du draftest 13 legendäre Skills, erfährst deinen Archetype, simulierst eine komplette Saison und teilst deine Legacy-Karte. Das Grundkonzept ist dasselbe wie bei Build-a-Bucket-Spielen, mit eigenem Skill-Draft-System." },
  { question: "Was ist der beste Build für einen Scorer?", answer: "Der beste Scorer-Build priorisiert Wurf (3PT und Mitteldistanz), Finishing und Clutch. Empfohlene Skills sind unter anderem Deep Range, Clutch Shooter und Midrange Mastery. Die Archetypen Splash Legend und Legendary Slasher funktionieren für Score-Builds am besten." },
  { question: "Reicht allein Wurf für einen guten Build?", answer: "Nein. Ein hohes Wurfrating ohne Creation oder Clutch bedeutet, dass dein Spieler keine guten Würfe erzeugen und nicht unter Druck performen kann. Die besten Builds haben interne Kohärenz: Scoring-Skills, kombiniert mit Ball Handle und Clutch, um in entscheidenden Momenten abzuliefern." },
  { question: "Ist das ein offizielles NBA-Spiel?", answer: "Nein. HooperVault ist ein unabhängiges Fan-Projekt, nicht mit der NBA, der NBPA, 2K oder einer anderen Basketball-Organisation verbunden, von dieser genehmigt oder unterstützt. Spielernamen und Skill-Referenzen werden nur zu Unterhaltungs- und Informationszwecken verwendet." },
];

export default function BuildABucketNBAGameDePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Startseite", href: "/de" },
        { name: "Blog", href: "/de/blog" },
        { name: "Build a Bucket NBA Game", href: "/de/blog/build-a-bucket-nba-game" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Build a Bucket NBA Game: So draftest du einen Scorer, der 82 Spiele durchhält",
        description: "Das beste Wurfrating zu jagen macht noch keinen Scorer. Lerne, wie du einen Spieler mit Shot Creation, Finishing und Clutch draftest.",
        url: "/de/blog/build-a-bucket-nba-game",
      })} />
      <JsonLd data={buildFAQSchema(faqs)} />
      <JsonLd data={buildHowToSchema(
        "So baut man in HooperVault einen Bucket",
        "Drafte einen Scorer, der 82 Spiele übersteht, indem du Wurf, Creation und Clutch ausbalancierst.",
        [
          { name: "Wähle eine Scorer-Identität", text: "Entscheide, ob du ein Perimeter-Shooter, ein Mitteldistanz-Assassin oder ein Finisher im Zentrum sein willst. Diese Entscheidung leitet jeden folgenden Pick." },
          { name: "Drafte zuerst Wurf-Skills", text: "Nutze deine ersten 4-5 Picks auf 3PT und Mitteldistanz. Deep Range, Clutch Shooter und Off-Ball Gravity sind exzellente Eröffnungen für einen Perimeter-Shooter." },
          { name: "Füge Creation-Skills hinzu", text: "Ein Scorer, der seinen eigenen Wurf nicht erzeugen kann, hängt von der Simulation ab. Füge in den Runden 6-8 die Skills Ball Handle und Passing hinzu." },
          { name: "Investiere in Clutch", text: "Enge Spiele werden mit dem Clutch-Attribut gewonnen. Drafte mindestens einen Mental-Skill, der Clutch boostet, für die Drucksituationen in den Playoffs." },
          { name: "Runde mit Defense ab", text: "Nutze die restlichen Picks auf Perimeter- oder Interior-Defense. Ein Scorer, der so viele Punkte zulässt wie er selbst erzielt, übersteht die Saison nicht." },
          { name: "Analysiere die Saison", text: "Nach der Simulation über 82 Spiele untersuche, welche Attribute mit Siegen korreliert waren. Wenn du enge Spiele verloren hast, war dein Clutch wahrscheinlich zu niedrig." },
        ]
      )} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Link href="/de/blog" className="text-xs uppercase tracking-wider text-[#F2CA50] font-bold font-[family-name:var(--font-space-grotesk)] hover:text-[#F2CA50]/80 transition-colors">Blog</Link>
              <span className="text-[#A8A8B3]">·</span>
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Draft-Strategie</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Build a Bucket NBA Game
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Das beste Wurfrating zu jagen macht dich noch nicht zum Scorer. Ein echter Scorer braucht Shot Creation, Finishing und Clutch, um 82 Spiele durchzuhalten. So draftest du ihn.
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
                  Die meisten Spieler, die sich vor einen Basketball Player Builder setzen, machen denselben Fehler: Sie jagen das bestmögliche Wurfrating. Ein Dreierrating von 95 sieht auf der Spielerkarte dominant aus. Aber in der Saison-Simulation über 82 Spiele bedeutet diese Zahl nichts, wenn der Build keinen eigenen Wurf erzeugen, am Korb abschließen oder unter Druck performen kann.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Dieser Guide zeigt im Detail, wie man einen Bucket baut — einen Scorer, der nicht nur auf dem Papier gut aussieht, sondern in einer komplett simulierten Saison in <Link href="/de" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">HooperVault</Link> tatsächlich Siege produziert.
                </p>
              </div>

              {/* Section 1 */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Das Problem mit reinen Shootern</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Ein Build, der alle Punkte in 3PT und Mitteldistanz steckt und dabei Ball Handle, Passing und Clutch ignoriert, wird in der Saison-Simulation leiden. Die Engine bewertet Builds ganzheitlich. Ein Perimeter-Shooter, der seinen Wurf nicht selbst erzeugen kann, wird eine schlechtere Wurfqualität haben. Ein Shooter, der in Clutch-Momenten einfriert, verliert die engen Spiele.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Die besten Builds in HooperVault sind nicht die mit dem höchsten einzelnen Attribut. Es sind die, bei denen jedes Attribut denselben Spielstil verstärkt. Das ist das Konzept der internen Kohärenz.
                </p>
              </div>

              {/* Section 2 */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Drei unverzichtbare Attributsgruppen für einen Scorer</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Statt 13 Attribute einzeln zu betrachten, lies sie als drei funktionale Gruppen:
                </p>

                <div className="space-y-4">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Scoring</h3>
                    <p className="text-sm text-[#A8A8B3]">3PT, Mitteldistanz, Finishing, Dunk. Diese Attribute bestimmen, wie viele Punkte dein Spieler erzeugen kann. Priorisiere 2-3 davon, je nach gewählter Identität.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Creation</h3>
                    <p className="text-sm text-[#A8A8B3]">Ball Handle, Passing. Diese Attribute bestimmen die Qualität der Würfe. Ein Scorer mit hoher Creation bekommt bessere Gelegenheiten, was in der Simulation zu einer höheren Wurfeffizienz führt.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Clutch</h3>
                    <p className="text-sm text-[#A8A8B3]">Das Clutch-Attribut. Es bestimmt die Leistung in engen Spielen und unter Playoff-Druck. Ein einziger Clutch-Skill in deinem Draft kann den Unterschied zwischen einer ersten-Runden-Niederlage und einem Titel ausmachen.</p>
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Empfohlene Scorer-Builds</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-6">
                  Hier sind zwei Scorer-Archetypen, die Wurf mit Creation und Clutch ausbalancieren:
                </p>

                <div className="grid gap-4 md:grid-cols-2">
                  <Link href="/de/builds/best-shooter-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Bester Shooter-Build</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Splash Legend · SG · 95+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">Elite-Dreibereich mit Clutch-Wurf. Ideal, um von außen zu dominieren.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Build ansehen <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                  <Link href="/de/builds/elite-scorer-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Elite-Scorer-Build</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Legendary Slasher · SG · 95+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">Ausgewogenes Scoring auf drei Ebenen mit solider Creation. Perfekt für vielseitige Offensivspieler.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Build ansehen <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                </div>
              </div>

              {/* Section 4 */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Wenn dein Scorer nicht trifft</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Wenn dein Build in der Saison-Simulation nicht die erhofften Scoring-Stats geliefert hat, starte nicht sofort einen Redraft mit mehr Wurfpunkten. Such erst nach Hinweisen auf der Ergebnisseite:
                </p>
                <ul className="space-y-3 mt-4">
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">Enge Spiele verloren?</strong> Dein Clutch ist zu niedrig. Füge beim nächsten Draft einen Mental-Skill hinzu.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">Hohes Volumen, aber niedrige Effizienz?</strong> Dein Ball Handle ist zu niedrig. Die Engine zwingt dich zu schlechten Würfen, weil du keinen Wurfraum erzeugen kannst.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">Gute Bilanz, aber frühes Playoff-Aus?</strong> Die Playoff-Gegner verteidigen besser. Du brauchst mehr Finishing oder Dunk, um innen zu punkten, wenn die Außenwürfe kontestiert werden.</span>
                  </li>
                </ul>
              </div>

              {/* Section 5 */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Es gibt keinen einen besten Build</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Das Wichtigste, was man über HooperVault verstehen muss: Es gibt keinen objektiv besten Build. Ein Build mit 75 Overall und perfekter interner Kohärenz — jeder Skill verstärkt dieselbe Identität — wird einen Build mit 85 Overall und widersprüchlichen Picks schlagen.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Der Basketball Player Builder belohnt strategisches Denken, nicht die Wahl der höchsten Zahl. Lies deine Attribute in Gruppen, verpflichte dich auf eine Identität und analysiere deine Saison-Daten, bevor du neu draftest. So baut man einen Bucket, der 82 Spiele durchhält.
                </p>
              </div>
            </div>

            {/* Internal Links — keyword-rich anchor text */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">Weiterlesen</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Link href="/en/build-a-hooper" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Hooper — Kostenloser Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">So bekommst du 99 Overall</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">HooperVault Draft-Guide</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Vergleich: Classic vs Blind vs Chaos</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Bereit, deinen Bucket zu bauen?</h2>
              <p className="text-[#A8A8B3] mb-6">13 Skill-Picks. 82 Spiele. Sieh, ob dein Scorer die Saison durchhält.</p>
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
