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
  title: "Crea un Hooper con leyendas de la NBA",
  description:
    "Crea un Hooper a partir de jugadores legendarios de la NBA. Roba skills legendarios, crea tu propio jugador de baloncesto y simula una temporada completa.",
  keywords: [
    "build a hooper",
    "creador de jugador de baloncesto",
    "creador de jugador NBA",
    "jugador de baloncesto personalizado",
    "crear un jugador de baloncesto",
    "simulador de temporada de baloncesto",
  ],
  alternates: {
    canonical: "/es",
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
    title: "Crea un Hooper con leyendas de la NBA | HooperVault",
    description:
      "Roba skills legendarios. Crea tu propio jugador de baloncesto. Simula tu temporada.",
    url: "/es",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630, alt: "Crea un Hooper con skills legendarios en HooperVault" }],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hoopervault",
    title: "Crea un Hooper con leyendas de la NBA | HooperVault",
    description:
      "Roba skills legendarios. Crea tu propio jugador de baloncesto. Simula tu temporada.",
    images: ["https://hoopervault.com/images/og-default.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <PageEvent event="homepage_view" data={{ lang: "es" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "Inicio", href: "/es" }])} />
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 hero-basketball-bg">
        <div className="stadium-glow" />
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 min-h-[600px]">
            <div className="flex-1 space-y-6 md:space-y-8 z-10 text-center md:text-left">
              <h1 className="font-[family-name:var(--font-anton)] text-5xl sm:text-6xl lg:text-7xl text-white uppercase leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#F2CA50] to-[#FF5E07]">
                Crea un Hooper con leyendas de la NBA
              </h1>
              <p className="font-[family-name:var(--font-hanken-grotesk)] text-lg md:text-xl text-[#A8A8B3] max-w-xl mx-auto md:mx-0 leading-relaxed">
                Draftea 13 skills legendarios, crea tu propio superstar del baloncesto y simula una temporada de 82 partidos. Gratis, sin registro.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <HeroCta href="/es/build/mode" variant="secondary" cta="start_building" lang="es">
                  Empieza tu Draft — Gratis <ChevronRight className="h-5 w-5" />
                </HeroCta>
                <HeroCta href="/es/builds" variant="outline" cta="explore_builds" lang="es">
                  Descubre Builds <Users className="h-5 w-5" />
                </HeroCta>
              </div>
              <TopHoopersToday lang="es" />
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-4 text-sm text-[#A8A8B3]">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#F2CA50]" />
                  <span>Builds en 3 minutos</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#F2CA50]" />
                  <span>Simulación de 82 partidos</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-[#F2CA50]" />
                  <span>Comparte tus resultados</span>
                </div>
              </div>
            </div>
            <div className="flex-1 flex justify-center z-10 w-full">
              <HeroPlayDemoDeferred lang="es" />
            </div>
          </div>
        </Container>
      </section>
      <ChooseGameDeferred lang="es" />

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Cómo funciona</h2>
            <p className="mt-4 text-[#A8A8B3]">Crea tu Hooper en tres sencillos pasos</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Elige tus leyendas",
                desc: "Draftea skills inspirados en leyendas del baloncesto en 13 atributos.",
                icon: Users,
              },
              {
                step: "02",
                title: "Crea tu jugador",
                desc: "Elige una posición, equilibra tus fortalezas y descubre tu arquetipo.",
                icon: Sparkles,
              },
              {
                step: "03",
                title: "Construye tu legado",
                desc: "Simula una temporada de 82 partidos y alcanza el estatus de MVP, Campeón o Hall of Fame.",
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
              <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Hoopers destacados</h2>
              <p className="mt-2 text-[#A8A8B3]">Los builds más impresionantes de la comunidad</p>
            </div>
            <Link href="/es/leaderboard" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
              Ver Leaderboard <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <FeaturedHoopersDeferred lang="es" />
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <HomeChallengeDeferred lang="es" />
        </Container>
      </Section>

      <Section className="relative overflow-hidden">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">¿Listo para crear tu Hooper?</h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              Millones de combinaciones. Un legado. Empieza tu viaje en menos de 3 minutos.
            </p>
            <Button asChild href="/es/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                Empieza ahora <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-8">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">Saber más</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-4 max-w-5xl mx-auto">
            <Link href="/es/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/es/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Creador de jugadores de baloncesto</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/es/blog" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Blog de estrategia de Draft</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/es/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Guías de juego</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
