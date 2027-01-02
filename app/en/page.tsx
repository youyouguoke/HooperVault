import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { HeroPlayDemoDeferred } from "@/components/home/HeroPlayDemoDeferred";
import { HomeBuilderTool } from "@/components/home/HomeBuilderTool";
import { TopHoopersToday } from "@/components/leaderboard/TopHoopersToday";
import { PageEvent } from "@/components/analytics/PageEvent";
import { HeroCta } from "@/components/analytics/HeroCta";
import { ChooseGameDeferred } from "@/components/home/ChooseGameDeferred";
import { FeaturedHoopersDeferred } from "@/components/leaderboard/FeaturedHoopersDeferred";
import { HomeChallengeDeferred } from "@/components/challenge/HomeChallengeDeferred";
import { EN_HOME_LANDING } from "@/data/en-home-landing";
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

function LandingSectionBlock({
  section,
  index,
}: {
  section: (typeof EN_HOME_LANDING.sections)[number];
  index: number;
}) {
  const tinted = index % 2 === 0;
  return (
    <Section className={tinted ? "border-t border-white/8 bg-[#111317]" : "relative overflow-hidden"}>
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-10">
          <p className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold mb-3">{section.kicker}</p>
          <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
            {section.heading}
          </h2>
          <p className="mt-4 text-[#A8A8B3] leading-relaxed">{section.body}</p>
        </div>

        {section.items && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {section.items.map((item) => (
              <div key={item.title} className="glass-card rounded-xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A8A8B3] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        )}

        {section.example && (
          <div className="max-w-3xl mx-auto glass-card rounded-xl p-6 md:p-8">
            <p className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide text-center mb-6">
              {section.example.playerName}
            </p>
            <div className="grid sm:grid-cols-2 gap-4 mb-6 text-sm">
              <div className="rounded-lg border border-white/8 bg-white/[0.03] p-4">
                <p className="text-[10px] uppercase tracking-widest text-[#A8A8B3] font-bold mb-1">{section.example.beforeLabel}</p>
                <p className="text-[#A8A8B3]">{section.example.beforeSummary}</p>
              </div>
              <div className="rounded-lg border border-[#F2CA50]/40 bg-[#F2CA50]/10 p-4">
                <p className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold mb-1">{section.example.afterLabel}</p>
                <p className="text-white">{section.example.afterSummary}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {section.example.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-[10px] uppercase tracking-widest text-[#A8A8B3] font-bold">{stat.label}</p>
                  <p className="font-[family-name:var(--font-anton)] text-lg text-[#A8A8B3]">
                    {stat.before} <span className="text-[#F2CA50]">→ {stat.after}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {section.faq && (
          <div className="max-w-3xl mx-auto space-y-4">
            {section.faq.map((item) => (
              <details key={item.question} className="glass-card rounded-xl p-5 group">
                <summary className="cursor-pointer list-none font-semibold text-white flex items-center justify-between gap-3">
                  {item.question}
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform" />
                </summary>
                <p className="mt-3 text-sm text-[#A8A8B3] leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
        )}

        {section.cta && section.ctaHref && (
          <div className="text-center mt-10">
            <Button asChild href={section.ctaHref} variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                {section.cta} <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        )}
      </Container>
    </Section>
  );
}

export default function HomePage() {
  const { hero, sections } = EN_HOME_LANDING;

  return (
    <>
      <PageEvent event="homepage_view" data={{ lang: "en" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "Home", href: "/en" }])} />
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-20 hero-basketball-bg">
        <div className="stadium-glow" />
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-8">
            <p className="text-[10px] uppercase tracking-widest text-[#F2CA50] font-bold mb-3">{hero.kicker}</p>
            <h1 className="font-[family-name:var(--font-anton)] text-5xl sm:text-6xl lg:text-7xl text-white uppercase leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#F2CA50] to-[#FF5E07]">
              {hero.heading}
            </h1>
            <p className="font-[family-name:var(--font-hanken-grotesk)] text-lg md:text-xl text-[#A8A8B3] max-w-2xl mx-auto leading-relaxed mt-5">
              {hero.body}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              <HeroCta href={hero.ctaHref} variant="secondary" cta="start_building" lang="en">
                {hero.cta} <ChevronRight className="h-5 w-5" />
              </HeroCta>
              <HeroCta href="/en/builds" variant="outline" cta="explore_builds" lang="en">
                Explore Builds <Users className="h-5 w-5" />
              </HeroCta>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              <span className="text-[10px] uppercase tracking-widest text-[#A8A8B3] font-bold mr-1">Load a preset:</span>
              {hero.presetCtas.map((preset) => (
                <Link
                  key={preset.slug}
                  href={`/en/build/preset/${preset.slug}`}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm font-semibold text-[#A8A8B3] hover:text-[#F2CA50] hover:border-[#F2CA50]/40 transition-colors"
                >
                  {preset.label}
                </Link>
              ))}
            </div>
          </div>

          <HomeBuilderTool />

          <div className="mt-10 flex flex-col items-center gap-4">
            <TopHoopersToday lang="en" />
            <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-sm text-[#A8A8B3]">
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
        </Container>
      </section>

      {sections.map((section, index) => (
        <LandingSectionBlock key={section.id} section={section} index={index} />
      ))}

      <Section className="relative overflow-hidden">
        <Container>
          <div className="flex justify-center">
            <HeroPlayDemoDeferred lang="en" />
          </div>
        </Container>
      </Section>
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
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">build a bucket nba game</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/build-a-bucket" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">build a bucket</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/buildabucket" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">buildabucket — make your own bucket game</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">build a nba player</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/build-a-player-nba" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">build a player nba — create your own player step by step</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/nba-draft-simulator" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">nba draft simulator</span>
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
            <Link href="/en/nba-team-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">nba team builder</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/hooper-lab" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">hooper lab — load a roster, tweak skills, re-run the season</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/random-nba-player-generator" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">random nba player generator</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
