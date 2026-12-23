import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { HomeBuilderTool } from "@/components/home/HomeBuilderTool";
import { HeroPlayDemoDeferred } from "@/components/home/HeroPlayDemoDeferred";
import { ChooseGameDeferred } from "@/components/home/ChooseGameDeferred";
import { TopHoopersToday } from "@/components/leaderboard/TopHoopersToday";
import { FeaturedHoopersDeferred } from "@/components/leaderboard/FeaturedHoopersDeferred";
import { HomeChallengeDeferred } from "@/components/challenge/HomeChallengeDeferred";
import { PageEvent } from "@/components/analytics/PageEvent";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";
import { HOME_CONTENT } from "@/data/home-content";
import { ChevronRight, Users, Sparkles, Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "HooperVault — Basketball Build Simulator | Build Your Dream Player",
  description:
    "HooperVault is a basketball build simulator. Combine legendary skills, build your dream player, simulate your career, and create a shareable legacy — free, no signup.",
  keywords: [
    "hoopervault",
    "basketball build simulator",
    "build your dream player",
    "basketball player builder",
    "NBA build game",
    "basketball season simulator",
  ],
  alternates: {
    canonical: "/en",
    languages: {
      en: "/en",
      "x-default": "/en",
    },
  },
};

export default function HomePage() {
  const c = HOME_CONTENT;
  return (
    <>
      <PageEvent event="homepage_view" data={{ lang: "en" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "Home", href: "/en" }])} />

      {/* 1. First screen: start building right here */}
      <section id="build" className="relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-24 hero-basketball-bg">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 text-center max-w-3xl mx-auto mb-10">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-[0.2em] text-[#F2CA50] font-bold mb-3">
              {c.hero.kicker}
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl sm:text-5xl lg:text-6xl text-white uppercase leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#F2CA50] to-[#FF5E07]">
              {c.hero.heading}
            </h1>
            <p className="mt-5 text-base md:text-lg text-[#A8A8B3] leading-relaxed">
              {c.hero.body}
            </p>
          </div>
          <div className="relative z-10">
            <HomeBuilderTool />
          </div>
          <div className="relative z-10 mt-10">
            <TopHoopersToday lang="en" />
          </div>
        </Container>
      </section>

      {/* 2. Three steps to a player */}
      <Section id="how-it-works" className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-12">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-[0.2em] text-[#F2CA50] font-bold mb-2">
              {c.steps.kicker}
            </p>
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              {c.steps.heading}
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">{c.steps.body}</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {c.steps.items.map((item, i) => {
              const Icon = [Users, Sparkles, Trophy][i];
              return (
                <div key={item.title} className="glass-card rounded-xl p-8 text-center hover:bg-white/5 transition-colors">
                  <div className="font-[family-name:var(--font-anton)] text-5xl text-[#F2CA50]/30 mb-4">
                    {`0${i + 1}`}
                  </div>
                  <Icon className="h-8 w-8 text-[#F2CA50] mx-auto mb-4" />
                  <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#A8A8B3] leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-12">
            <HeroPlayDemoDeferred lang="en" />
          </div>
        </Container>
      </Section>

      {/* 3. Example player: before and after */}
      <Section id="example" className="relative overflow-hidden">
        <Container>
          <div className="text-center mb-10">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-[0.2em] text-[#F2CA50] font-bold mb-2">
              {c.example.kicker}
            </p>
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              {c.example.heading}
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">{c.example.body}</p>
          </div>
          <div className="max-w-3xl mx-auto glass-card rounded-2xl p-6 md:p-8">
            <p className="text-center font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-6">
              {c.example.playerName}
            </p>
            <div className="grid gap-6 md:grid-cols-2 mb-6">
              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
                <p className="text-[10px] uppercase tracking-widest text-[#A8A8B3] mb-1">{c.example.beforeLabel}</p>
                <p className="text-sm text-[#A8A8B3]">{c.example.beforeSummary}</p>
              </div>
              <div className="rounded-xl border border-[#F2CA50]/30 bg-[#F2CA50]/5 p-4">
                <p className="text-[10px] uppercase tracking-widest text-[#F2CA50] mb-1">{c.example.afterLabel}</p>
                <p className="text-sm text-white">{c.example.afterSummary}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {c.example.stats.map((stat) => (
                <div key={stat.label} className="rounded-lg border border-white/8 bg-white/[0.02] p-3 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-[#A8A8B3] mb-1">{stat.label}</p>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-sm text-[#A8A8B3]">
                    {stat.before} <span className="text-white/30">→</span>{" "}
                    <span className="text-[#F2CA50] font-bold">{stat.after}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. Skills and archetypes */}
      <Section id="skills" className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-12">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-[0.2em] text-[#F2CA50] font-bold mb-2">
              {c.skills.kicker}
            </p>
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              {c.skills.heading}
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">{c.skills.body}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {c.skills.points.map((point) => (
              <div key={point.title} className="glass-card rounded-xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-2">
                  {point.title}
                </h3>
                <p className="text-sm text-[#A8A8B3] leading-relaxed">{point.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 5. Simulate the career, share the results */}
      <Section id="career" className="relative overflow-hidden">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-[0.2em] text-[#F2CA50] font-bold mb-2">
              {c.career.kicker}
            </p>
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              {c.career.heading}
            </h2>
            <p className="mt-4 text-[#A8A8B3] leading-relaxed">{c.career.body}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3 text-left">
              {c.career.bullets.map((bullet) => (
                <li key={bullet} className="glass-card rounded-xl p-4 text-sm text-[#A8A8B3]">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* 6. FAQ */}
      <Section id="faq" className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-10">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-[0.2em] text-[#F2CA50] font-bold mb-2">
              {c.faq.kicker}
            </p>
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              {c.faq.heading}
            </h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {c.faq.items.map((item) => (
              <div key={item.question} className="glass-card rounded-xl p-5">
                <h3 className="font-bold text-white mb-1.5">{item.question}</h3>
                <p className="text-sm text-[#A8A8B3] leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* 7. Back to the tool */}
      <Section id="closing" className="relative overflow-hidden">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              {c.closing.heading}
            </h2>
            <p className="text-lg text-[#A8A8B3] mb-8">{c.closing.body}</p>
            <Button asChild href="#build" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                {c.closing.cta} <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Preserved homepage blocks */}
      <ChooseGameDeferred lang="en" />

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
          <div className="text-center mb-8">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">Learn More</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-4 max-w-5xl mx-auto">
            <Link href="/en/build-a-hooper" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Hooper</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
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
