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
  title: "Créez un Hooper à partir des légendes NBA",
  description:
    "Créez un Hooper à partir de légendaires joueurs NBA. Volez des compétences iconiques, créez votre joueur de basketball personnalisé et découvrez comment votre Hooper performe dans une simulation de saison complète.",
  keywords: [
    "build a hooper",
    "créateur de joueur de basketball",
    "créateur de joueur NBA",
    "joueur de basketball personnalisé",
    "créer un joueur de basketball",
    "simulateur de saison de basketball",
  ],
  alternates: {
    canonical: "/fr",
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
    title: "Créez un Hooper à partir des légendes NBA | HooperVault",
    description:
      "Volez des compétences légendaires. Créez votre joueur de basketball personnalisé. Simulez votre saison.",
    url: "/fr",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630, alt: "Créez un Hooper à partir de compétences légendaires NBA dans HooperVault" }],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hoopervault",
    title: "Créez un Hooper à partir des légendes NBA | HooperVault",
    description:
      "Volez des compétences légendaires. Créez votre joueur de basketball personnalisé. Simulez votre saison.",
    images: ["https://hoopervault.com/images/og-default.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <PageEvent event="homepage_view" data={{ lang: "fr" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "Accueil", href: "/fr" }])} />
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 hero-basketball-bg">
        <div className="stadium-glow" />
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 min-h-[600px]">
            <div className="flex-1 space-y-6 md:space-y-8 z-10 text-center md:text-left">
              <h1 className="font-[family-name:var(--font-anton)] text-5xl sm:text-6xl lg:text-7xl text-white uppercase leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#F2CA50] to-[#FF5E07]">
                Créez un Hooper à partir des légendes NBA
              </h1>
              <p className="font-[family-name:var(--font-hanken-grotesk)] text-lg md:text-xl text-[#A8A8B3] max-w-xl mx-auto md:mx-0 leading-relaxed">
                Draftez 13 compétences légendaires, créez votre superstar de basketball personnalisée et simulez une saison de 82 matchs. Gratuit, sans inscription.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <HeroCta href="/fr/build/mode" variant="secondary" cta="start_building" lang="fr">
                  Lancez votre draft — Gratuit <ChevronRight className="h-5 w-5" />
                </HeroCta>
                <HeroCta href="/fr/builds" variant="outline" cta="explore_builds" lang="fr">
                  Explorer les builds <Users className="h-5 w-5" />
                </HeroCta>
              </div>
              <TopHoopersToday lang="fr" />
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-4 text-sm text-[#A8A8B3]">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#F2CA50]" />
                  <span>Builds en 3 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#F2CA50]" />
                  <span>Simulation de 82 matchs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-[#F2CA50]" />
                  <span>Partagez vos résultats</span>
                </div>
              </div>
            </div>
            <div className="flex-1 flex justify-center z-10 w-full">
              <HeroPlayDemoDeferred lang="fr" />
            </div>
          </div>
        </Container>
      </section>
      <ChooseGameDeferred lang="fr" />

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Comment ça marche</h2>
            <p className="mt-4 text-[#A8A8B3]">Créez votre Hooper en trois étapes simples</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Choisissez vos légendes",
                desc: "Draftez des compétences inspirées des légendes du basketball sur 13 attributs.",
                icon: Users,
              },
              {
                step: "02",
                title: "Créez votre joueur",
                desc: "Choisissez un poste, équilibrez vos forces et découvrez votre archétype.",
                icon: Sparkles,
              },
              {
                step: "03",
                title: "Créez votre héritage",
                desc: "Simulez une saison de 82 matchs et décrochez le statut de MVP, Champion ou Hall of Fame.",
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
              <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Hoopers à l'honneur</h2>
              <p className="mt-2 text-[#A8A8B3]">Les builds les plus impressionnants de la communauté</p>
            </div>
            <Link href="/fr/leaderboard" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
              Voir le classement <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <FeaturedHoopersDeferred lang="fr" />
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <HomeChallengeDeferred lang="fr" />
        </Container>
      </Section>

      <Section className="relative overflow-hidden">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">Prêt à créer votre Hooper ?</h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              Des millions de combinaisons. Un seul héritage. Commencez votre parcours en moins de 3 minutes.
            </p>
            <Button asChild href="/fr/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                Commencez maintenant <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-8">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">En savoir plus</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-4 max-w-5xl mx-auto">
            <Link href="/fr/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/fr/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Créateur de joueur de basketball</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/fr/blog" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Blog stratégie de draft</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/fr/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Guide de jeu</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
