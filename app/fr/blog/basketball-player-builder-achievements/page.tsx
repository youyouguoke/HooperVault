import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Succès du Basketball Player Builder : Débloquez Chaque Badge",
  description: "Guide complet de tous les succès déblocables dans le basketball player builder HooperVault. Ce qui déclenche chaque badge, ceux qui valent le coup de poursuivre, et comment les débloquer efficacement.",
  keywords: ["hooper vault", "basketball player builder", "succès hoopervault", "débloquer badges", "jeu de build NBA"],
  alternates: {
    canonical: "/fr/blog/basketball-player-builder-achievements",
    languages: { en: "/en/blog/basketball-player-builder-achievements", "zh-CN": "/zh-CN/blog/basketball-player-builder-achievements", fr: "/fr/blog/basketball-player-builder-achievements", de: "/de/blog/basketball-player-builder-achievements", es: "/es/blog/basketball-player-builder-achievements", "x-default": "/en/blog/basketball-player-builder-achievements" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Succès du Basketball Player Builder : Débloquez Chaque Badge",
    description: "Guide complet de tous les succès déblocables dans le basketball player builder HooperVault.",
    url: "/fr/blog/basketball-player-builder-achievements",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

const faqs = [
  { question: "Comment débloquer les succès dans HooperVault ?", answer: "Les succès se débloquent en accomplissant des défis précis pendant la draft et la simulation de saison. Par exemple : remporter un titre, atteindre un certain Overall, ou terminer une draft en mode Blind. Chaque succès ajoute un badge à votre carte joueur." },
  { question: "Quels succès sont disponibles dans HooperVault ?", answer: "HooperVault propose des succès pour la performance en saison (titres, runs en playoffs), la maîtrise de la draft (terminer des drafts dans les trois modes), les étapes d'Overall (atteindre 90, 95 et 99 Overall), et des défis spéciaux (gagner avec des archétypes précis)." },
  { question: "Les succès influencent-ils le gameplay ?", answer: "Les succès sont des badges cosmétiques sur votre carte joueur et votre profil de classement. Ils ne modifient ni vos notes d'attributs ni les résultats de la simulation de saison. C'est une façon de montrer vos accomplissements à la communauté." },
  { question: "Quel est le succès le plus dur à débloquer ?", answer: "Les succès les plus durs sont typiquement ceux qui exigent de gagner un titre avec un build à faible Overall, ou de terminer une draft en mode Chaos avec un 90+ Overall. Ceux-ci demandent à la fois de la stratégie et un peu de chance avec le plateau de skills limité." },
  { question: "Puis-je voir les succès des autres joueurs ?", answer: "Oui. Les succès apparaissent sur les cartes joueur du classement. Quand vous consultez le build d'un autre joueur, vous pouvez voir quels badges il a gagnés. Les meilleurs joueurs du classement affichent souvent plusieurs succès rares." },
  { question: "Est-ce un système de succès NBA officiel ?", answer: "Non. HooperVault est un projet indépendant réalisé par des fans, non affilié à, approuvé par, ou lié à la NBA, la NBPA, 2K, ou toute autre organisation de basket. Le système de succès est propre à HooperVault." },
];

export default function AchievementsFrPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Accueil", href: "/fr" },
        { name: "Blog", href: "/fr/blog" },
        { name: "Guide des Succès", href: "/fr/blog/basketball-player-builder-achievements" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Succès du Basketball Player Builder : Débloquez Chaque Badge",
        description: "Guide complet de tous les succès déblocables dans le basketball player builder HooperVault.",
        url: "/fr/blog/basketball-player-builder-achievements",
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
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Succès</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Débloquez Chaque Succès
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Guide complet de tous les succès déblocables dans HooperVault. Ce qui déclenche chaque badge, ceux qui valent le coup de poursuivre, et comment les afficher sur votre carte joueur.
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
                  Les succès dans HooperVault sont des badges qui apparaissent sur votre carte joueur et votre profil de classement. Ils se gagnent en accomplissant des défis précis pendant la draft et la simulation de saison. Certains se débloquent facilement lors de votre première partie. D'autres exigent des dizaines de drafts et une compréhension approfondie du système de build.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Ce guide couvre chaque catégorie de succès, ce qui déclenche chaque badge, et ceux qu'il faut prioriser si vous voulez briller sur le classement.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Succès de Saison</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Ceux-ci se gagnent grâce à vos performances dans la simulation de saison sur 82 matchs :
                </p>
                <div className="space-y-3">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Champion</h3>
                    <p className="text-sm text-[#A8A8B3]">Remportez le titre en survivant aux quatre tours de playoffs. C'est le succès de prestige le plus courant et le premier que la plupart des joueurs poursuivent.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">MVP</h3>
                    <p className="text-sm text-[#A8A8B3]">Décrochez le trophée de MVP sur la base de vos statistiques de saison. Exige des performances régulièrement élevées dans plusieurs catégories de stats, pas seulement au scoring.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Hall of Fame</h3>
                    <p className="text-sm text-[#A8A8B3]">Le succès de saison le plus rare. Exige une combinaison de titres, d'Overall élevé et de statistiques de saison exceptionnelles. La plupart des joueurs ne débloqueront jamais celui-ci.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Succès de Draft</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Ceux-ci se gagnent en terminant des drafts sous des conditions spécifiques :
                </p>
                <div className="space-y-3">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Mode Master</h3>
                    <p className="text-sm text-[#A8A8B3]">Terminez au moins une draft dans les trois modes : Classic, Blind et Chaos. Un bon premier succès à poursuivre parce qu'il vous apprend différentes stratégies de draft.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Perfectionist</h3>
                    <p className="text-sm text-[#A8A8B3]">Atteignez 95+ Overall sur un seul build. Exige un empilement de skills soigneux en mode Classic. La clé est de se concentrer sur les attributs à fort poids (3PT, Mid-Range, Ball Handle, Speed).</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Archetype Collector</h3>
                    <p className="text-sm text-[#A8A8B3]">Terminez une draft avec chacun des 6 archétypes. Ça demande de comprendre comment différentes combinaisons de skills produisent différentes identités d'archétype.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Quels Succès Chasser en Premier</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Si vous débutez sur HooperVault, commencez par ces trois succès dans l'ordre :
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <span className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]/40 mr-2">1</span>
                    <span><strong className="text-white">Mode Master</strong> — Jouez une draft dans chaque mode. Ça vous apprend l'éventail complet des stratégies de draft et ça prend environ 15 minutes.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <span className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]/40 mr-2">2</span>
                    <span><strong className="text-white">Champion</strong> — Gagnez un titre en mode Classic avec un build 90+ Overall. Utilisez un build éprouvé des <Link href="/fr/builds" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">guides de builds</Link> comme modèle.</span>
                  </li>
                  <li className="flex items-start gap-2 text-[#A8A8B3]">
                    <span className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]/40 mr-2">3</span>
                    <span><strong className="text-white">Perfectionist</strong> — Atteignez 95+ Overall. Utilisez le <Link href="/fr/blog/how-to-get-99-overall" className="text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">guide du 99 Overall</Link> pour comprendre l'empilement d'attributs.</span>
                  </li>
                </ul>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Les Succès sont Cosmétiques</h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Les succès ne changent ni vos notes d'attributs ni les résultats de la simulation de saison. Ce sont des badges sur votre carte joueur qui montrent à la communauté ce que vous avez accompli. Un joueur avec 5 succès et un build à 75 Overall n'est pas plus fort qu'un joueur avec 0 succès et un build à 75 Overall — mais il a plus à montrer.
                </p>
              </div>
            </div>

            {/* Internal Links */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">Prochaines Lectures</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Link href="/fr/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Comment Obtenir 99 Overall</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/fr/blog/best-archetypes-ranked" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classement des Meilleurs Archétypes</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/fr/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/fr/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classic vs Blind vs Chaos</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Commencez à Gagner des Succès</h2>
              <p className="text-[#A8A8B3] mb-6">Draftez, simulez, et collectionnez les badges. Combien pouvez-vous en débloquer ?</p>
              <Button asChild href="/fr/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Commencer à Builder <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
