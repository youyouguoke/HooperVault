import Link from "next/link";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";
import type { Metadata } from "next";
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
  title: "从 NBA 传奇打造你的 Hooper",
  description:
    "从 NBA 传奇球员打造你的 Hooper：偷师标志性技能，创建你的自定义篮球球员，并模拟完整赛季表现。",
  keywords: ["build a hooper", "篮球球员生成器", "NBA 球员生成器", "自定义篮球球员", "篮球赛季模拟器"],
  alternates: {
    canonical: "/zh-CN",
    languages: { en: "/en", "zh-CN": "/zh-CN", fr: "/fr", de: "/de", es: "/es", "x-default": "/en" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "HooperVault - 打造你的终极 Hooper",
    description: "融合传奇篮球技能，构建你的梦想球员，模拟职业生涯，并创造可分享的球员传奇。",
    url: "/zh-CN",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "zh_CN",
  },
};

export default function HomePage() {
  return (
    <>
      <PageEvent event="homepage_view" data={{ lang: "zh-CN" }} />
      <JsonLd data={buildBreadcrumbList([{ name: "首页", href: "/zh-CN" }])} />
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-32 hero-basketball-bg">
        <div className="stadium-glow" />
        <Container>
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 min-h-[600px]">
            <div className="flex-1 space-y-6 md:space-y-8 z-10 text-center md:text-left">
              <h1 className="font-[family-name:var(--font-anton)] text-5xl sm:text-6xl lg:text-7xl text-white uppercase leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#F2CA50] to-[#FF5E07]">
                从 NBA 传奇打造你的 Hooper
              </h1>
              <p className="font-[family-name:var(--font-hanken-grotesk)] text-lg md:text-xl text-[#A8A8B3] max-w-xl mx-auto md:mx-0 leading-relaxed">
                选秀 13 项传奇技能，打造你的自定义篮球巨星，模拟完整 82 场赛季。免费，无需注册。
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
                <HeroCta href="/zh-CN/build/mode" variant="secondary" cta="start_building" lang="zh-CN">
                  开始选秀 — 免费 <ChevronRight className="h-5 w-5" />
                </HeroCta>
                <HeroCta href="/zh-CN/builds" variant="outline" cta="explore_builds" lang="zh-CN">
                  浏览构建 <Users className="h-5 w-5" />
                </HeroCta>
              </div>
              <TopHoopersToday lang="zh-CN" />
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 pt-4 text-sm text-[#A8A8B3]">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#F2CA50]" />
                  <span>3 分钟构建</span>
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-[#F2CA50]" />
                  <span>82 场赛季模拟</span>
                </div>
                <div className="flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-[#F2CA50]" />
                  <span>分享结果</span>
                </div>
              </div>
            </div>
            <div className="flex-1 flex justify-center z-10 w-full">
              <HeroPlayDemoDeferred lang="zh-CN" />
            </div>
          </div>
        </Container>
      </section>
      <ChooseGameDeferred lang="zh-CN" />

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">如何运作</h2>
            <p className="mt-4 text-[#A8A8B3]">只需三个简单步骤创建你的 Hooper</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "选择传奇",
                desc: "在 13 个属性中抽取受篮球传奇启发的技能。",
                icon: Users,
              },
              {
                step: "02",
                title: "构建球员",
                desc: "选择位置，平衡优势，发现你的球风。",
                icon: Sparkles,
              },
              {
                step: "03",
                title: "创造传奇",
                desc: "模拟 82 场赛季，冲击 MVP、冠军或名人堂地位。",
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
              <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">精选 Hooper</h2>
              <p className="mt-2 text-[#A8A8B3]">社区中最令人印象深刻的构建</p>
            </div>
            <Link href="/zh-CN/leaderboard" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
              查看排行榜 <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <FeaturedHoopersDeferred lang="zh-CN" />
          <div className="mt-6 md:hidden">
            <Button asChild href="/zh-CN/leaderboard" variant="outline" fullWidth>
              <span>查看排行榜</span>
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <HomeChallengeDeferred lang="zh-CN" />
        </Container>
      </Section>

      <Section className="relative overflow-hidden">
        <Container>
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">准备好构建你的 Hooper 了吗？</h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              数百万种组合。一个传奇。3 分钟内开启你的旅程。
            </p>
            <Button asChild href="/zh-CN/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                立即开始构建 <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-8">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">了解更多</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-4 max-w-5xl mx-auto">
            <Link href="/zh-CN/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA 游戏</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/en/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">篮球球员构建器</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/zh-CN/blog" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">选秀策略博客</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
            <Link href="/zh-CN/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
              <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">游玩指南</span>
              <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
