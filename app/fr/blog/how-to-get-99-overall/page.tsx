import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Comment Obtenir un Hooper 99 Overall — Détail Complet des Attributs",
  description: "Découvrez comment l'Overall est calculé à partir du bonus total des skills et quelles stratégies produisent les meilleures notes dans HooperVault.",
  keywords: ["hooper 99 overall", "meilleur overall joueur de basket", "meilleur build hoopervault", "build le mieux noté", "build 99 overall", "note max basketball player builder"],
  alternates: {
    canonical: "/fr/blog/how-to-get-99-overall",
    languages: { en: "/en/blog/how-to-get-99-overall", "zh-CN": "/zh-CN/blog/how-to-get-99-overall", fr: "/fr/blog/how-to-get-99-overall", de: "/de/blog/how-to-get-99-overall", es: "/es/blog/how-to-get-99-overall", "x-default": "/en/blog/how-to-get-99-overall" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Comment Obtenir un Hooper 99 Overall — Détail Complet des Attributs",
    description: "La route vers le 99 Overall ne consiste pas à choisir les skills les mieux notées. Découvrez comment le système d'attributs répartit les points sur 13 picks.",
    url: "/fr/blog/how-to-get-99-overall",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

const faqs = [
  { question: "Comment obtenir un 99 Overall dans HooperVault ?", answer: "Atteindre le 99 Overall exige un bonus de skill total de 156 ou plus — soit une moyenne de 12+ de bonus par skill sur 13 picks. Les skills légendaires portent les bonus les plus élevés (10-16), donc les prioriser est essentiel. C'est possible, mais ça demande un cherry-picking délibéré des meilleurs skills légendaires à chaque tour." },
  { question: "Quel est le plus haut Overall possible dans HooperVault ?", answer: "Le maximum théorique est 99 Overall (bonus total de 156). Les builds aléatoires atteignent typiquement 70 Overall. Les builds épiques choisis avec soin montent à ~82, et les builds légendaires concentrés peuvent dépasser 90. Atteindre 99 exige une moyenne de 12+ de bonus par skill sur 13 tours." },
  { question: "Le 99 Overall est-il le meilleur build ?", answer: "Pas forcément. Un build à 75 Overall avec une cohérence interne parfaite — chaque skill renforçant le même style de jeu — peut surpasser un build à 85 Overall aux attributs éparpillés. La simulation de saison récompense la cohérence plutôt que les chiffres bruts." },
  { question: "Quels attributs comptent le plus pour un Overall élevé ?", answer: "L'Overall est calculé à partir du bonus total de tous les skills volés : bonus total ÷ 156 × 99. Les 13 attributs ont tous le même poids — il n'y a pas de poids cachés. Un skill légendaire +16 contribue autant à l'Overall quel que soit l'attribut qu'il booste. Concentrez-vous sur le choix des skills au bonus le plus élevé." },
  { question: "Peut-on atteindre le 99 Overall en mode Blind ?", answer: "C'est plus dur en mode Blind parce que vous ne voyez pas les bonus des skills pendant la draft. Le mode Classic vous permet de voir le bonus de chaque skill et de choisir les plus élevés. La plupart des builds à 85+ Overall sont créés en mode Classic." },
];

export default function HowToGet99OverallFrPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Accueil", href: "/fr" },
        { name: "Blog", href: "/fr/blog" },
        { name: "Comment Obtenir 99 Overall", href: "/fr/blog/how-to-get-99-overall" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Comment Obtenir un Hooper 99 Overall — Détail Complet des Attributs",
        description: "La route vers le 99 Overall ne consiste pas à choisir les skills les mieux notées. Découvrez comment le système d'attributs répartit les points sur 13 picks.",
        url: "/fr/blog/how-to-get-99-overall",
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
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Guide des Chiffres</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Comment Obtenir un Hooper 99 Overall
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              La route vers le 99 Overall consiste à choisir les skills au bonus le plus élevé sur 13 tours. Les skills légendaires portent les plus gros bonus.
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
                  Tout le monde veut un Hooper 99 Overall. Le badge doré sur la carte joueur. Le chiffre le plus haut du classement. Mais la plupart des joueurs qui courent après le 99 Overall font une erreur critique : ils choisissent les skills individuellement les mieux notées sans réfléchir à la façon dont ces skills interagissent entre eux.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Ce guide explique comment fonctionne le calcul de l'Overall, quelles combinaisons d'attributs produisent les notes les plus élevées, et pourquoi un Overall plus bas avec une meilleure cohérence gagne souvent plus de matchs.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Comment l'Overall est Calculé</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Votre note d'Overall est basée sur le bonus total des 13 skills volés. Chaque skill ajoute un bonus fixe à un attribut — les skills rares donnent +6-7, les skills épiques +8-10, et les skills légendaires +10-16. Tous les attributs ont le même poids. La formule est simple :
                </p>
                <div className="glass-card rounded-xl p-5 mt-6 text-center">
                  <div className="text-sm text-[#A8A8B3] mb-2">OVR = Bonus Total ÷ 156 × 99</div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div><div className="text-lg font-bold text-white">+6-7</div><div className="text-xs text-[#A8A8B3]">Rare</div></div>
                    <div><div className="text-lg font-bold text-[#6CB9FF]">+8-10</div><div className="text-xs text-[#A8A8B3]">Épique</div></div>
                    <div><div className="text-lg font-bold text-[#F2CA50]">+10-16</div><div className="text-xs text-[#A8A8B3]">Légendaire</div></div>
                  </div>
                </div>
                <p className="text-[#A8A8B3] leading-relaxed mt-6">
                  Ça veut dire que chaque pick contribue également à l'Overall, quel que soit l'attribut qu'il booste. Un skill légendaire +16 sur le Block contribue autant qu'un skill légendaire +16 sur le 3PT. La clé, c'est de choisir les skills au bonus le plus élevé disponible à chaque tour.
                </p>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Comment Maximiser Votre Overall</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">
                  Comme l'Overall ne dépend que du bonus total, la stratégie est simple : choisissez les skills au bonus le plus élevé à chaque tour. Voici comment :
                </p>
                <div className="space-y-4">
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Étape 1 : Priorisez les Skills Légendaires</h3>
                    <p className="text-sm text-[#A8A8B3]">Les skills légendaires portent les bonus les plus élevés (10-16). Choisissez toujours l'option légendaire quand elle est disponible. Un seul skill légendaire +16 rapporte 10 points d'OVR.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Étape 2 : Comparez les Valeurs de Bonus</h3>
                    <p className="text-sm text-[#A8A8B3]">Quand vous hésitez entre plusieurs skills, choisissez toujours celui au bonus le plus élevé. Un skill épique +10 sur n'importe quel attribut vaut plus qu'un skill rare +6 — peu importe l'attribut boosté pour l'Overall.</p>
                  </div>
                  <div className="glass-card rounded-xl p-5">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">Étape 3 : La Cohérence Compte Toujours</h3>
                    <p className="text-sm text-[#A8A8B3]">Même si l'Overall fait le chiffre, la simulation de saison récompense les builds où les skills renforcent un style de jeu cohérent. Un build concentré à 80 OVR peut surpasser un build éparpillé à 85 OVR sur la saison de 82 matchs.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Builds Recommandés pour l'Overall Maximum</h2>
                <p className="text-[#A8A8B3] leading-relaxed mb-6">
                  Ces builds équilibrent la note d'Overall avec la cohérence interne pour de solides performances en simulation de saison :
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                  <Link href="/fr/builds/complete-superstar-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Build Superstar Complet</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Two-Way Superstar · 85+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">Le build à l'Overall le plus élevé. Équilibre tous les groupes d'attributs pour une note maximale. Parfait pour ceux qui veulent le badge doré.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Voir le build <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                  <Link href="/fr/builds/two-way-star-build" className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                    <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-1">Build Star à Deux Voies</h3>
                    <p className="text-sm text-[#A8A8B3] mb-3">Two-Way Superstar · 80+ OVR</p>
                    <p className="text-sm text-[#A8A8B3]">Overall élevé avec une forte contribution défensive. Gagne plus de matchs que les builds purement offensifs dans la simulation de saison.</p>
                    <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Voir le build <ChevronRight className="h-4 w-4" /></span>
                  </Link>
                </div>
              </div>

              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Le Piège du 99 Overall</h2>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Voici la vérité contre-intuitive : un build 99 Overall ne gagne pas toujours le plus de matchs. La note d'Overall est un chiffre unique qui compresse 13 attributs différents en un seul score. Elle ne capture pas la cohérence interne — la façon dont ces attributs fonctionnent ensemble en tant que système.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Un build à 75 Overall où chaque skill renforce une identité de scoreur périphérique — 3PT, Mid-Range, Ball Handle, Clutch — produira souvent un meilleur bilan de saison qu'un build à 85 Overall qui a un bon tir mais aussi du rebounding et de la défense intérieure qui ne contribuent pas à l'identité de scoring.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  La meilleure stratégie de basketball player builder n'est pas &ldquo;maximiser l'Overall.&rdquo; C'est &ldquo;maximiser la cohérence dans une identité choisie, puis laisser l'Overall refléter cette cohérence.&rdquo;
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
                <Link href="/fr/basketball-player-builder" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Basketball Player Builder</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/fr/builds" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Tous les Builds Guides</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/fr/leaderboard" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classement HooperVault</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Visez le 99</h2>
              <p className="text-[#A8A8B3] mb-6">13 picks. Attributs empilés. Voyez jusqu'où peut monter votre Overall.</p>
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
