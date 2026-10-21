import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";
import { ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Classement des Meilleurs Archétypes : Quelle Identité de Joueur Gagne le Plus ?",
  description: "Splash Legend, Floor General, Two-Way Superstar, et plus. Un regard appuyé par les données sur les archétypes qui produisent les meilleurs bilans de saison dans le simulateur HooperVault sur 82 matchs.",
  keywords: ["hooper vault", "basketball player builder", "meilleur archétype hoopervault", "classement archétypes", "jeu de build NBA"],
  alternates: {
    canonical: "/fr/blog/best-archetypes-ranked",
    languages: { en: "/en/blog/best-archetypes-ranked", "zh-CN": "/zh-CN/blog/best-archetypes-ranked", fr: "/fr/blog/best-archetypes-ranked", de: "/de/blog/best-archetypes-ranked", es: "/es/blog/best-archetypes-ranked", "x-default": "/en/blog/best-archetypes-ranked" },
  },
  openGraph: {
    type: "article",
    siteName: "HooperVault",
    title: "Classement des Meilleurs Archétypes : Quelle Identité de Joueur Gagne le Plus ?",
    description: "Splash Legend, Floor General, Two-Way Superstar, et plus. Un regard appuyé par les données sur les archétypes qui produisent les meilleurs bilans de saison.",
    url: "/fr/blog/best-archetypes-ranked",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

const faqs = [
  { question: "Quel est le meilleur archétype dans HooperVault ?", answer: "Two-Way Superstar et Versatile Wing ont tendance à produire les bilans de saison les plus réguliers parce qu'ils équilibrent scoring et défense. Cela dit, le meilleur archétype dépend de votre mode de draft et de votre style de jeu. Splash Legend domine en mode Classic où vous pouvez optimiser l'empilement du tir." },
  { question: "Quel archétype gagne le plus de titres ?", answer: "Les archétypes avec des attributs clutch et défensifs solides — Two-Way Superstar et Rim Protector — performent le mieux dans les simulations de playoffs. Les builds purement scoreurs comme Splash Legend peuvent dominer la saison régulière mais souffrir de la pression des playoffs sans investissement clutch." },
  { question: "Versatile Wing est-il le meilleur archétype ?", answer: "Versatile Wing a le potentiel d'Overall le plus élevé (86) parce qu'il n'a aucune faiblesse. Mais sa force est aussi sa faiblesse : il n'excellle dans rien de précis. Un Splash Legend à 80 Overall avec une cohérence de tir parfaite peut surpasser un Versatile Wing à 86 Overall dans les bonnes conditions." },
  { question: "Quel est le pire archétype dans HooperVault ?", answer: "Il n'y a pas de pire archétype — chacun peut produire des builds champions avec la bonne draft de skills. L'archétype qui performe le moins bien est généralement celui qui a été drafté sans identité claire, avec des attributs éparpillés qui ne se renforcent pas mutuellement." },
  { question: "L'archétype influence-t-il la simulation de saison ?", answer: "Oui. Votre archétype détermine l'éligibilité à vos badges, ce qui affecte les performances de votre joueur dans des situations de jeu spécifiques. Un Splash Legend obtient des badges de tir qui boostent les performances périphériques, tandis qu'un Rim Protector obtient des badges défensifs qui boostent les contres et les challenges." },
  { question: "Puis-je changer d'archétype après la draft ?", answer: "Non. Votre archétype est déterminé par vos 13 picks de skills et ne peut pas être changé après la draft. Si vous voulez un archétype différent, vous devez lancer une nouvelle draft avec une stratégie de sélection différente." },
];

// Classement des archétypes basé sur la cohérence et la polyvalence
const RANKINGS = [
  { rank: 1, id: "two-way-superstar", name: "Two-Way Superstar", ovr: 84, verdict: "L'archétype le plus régulier. Équilibre scoring et défense, ce qui signifie moins de défaites cinglantes et plus de matchs serrés décidés par le clutch. Le choix le plus sûr pour un bilan de saison fiable.", bestMode: "Classic & Blind" },
  { rank: 2, id: "versatile-wing", name: "Versatile Wing", ovr: 86, verdict: "Le plus haut potentiel d'Overall sans aucune faiblesse. L'archétype touche-à-tout. Excèle en mode Chaos où l'adaptabilité compte plus que la spécialisation.", bestMode: "Chaos" },
  { rank: 3, id: "splash-legend", name: "Splash Legend", ovr: 84, verdict: "L'archétype scoring par excellence. Domine depuis la ligne à trois points avec une portée énorme et un relâchement rapide. Meilleur en mode Classic où vous pouvez empiler précisément les attributs de tir.", bestMode: "Classic" },
  { rank: 4, id: "floor-general", name: "Floor General", ovr: 82, verdict: "Un meneur d'élite qui rend chaque coéquipier meilleur. Sous-estimé dans la simulation de saison parce que le moteur valorise les passes décisives et la vision de jeu. Un Floor General avec un bon clutch produit des totaux de victoires surprenants.", bestMode: "Blind" },
  { rank: 5, id: "legendary-slasher", name: "Legendary Slasher", ovr: 80, verdict: "Irrésistible au cercle avec une finition, un dunk et une vitesse d'élite. L'archétype le plus fun à jouer mais qui a besoin d'investissement clutch pour survivre aux matchs serrés. Se marie bien avec un skill de tir pour espacer le terrain.", bestMode: "Classic & Chaos" },
  { rank: 6, id: "rim-protector", name: "Rim Protector", ovr: 80, verdict: "L'ancre défensive. Ne score pas beaucoup mais verrouille les adversaires. Dans la simulation de saison, la défense gagne des titres — un Rim Protector avec même un scoring modeste peut produire de grandes runs en playoffs.", bestMode: "Blind" },
];

export default function BestArchetypesRankedFrPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Accueil", href: "/fr" },
        { name: "Blog", href: "/fr/blog" },
        { name: "Classement des Meilleurs Archétypes", href: "/fr/blog/best-archetypes-ranked" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Classement des Meilleurs Archétypes : Quelle Identité de Joueur Gagne le Plus ?",
        description: "Un regard appuyé par les données sur les archétypes qui produisent les meilleurs bilans de saison dans le simulateur HooperVault sur 82 matchs.",
        url: "/fr/blog/best-archetypes-ranked",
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
              <span className="text-xs uppercase tracking-wider text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)]">Guide des Archétypes</span>
            </div>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide mb-6">
              Classement des Meilleurs Archétypes
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              Six archétypes, une question : lequel gagne le plus de matchs ? Voici le détail de chaque archétype de HooperVault, classé par régularité en simulation de saison.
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
                  Chaque archétype de HooperVault peut produire un build champion. Mais certains archétypes sont plus réguliers que d'autres selon les modes de draft et les combinaisons de skills. Ce classement est basé sur une seule métrique : la fiabilité avec laquelle un archétype produit des bilans victorieux dans le simulateur sur 82 matchs.
                </p>
                <p className="text-[#A8A8B3] text-lg leading-relaxed mt-4">
                  Une note rapide : ce classement ne parle pas du plus haut Overall. Il parle des archétypes qui produisent les meilleurs bilans victoires-défaites. Un build à 75 Overall avec une cohérence interne parfaite battra un build à 85 Overall aux attributs éparpillés. L'archétype qui rend la cohérence la plus facile à atteindre se classe le plus haut.
                </p>
              </div>

              {/* Rankings */}
              {RANKINGS.map((item) => (
                <div key={item.id}>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="font-[family-name:var(--font-anton)] text-5xl text-[#F2CA50]/20">#{item.rank}</span>
                    <div>
                      <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide">
                        <Link href={`/fr/archetypes/${item.id}`} className="hover:text-[#F2CA50] transition-colors">{item.name}</Link>
                      </h2>
                      <span className="text-sm text-[#A8A8B3]">OVR potentiel : {item.ovr} · Idéal en : {item.bestMode}</span>
                    </div>
                  </div>
                  <p className="text-[#A8A8B3] leading-relaxed mb-4">{item.verdict}</p>
                  <Link href={`/fr/archetypes/${item.id}`} className="inline-flex items-center gap-1 text-sm text-[#F2CA50] hover:text-[#F2CA50]/80 transition-colors">
                    Voir l'analyse complète de l'archétype <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              ))}

              {/* Key Insight */}
              <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Le Principe de Cohérence</h3>
                <p className="text-[#A8A8B3] leading-relaxed">
                  Le meilleur archétype est celui avec lequel vous pouvez le plus facilement atteindre la cohérence interne — où chaque pick de skill renforce la même identité. Two-Way Superstar est n°1 parce que son identité (marquer + défendre) utilise naturellement des skills de plusieurs catégories qui se complètent. Splash Legend est n°3 parce que les builds purement scoreurs peuvent devenir unidimensionnels si vous n'investissez pas dans la création et le clutch.
                </p>
                <p className="text-[#A8A8B3] leading-relaxed mt-4">
                  Il n'y a pas de meilleur build unique dans HooperVault. Le meilleur build est celui où vos 13 picks racontent une histoire cohérente. Choisissez d'abord votre archétype, puis draftez chaque skill au service de cette identité.
                </p>
              </div>

              {/* Quick Links to all archetypes */}
              <div>
                <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">Tous les Archétypes</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  {ARCHETYPES.map((a) => (
                    <Link key={a.id} href={`/fr/archetypes/${a.id}`} className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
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
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">Prochaines Lectures</h3>
              <div className="grid gap-3 md:grid-cols-2">
                <Link href="/fr/blog/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Build a Bucket NBA Game</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/fr/blog/how-to-get-99-overall" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Comment Obtenir 99 Overall</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
                <Link href="/fr/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classic vs Blind vs Chaos</span>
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
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Trouvez Votre Archétype</h2>
              <p className="text-[#A8A8B3] mb-6">13 picks de skills déterminent votre identité. Lequel deviendrez-vous ?</p>
              <Button asChild href="/fr/build/mode" variant="primary" size="lg">
                <span className="flex items-center justify-center gap-2">Commencer la Draft <ChevronRight className="h-5 w-5" /></span>
              </Button>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}
