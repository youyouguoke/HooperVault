import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "How to Get a 99 Overall Hooper — Full Attribute Breakdown",
  description: "Learn how Overall is calculated from total skill bonus and which strategies produce the highest ratings in HooperVault.",
  keywords: ["99 overall hooper", "max overall basketball player", "best build hoopervault", "highest rated build", "99 overall build", "basketball player builder max rating"],
  alternates: {
    canonical: "/en/blog/how-to-get-99-overall",
    languages: { en: "/en/blog/how-to-get-99-overall", fr: "/fr/blog/how-to-get-99-overall", de: "/de/blog/how-to-get-99-overall", es: "/es/blog/how-to-get-99-overall", "x-default": "/en/blog/how-to-get-99-overall" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "How to Get a 99 Overall Hooper — Full Attribute Breakdown",
    description: "The path to 99 Overall is not about picking the highest-rated skills. Learn how the attribute system distributes points across 13 picks.",
    url: "/en/blog/how-to-get-99-overall",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
};

const faqs = [
  { question: "How do I get a 99 Overall in HooperVault?", answer: "Getting 99 Overall requires a total skill bonus of 156 or higher — that means averaging 12+ bonus per skill across all 13 picks. Legendary skills carry the highest bonuses (10-16), so prioritizing them is key. It is possible but demands deliberate cherry-picking of the best legendary skills every round." },
  { question: "What is the highest Overall you can get in HooperVault?", answer: "The theoretical maximum is 99 Overall (total bonus of 156). Random builds typically land around 70 Overall. Cherry-picked epic builds reach ~82, and focused legendary builds can hit 90+. Reaching 99 requires averaging 12+ bonus per skill across all 13 rounds." },
  { question: "Is 99 Overall the best build?", answer: "Not necessarily. A 75 Overall build with perfect internal consistency — every skill reinforcing the same play style — can outperform an 85 Overall build with scattered attributes. The season simulation rewards consistency over raw numbers." },
  { question: "What attributes matter most for a high Overall?", answer: "Overall is calculated from the total bonus of all stolen skills: total bonus ÷ 156 × 99. All 13 attributes are weighted equally — there are no hidden weights. A +16 legendary skill contributes the same to Overall regardless of which attribute it boosts. Focus on picking the highest-bonus skills available." },
  { question: "Can I get 99 Overall in Blind mode?", answer: "It is harder in Blind mode because you cannot see skill bonuses as you draft. Classic mode lets you see each skill bonus and pick the highest ones. Most 85+ Overall builds are created in Classic mode." },
];

export default function HowToGet99OverallPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Home", href: "/en" },
        { name: "Blog", href: "/en/blog" },
        { name: "How to Get 99 Overall", href: "/en/blog/how-to-get-99-overall" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "How to Get a 99 Overall Hooper — Full Attribute Breakdown",
        description: "The path to 99 Overall is not about picking the highest-rated skills. Learn how the attribute system distributes points across 13 picks.",
        url: "/en/blog/how-to-get-99-overall",
      })} />
      <JsonLd data={buildFAQSchema(faqs)} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Link href="/en/blog" className="text-xs uppercase tracking-wider text-[#F2CA50] font-bold font-[family-name:var(--font-space-grotesk)] hover:text-[#F2CA50]/80 transition-colors">Blog</Link>
              <span className="text-[#A8A8B3]">·</span>
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Numbers Guide</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              How to Get a 99 Overall Hooper
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              The path to 99 Overall is about picking the highest-bonus skills across 13 rounds. Legendary skills carry the biggest bonuses.
            </p>
          </div>
        </Container>
      </Section>

      {/* Article */}
      <Section>
        <Container>
          <article className="max-w-3xl mx-auto">
            <div className="prose-invert space-y-8">
              <div>
                <p className="text-[#A8A8B3] text-lg leading-relaxed">
                  Everyone wants a 99 Overall Hooper. The gold badge on the player card. The highest number on the leaderboard. But most players who chase 99 Overall make a critical mistake: they pick the highest-rated individual skills without thinking about how those skills interact with each other.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  This guide explains how the Overall calculation works, which attribute combinations produce the highest ratings, and why a lower Overall with better consistency often wins more games.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">How Overall Is Calculated</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Your Overall rating is based on the total bonus from all 13 stolen skills. Each skill adds a fixed bonus to one attribute — rare skills give +6-7, epic skills give +8-10, and legendary skills give +10-16. All attributes are weighted equally. The formula is simple:
                </p>
                <div className="glass-card rounded-xl p-5 mt-6 text-center">
                  <div className="text-sm text-[#A8A8B3] mb-2">OVR = Total Bonus ÷ 156 × 99</div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div><div className="text-lg font-bold text-white">+6-7</div><div className="text-xs text-[#A8A8B3]">Rare</div></div>
                    <div><div className="text-lg font-bold text-[#6CB9FF]">+8-10</div><div className="text-xs text-[#A8A8B3]">Epic</div></div>
                    <div><div className="text-lg font-bold text-[#F2CA50]">+10-16</div><div className="text-xs text-[#A8A8B3]">Legendary</div></div>
                  </div>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed mt-6">
                  This means every skill pick contributes to Overall equally, regardless of which attribute it boosts. A +16 legendary skill on Block contributes just as much as a +16 legendary skill on 3PT. The key is picking the highest-bonus skills available each round.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">How to Maximize Your Overall</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Since Overall depends only on total bonus, the strategy is straightforward: pick the highest-bonus skills every round. Here is how:
                </p>
                <div className="space-y-4">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Step 1: Prioritize Legendary Skills</h3>
                    <p className="text-sm text-[#A8A8B3]">Legendary skills carry the highest bonuses (10-16). Always pick the legendary option when available. A single +16 legendary skill contributes 10 OVR points.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Step 2: Compare Bonus Values</h3>
                    <p className="text-sm text-[#A8A8B3]">When choosing between skills, always pick the one with the higher bonus. A +10 epic skill on any attribute is worth more than a +6 rare skill — it does not matter which attribute gets boosted for Overall purposes.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Step 3: Consistency Still Matters</h3>
                    <p className="text-sm text-[#A8A8B3]">While Overall drives the number, the season simulation rewards builds where skills reinforce a coherent playstyle. A focused 80 OVR build can outperform a scattered 85 OVR build in the 82-game season.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Recommended Builds for Maximum Overall</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-6">
                  These builds balance Overall rating with internal consistency for strong season simulation performance:
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <Link href="/en/builds/complete-superstar-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Complete Superstar Build</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Two-Way Superstar · 85+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">The highest Overall build. Balances all attribute groups for maximum rating. Best for players who want the gold badge.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">View Build <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                  <Link href="/en/builds/two-way-star-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Two-Way Star Build</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Two-Way Superstar · 80+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">High Overall with strong defensive contribution. Wins more games than pure offensive builds in the season simulation.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">View Build <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                </div>
              </div>

              {/* Expanded: six ordered sections for the 99 overall guide */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">What 99 Overall Is: How Overall and Attribute Points Relate</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Overall is not a separate stat you can raise directly. It is a derived number: every one of your 13 skill picks adds a bonus to one attribute, and the sum of those bonuses sets your Overall through the formula above. A 99 overall build is therefore simply a build where every pick landed on a top-tier bonus — averaging 12+ bonus per attribute across all 13 picks.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  This is why searching for how to get 99 overall nba 2k style builds does not translate directly: in HooperVault there are no cap breakers or grindable badges. The number comes entirely from your draft decisions, which means you can plan the whole thing on paper before you ever open the tool.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">A Worked Example: One 99 Overall Point Guard Attribute Distribution</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Here is a concrete attribute allocation you can copy. Position: PG. The goal is to take a legendary-tier bonus on every single attribute so the total reaches the 156 needed for 99.
                </p>
                <div className="glass-card rounded-xl p-5">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Passing</span><span className="text-white font-bold">+16</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Ball Handle</span><span className="text-white font-bold">+16</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Speed</span><span className="text-white font-bold">+15</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">3PT</span><span className="text-white font-bold">+14</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Mid-Range</span><span className="text-white font-bold">+14</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Clutch</span><span className="text-white font-bold">+14</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Finishing</span><span className="text-white font-bold">+12</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Perimeter D</span><span className="text-white font-bold">+12</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Steal/Defense IQ</span><span className="text-white font-bold">+12</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Rebound</span><span className="text-white font-bold">+11</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Strength</span><span className="text-white font-bold">+10</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Interior D</span><span className="text-white font-bold">+10</span></div>
                    <div className="flex justify-between"><span className="text-[#A8A8B3]">Block</span><span className="text-white font-bold">+10</span></div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/8 text-sm text-[#A8A8B3]">
                    Total bonus: <span className="text-[#F2CA50] font-bold">156</span> → Overall: <span className="text-[#F2CA50] font-bold">99</span>
                  </div>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Notice the shape: the heaviest bonuses sit on passing, handle, speed and shooting, so the build still plays like a real point guard in the season simulation. A true 99 overall build is not 13 random legendary picks — it is 13 elite picks that also reinforce one identity.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Build This Player in 5 Steps with the Player Builder</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Stop reading and start building. Here is the exact path from this page to a finished, shareable player:
                </p>
                <div className="space-y-4">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Step 1: Open the builder and pick PG</h3>
                    <p className="text-sm text-[#A8A8B3]">Go to the <Link href="/en/basketball-player-builder" className="text-[#F2CA50] underline underline-offset-2 hover:text-[#F2CA50]/80 transition-colors">basketball player builder</Link>, choose an archetype direction, and select point guard so the position modifiers match the example above.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Step 2: Allocate attribute points in the example order</h3>
                    <p className="text-sm text-[#A8A8B3]">Draft passing, ball handle and speed first, then the three shooting/clutch picks, then fill defense and physicals. Taking elite bonuses early keeps your total on pace for 156.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Step 3: Check your Overall as you go</h3>
                    <p className="text-sm text-[#A8A8B3]">After each pick, glance at the running Overall. If it dips below the pace you need, your last pick was too cheap — undo it and take the higher-bonus option instead.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Step 4: Confirm the archetype</h3>
                    <p className="text-sm text-[#A8A8B3]">With this allocation the archetype should land on Floor General. If it flips to Splash Legend, shift one shooting pick toward passing or handle and re-check.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Step 5: Generate your shareable player card</h3>
                    <p className="text-sm text-[#A8A8B3]">Lock in the build and generate the player card. You get a shareable result with your final attributes — post it, compare it with friends, or refine it and go again.</p>
                  </div>
                </div>
                <div className="mt-6">
                  <Button asChild href="/en/basketball-player-builder" variant="primary" size="lg">
                    <span className="flex items-center justify-center gap-2">Open the Player Builder <ChevronRight className="h-5 w-5" /></span>
                  </Button>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">What to Trade Off When Attribute Points Run Short</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Most drafts will not offer a legendary option every round, so at some point you will be a few points short of 99. When that happens, sacrifice in this order:
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#A8A8B3]">
                  <li className="flex items-start gap-2"><span className="text-[#F2CA50]">1.</span><span><strong className="text-white">Interior skills on a guard.</strong> Block and interior defense barely show up in a point guard&rsquo;s stat line — take the cheap pick there first.</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#F2CA50]">2.</span><span><strong className="text-white">Strength.</strong> Useful but rarely decisive for perimeter players; a mid-tier pick is enough.</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#F2CA50]">3.</span><span><strong className="text-white">Off-identity scoring.</strong> If you are a passer, dunk points are wasted points. Keep the elite bonuses on your identity attributes.</span></li>
                </ul>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Never trade down your top two identity attributes — a 95 Overall Floor General that actually plays like a Floor General beats a 99 Overall build that does everything adequately and nothing well.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">FAQ: Building Toward 99</h2>
                <div className="space-y-4">
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      Is the example allocation the only way to reach 99 Overall?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5"><p className="text-[#A8A8B3] text-sm leading-relaxed">No. Any allocation that totals 156 bonus reaches 99. The example is built around a point guard identity, but the same total works at any position — just shift which attributes carry the heaviest bonuses.</p></div>
                  </details>
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      Should I chase 99 Overall on my first build?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5"><p className="text-[#A8A8B3] text-sm leading-relaxed">Not necessarily. A first build that lands in the 80s with a coherent identity usually wins more simulated games than a scattered 90s build. Use 99 as a long-term target, not a first-draft requirement.</p></div>
                  </details>
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      Can I use the player builder to test the example before committing?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5"><p className="text-[#A8A8B3] text-sm leading-relaxed">Yes. The builder is free and requires no sign-up. Draft the example allocation, check the Overall, adjust a pick or two, and regenerate the shareable card as many times as you like.</p></div>
                  </details>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 md:p-8 text-center border border-[#F2CA50]/20">
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Build Your 99 Overall Player Now</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-6">
                  You have the formula, a copyable attribute allocation, and the five steps. The only thing left is to make the player: open the builder, pick your archetype, allocate the points, and generate a card you can share.
                </p>
                <Button asChild href="/en/basketball-player-builder" variant="primary" size="lg">
                  <span className="flex items-center justify-center gap-2">Start Your 99 Overall Build <ChevronRight className="h-5 w-5" /></span>
                </Button>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">The 99 Overall Trap</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Here is the counterintuitive truth: a 99 Overall build does not always win the most games. The Overall rating is a single number that compresses 13 different attributes into one score. It does not capture internal consistency — how well those attributes work together as a system.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  A 75 Overall build where every skill reinforces a perimeter scorer identity — 3PT, Mid-Range, Ball Handle, Clutch — will often produce a better season record than an 85 Overall build that has high shooting but also high rebounding and interior defense that do not contribute to the scoring identity.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  The best basketball player builder strategy is not &ldquo;maximize Overall.&rdquo; It is &ldquo;maximize consistency within a chosen identity, then let the Overall reflect that consistency.&rdquo;
                </p>
              </div>
            </div>

            {/* Internal Links */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">Next Reads</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Link href="/en/blog/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/en/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/en/builds" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">All Build Guides</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/en/builds/best-defensive-build" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Best Defensive Build: Rim Protector Skill Picks</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/en/leaderboard" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">HooperVault Leaderboard</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-12">
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      {faq.question}
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#F2CA50]/10 to-[#FF5E07]/10 border border-[#F2CA50]/20 p-8 text-center">
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Chase the 99</h2>
              <p className="text-[#A8A8B3] mb-6">13 picks. Stacked attributes. See how high your Overall can go.</p>
              <Button asChild href="/en/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Start Building <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
