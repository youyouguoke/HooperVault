import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";
import { ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Best Archetypes Ranked: Which Player Identity Wins the Most?",
  description: "Splash Legend, Floor General, Two-Way Superstar, and more. A data-backed look at which HooperVault archetypes produce the best season records in the 82-game simulator.",
  keywords: ["hooper vault", "basketball player builder", "best archetype hoopervault", "archetype ranking", "NBA build game"],
  alternates: {
    canonical: "/en/blog/best-archetypes-ranked",
    languages: { en: "/en/blog/best-archetypes-ranked", fr: "/fr/blog/best-archetypes-ranked", de: "/de/blog/best-archetypes-ranked", es: "/es/blog/best-archetypes-ranked", "x-default": "/en/blog/best-archetypes-ranked" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Best Archetypes Ranked: Which Player Identity Wins the Most?",
    description: "Splash Legend, Floor General, Two-Way Superstar, and more. A data-backed look at which archetypes produce the best season records.",
    url: "/en/blog/best-archetypes-ranked",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "en_US",
  },
};

const faqs = [
  { question: "What is the best archetype in HooperVault?", answer: "Two-Way Superstar and Versatile Wing tend to produce the most consistent season records because they balance scoring with defense. However, the best archetype depends on your draft mode and play style. Splash Legend dominates in Classic mode where you can optimize shooting stacking." },
  { question: "Which archetype wins the most championships?", answer: "Archetypes with strong clutch and defensive attributes — Two-Way Superstar and Rim Protector — tend to perform best in playoff simulations. Pure scoring builds like Splash Legend can dominate the regular season but may struggle in playoff pressure without clutch investment." },
  { question: "Is Versatile Wing the best archetype?", answer: "Versatile Wing has the highest potential Overall (86) because it has no weaknesses. But its strength is also its weakness: it does not excel at any single thing. A 80 Overall Splash Legend with perfect shooting consistency can outperform a 86 Overall Versatile Wing in the right conditions." },
  { question: "What is the worst archetype in HooperVault?", answer: "There is no worst archetype — each one can produce championship builds with the right skill draft. The archetype that performs worst is usually the one that was drafted without a clear identity, resulting in scattered attributes that do not reinforce each other." },
  { question: "Does archetype affect the season simulation?", answer: "Yes. Your archetype determines your badge eligibility, which affects how your player performs in specific game situations. A Splash Legend gets shooting badges that boost perimeter performance, while a Rim Protector gets defensive badges that boost blocks and contests." },
  { question: "Can I change my archetype after drafting?", answer: "No. Your archetype is determined by your 13 skill picks and cannot be changed after the draft. If you want a different archetype, you need to start a new draft with a different skill selection strategy." },
];

// Archetype ranking based on consistency and versatility
const RANKINGS: { rank: number; id: string; name: string; ovr: number; verdict: string; bestMode: string; buildLink?: string }[] = [
  { rank: 1, id: "two-way-superstar", name: "Two-Way Superstar", ovr: 84, verdict: "Most consistent archetype. Balances scoring with defense, which means fewer blowout losses and closer games decided by clutch. The safest pick for players who want a reliable season record.", bestMode: "Classic & Blind", buildLink: "/en/builds/best-defensive-build" },
  { rank: 2, id: "versatile-wing", name: "Versatile Wing", ovr: 86, verdict: "Highest potential Overall with no weaknesses. The jack-of-all-trades archetype. Excels in Chaos mode where adaptability matters more than specialization.", bestMode: "Chaos" },
  { rank: 3, id: "splash-legend", name: "Splash Legend", ovr: 84, verdict: "The premier scoring archetype. Dominates from three-point range with deep range and quick release. Best in Classic mode where you can stack shooting attributes precisely.", bestMode: "Classic" },
  { rank: 4, id: "floor-general", name: "Floor General", ovr: 82, verdict: "Elite playmaker who makes every teammate better. Underrated in the season simulation because the engine values assists and court vision. A Floor General with strong clutch produces surprising win totals.", bestMode: "Blind" },
  { rank: 5, id: "legendary-slasher", name: "Legendary Slasher", ovr: 80, verdict: "Unstoppable at the rim with elite finishing, dunk, and speed. The most fun archetype to play but needs clutch investment to survive close games. Pairs well with one shooting skill for floor spacing.", bestMode: "Classic & Chaos" },
  { rank: 6, id: "rim-protector", name: "Rim Protector", ovr: 80, verdict: "The defensive anchor. Does not score much but shuts down opponents. In the season simulation, defense wins championships — a Rim Protector with even modest scoring can produce deep playoff runs.", bestMode: "Blind", buildLink: "/en/builds/best-defensive-build" },
];

// Where each archetype fits and who it suits
const ARCHETYPE_FIT: { id: string; role: string; fits: string }[] = [
  { id: "two-way-superstar", role: "Primary option who also takes the toughest defensive assignment. Scores efficiently and locks down the opponent's best perimeter player.", fits: "Players who want the safest season record and do not mind needing a higher Overall investment to unlock both ends." },
  { id: "versatile-wing", role: "The gap filler. No weaknesses, can slide between scoring, playmaking, and defense depending on the matchup.", fits: "Players who like Chaos mode or want a build that never gets hunted in a bad matchup." },
  { id: "splash-legend", role: "Floor-spacing scorer. Deep range and a quick release force defenses to guard him from the logo.", fits: "Players who love shooting and want the fastest path to a coherent identity in Classic mode." },
  { id: "floor-general", role: "Offense engine. Controls tempo with elite passing and court vision, turning average teammates into finishers.", fits: "Players who enjoy setting others up and prefer winning through team performance over personal stats." },
  { id: "legendary-slasher", role: "Rim attacker. Elite finishing, dunk, and speed create easy baskets in transition and the half court.", fits: "Players who want the most explosive scoring style and are willing to invest in clutch for close games." },
  { id: "rim-protector", role: "Defensive anchor. Erases mistakes at the rim with blocks and rebounding and turns defense into extra possessions.", fits: "Players who believe defense wins championships and want a build that stays consistent in Blind mode." },
];

// Attribute allocation comparison for the player generator
const ATTRIBUTE_PLANS: { id: string; name: string; position: string; core: string; support: string; minimal: string }[] = [
  { id: "two-way-superstar", name: "Two-Way Superstar", position: "SF", core: "Shooting + Perimeter Defense", support: "Speed, Finishing, Clutch", minimal: "Block, Interior Defense" },
  { id: "versatile-wing", name: "Versatile Wing", position: "SF", core: "Shooting + Finishing + Perimeter Defense (keep every attribute above 80)", support: "Speed, Passing", minimal: "None — spread evenly" },
  { id: "splash-legend", name: "Splash Legend", position: "SG", core: "Three-Point Shooting + Mid-Range", support: "Speed, Clutch", minimal: "Block, Interior Defense, Strength" },
  { id: "floor-general", name: "Floor General", position: "PG", core: "Passing + Ball Handle", support: "Speed, Clutch", minimal: "Dunk, Block, Interior Defense" },
  { id: "legendary-slasher", name: "Legendary Slasher", position: "SG", core: "Finishing + Dunk + Speed", support: "Ball Handle, one shooting skill", minimal: "Three-Point Shooting, Block" },
  { id: "rim-protector", name: "Rim Protector", position: "C", core: "Block + Interior Defense + Rebound", support: "Strength, a little Perimeter Defense", minimal: "Three-Point Shooting, Ball Handle" },
];

export default function BestArchetypesRankedPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Home", href: "/en" },
        { name: "Blog", href: "/en/blog" },
        { name: "Best Archetypes Ranked", href: "/en/blog/best-archetypes-ranked" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Best Archetypes Ranked: Which Player Identity Wins the Most?",
        description: "A data-backed look at which HooperVault archetypes produce the best season records in the 82-game simulator.",
        url: "/en/blog/best-archetypes-ranked",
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
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Archetype Guide</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Best Archetypes Ranked
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Six archetypes, one question: which one wins the most games? Here is a breakdown of every archetype in HooperVault, ranked by season simulation consistency.
            </p>
            <p className="text-[#A8A8B3] text-base leading-relaxed mt-3">
              Want to test a ranking instead of reading one? Open the <Link href="/en/basketball-player-builder" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">player generator</Link> and build any archetype below in minutes.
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
                  Every archetype in HooperVault can produce a championship build. But some archetypes are more consistent than others across different draft modes and skill combinations. This ranking is based on one metric: how reliably an archetype produces winning season records in the 82-game simulator.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  A quick note: this ranking is not about the highest Overall. It is about which archetypes produce the best win-loss records. A 75 Overall build with perfect internal consistency will beat an 85 Overall build with scattered attributes. The archetype that makes consistency easiest to achieve ranks highest.
                </p>
              </div>

              {/* Rankings */}
              {RANKINGS.map((item) => (
                <div key={item.id}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-[family-name:var(--font-anton)] text-5xl text-[#F2CA50]/20">#{item.rank}</span>
                    <div>
                      <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">
                        <Link href={`/en/archetypes/${item.id}`} className="hover:text-[#F2CA50] transition-colors">{item.name}</Link>
                      </h2>
                      <span className="text-sm text-[#A8A8B3]">Potential OVR: {item.ovr} · Best in: {item.bestMode}</span>
                    </div>
                  </div>
                  <p className="text-[#A8A8B3] leading-relaxed mb-4">{item.verdict}</p>
                  {item.buildLink && (
                    <p className="text-[#A8A8B3] leading-relaxed mb-4">
                      See the full <Link href={item.buildLink} className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">best defensive build</Link> skill guide.
                    </p>
                  )}
                  <Link href={`/en/archetypes/${item.id}`} className="inline-flex items-center gap-1 text-sm text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
                    View full archetype breakdown <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}

              {/* Key Insight */}
              <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">The Consistency Principle</h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  The best archetype is the one where you can most easily achieve internal consistency — where every skill pick reinforces the same identity. Two-Way Superstar ranks #1 because its identity (score + defend) naturally uses skills from multiple categories that complement each other. Splash Legend ranks #3 because pure shooting builds can become one-dimensional if you do not invest in creation and clutch.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  There is no single best build in HooperVault. The best build is the one where your 13 picks tell a coherent story. For a step-by-step example, read our guide to a <Link href="/en/build-a-bucket-nba-game" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">build a bucket nba game</Link>. Choose your archetype first, then draft every skill to serve that identity.
                </p>
              </div>

              {/* How we evaluate */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">How We Evaluate: Roles and Trade-Offs</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">This is not a raw attribute ranking. Every archetype is judged by the on-court role it was designed for and the trade-offs you accept to play that role. A Splash Legend gives up interior defense for elite shooting; a Rim Protector gives up perimeter scoring for paint control. The best archetypes are the ones whose trade-offs hurt you the least across an 82-game season.</p>
                <p className="text-[#A8A8B3] leading-relaxed">That is why this archetype tier list ranks by consistency in the season simulation rather than peak Overall. When all six are ranked this way, the best archetypes ranked at the top are the ones whose identity survives bad matchups, close games, and different draft modes.</p>
              </div>

              {/* Each archetype's role and who it fits */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Every Archetype's Role and Who It Suits</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Each identity answers a different question about how you want to win. Here is what every archetype does on the court and the kind of player it fits best:</p>
                <ul className="space-y-3 text-[#A8A8B3] leading-relaxed">
                  {ARCHETYPE_FIT.map((fit) => (
                    <li key={fit.id}><strong className="text-white">{fit.role.split(".")[0]}:</strong> {fit.role.split(".").slice(1).join(".").trim()} <em>Best for:</em> {fit.fits}</li>
                  ))}
                </ul>
              </div>

              {/* Attribute comparison table */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">How to Split Attributes: A Comparison Table</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">The archetypes ranked above differ mostly in where the points go. Use this table as the blueprint when you draft your 13 skills in the generator:</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left border border-white/8 rounded-xl overflow-hidden">
                    <thead className="bg-white/5">
                      <tr>
                        <th className="px-3 py-2 text-white font-semibold">Archetype</th>
                        <th className="px-3 py-2 text-white font-semibold">Position</th>
                        <th className="px-3 py-2 text-white font-semibold">Core (max first)</th>
                        <th className="px-3 py-2 text-white font-semibold">Support</th>
                        <th className="px-3 py-2 text-white font-semibold">Keep minimal</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ATTRIBUTE_PLANS.map((plan) => (
                        <tr key={plan.id} className="border-t border-white/8">
                          <td className="px-3 py-2 text-[#F2CA50] font-medium">{plan.name}</td>
                          <td className="px-3 py-2 text-[#A8A8B3]">{plan.position}</td>
                          <td className="px-3 py-2 text-[#A8A8B3]">{plan.core}</td>
                          <td className="px-3 py-2 text-[#A8A8B3]">{plan.support}</td>
                          <td className="px-3 py-2 text-[#A8A8B3]">{plan.minimal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* How to build each archetype in the tool */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">How to Build Each Archetype in the Player Generator</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">The archetype is not selected — it is decided by your 13 skill picks. Follow the attribute plan for the identity you want, and the generator assigns the matching archetype:</p>
                <ul className="space-y-3 text-[#A8A8B3] leading-relaxed">
                  {ATTRIBUTE_PLANS.map((plan) => (
                    <li key={plan.id}>
                      <strong className="text-white">{plan.name}:</strong> pick {plan.position}, max <strong className="text-white">{plan.core}</strong> first, add {plan.support.toLowerCase()} as support, and spend as little as possible on {plan.minimal.toLowerCase()}. Then run the 82-game simulation to check the record. <Link href={`/en/basketball-player-builder?archetype=${plan.id}`} className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">Open this plan in the builder</Link>.
                    </li>
                  ))}
                </ul>
              </div>

              {/* Strengths and weaknesses by archetype */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Playmaking, Scoring, and Defense: Where Each Archetype Wins and Struggles</h2>
                <ul className="space-y-3 text-[#A8A8B3] leading-relaxed">
                  <li><strong className="text-white">Floor General (playmaking):</strong> wins with passing, ball handling, and court vision; struggles when teammates cannot finish the chances he creates. Strong in Blind mode where vision matters more than stat-chasing.</li>
                  <li><strong className="text-white">Splash Legend (scoring):</strong> wins from three-point range with a quick release; struggles against physical matchups and when asked to defend the interior. The top pure-scoring archetype in Classic mode.</li>
                  <li><strong className="text-white">Legendary Slasher (scoring):</strong> wins at the rim with finishing, dunk, and speed; struggles when defenders sag off and dare him to shoot. Add one shooting skill to keep defenders honest.</li>
                  <li><strong className="text-white">Rim Protector (defense):</strong> wins with block, interior defense, and rebound; struggles with speed on the perimeter and contributing enough scoring to carry a flat offensive night.</li>
                  <li><strong className="text-white">Two-Way Superstar (balanced):</strong> wins on both ends with scoring plus perimeter defense; the trade-off is needing a high Overall investment to unlock both sides at once.</li>
                  <li><strong className="text-white">Versatile Wing (balanced):</strong> wins with no weaknesses and the highest potential Overall; the trade-off is never being elite at any single skill, which can cost you in specialized matchups.</li>
                </ul>
              </div>

              {/* Three archetypes for beginners */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Three Archetypes Beginners Should Try First</h2>
                <ol className="space-y-3 text-[#A8A8B3] leading-relaxed list-decimal pl-5">
                  <li><strong className="text-white">Splash Legend</strong> — the easiest identity to draft: pour picks into shooting and mid-range and the archetype locks in. Instant feedback in the season simulation makes it the best learning build.</li>
                  <li><strong className="text-white">Rim Protector</strong> — teaches the value of defense. Block, rebound, interior defense, and strength picks reinforce each other, so even a beginner draft stays internally consistent.</li>
                  <li><strong className="text-white">Two-Way Superstar</strong> — the first balanced build worth attempting. Balancing shooting with perimeter defense teaches you how trades-offs work before you try the harder archetypes.</li>
                </ol>
              </div>

              {/* Worked example: a player card built from one archetype */}
              <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Real Example: A Player Card Built From One Archetype</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Here is one full draft in the player generator that lands a Splash Legend shooting guard, the archetype ranked #3 on this list, and the card it produces:</p>
                <ul className="space-y-2 text-[#A8A8B3] leading-relaxed">
                  <li><strong className="text-white">Position:</strong> SG.</li>
                  <li><strong className="text-white">Core picks:</strong> elite three-point shooting and mid-range skills first — these two decide the archetype.</li>
                  <li><strong className="text-white">Support picks:</strong> speed and clutch to get open late, plus perimeter defense so the build does not become one-dimensional.</li>
                  <li><strong className="text-white">Fill the rest:</strong> cheap finishing, dunk, passing, interior defense, block, rebound, and strength picks — enough to stay functional, all points saved for shooting.</li>
                  <li><strong className="text-white">The card:</strong> an 81 Overall Splash Legend SG — 94 three-point shooting, 86 mid-range, 80 clutch, 76 speed — with shooting badges that boost perimeter performance in the simulation. The card is shareable, so you can post the result or save it before your next draft.</li>
                  <li><strong className="text-white">Result:</strong> a floor-spacing two-guard that wins close games with clutch shooting. Run the 82-game simulation, check the record, then adjust one or two support picks on the next draft.</li>
                </ul>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Build this exact card yourself with the <Link href="/en/basketball-player-builder?archetype=splash-legend" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">Splash Legend preset in the player generator</Link>.
                </p>
              </div>

              {/* Extended FAQ */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">More Questions About the Tier List</h2>
                <div className="space-y-4">
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      Is this archetype tier list the same as a power ranking?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">Close, but not identical. A power ranking rewards peak strength; this tier list rewards consistency across draft modes and skill combinations. Versatile Wing has the highest potential Overall but ranks #2 because Two-Way Superstar wins more reliably.</p>
                    </div>
                  </details>
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      Do the best archetypes change between Classic, Blind, and Chaos mode?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">Yes. Splash Legend and Two-Way Superstar shine in Classic where you can optimize precisely. Floor General and Rim Protector are safer in Blind mode. Versatile Wing is the strongest pick in Chaos mode because adaptability beats specialization when the draft is unpredictable.</p>
                    </div>
                  </details>
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      Which archetype should I build first?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">Start with Splash Legend. Its identity locks in from just two core picks, so you see cause and effect immediately in the season simulation. Once you understand how picks shape the record, move on to Two-Way Superstar or Versatile Wing.</p>
                    </div>
                  </details>
                  <details className="group glass-card rounded-xl overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold text-sm list-none">
                      Does the comparison table work in every draft mode?
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-3" />
                    </summary>
                    <div className="px-5 pb-5">
                      <p className="text-[#A8A8B3] text-sm leading-relaxed">The priorities stay the same, but Blind and Chaos modes limit which skills appear when. In those modes, keep the core picks first and stay flexible on support — the archetype is still decided by where most of your points land.</p>
                    </div>
                  </details>
                </div>
              </div>

              {/* Try it in the builder */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Try This Archetype in the Builder</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Reading about the best archetypes only gets you so far. Open the <Link href="/en/basketball-player-builder?archetype=splash-legend" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">basketball player builder with the Splash Legend archetype preset</Link>, draft your 13 skills, and see where your player lands in the season simulation. Swap the preset to <Link href="/en/basketball-player-builder?archetype=two-way-superstar" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">two-way-superstar</Link> or <Link href="/en/basketball-player-builder?archetype=rim-protector" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">rim-protector</Link> to compare the rest of the tier list for yourself.
                </p>
              </div>

              {/* Quick Links to all archetypes */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">All Archetypes</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  {ARCHETYPES.map((a) => (
                    <Link key={a.id} href={`/en/archetypes/${a.id}`} className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                      <div>
                        <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">{a.name}</span>
                        <span className="text-xs text-[#A8A8B3] ml-2">OVR {a.potentialOvr}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                    </Link>
                  ))}
                </div>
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
                <Link href="/en/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">How to Get 99 Overall</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/en/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classic vs Blind vs Chaos</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/en/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Find Your Archetype</h2>
              <p className="text-[#A8A8B3] mb-6">13 skill picks determine your identity. Which one will you become?</p>
              <Button asChild href="/en/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Start Drafting <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>

            {/* Closing: pick an archetype and try it */}
            <div className="mt-12">
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Pick an Archetype and Go Try It</h2>
              <p className="text-[#A8A8B3] leading-relaxed">
                The ranking tells you where to start, but the only way to know which identity fits you is to build it. Pick one archetype from the list above, open the <Link href="/en/basketball-player-builder" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">player generator</Link>, follow its attribute plan from the comparison table, and draft your 13 skills. Run the 82-game simulation, look at the record, and iterate — the archetypes ranked here will still be here when you come back to try the next one.
              </p>
            </div>

            {/* Build the archetype you picked */}
            <div className="mt-12">
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Build the Archetype You Picked</h2>
              <p className="text-[#A8A8B3] leading-relaxed">
                Ready to turn a ranking into a player? Open the <Link href="/en/basketball-player-builder" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">build a nba player</Link> tool and draft your 13 skills, or compare every identity on the <Link href="/en/archetypes" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">archetypes</Link> overview first.
              </p>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
