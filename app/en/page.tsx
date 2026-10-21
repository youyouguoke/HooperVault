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
  title: "Build a Hooper From NBA Legends",
  description:
    "Build a Hooper from legendary NBA players. Steal iconic skills, create your custom basketball player, and see how your Hooper performs in a full-season simulation.",
  keywords: [
    "build a hooper",
    "basketball player builder",
    "NBA player builder",
    "custom basketball player",
    "build a basketball player",
    "basketball season simulator",
  ],
  alternates: {
    canonical: "/en",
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
    title: "Build a Hooper From NBA Legends | HooperVault",
    description:
      "Steal legendary skills. Build your custom basketball player. Simulate your season.",
    url: "/en",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630, alt: "Build a Hooper from legendary NBA skills in HooperVault" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@hoopervault",
    title: "Build a Hooper From NBA Legends | HooperVault",
    description:
      "Steal legendary skills. Build your custom basketball player. Simulate your season.",
    images: ["https://hoopervault.com/images/og-default.jpg"],
  },
};

export default function HomePage() {
  return (
    <>
      <PageEvent event="homepage_view" data={{ lang: "en" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "Home", href: "/en" }])} />
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32">
        <div className="stadium-glow" />
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 min-h-[600px]">
            <div className="flex-1 space-y-6 md:space-y-8 z-10 text-center md:text-left">
              <h1 className="font-[family-name:var(--font-anton)] text-5xl sm:text-6xl lg:text-7xl text-white uppercase leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#F2CA50] to-[#FF5E07]">
                Build a Hooper From NBA Legends
              </h1>
              <p className="font-[family-name:var(--font-hanken-grotesk)] text-lg md:text-xl text-[#A8A8B3] max-w-xl mx-auto md:mx-0 leading-relaxed">
                Draft 13 legendary skills, create your custom basketball superstar, and simulate an 82-game season. Free, no signup.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <HeroCta href="/en/build/mode" variant="secondary" cta="start_building" lang="en">
                  Start Your Draft — Free <ChevronRight className="h-5 w-5" />
                </HeroCta>
                <HeroCta href="/en/builds" variant="outline" cta="explore_builds" lang="en">
                  Explore Builds <Users className="h-5 w-5" />
                </HeroCta>
              </div>
              <TopHoopersToday lang="en" />
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-4 text-sm text-[#A8A8B3]">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#F2CA50]" />
                  <span>3-Minute Builds</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#F2CA50]" />
                  <span>82-Game Simulation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-[#F2CA50]" />
                  <span>Share Results</span>
                </div>
              </div>
            </div>
            <div className="flex-1 flex justify-center z-10 w-full">
              <HeroPlayDemoDeferred lang="en" />
            </div>
          </div>
        </Container>
      </section>
      <ChooseGameDeferred lang="en" />

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">How It Works</h2>
            <p className="mt-4 text-[#A8A8B3]">Create your Hooper in three simple steps</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Choose Legends",
                desc: "Draft skills inspired by basketball legends across 13 attributes.",
                icon: Users,
              },
              {
                step: "02",
                title: "Build Your Player",
                desc: "Pick a position, balance your strengths, and discover your archetype.",
                icon: Sparkles,
              },
              {
                step: "03",
                title: "Create Your Legacy",
                desc: "Simulate an 82-game season and earn MVP, Champion, or Hall of Fame status.",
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
              <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Featured Hoopers</h2>
              <p className="mt-2 text-[#A8A8B3]">The most impressive builds from the community</p>
            </div>
            <Link href="/en/leaderboard" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
              View Leaderboard <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <FeaturedHoopersDeferred lang="en" />
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <HomeChallengeDeferred lang="en" />
        </Container>
      </Section>

      <Section className="relative overflow-hidden">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">Ready to Build Your Hooper?</h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              Millions of combinations. One legacy. Start your journey in under 3 minutes.
            </p>
            <Button asChild href="/en/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                Start Building Now <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-8">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">Learn More</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-4 max-w-5xl mx-auto">
            <Link href="/en/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/blog" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Draft Strategy Blog</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">How to Play Guide</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
