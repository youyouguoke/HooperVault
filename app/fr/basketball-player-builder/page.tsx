import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema } from "@/components/seo/JsonLd";
import { BUILDS, ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Créateur de Joueur de Basket | Créez votre joueur personnalisé style NBA",
  description: "Créez un joueur de basket personnalisé en draftant des compétences légendaires, en choisissant un archétype et en testant votre création sur une saison simulée de 82 matchs. Créateur de joueur gratuit dans le navigateur.",
  keywords: ["créateur de joueur de basket", "créer un joueur de basket", "joueur de basket personnalisé", "créateur de joueur NBA", "simulateur de saison de basket", "jeu de création de joueur"],
  alternates: {
    canonical: "/fr/basketball-player-builder",
    languages: { en: "/en/basketball-player-builder", "zh-CN": "/zh-CN/basketball-player-builder", fr: "/fr/basketball-player-builder", de: "/de/basketball-player-builder", es: "/es/basketball-player-builder", "x-default": "/en/basketball-player-builder" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Créateur de Joueur de Basket | Créez votre joueur personnalisé style NBA",
    description: "Créez un joueur de basket personnalisé en draftant des compétences légendaires, en choisissant un archétype et en testant votre création sur une saison simulée de 82 matchs.",
    url: "/fr/basketball-player-builder",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

const faqs = [
  { question: "Qu'est-ce qu'un créateur de joueur de basket ?", answer: "Un créateur de joueur de basket est un outil en ligne où vous créez un joueur de basket personnalisé en choisissant compétences, attributs et styles de jeu. Dans HooperVault, vous draftez 13 compétences légendaires inspirées des plus grands de la NBA pour bâtir votre profil de joueur unique." },
  { question: "Comment fonctionne le créateur de joueur de basket HooperVault ?", answer: "Vous choisissez 13 compétences réparties en cinq catégories : tir, finition, création, défense et mental. Chaque compétence ajoute des points à des attributs spécifiques. Votre combinaison finale détermine votre archétype, vos badges et la performance de votre joueur dans la simulation de saison de 82 matchs." },
  { question: "Puis-je créer un joueur de basket gratuitement ?", answer: "Oui, HooperVault est entièrement gratuit. Aucune inscription requise. Vous pouvez drafteer des compétences, construire votre joueur, simuler une saison complète de 82 matchs et partager votre carte de légende sans rien payer." },
  { question: "Quel est le meilleur créateur de joueur de basket en ligne ?", answer: "HooperVault est l'un des rares créateurs de joueur de basket gratuits et basés sur navigateur avec un simulateur de saison complet de 82 matchs. Contrairement à d'autres outils qui se contentent de répartir des points de stats, HooperVault ajoute de la profondeur stratégique grâce à son système de draft de compétences légendaires et à la découverte d'archétypes." },
  { question: "Est-ce un créateur de joueur NBA officiel ?", answer: "Non. HooperVault est un projet de fan indépendant, non affilié à, approuvé par, ou lié à la NBA, la NBPA, 2K, ou toute organisation de basket. Les noms de joueurs et les références aux compétences sont utilisés uniquement à des fins de divertissement et d'information." },
  { question: "Quels archétypes puis-je construire ?", answer: "HooperVault propose 6 archétypes : Splash Legend (tireur d'élite), Floor General (meneur créateur), Two-Way Superstar (équilibré), Legendary Slasher (finisseur), Rim Protector (défenseur de la raquette) et Versatile Wing (polyvalent). Votre archétype est déterminé par vos 13 choix de compétences." },
  { question: "Puis-je construire un joueur style NBA ?", answer: "Oui. Chaque compétence de HooperVault est inspirée d'une légende réelle du basket. Vous pouvez créer un joueur qui emprunte les traits de Jordan, Curry, Kobe, Shaq, Magic, Bird, Duncan et Hakeem. La combinaison de 13 compétences crée un profil de joueur unique style NBA." },
  { question: "Existe-t-il un jeu de création de joueur de basket ?", answer: "HooperVault est un jeu de création de joueur de basket gratuit dans le navigateur. Vous draftez des compétences, construisez votre joueur, simulez une saison de 82 matchs et partagez votre carte de légende. Contrairement aux simples répartiteurs de points, HooperVault utilise un système de draft stratégique inspiré de vraies légendes NBA." },
];

const howToSteps = [
  { name: "Draftez 13 compétences", text: "Choisissez des compétences légendaires de grands joueurs dans les catégories tir, finition, création, défense et mental." },
  { name: "Choisissez votre mode", text: "Le mode classique affiche toutes les notes pour une optimisation stratégique. Le mode aveugle masque les notes pour un pur défi de connaissance du basket." },
  { name: "Découvrez votre archétype", text: "Vos 13 choix déterminent votre identité d'archétype : Splash Legend, Floor General, Two-Way Superstar, Legendary Slasher, Rim Protector ou Versatile Wing." },
  { name: "Simulez 82 matchs", text: "Lancez une saison complète contre des adversaires générés. Suivez victoires, statistiques, duels rivaux et traversez quatre tours de playoffs." },
  { name: "Partagez votre légende", text: "Obtenez une page de résultat permanente avec votre carte de légende complète : attributs, stats de saison, parcours en playoffs et récompenses." },
];

export default function BasketballPlayerBuilderPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Accueil", href: "/fr" },
        { name: "Créateur de Joueur de Basket", href: "/fr/basketball-player-builder" },
      ])} />
      <JsonLd data={buildArticleSchema({
        title: "Créateur de Joueur de Basket — Créez votre joueur personnalisé style NBA",
        description: "Créez un joueur de basket personnalisé en draftant des compétences légendaires, en choisissant un archétype et en testant sur une saison simulée de 82 matchs.",
        url: "/fr/basketball-player-builder",
      })} />
      <JsonLd data={buildFAQSchema(faqs)} />

      {/* Hero */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Outil gratuit dans le navigateur</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Créateur de Joueur de Basket
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed mb-8">
              Créez votre joueur de basket personnalisé en draftant des compétences légendaires, en choisissant un archétype et en testant votre build sur une saison simulée de 82 matchs. Sans téléchargement, sans inscription.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild href="/fr/build/mode" variant="primary" size="xl">
                <span className="flex items-center gap-2">Commencer à créer <ChevronRight className="h-5 w-5" /></span>
              </Button>
              <Button asChild href="#how-it-works" variant="outline" size="xl">
                <span className="flex items-center gap-2">Comment ça marche <ArrowRight className="h-5 w-5" /></span>
              </Button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-[#A8A8B3]">
              <span>13 compétences à choisir</span>
              <span>·</span>
              <span>6 archétypes</span>
              <span>·</span>
              <span>Saison de 82 matchs</span>
              <span>·</span>
              <span>Gratuit</span>
            </div>
          </div>
        </Container>
      </Section>

      {/* How It Works */}
      <Section id="how-it-works">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Comment fonctionne le créateur de joueur</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Cinq étapes de la feuille blanche à la carte de légende. Chaque décision façonne l'identité de votre joueur.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {howToSteps.map((step, i) => (
              <div key={step.name} className="glass-card rounded-xl p-6 hover:bg-white/5 transition-colors">
                <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]/30 mb-3">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-2">{step.name}</h3>
                <p className="text-[#A8A8B3] text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Archetypes */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Choisissez une identité de joueur</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Vos choix de compétences déterminent votre archétype. Chacun joue différemment dans la simulation de saison.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {ARCHETYPES.map((a) => (
              <Link key={a.id} href={`/fr/archetypes/${a.id}`} className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-2">{a.name}</h3>
                <p className="text-sm text-[#A8A8B3] line-clamp-2">{a.description}</p>
                <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50] mt-3">Voir l'archétype <ChevronRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Featured Builds */}
      <Section>
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">Builds de joueurs populaires</h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">Des builds optimisés avec des objectifs d'attributs et des compétences recommandées. Partez d'un modèle éprouvé ou créez le vôtre.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
            {BUILDS.slice(0, 6).map((build) => (
              <Link key={build.slug} href={`/fr/builds/${build.slug}`} className="group glass-card rounded-xl p-5 hover:bg-white/5 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors">{build.title}</h3>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F2CA50]">{build.potentialOvr}+</span>
                </div>
                <p className="text-sm text-[#A8A8B3]">{build.archetype} · {build.position}</p>
                <p className="text-sm text-[#A8A8B3] mt-2 line-clamp-2">{build.description}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild href="/fr/builds" variant="outline" size="lg">
              <span className="flex items-center gap-2">Voir tous les builds <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Strategy Tips */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">Stratégie du créateur de joueur</h2>

            <div className="space-y-8">
              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Commencez par une identité de joueur</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Avant de drafteer, décidez quel type de joueur vous voulez construire. Un scoreur périphérique a besoin de compétences différentes d'un défenseur de la raquette. Une identité claire évite des choix dispersés qui ne se renforcent pas mutuellement.</p>
                <p className="text-[#A8A8B3] leading-relaxed">Il n'existe pas de meilleur build unique dans HooperVault. Le meilleur build est celui où chaque compétence renforce le même style de jeu. Un build à 75 de note globale avec une cohérence interne surpassera un build à 85 avec des compétences contradictoires.</p>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Lisez les attributs par groupes</h3>
                <p className="text-[#A8A8B3] leading-relaxed mb-4">Ne considérez pas les attributs individuellement isolément. Lisez-les comme des groupes fonctionnels qui fonctionnent ensemble :</p>
                <ul className="space-y-2 text-[#A8A8B3]">
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Score :</strong> 3PT, mi-distance, finition, dunk</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Création :</strong> contrôle de balle, passe</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Défense :</strong> défense extérieure, défense intérieure, contre, rebond</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Physique :</strong> vitesse, force</span></li>
                  <li className="flex items-start gap-2"><ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" /><span><strong className="text-white">Mental :</strong> money-time</span></li>
                </ul>
              </div>

              <div className="glass-card rounded-xl p-6 md:p-8">
                <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-3">Analysez avant de redrafter</h3>
                <p className="text-[#A8A8B3] leading-relaxed">Après chaque saison, étudiez la page de résultat. Regardez quels attributs corrèlent avec les victoires et lesquels corrèlent avec les défaites. Si votre score périphérique était élevé mais que vous perdez les matchs serrés, votre attribut money-time est peut-être trop faible. Utilisez les données pour ajuster votre prochaine draft, pas seulement votre intuition.</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-8 text-center">Questions fréquentes</h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details key={faq.question} className="group glass-card rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold list-none">
                    {faq.question}
                    <ChevronRight className="h-5 w-5 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="text-[#A8A8B3] leading-relaxed">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Related */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4 text-center">Pages liées</h2>
            <div className="grid gap-3 md:grid-cols-3">
              <Link href="/fr/build-a-bucket-nba-game" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Jeu NBA Build a Bucket</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/fr/guides" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Guide de draft</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
              <Link href="/fr/blog/classic-vs-blind-vs-chaos" className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">Classique vs Aveugle vs Chaos</span>
                <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">Prêt à créer votre joueur ?</h2>
            <p className="text-lg text-[#A8A8B3] mb-8">13 compétences. 6 archétypes. 82 matchs. Une carte de légende.</p>
            <Button asChild href="/fr/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">Commencer à créer <ChevronRight className="h-5 w-5" /></span>
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
