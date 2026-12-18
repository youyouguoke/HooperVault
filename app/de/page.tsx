import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { HeroPlayDemoDeferred } from "@/components/home/HeroPlayDemoDeferred";
import { TopHoopersToday } from "@/components/leaderboard/TopHoopersToday";
import { PageEvent } from "@/components/analytics/PageEvent";
import { HeroCta } from "@/components/analytics/HeroCta";
import { ChooseGameDeferred } from "@/components/home/ChooseGameDeferred";
import { FeaturedHoopersDeferred } from "@/components/leaderboard/FeaturedHoopersDeferred";
import { HomeChallengeDeferred } from "@/components/challenge/HomeChallengeDeferred";
import {
  Trophy,
  Users,
  TrendingUp,
  Sparkles,
  ChevronRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Baue einen Hooper aus NBA-Legenden",
  description:
    "Baue einen Hooper aus legendären NBA-Spielern. Klau legendäre Skills, erstelle deinen eigenen Basketball-Spieler und simuliere eine komplette Saison.",
  keywords: [
    "build a hooper",
    "Basketball-Spieler-Builder",
    "NBA-Spieler-Builder",
    "eigener Basketball-Spieler",
    "Basketball-Spieler erstellen",
    "Basketball-Saison-Simulator",
  ],
  alternates: {
    canonical: "/de",
    languages: {
      en: "/en",
      "zh-CN": "/zh-CN",
      fr: "/fr",
      de: "/de",
      es: "/es",
      "x-default": "/en",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Baue einen Hooper aus NBA-Legenden | HooperVault",
    description:
      "Klau legendäre Skills. Baue deinen eigenen Basketball-Spieler. Simuliere deine Saison.",
    url: "/de",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630, alt: "Baue einen Hooper aus legendären NBA-Skills in HooperVault" }],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hoopervault",
    title: "Baue einen Hooper aus NBA-Legenden | HooperVault",
    description:
      "Klau legendäre Skills. Baue deinen eigenen Basketball-Spieler. Simuliere deine Saison.",
    images: ["https://hoopervault.com/images/og-default.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <PageEvent event="homepage_view" data={{ lang: "de" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "Startseite", href: "/de" }])} />
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 hero-basketball-bg">
        <div className="stadium-glow" />
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 min-h-[600px]">
            <div className="flex-1 space-y-6 md:space-y-8 z-10 text-center md:text-left">
              <h1 className="font-[family-name:var(--font-anton)] text-5xl sm:text-6xl lg:text-7xl text-white uppercase leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#F2CA50] to-[#FF5E07]">
                Baue einen Hooper aus NBA-Legenden
              </h1>
              <p className="font-[family-name:var(--font-hanken-grotesk)] text-lg md:text-xl text-[#A8A8B3] max-w-xl mx-auto md:mx-0 leading-relaxed">
                Drafte 13 legendäre Skills, baue deinen eigenen Basketball-Superstar und simuliere eine Saison mit 82 Spielen. Kostenlos, keine Anmeldung.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <HeroCta href="/de/build/mode" variant="secondary" cta="start_building" lang="de">
                  Starte deinen Draft — Kostenlos <ChevronRight className="h-5 w-5" />
                </HeroCta>
                <HeroCta href="/de/builds" variant="outline" cta="explore_builds" lang="de">
                  Entdecke Builds <Users className="h-5 w-5" />
                </HeroCta>
              </div>
              <TopHoopersToday lang="de" />
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-4 text-sm text-[#A8A8B3]">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#F2CA50]" />
                  <span>Builds in 3 Minuten</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#F2CA50]" />
                  <span>82-Spiele-Simulation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-[#F2CA50]" />
                  <span>Teile deine Ergebnisse</span>
                </div>
              </div>
            </div>
            <div className="flex-1 flex justify-center z-10 w-full">
              <HeroPlayDemoDeferred lang="de" />
            </div>
          </div>
        </Container>
      </section>
      <ChooseGameDeferred lang="de" />

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">So funktioniert&apos;s</h2>
            <p className="mt-4 text-[#A8A8B3]">Erstelle deinen Hooper in drei einfachen Schritten</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Wähle deine Legenden",
                desc: "Drafte Skills, inspiriert von Basketball-Legenden, über 13 Attribute.",
                icon: Users,
              },
              {
                step: "02",
                title: "Baue deinen Spieler",
                desc: "Wähle eine Position, balanciere deine Stärken und entdecke deinen Archetyp.",
                icon: Sparkles,
              },
              {
                step: "03",
                title: "Baue dein Vermächtnis",
                desc: "Simuliere eine Saison mit 82 Spielen und erreiche den Status MVP, Champion oder Hall of Fame.",
                icon: Trophy,
              },
            ].map((item) => (
              <div key={item.step} className="glass-card rounded-xl p-8 text-center hover:bg-white/5 transition-colors">
                <div className="font-[family-name:var(--font-anton)] text-5xl text-[#F2CA50]/30 mb-4">{item.step}</div>
                <item.icon className="h-8 w-8 text-[#F2CA50] mx-auto mb-4" />
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-2">{item.title}</h3>
                <p className="text-[#A8A8B3] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="relative overflow-hidden">
        <Container>
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Hoopers im Rampenlicht</h2>
              <p className="mt-2 text-[#A8A8B3]">Die beeindruckendsten Builds der Community</p>
            </div>
            <Link href="/de/leaderboard" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
              Zum Leaderboard <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <FeaturedHoopersDeferred lang="de" />
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <HomeChallengeDeferred lang="de" />
        </Container>
      </Section>

      <Section className="relative overflow-hidden">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">Bereit, deinen Hooper zu bauen?</h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              Millionen von Kombinationen. Ein Vermächtnis. Starte deine Reise in unter 3 Minuten.
            </p>
            <Button asChild href="/de/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                Jetzt starten <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-8">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">Mehr erfahren</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-4 max-w-5xl mx-auto">
            <Link href="/de/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/de/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball-Spieler-Builder</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/de/blog" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Draft-Strategie-Blog</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/de/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Spiel-Guide</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/de/archetypes" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Archetypen</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
