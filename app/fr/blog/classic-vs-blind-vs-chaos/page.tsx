import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Classic vs Blind vs Chaos : Quel Mode de Draft Choisir ?",
  description: "Scouting complet, notes cachées ou plateau limité. Chaque mode change la façon d'évaluer les skills et les archétypes qui deviennent viables dans le basketball player builder HooperVault.",
  keywords: ["hooper vault", "basketball player builder", "comparaison modes de draft", "mode classic blind chaos", "jeu de build NBA"],
  alternates: {
    canonical: "/fr/blog/classic-vs-blind-vs-chaos",
    languages: { en: "/en/blog/classic-vs-blind-vs-chaos", "zh-CN": "/zh-CN/blog/classic-vs-blind-vs-chaos", fr: "/fr/blog/classic-vs-blind-vs-chaos", de: "/de/blog/classic-vs-blind-vs-chaos", es: "/es/blog/classic-vs-blind-vs-chaos", "x-default": "/en/blog/classic-vs-blind-vs-chaos" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Classic vs Blind vs Chaos : Quel Mode de Draft Choisir ?",
    description: "Scouting complet, notes cachées ou plateau limité. Chaque mode change la façon d'évaluer les skills et les archétypes qui deviennent viables.",
    url: "/fr/blog/classic-vs-blind-vs-chaos",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

const faqs = [
  { question: "C'est quoi le mode Classic dans HooperVault ?", answer: "Le mode Classic vous donne une visibilité complète sur chaque note d'attribut et chaque valeur de skill avant de choisir. Vous voyez exactement comment chaque skill affecte votre Overall et la répartition des attributs. C'est le meilleur mode pour optimiser un objectif de build précis." },
  { question: "C'est quoi le mode Blind dans HooperVault ?", answer: "Le mode Blind cache toutes les valeurs d'OVR et de skill jusqu'à ce que le build commence à prendre forme. Vous drafter sur la base des noms de joueurs, des descriptions de skills et de vos connaissances basket. Il récompense la vraie compréhension du basket plutôt que l'optimisation de tableur." },
  { question: "C'est quoi le mode Chaos dans HooperVault ?", answer: "Le mode Chaos restreint chaque tour à un petit ensemble de skills non utilisés du plateau complet. Au lieu de choisir parmi tous les skills disponibles, vous choisissez parmi une sélection limitée. Ça force des builds créatifs et vous empêche de suivre une stratégie de draft figée." },
  { question: "Quel mode de draft est le meilleur pour les débutants ?", answer: "Le mode Classic est le meilleur pour les débutants parce qu'il affiche tous les chiffres. Vous pouvez apprendre comment les skills répartissent les points entre les attributs en regardant les notes évoluer pendant la draft. Une fois le système compris, le mode Blind devient un défi plus gratifiant." },
  { question: "Quel mode de draft donne le plus haut Overall ?", answer: "Le mode Classic produit typiquement les builds au plus haut Overall parce que vous pouvez optimiser l'empilement des attributs en temps réel. Les modes Blind et Chaos produisent des Overall moyens plus bas mais souvent des builds plus intéressants et plus cohérents en interne." },
  { question: "Le mode Blind est-il plus dur que le mode Classic ?", answer: "Oui. Le mode Blind demande d'évaluer les skills sur la base de la réputation réelle du joueur et de la seule description du skill. Vous ne pouvez pas voir combien de points chaque skill ajoute. C'est donc plus dur d'atteindre un objectif d'Overall précis, mais plus gratifiant quand le build fonctionne." },
];

export default function ClassicVsBlindVsChaosFrPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Accueil", href: "/fr" },
        { name: "Blog", href: "/fr/blog" },
        { name: "Classic vs Blind vs Chaos", href: "/fr/blog/classic-vs-blind-vs-chaos" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Classic vs Blind vs Chaos : Quel Mode de Draft Choisir ?",
        description: "Scouting complet, notes cachées ou plateau limité. Chaque mode change la façon d'évaluer les skills et les archétypes qui deviennent viables.",
        url: "/fr/blog/classic-vs-blind-vs-chaos",
      })} />
      <JsonLd data={buildFAQSchema(faqs)} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Link href="/fr/blog" className="text-xs uppercase tracking-wider text-[#F2CA50] font-bold font-[family-name:var(--font-space-grotesk)] hover:text-[#F2CA50]/80 transition-colors">Blog</Link>
              <span className="text-[#A8A8B3]">·</span>
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Modes de Draft</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Classic vs Blind vs Chaos
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Trois modes de draft, trois façons complètement différentes de build un Hooper. Scouting complet, notes cachées ou plateau limité. Chacun change les skills que vous choisissez et les archétypes qui deviennent viables.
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
                  HooperVault a trois modes de draft : Classic, Blind et Chaos. Ils utilisent tous le même pool de skills et le même simulateur de saison sur 82 matchs, mais l'expérience de draft est complètement différente à chaque fois. Choisir le bon mode change votre façon de penser les builds, les archétypes viables, et le type de défi auquel vous vous engagez.
                </p>
              </div>

              {/* Classic */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Mode Classic : Scouting Complet</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Le mode Classic vous montre chaque note d'attribut et chaque valeur de skill avant de faire un pick. Vous voyez exactement comment l'ajout d'un skill va changer votre Overall, quels attributs il booste, et comment il s'insère dans votre profil de build actuel.
                </p>
                <div className="glass-card rounded-xl p-5 mb-4">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">Idéal Pour</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Les joueurs qui veulent optimiser un objectif de build précis (ex. shooteur 95+ Overall)</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Les débutants qui apprennent comment fonctionne le système d'attributs</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Les joueurs qui veulent viser le plus haut Overall du classement</span></li>
                  </ul>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Le mode Classic est le plus stratégique parce que vous avez une information complète. L'inconvénient : ça peut ressembler à un exercice de tableur. Quand vous voyez tous les chiffres, le pick optimal est souvent évident, et la draft devient un problème de maths plutôt qu'une décision basket.
                </p>
              </div>

              {/* Blind */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Mode Blind : Faites Confiance à Votre Lecture</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Le mode Blind cache toutes les valeurs d'OVR et de skill jusqu'à ce que le build commence à prendre forme. Vous voyez le nom du joueur, la description du skill et la catégorie — mais pas combien de points il ajoute, ni à quoi ressemble votre Overall. Vous drafter sur la base de vos connaissances basket, pas de l'optimisation.
                </p>
                <div className="glass-card rounded-xl p-5 mb-4">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">Idéal Pour</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Les fans de basket qui veulent tester leur vraie connaissance des joueurs</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Les joueurs qui trouvent le mode Classic trop prévisible</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Quiconque veut des builds surprenants qu'il n'aurait jamais optimisés</span></li>
                  </ul>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Le mode Blind produit souvent des builds à Overall plus bas que le Classic, mais les builds ont tendance à être plus cohérents en interne. Quand vous ne voyez pas les chiffres, vous choisissez des skills qui vont bien ensemble — et ces instincts produisent souvent une meilleure synergie que la simple poursuite des nombres.
                </p>
              </div>

              {/* Chaos */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Mode Chaos : Plateau Limité</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Le mode Chaos restreint chaque tour à un petit ensemble de skills non utilisés du plateau complet. Au lieu de choisir parmi tous les skills disponibles, vous choisissez parmi une sélection limitée de 4 options par tour. La meilleure réponse n'est pas toujours le trait le mieux noté le plus évident.
                </p>
                <div className="glass-card rounded-xl p-5 mb-4">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">Idéal Pour</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Les joueurs qui veulent les builds les plus imprévisibles et créatifs</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>La rejouabilité — aucune draft Chaos ne se ressemble</span></li>
                    <li className="flex items-start gap-2 text-[#A8A8B3]"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" /><span>Les joueurs qui ont déjà maîtrisé les modes Classic et Blind</span></li>
                  </ul>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Le mode Chaos est le plus dur à contrôler. Vous ne pouvez pas planifier un build précis parce que vous ne savez pas quels skills apparaîtront à chaque tour. Ça vous force à vous adapter sur le moment et à trouver des synergies entre des skills que vous n'auriez jamais associés volontairement. Le résultat est souvent les builds les plus intéressants de HooperVault.
                </p>
              </div>

              {/* Comparison Table */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Comparaison des Modes</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="text-left py-3 text-[#A8A8B3] font-medium">Fonctionnalité</th>
                        <th className="text-center py-3 text-[#F2CA50] font-medium">Classic</th>
                        <th className="text-center py-3 text-[#F2CA50] font-medium">Blind</th>
                        <th className="text-center py-3 text-[#F2CA50] font-medium">Chaos</th>
                      </tr>
                    </thead>
                    <tbody className="text-[#A8A8B3]">
                      <tr className="border-b border-white/5"><td className="py-3">Visibilité des attributs</td><td className="text-center">Complète</td><td className="text-center">Cachée</td><td className="text-center">Complète</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Sélection des skills</td><td className="text-center">Tous</td><td className="text-center">Tous</td><td className="text-center">4 par tour</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Overall moyen</td><td className="text-center">Le plus haut</td><td className="text-center">Moyen</td><td className="text-center">Variable</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Type de stratégie</td><td className="text-center">Optimisation</td><td className="text-center">Intuition</td><td className="text-center">Adaptation</td></tr>
                      <tr className="border-b border-white/5"><td className="py-3">Rejouabilité</td><td className="text-center">Moyenne</td><td className="text-center">Haute</td><td className="text-center">La plus haute</td></tr>
                      <tr><td className="py-3">Idéal pour débuter</td><td className="text-center">Oui</td><td className="text-center">Non</td><td className="text-center">Non</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Quel Mode Choisir ?</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Il n'y a pas de meilleur mode unique. Chacun récompense une compétence différente :
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">Nouveau sur HooperVault ?</strong> Commencez par le Classic. Apprenez comment les skills répartissent les points, puis passez au Blind une fois le système compris.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">Fan de basket qui connaît l'histoire ?</strong> Le mode Blind récompense la vraie connaissance des joueurs. Si vous pouvez évaluer le jeu d'un joueur de mémoire, le mode Blind vous semblera naturel.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-1 flex-shrink-0" />
                    <span><strong className="text-white">20+ drafts à votre actif et envie de neuf ?</strong> Le mode Chaos force la créativité. Chaque tour pose une énigme que vous n'avez jamais vue.</span>
                  </li>
                </ul>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Le classement combine les résultats des trois modes. Un build Chaos qui tombe sur une grande synergie peut surpasser un build Classic minutieusement optimisé. Le simulateur de saison ne se soucie pas de la façon dont vous avez drafté — seulement de ce que vous avez drafté.
                </p>
              </div>
            </div>

            {/* Internal Links */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">Prochaines Lectures</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Link href="/fr/blog/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/fr/blog/best-archetypes-ranked" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classement des Meilleurs Archétypes</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/fr/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Guide de Draft HooperVault</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/fr/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-12">
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6">Questions Fréquentes</h2>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Essayez les Trois Modes</h2>
              <p className="text-[#A8A8B3] mb-6">Classic, Blind ou Chaos — lequel correspond à votre style ?</p>
              <Button asChild href="/fr/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Choisissez Votre Mode <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
