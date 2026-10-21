import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildHowToSchema } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Vault-Playbook — So baust du einen Hooper",
  description: "Lerne, wie du legendäre Skills draftest, deinen Traum-Basketballspieler erstellst, eine Saison mit 82 Spielen simulierst und dein Vermächtnis teilst. Der komplette Einsteiger-Guide für HooperVault.",
  keywords: ["hoopervault", "basketball spieler erstellen", "nba build spiel", "basketball saison simulator"],
  alternates: {
    canonical: "/de/guides",
    languages: { en: "/en/guides", "zh-CN": "/zh-CN/guides", fr: "/fr/guides", de: "/de/guides", es: "/es/guides", "x-default": "/en/guides" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Guides",
    description: "Lerne, wie du legendäre Skills draftest, deinen Traum-Basketballspieler erstellst, eine Saison mit 82 Spielen simulierst und dein Vermächtnis teilst.",
    url: "/de/guides",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
};

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Startseite", href: "/de" }, { name: "Guides", href: "/de/guides" }])} />
      <JsonLd data={buildHowToSchema(
        "Wie du deinen Hooper in HooperVault baust",
        "Erstelle den Basketballspieler deiner Träume in 5 einfachen Schritten: Drafte Skills, wähle einen Modus, lies deinen Archetyp, simuliere die Saison und teile dein Vermächtnis.",
        [
          { name: "Wähle die Legenden", text: "Drafte 13 legendäre Skills, inspiriert von den größten Basketballspielern aller Zeiten, verteilt auf Wurf, Fertigung, Playmaking, Verteidigung und mentale Attribute." },
          { name: "Wähle einen Modus", text: "Wähle den klassischen Modus mit voller Sichtbarkeit aller Werte oder den Blind-Modus, in dem du nur auf dein Bauchgefühl draftest. Beide Modi schalten dieselben Archetypen frei." },
          { name: "Lies den Archetyp", text: "Nach 13 Picks erhältst du deine Archetyp-Identität wie Two-Way-Superstar, Splash-Legende oder Floor General. Sie bestimmt deine Badges." },
          { name: "Simuliere die Saison", text: "Spiele einen Kalender mit 82 Spielen gegen generierte Gegner. Gewinne Spiele, baue Siegesserien auf und durchlaufe vier Playoff-Runden zur Meisterschaft." },
          { name: "Teile dein Vermächtnis", text: "Erhalte eine permanente Ergebnisseite mit deiner kompletten Vermächtnis-Karte: Attribute, Saisonstatistiken, Playoff-Lauf, Auszeichnungen und Geschichte. Teile oder lade sie herunter." },
        ]
      )} />
      <JsonLd data={buildFAQSchema([
        { question: "Was ist HooperVault?", answer: "HooperVault ist ein kostenloser Basketball-Build-Simulator, in dem du legendäre Skills draftest, die von den größten NBA-Spielern inspiriert sind, einen eigenen Spieler erstellst, eine Saison mit 82 Spielen simulierst und deine einzigartige Vermächtnis-Karte teilst." },
        { question: "Ist HooperVault ein Basketball-Spieler-Ersteller?", answer: "Ja. HooperVault ist ein browserbasierter Basketball-Spieler-Ersteller, in dem du 13 legendäre Skills draftest, einen Archetyp wählst und deinen Build über eine komplette simulierte Saison mit 82 Spielen testest. Kein Download, keine Registrierung nötig." },
        { question: "Wie viele Skills muss ich draften?", answer: "Du draftest 13 Skills, verteilt auf fünf Kategorien: Wurf, Fertigung, Playmaking, Verteidigung und Mental. Jeder Skill fügt bestimmten Attributen Punkte hinzu und formt deinen Archetyp." },
        { question: "Wie funktioniert der HooperVault-Draft?", answer: "Der Draft hat 13 Runden. In jeder Runde wählst du einen legendären Skill aus einem Pool großer Basketballspieler. Deine Auswahl bestimmt deine Attributswerte, deinen Archetyp und den Zugang zu Badges. Du kannst im klassischen, blinden oder Chaos-Modus spielen." },
        { question: "Was ist der Unterschied zwischen dem klassischen und dem Blind-Modus?", answer: "Der klassische Modus zeigt alle Attributswerte während des Drafts, sodass du strategisch optimieren kannst. Der Blind-Modus verbirgt die Werte, sodass du nur anhand der Skill-Namen und deines Basketballwissens draftest." },
        { question: "Welcher Draft-Modus ist der beste für Anfänger?", answer: "Der klassische Modus ist der beste für Anfänger, da er alle Attributswerte anzeigt. Du kannst lernen, wie Skills die Punkte verteilen, indem du beobachtest, wie sich die Zahlen während des Drafts verändern." },
        { question: "Was ist ein Archetyp?", answer: "Ein Archetyp ist die Identität deines Builds, bestimmt durch deine 13 Skill-Auswahlen. Beispiele sind Splash-Legende (Elite-Shooter), Floor General (Spielmacher) und Rim Protector (defensiver Anker). Jeder Archetyp schaltet bestimmte Badges frei." },
        { question: "Welche Archetypen gibt es in HooperVault?", answer: "HooperVault hat 6 Archetypen: Splash-Legende (Shooter), Floor General (Spielmacher), Two-Way-Superstar (ausgewogen), Legendärer Slasher (Fertigung), Rim Protector (Verteidiger) und Vielseitiger Flügelspieler (komplett). Dein Archetyp wird durch deine Skill-Auswahl bestimmt." },
        { question: "Kann ich meinen Build teilen?", answer: "Ja! Jeder Build erhält eine permanente, teilbare Ergebnisseite mit deiner kompletten Vermächtnis-Karte: Attribute, Saisonstatistiken, Playoff-Ergebnisse, Auszeichnungen und Geschichte. Du kannst auch ein Kartenbild für soziale Medien herunterladen." },
        { question: "Ist HooperVault kostenlos?", answer: "Ja, HooperVault ist komplett kostenlos. Keine Registrierung nötig, keine Pay-to-Win-Mechaniken. Draften, bauen, simulieren und teilen." },
        { question: "Ist das ein offizielles NBA-Spiel?", answer: "Nein. HooperVault ist ein unabhängiges Fan-Projekt und steht in keiner Verbindung zu oder wird unterstützt von der NBA, der NBPA, 2K oder einer anderen Basketball-Organisation. Spielernamen und Skill-Referenzen werden nur zu Unterhaltungs- und Informationszwecken verwendet." },
      ])} />
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-[position:30%_70%] opacity-40"
          style={{ backgroundImage: "url('/images/guides-bg.jpg')" }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111317]/40 via-[#111317]/60 to-[#111317]" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Lerne das Vault kennen</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">Guides</h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">Alles, was du wissen musst, um schlauer zu draften, stärker zu bauen und eine legendäre Saison zu simulieren.</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto grid gap-10">
            <GuideItem number="01" title="So funktioniert der Draft" body="Du hast 13 Auswahlen. Jede Auswahl ist ein legendärer Skill, der einem bestimmten Attribut Punkte hinzufügt. Die Reihenfolge und Kombination der Skills bestimmt die Endwerte, den Archetyp und die Geschichte deines Hoopers." />
            <GuideItem number="02" title="Wähle einen Modus" body="Der klassische Modus bietet einen ausgewogenen Draft mit voller Sichtbarkeit. Der Blind-Modus verbirgt die Werte und zwingt dich, auf Namen und Instinkt zu vertrauen. Beide Modi schalten dieselben Archetypen frei — die Herausforderung ist der Weg dorthin." />
            <GuideItem number="03" title="Lies den Archetyp" body="Nach 13 Picks erhältst du einen Archetyp wie Two-Way-Superstar, Splash-Legende oder Floor General. Das ist die Identität deines Builds und bestimmt die Badges, die du freischalten kannst." />
            <GuideItem number="04" title="Simuliere die Saison" body="Ein Kalender mit 82 Spielen testet deinen Build gegen generierte Gegner. Siege, Rivalitätsduelle und Siegesserien speisen die Legende deines Hoopers. Erreiche die Playoffs und durchlaufe vier Runden, um die Meisterschaft zu holen." />
            <GuideItem number="05" title="Teile dein Vermächtnis" body="Jeder Build erhält eine permanente Ergebnisseite mit deiner kompletten Vermächtnis-Karte — Attribute, Saisonstatistiken, Playoff-Lauf, Auszeichnungen und Geschichte. Teile den Link oder lade ein Kartenbild herunter, um es überall zu posten." />
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6 text-center">Mehr entdecken</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <ExploreCard href="/de/builds" title="Build-Guides" body="20 optimierte Builds mit Skills und Attributszielen." />
              <ExploreCard href="/de/archetypes" title="Archetypen" body="Entdecke jeden Spielstil, den dein Hooper werden kann." />
              <ExploreCard href="/de/legends" title="Legendäre Skills" body="Stöbere durch legendäre Skills nach Kategorie und Inspiration." />
              <ExploreCard href="/de/basketball-player-builder" title="Basketball-Spieler-Ersteller" body="Erstelle deinen eigenen Spieler mit dem kostenlosen browserbasierten Ersteller." />
              <ExploreCard href="/de/blog" title="Strategie-Blog" body="Draft-Strategie-Guides, Build-Analysen und Saison-Tipps." />
              <ExploreCard href="/de/blog/build-a-bucket-nba-game" title="Build a Bucket" body="Wie man einen Scorer draftet, der 82 Spiele durchhält." />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function ExploreCard({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link href={href} className="group glass-card rounded-2xl p-6 hover:bg-white/5 transition-all block">
      <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-2">{title}</h3>
      <p className="text-sm text-[#A8A8B3] mb-4">{body}</p>
      <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50]">Ansehen <ChevronRight className="h-4 w-4" /></span>
    </Link>
  );
}

function GuideItem({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <div className="glass-card rounded-xl p-6 md:p-8">
      <div className="flex items-start gap-5">
        <span className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]">{number}</span>
        <div>
          <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-2">{title}</h2>
          <p className="text-[#A8A8B3] leading-relaxed">{body}</p>
        </div>
      </div>
    </div>
  );
}
