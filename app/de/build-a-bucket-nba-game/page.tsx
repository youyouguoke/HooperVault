import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema, buildHowToSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "NBA Build a Bucket Spiel | HooperVault",
  description:
    "Spiele kostenlos das NBA Build a Bucket Spiel. Drafte Basketball-Legenden, klau ihre Skills, baue deinen eigenen Spieler und simuliere eine Saison mit 82 Spielen.",
  keywords: [
    "nba build a bucket spiel",
    "build a bucket spiel",
    "spieler erstellen",
    "nba spieler ersteller",
    "basketball spieler builder",
    "eigener basketball spieler",
    "nba style spieler",
    "basketball skills",
    "basketball legende",
    "basketball spiel",
    "82 spiele saison",
    "basketball saison simulator",
  ],
  alternates: {
    canonical: "/de/build-a-bucket-nba-game",
    languages: {
      en: "/en/build-a-bucket-nba-game",
      "zh-CN": "/zh-CN/build-a-bucket-nba-game",
      fr: "/fr/build-a-bucket-nba-game",
      de: "/de/build-a-bucket-nba-game",
      es: "/es/build-a-bucket-nba-game",
      "x-default": "/en/build-a-bucket-nba-game",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "NBA Build a Bucket Spiel | HooperVault",
    description:
      "Spiele kostenlos das NBA Build a Bucket Spiel. Drafte Basketball-Legenden, klau ihre Skills, baue deinen eigenen Spieler und simuliere eine Saison mit 82 Spielen.",
    url: "/de/build-a-bucket-nba-game",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

const faqs = [
  {
    question: "Was ist das NBA Build a Bucket Spiel?",
    answer:
      "Das NBA Build a Bucket Spiel ist ein Basketball-Spielerbau-Spiel, bei dem du einen eigenen Spieler erstellst, indem du Basketball-Legenden draftest und ihre Skills auswählst. HooperVault lässt dich deinen Spieler bauen und das Ergebnis in einer Saison mit 82 Spielen testen.",
  },
  {
    question: "Kann ich einen NBA-Style-Spieler erstellen?",
    answer:
      "Ja. HooperVault lässt dich einen eigenen NBA-Style-Basketballspieler erstellen, indem du in einem 13-Runden-Draft die Skills legendärer Spieler auswählst.",
  },
  {
    question: "Ist das NBA Build a Bucket Spiel kostenlos?",
    answer:
      "Ja. HooperVault ist kostenlos in deinem Browser. Du kannst deinen Basketball-Spieler bauen, legendäre Skills draften und eine komplette Saison-Simulation starten.",
  },
  {
    question: "Wie funktioniert der Basketball-Spieler-Builder?",
    answer:
      "Jede Runde zeigt dir ein Team aus Basketball-Legenden und eine neue Gruppe von Spielern. Wähle einen Spieler, klau einen Skill und baue deinen Hooper weiter, bis du alle 13 Skills vervollständigt hast.",
  },
  {
    question: "Wie viele Skills kann ich wählen?",
    answer:
      "Dein Hooper entsteht aus 13 Basketball-Skills, die Scoring, Playmaking, Defense, Rebounding, Athletik, Stärke und Auftritte in der Money-Time abdecken.",
  },
  {
    question: "Was passiert nach der Erstellung meines Spielers?",
    answer:
      "Dein eigener Basketball-Spieler geht in eine Saison-Simulation mit 82 Spielen. Du siehst Saisonbilanz, Stats, Playoff-Ergebnisse und das Endergebnis deines Hoopers.",
  },
  {
    question: "Was ist der beste Basketball-Spieler-Build?",
    answer:
      "Es gibt keinen einzigen besten Build. Die stärksten Hooper hängen von den verfügbaren Skills im Draft ab und davon, wie gut sie über eine komplette Saison zusammenarbeiten.",
  },
  {
    question: "Funktioniert es auf dem Handy?",
    answer:
      "Ja. HooperVault ist als Basketball-Spiel im Browser gebaut und läuft auf Desktop, Tablet und mobilen Geräten.",
  },
];

const howToSteps = [
  {
    name: "Ziehe ein Legenden-Team",
    text: "Jede Runde beginnt mit einem Team aus Basketball-Legenden und einer neuen Auswahl an Spielern.",
  },
  {
    name: "Wähle eine Legende",
    text: "Wähle den Spieler, dessen Spiel am besten zu dem Hooper passt, den du bauen willst.",
  },
  {
    name: "Klau einen Skill",
    text: "Nimm einen Basketball-Skill von deiner gewählten Legende und füge ihn deinem eigenen Spieler hinzu.",
  },
  {
    name: "Simuliere die Saison",
    text: "Vervollständige deine 13 Skill-Wahlen und schicke deinen Hooper in eine Saison mit 82 Spielen, um zu sehen, wie der Build performt.",
  },
];

const skills = [
  { abbr: "3PT", name: "Dreier", group: "Scoring" },
  { abbr: "MID", name: "Mitteldistanz", group: "Scoring" },
  { abbr: "FIN", name: "Finishing", group: "Scoring" },
  { abbr: "DNK", name: "Dunk", group: "Scoring" },
  { abbr: "HAN", name: "Ballhandling", group: "Playmaking" },
  { abbr: "PAS", name: "Passen", group: "Playmaking" },
  { abbr: "PDEF", name: "Perimeter-Defense", group: "Defense" },
  { abbr: "IDEF", name: "Interior-Defense", group: "Defense" },
  { abbr: "BLK", name: "Blocken", group: "Defense" },
  { abbr: "REB", name: "Rebound", group: "Rebounding" },
  { abbr: "ATH", name: "Athletik", group: "Physis" },
  { abbr: "STR", name: "Stärke", group: "Physis" },
  { abbr: "CLU", name: "Money-Time", group: "Mental" },
];

export default function BuildABucketNBAGameDePage() {
  return (
    <>
      {/* JSON-LD Schemas */}
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Startseite", href: "/de" },
          { name: "NBA Build a Bucket Spiel", href: "/de/build-a-bucket-nba-game" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          title: "NBA Build a Bucket Spiel — Erstelle deinen eigenen Basketball-Spieler | HooperVault",
          description:
            "Drafte Basketball-Legenden, klau individuelle Skills, baue deinen eigenen Spieler und teste ihn in einer kompletten Saison mit 82 Spielen.",
          url: "/de/build-a-bucket-nba-game",
        })}
      />
      <JsonLd data={buildFAQSchema(faqs)} />
      <JsonLd
        data={buildHowToSchema(
          "Baue einen Build a Bucket NBA-Spieler",
          "Drafte Basketball-Legenden, klau einen Skill nach dem anderen und baue deinen eigenen Hooper für eine Saison mit 82 Spielen.",
          howToSteps
        )}
      />

      {/* ==================== 01 HERO ==================== */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-20 pb-16 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-4">
              Kostenloses Basketball-Spiel im Browser
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              NBA Build a Bucket Spiel
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Drafte Basketball-Legenden, klau einen Skill nach dem anderen und baue deinen
              eigenen Hooper. Dann führe deine Kreation durch eine komplette Saison mit 82
              Spielen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button asChild href="/de/build/mode" variant="primary" size="xl">
                <span className="flex items-center gap-2">
                  Baue deinen Hooper <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
              <Button asChild href="#how-it-works" variant="outline" size="xl">
                <span className="flex items-center gap-2">
                  So funktioniert&apos;s <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {[
                { value: "13", label: "Skill-Wahlen" },
                { value: "30", label: "Legenden-Teams" },
                { value: "1", label: "Skill pro Runde" },
                { value: "82", label: "Saisonspiele" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]">
                    {stat.value}
                  </div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#A8A8B3] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 02 HOW IT WORKS ==================== */}
      <Section id="how-it-works">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              So funktioniert das NBA Build a Bucket Spiel
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
              Vier Schritte vom Legenden-Draft zur Saison-Simulation. Jede Wahl formt deinen
              eigenen Basketball-Spieler.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {howToSteps.map((step, i) => (
              <div
                key={step.name}
                className="glass-card rounded-xl p-6 hover:bg-white/5 transition-colors"
              >
                <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]/30 mb-3">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-2">
                  {step.name}
                </h3>
                <p className="text-[#A8A8B3] text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ==================== 03 WHAT IS A BUILD A BUCKET NBA GAME ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Was ist das NBA Build a Bucket Spiel?
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Das NBA Build a Bucket Spiel ist ein Basketball-Spiel, bei dem du deinen eigenen
                Spieler erstellst, indem du die Skills legendärer Spieler wählst. Statt einfach
                nur Regler zu verschieben, triffst du eine Reihe von Draft-Entscheidungen, die
                deinen eigenen Basketball-Spieler formen.
              </p>
              <p>
                In HooperVault draftest du Basketball-Legenden, klaust individuelle Skills,
                vervollständigst deinen 13-Runden-Build und testest deinen Spieler dann in einer
                kompletten Saison mit 82 Spielen. Jede Entscheidung im Draft beeinflusst die
                Leistung deines eigenen Spielers in entscheidenden Momenten.
              </p>
              <p>
                Das Konzept ist einfach: Jede Basketball-Legende am Draft-Board hat ein eigenes
                Spiel. Du wählst die Legende, deren Skills zu deiner Strategie passen, klauen
                einen Basketball-Skill und ziehst in die nächste Runde. Nach 13 Runden ist dein
                eigener NBA-Spieler bereit für die Saison.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 04 BUILD A BUCKET VS BUILD A PLAYER ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Build a Bucket vs. Build a Player
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Ein Build-a-Player-Spiel konzentriert sich meist darauf, einen eigenen Charakter
                aus einem großen Optionssatz zu erstellen. Ein Build-a-Bucket-Spiel fokussiert
                stärker auf Basketball-Identität und die Fähigkeit zu scoren.
              </p>
              <p>
                HooperVault kombiniert beide Ideen. Du baust einen eigenen Basketball-Spieler,
                indem du Legenden draftest und individuelle Skills klauen, und findest dann
                heraus, ob dein Build über eine komplette Saison wirklich performt.
              </p>
              <p>
                Der Unterschied zählt, weil dich ein Build-a-Bucket-Spiel zwingt, in
                Basketball-Strategie zu denken. Du wählst nicht einfach die am besten bewertete
                Statistik. Du wählst Skills, die zusammen eine Spieler-Identität ergeben — einen
                Scorer, einen spielmachenden Point Guard, einen Two-Way-Verteidiger oder einen
                vielseitigen, ausgewogenen Hooper.
              </p>
            </div>

            {/* Comparison Table */}
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              <div className="glass-card rounded-xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">
                  Build a Player
                </h3>
                <ul className="space-y-2 text-[#A8A8B3] text-sm">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Eigener Charakter aus einem großen Optionssatz</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Fokus auf Aussehen und Rollenwahl</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Stat-Verteilung per Regler</span>
                  </li>
                </ul>
              </div>
              <div className="glass-card rounded-xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">
                  Build a Bucket
                </h3>
                <ul className="space-y-2 text-[#A8A8B3] text-sm">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Basketball-Identität und Fokus aufs Scoren</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Strategische Draft-Entscheidungen unter legendären Spielern</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Getestet in einer 82-Spiele-Saison-Simulation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 05 NBA PLAYER BUILDER ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              NBA-Spielerersteller
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Du suchst einen NBA-Spielerersteller? HooperVault lässt dich einen NBA-Style-Spieler
                erstellen, ohne dutzende Regler manuell anzupassen. Drafte Basketball-Legenden,
                wähle die Skills, die zu deiner Strategie passen, und sieh zu, wie dein Hooper mit
                jeder Runde wächst.
              </p>
              <p>
                Jeder Basketball-Spieler-Builder bietet dir einen anderen Weg zu bauen. Manche
                nutzen Punkt-Kaufsysteme, andere vordefinierte Archetypen. HooperVault nutzt einen
                Skill-Draft, bei dem jede Wahl von einer echten Basketball-Legende stammt. Du baust
                nicht nur eine Statzeile — du entlehnst die Fähigkeiten der größten NBA-Stars, um
                einen eigenen Basketball-Spieler zu erschaffen, der ganz dir gehört.
              </p>
              <p>
                Der Basketball-Spieler-Builder unterstützt jeden Spielstil. Ob du einen
                Perimeter-Shooter, einen Korb-schützenden Big Man, einen passenden Point Guard oder
                einen slashenden Wing bauen willst — der Draft gibt dir die Werkzeuge dafür. Die
                Saison mit 82 Spielen testet dann, ob dein NBA-Style-Spieler wirklich hält, was der
                Build verspricht.
              </p>
            </div>

            <div className="mt-8 text-center">
              <Button asChild href="/de/build/mode" variant="primary" size="lg">
                <span className="flex items-center gap-2">
                  Jetzt deinen Spieler bauen <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 06 INTERACTIVE BUILDER PREVIEW ==================== */}
      <Section>
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              Interaktive Builder-Vorschau
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
              So läuft der Draft ab. In jeder Runde wählst du eine Legende und klauen einen
              Skill.
            </p>
          </div>

          {/* Draft Mockup */}
          <div className="max-w-2xl mx-auto glass-card rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#A8A8B3]">
                Baue deinen Hooper
              </span>
              <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F2CA50]">
                Runde 4 / 13
              </span>
            </div>

            <p className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">
              Wähle deine Legende
            </p>

            {/* Legend Cards */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {["Legende A", "Legende B", "Legende C"].map((name, i) => (
                <div
                  key={name}
                  className={`rounded-xl p-4 text-center border transition-colors ${
                    i === 1
                      ? "border-[#F2CA50]/50 bg-[#F2CA50]/10"
                      : "border-white/8 bg-white/5 hover:bg-white/8"
                  }`}
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-white/10 mb-2 flex items-center justify-center">
                    <span className="font-[family-name:var(--font-anton)] text-sm text-[#A8A8B3]">
                      {i === 1 ? "★" : "?"}
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs text-[#A8A8B3]">
                    {name}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-[family-name:var(--font-anton)] text-sm text-white uppercase tracking-wide mb-3">
              Wähle einen Skill
            </p>

            {/* Skill Options */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {["3PT", "MID", "FIN", "CLU"].map((skill, i) => (
                <div
                  key={skill}
                  className={`rounded-lg p-3 text-center border transition-colors ${
                    i === 0
                      ? "border-[#F2CA50]/50 bg-[#F2CA50]/10"
                      : "border-white/8 bg-white/5 hover:bg-white/8"
                  }`}
                >
                  <span className="font-[family-name:var(--font-anton)] text-sm text-white">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            <Button asChild href="/de/build/mode" variant="primary" size="lg" className="w-full">
              <span className="flex items-center justify-center gap-2">
                Weiter <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>

          <div className="text-center mt-8">
            <Button asChild href="/de/build/mode" variant="primary" size="xl">
              <span className="flex items-center gap-2">
                Jetzt deinen Spieler bauen <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </Container>
      </Section>

      {/* ==================== 07 13 BASKETBALL SKILLS ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
                Baue deinen eigenen Basketball-Spieler
              </h2>
              <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
                Jeder Hooper wird aus 13 Basketball-Skills geformt. Deine Wahlen bestimmen, welchen
                Spielertyp du erschaffst und wie er in der Saison-Simulation performt.
              </p>
            </div>

            {/* Skill Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
              {skills.map((skill) => (
                <div
                  key={skill.abbr}
                  className="glass-card rounded-xl p-4 text-center hover:bg-white/5 transition-colors"
                >
                  <div className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]">
                    {skill.abbr}
                  </div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-widest text-[#A8A8B3] mt-1">
                    {skill.name}
                  </div>
                </div>
              ))}
            </div>

            {/* Skill Groups */}
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  group: "Scoring",
                  skills: "3PT, MID, FIN, DNK",
                  desc: "Wie viele Punkte dein Spieler von überall auf dem Feld erzielen kann.",
                },
                {
                  group: "Playmaking",
                  skills: "HAN, PAS",
                  desc: "Qualität und Erstellung von Würfen. Besseres Playmaking bedeutet bessere Chancen in der Simulation.",
                },
                {
                  group: "Defense",
                  skills: "PDEF, IDEF, BLK",
                  desc: "Stops nach außen und innen sowie Korbprotection. Defense gewinnt knappe Spiele.",
                },
                {
                  group: "Rebounding",
                  skills: "REB",
                  desc: "Second-Chance-Punkte und defensive Rebounds. Kontrolliert das Tempo des Spiels.",
                },
                {
                  group: "Physis",
                  skills: "ATH, STR",
                  desc: "Speed, Explosivität und Kraft. Physik verstärkt alle anderen Skills.",
                },
                {
                  group: "Mental",
                  skills: "CLU",
                  desc: "Leistung in der Money-Time und unter Playoff-Druck.",
                },
              ].map((cat) => (
                <div key={cat.group} className="glass-card rounded-xl p-5">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-1">
                    {cat.group}
                  </h3>
                  <p className="text-xs text-white/60 font-[family-name:var(--font-space-grotesk)] mb-2">
                    {cat.skills}
                  </p>
                  <p className="text-sm text-[#A8A8B3] leading-relaxed">{cat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 08 BUILD A BETTER BASKETBALL PLAYER ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Baue einen besseren Basketball-Spieler
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Der am höchsten bewertete Skill ist nicht immer die beste Wahl. Ein großartiger
                Basketball-Spieler braucht mehr als einen Weg, ein Spiel zu beeinflussen.
              </p>
              <p>
                Du kannst einen Elite-Scorer, einen Two-Way-Verteidiger, einen kraftvollen Finisher
                oder einen vielseitigen, ausgewogenen Spieler bauen. Der echte Test kommt, wenn dein
                eigener Spieler in die Saison mit 82 Spielen eintritt.
              </p>
              <p>
                Der beste Basketball-Spieler-Build ist der, bei dem jeder Skill dieselbe Identität
                verstärkt. Ein Build mit 75 Overall und perfekter innerer Konsistenz schlägt einen
                85er Build mit widersprüchlichen Wahlen. Denk in Basketball-Strategie, nicht nur in
                einzelnen Attributswerten.
              </p>
            </div>

            {/* Build Strategy Cards */}
            <div className="grid gap-4 md:grid-cols-3 mt-8">
              {[
                {
                  title: "Elite-Scorer",
                  desc: "Maximiere 3PT, MID und FIN. Füge CLU für knappe Endspiele hinzu. Ideal, um offensiv zu dominieren.",
                },
                {
                  title: "Two-Way-Verteidiger",
                  desc: "Balance PDEF, IDEF und BLK mit genug Scoring, um auf dem Platz zu bleiben. Defense-Builds gewinnen Playoff-Serien.",
                },
                {
                  title: "Ausgewogener Allrounder",
                  desc: "Verteile deine Wahlen auf Scoring, Playmaking und Defense. Keine ausnutzbare Schwäche für Gegner.",
                },
              ].map((build) => (
                <div key={build.title} className="glass-card rounded-xl p-5">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">
                    {build.title}
                  </h3>
                  <p className="text-sm text-[#A8A8B3] leading-relaxed">{build.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 09 82-GAME SEASON ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Teste deinen Spieler über 82 Spiele
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Dein Build endet nicht mit dem Draft. Nach 13 Skill-Wahlen geht dein eigener
                Basketball-Spieler in eine komplette Saison mit 82 Spielen. Verfolge Siege,
                Niederlagen, Spieler-Stats, Ergebnisse und Playoff-Auftritte, um zu sehen, ob dein
                Build wirklich funktioniert.
              </p>
              <p>
                Der Basketball-Saison-Simulator bewertet jedes Attribut ganzheitlich. Ein Scorer,
                der seinen eigenen Wurf nicht kreieren kann, leidet gegen gute Defense. Ein
                Verteidiger, der nicht scoren kann, belastet seine Mitspieler zu stark. Die Saison
                mit 82 Spielen legt jede Stärke und jede Schwäche deines Builds offen.
              </p>
            </div>

            {/* Season Stats Visual */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                { value: "82", label: "Spiele", sub: "Komplette Saison" },
                { value: "58–24", label: "Bilanz", sub: "Bestes Team" },
                { value: "Playoffs", label: "4 Runden", sub: "Best of 7" },
                { value: "Champion", label: "Finale", sub: "Ring geholt" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-5 text-center">
                  <div className="font-[family-name:var(--font-anton)] text-2xl text-[#F2CA50]">
                    {stat.value}
                  </div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-white mt-1">
                    {stat.label}
                  </div>
                  <div className="text-[10px] text-[#A8A8B3] mt-1">{stat.sub}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button asChild href="/de/build/mode" variant="primary" size="lg">
                <span className="flex items-center gap-2">
                  Baue deinen Spieler <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 10 YOUR HOOPER RESULT ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Sieh, was aus deinem Hooper wird
            </h2>
            <p className="text-[#A8A8B3] leading-relaxed mb-8">
              Jeder Build erzeugt eine andere Spieler-Identität, Saisonbilanz und Legende.
            </p>

            {/* Result Card Mockup */}
            <div className="glass-card rounded-2xl p-6 md:p-8 max-w-md mx-auto">
              <div className="text-center mb-6">
                <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#A8A8B3] mb-1">
                  Dein Hooper
                </p>
                <div className="font-[family-name:var(--font-anton)] text-5xl text-[#F2CA50]">
                  OVR 82
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { abbr: "3PT", val: "97" },
                  { abbr: "MID", val: "91" },
                  { abbr: "FIN", val: "95" },
                  { abbr: "PDEF", val: "88" },
                  { abbr: "REB", val: "82" },
                  { abbr: "CLU", val: "96" },
                ].map((attr) => (
                  <div key={attr.abbr} className="text-center">
                    <div className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-widest text-[#A8A8B3]">
                      {attr.abbr}
                    </div>
                    <div className="font-[family-name:var(--font-anton)] text-lg text-white">
                      {attr.val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/8 pt-4 flex items-center justify-between">
                <div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-widest text-[#A8A8B3]">
                    Bilanz
                  </div>
                  <div className="font-[family-name:var(--font-anton)] text-xl text-white">
                    61–21
                  </div>
                </div>
                <div className="glass-card rounded-lg px-4 py-2">
                  <span className="font-[family-name:var(--font-anton)] text-sm text-[#F2CA50] uppercase">
                    Champion
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button asChild href="/de/hooper" variant="outline" size="lg">
                <span className="flex items-center gap-2">
                  Beispiel-Ergebnisse ansehen <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 11 FAQ ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-2 text-center">
              Fragen vor dem Anpfiff?
            </h2>
            <p className="text-[#A8A8B3] text-center mb-8">
              Alles, was du wissen musst, bevor du deinen eigenen Basketball-Spieler baust.
            </p>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group glass-card rounded-xl overflow-hidden"
                >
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

      {/* ==================== 12 FINAL CTA ==================== */}
      <Section>
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Bereit, deinen Hooper zu bauen?
            </h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              13 Skill-Wahlen. 30 Legenden-Teams. 82 Spiele. Eine Legenden-Karte.
            </p>
            <Button asChild href="/de/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                Baue deinen Hooper <ChevronRight className="h-5 w-5" />
              </span>
            </Button>

            {/* Internal Links */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">
                Mehr entdecken
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { href: "/de/basketball-player-builder", label: "Basketball-Spieler-Builder" },
                  { href: "/de/guides", label: "HooperVault Draft-Guide" },
                  { href: "/de/blog/build-a-bucket-nba-game", label: "Build a Bucket Strategie-Guide" },
                  { href: "/de/challenge", label: "Tägliche Challenge" },
                  { href: "/de/leaderboard", label: "Leaderboard" },
                  { href: "/de/blog/classic-vs-blind-vs-chaos", label: "Klassisch vs. Blind vs. Chaos" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
                  >
                    <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                      {link.label}
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
