import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList, buildItemListSchema } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Basketball Archetypen & Spielstile",
  description: "Alle NBA Archetypen in HooperVault: Splash-Legende, Floor General, Legendärer Slasher, Rim Protector, Two-Way-Superstar und Vielseitiger Flügelspieler — mit nachvollziehbaren Trade-offs und Presets für den Spieler-Builder.",
  alternates: {
    canonical: "/de/archetypes",
    languages: {
      en: "/en/archetypes",
      "zh-CN": "/zh-CN/archetypes",
      fr: "/fr/archetypes",
      de: "/de/archetypes", es: "/es/archetypes",
      "x-default": "/en/archetypes",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Basketball Archetypen & Spielstile",
    description: "Alle NBA Archetypen in HooperVault: Splash-Legende, Floor General, Legendärer Slasher, Rim Protector, Two-Way-Superstar und Vielseitiger Flügelspieler — mit nachvollziehbaren Trade-offs und Presets für den Spieler-Builder.",
    url: "/de/archetypes",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

const ICONS = {
  "two-way-superstar": "🛡️",
  "legendary-slasher": "⚔️",
  "floor-general": "⚡",
  "splash-legend": "🎯",
  "rim-protector": "🧱",
  "versatile-wing": "⭐",
};

const ARCHETYPE_SECTIONS = [
  {
    id: "two-way-superstar",
    heading: "Two-Way-Superstar: Was Zwei-Wege-Elite verlangt",
    intro: "Position Small Forward, dann Shooting und Perimeter-Verteidigung ausbalancieren und Finishing mit Speed nachlegen: ungefähr Shooting 84, Perimeter-Verteidigung 88, Speed 84 und Finishing 78 — genug, damit der Builder die Zwei-Wege-Identität bestätigt.",
    take: "Du bekommst einen Spieler, der in der Offense effizient scoren und in der Defense den besten Flügel der Gegner übernehmen kann — bei jeder Possession auf beiden Enden aktiv.",
    give: "Du gibst die absolute Spitze her: in keiner einzelnen Skill-Kategorie bist du der Beste, und der Ausgleich beider Enden verlangt die höchste Gesamtinvestition aller sechs Archetypen.",
  },
  {
    id: "legendary-slasher",
    heading: "Legendärer Slasher: Abschluss und Speed statt Wurf",
    intro: "Position Shooting Guard oder Small Forward; stapel Finishing, Dunk und Speed nach oben und nimm nur so viel Ballhandling mit, dass du deinen ersten Verteidiger selbst schlägst.",
    take: "Jeder Drive endet am Korb: Elite-Abschluss und Dunk-Power erzeugen selbst gegen gesetzte Verteidiger Punkte, und in der Transition wartet niemand auf dich.",
    give: "Der Wurf von außen bleibt die offene Flanke — Verteidiger sinken ein paar Schritte zurück und geben dir den Dreier frei, weil deine Picks für Shooting und Mid-Range gefehlt haben.",
  },
  {
    id: "floor-general",
    heading: "Floor General: Das ganze Team per Pass vergrößern",
    intro: "Position Point Guard; maximiere Passing und Ballhandling, ergänze Speed, um Defenses zu öffnen, und einen Clutch-Pick für die Entscheidungen in den letzten Minuten.",
    take: "Du machst jeden Teammate besser: Double-Teams kosten dich nicht den Ball, und ein sauberer Pass verwandelt jeden Schnitt des Flügels in einen High-Value-Abschluss.",
    give: "Dein eigenes Scoring-Volumen sinkt — der Build braucht Flügel und Bigs, die deine Pässe verwerten; ohne Finisher daneben bleiben viele Assists ohne Punkte auf dem Scoreboard.",
  },
  {
    id: "splash-legend",
    heading: "Splash-Legende: Reichweite ist Raum",
    intro: "Position Shooting Guard; drücke Shooting und Mid-Range an die Spitze, dann Speed und Clutch nachlegen, damit du am Ende des Viertels den Wurf für das Spiel selbst übernimmst.",
    take: "Reichweite ist Raum: Jeder Catch-and-Shoot-Dreier zieht seinen Verteidiger aus dem Paint und öffnet Laufwege für das ganze Team — Spacing, das man im Boxscore nicht sieht.",
    give: "Innenverteidigung und physische Duelle bleiben schwach — steck keine Picks in Block, Rebound oder Kraft; ein großer Post-Spieler jagt dich auf der anderen Seite des Courts.",
  },
  {
    id: "rim-protector",
    heading: "Rim Protector: Korb schützen, Rebounds holen",
    intro: "Position Center; lade Block, Innenverteidigung, Rebound und Kraft als Kern, und nimm Perimeter-Verteidigung nur als Ergänzung für den Switch auf schnellere Guards.",
    take: "Du kontrollierst den Paint: Jeder Drive endet an deiner Hand, dein Rebound beendet die gegnerische Possession, und deine Kraft hält den Low-Post ohne Hilfe.",
    give: "Speed und Perimeter-Scoring leiden — du lebst im Paint; im Pick-and-Roll auf der Flügelposition ist jeder Switch gegen dich ein Nachteil, den du mit Kraft nicht ausgleichen kannst.",
  },
  {
    id: "versatile-wing",
    heading: "Vielseitiger Flügelspieler: Was ein Profil ohne Schwächen verlangt",
    intro: "Position Small Forward; halte jede Attribute über 80, statt eine einzige auf 95 zu treiben — die breite Streuung ist die Strategie, nicht der Zufall.",
    take: "Du füllst jede Rolle: Guard-Wurf, Flügel-Verteidigung, Playmaking und Power am Korb — gegen jede Aufstellung des Gegners hast du eine tragfähige Antwort.",
    give: "Keine einzelne Elite-Skill: Im direkten Duell verlierst du auf dem Favoritenfeld des Spezialisten, und die Streuung über alle Attribute verlangt die höchste Gesamtbewertung aller Spielstile.",
  },
];

export default function ArchetypesIndexPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Startseite", href: "/de" }, { name: "Archetypen", href: "/de/archetypes" }])} />
      <JsonLd data={buildItemListSchema(ARCHETYPES.map(a => ({ name: a.nameDe, url: `/de/archetypes/${a.id}` })))} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-10">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Spielstile
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Archetypen
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              Entdecke die Identität, die dein Hooper werden kann.
            </p>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ARCHETYPES.map((archetype) => (
              <Link
                key={archetype.id}
                href={`/de/archetypes/${archetype.id}`}
                className="group glass-card rounded-2xl p-6 hover:bg-white/5 transition-all"
              >
                <div className="text-3xl mb-3">{ICONS[archetype.id as keyof typeof ICONS] || "🏀"}</div>
                <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors">
                  {archetype.nameDe}
                </h2>
                <p className="text-sm text-[#A8A8B3] mt-2 line-clamp-2">{archetype.descriptionDe}</p>
                <div className="mt-4 flex items-center gap-1 text-sm text-[#F2CA50]">
                  Archetyp ansehen <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>

          {/* Erweiterter Leitfaden: acht Abschnitte in fester Reihenfolge */}
          <div className="max-w-3xl mx-auto mt-16 space-y-12">
            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Zwei Richtungen: Angriff führt oder die Verteidigung trägt
              </h2>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">
                Jeder Basketball Spieler Archetyp entsteht aus einer einfachen Entscheidung: Soll dein Spieler das Spiel offensichtlich dominieren oder in der Verteidigung das Fundament stellen? Die drei Angriffs-Richtungen — Splash-Legende, Floor General und Legendärer Slasher — kaufen sich Punkte mit Wurf, Passspiel und Abschluss am Korb. Die defensiven Richtungen — Rim Protector und Two-Way-Superstar — kaufen sich Stops mit Block, Innenverteidigung und Rebound. Der Vielseitige Flügelspieler verzichtet auf jede einzelne Spitze, um überall über 80 zu bleiben.
              </p>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">
                Diese sechs NBA Archetypen decken alle Basketball Spielstile des Spielfelds ab — und jeder Basketball Archetyp ist ein Tauschgeschäft: Was du mit der einen Hand nimmst, gibst du mit der anderen wieder her. Ein Shooter mit maximaler Dreier-Reichweite hat keine Picks für die Innenverteidigung übrig; einem Center mit Elite-Block fehlt der Speed für die Transition. Die folgenden Abschnitte führen für jeden Archetyp auf, was du bekommst, was du dafür hergibst — und mit welchem Preset du ihn direkt im Spieler-Builder nachbaust.
              </p>
              <Link href="/de/build/preset" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Presets im Build-Tool ansehen</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>

            {ARCHETYPE_SECTIONS.map((s) => (
              <div key={s.id}>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                  {s.heading}
                </h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">{s.intro}</p>
                <div className="glass-card rounded-xl p-6">
                  <p className="text-[#A8A8B3] leading-relaxed mb-2">
                    <span className="text-[#F2CA50] font-semibold">Du bekommst:</span> {s.take}
                  </p>
                  <p className="text-[#A8A8B3] leading-relaxed mb-4">
                    <span className="text-[#FF5E07] font-semibold">Du gibst:</span> {s.give}
                  </p>
                  <Link href={`/de/build/mode?target=${s.id}`} className="group flex items-center justify-between rounded-xl border border-white/10 p-4 hover:bg-white/5 transition-all">
                    <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Preset ins Build-Tool laden</span>
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                  </Link>
                </div>
              </div>
            ))}

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Presets in den Spieler-Builder laden
              </h2>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">
                Wenn du die Trade-offs oben gegengeprüft hast, gehört der nächste Schritt in den Spieler-Builder: Über die Preset-Übersicht startest du den zu deinem Archetyp passenden Preset-Start mit Position und allen 13 Skills in einem Zug — Two-Way-Superstar über den Two-Way-Star-Build, Splash-Legende über den besten Shooter-Build, Floor General über den Floor-General-Build, Legendärer Slasher über den Slasher-Build, Rim Protector über den Rim-Protector-Build und Vielseitiger Flügelspieler über den Complete-Superstar-Build. Danach gilt der gleiche Ablauf wie immer: Attribute, Skills und Körper justieren, die Saison simulieren und aus dem Ergebnis einen teilbaren Spieler generieren.
              </p>
              <div className="space-y-3">
                <Link href="/de/build/preset" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Zum Preset-Start im Build-Tool</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/de/build/mode" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Direkt in den Spieler-Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
