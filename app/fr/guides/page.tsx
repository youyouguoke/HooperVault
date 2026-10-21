import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildHowToSchema } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Playbook du Vault — Comment Construire un Hooper",
  description: "Apprenez à tirer des compétences légendaires, à créer le joueur de basketball de vos rêves, à simuler une saison de 82 matchs et à partager votre héritage. Guide complet pour débutants HooperVault.",
  keywords: ["hoopervault", "créateur de joueur de basketball", "jeu de build NBA", "simulateur de saison de basketball"],
  alternates: {
    canonical: "/fr/guides",
    languages: { en: "/en/guides", "zh-CN": "/zh-CN/guides", fr: "/fr/guides", de: "/de/guides", es: "/es/guides", "x-default": "/en/guides" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Guides",
    description: "Apprenez à tirer des compétences légendaires, à créer le joueur de basketball de vos rêves, à simuler une saison de 82 matchs et à partager votre héritage.",
    url: "/fr/guides",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Accueil", href: "/fr" }, { name: "Guides", href: "/fr/guides" }])} />
      <JsonLd data={buildHowToSchema(
        "Comment Construire Votre Hooper dans HooperVault",
        "Créez le joueur de basketball de vos rêves en 5 étapes simples : tirez des compétences, choisissez un mode, lisez votre archétype, simulez la saison et partagez votre héritage.",
        [
          { name: "Choisissez les Légendes", text: "Tirez 13 compétences légendaires inspirées des plus grands joueurs de basketball, réparties entre le tir, la finition, la création de jeu, la défense et les attributs mentaux." },
          { name: "Choisissez un Mode", text: "Sélectionnez le mode Classique pour une visibilité complète des notes, ou le mode Aveugle pour tirer uniquement à l'instinct. Les deux modes débloquent les mêmes archétypes." },
          { name: "Lisez l'Archétype", text: "Après 13 choix, recevez votre identité d'archétype comme Superstar à Deux Voies, Légende Splash ou Meneur de Jeu. Celle-ci détermine vos badges." },
          { name: "Simulez la Saison", text: "Enchaînez un calendrier de 82 matchs contre des adversaires générés. Gagnez des matchs, enchaînez les séries de victoires et traversez quatre tours de playoffs pour le championnat." },
          { name: "Partagez Votre Héritage", text: "Obtenez une page de résultat permanente avec votre carte d'héritage complète : attributs, statistiques de saison, parcours en playoffs, récompenses et histoire. Partagez ou téléchargez." },
        ]
      )} />
      <JsonLd data={buildFAQSchema([
        { question: "Qu'est-ce que HooperVault ?", answer: "HooperVault est un simulateur gratuit de builds de basketball où vous tirez des compétences légendaires inspirées des plus grands joueurs NBA, créez un joueur personnalisé, simulez une saison de 82 matchs et partagez votre carte d'héritage unique." },
        { question: "HooperVault est-il un créateur de joueur de basketball ?", answer: "Oui. HooperVault est un créateur de joueur de basketball basé sur navigateur où vous tirez 13 compétences légendaires, choisissez un archétype et testez votre build sur une saison simulée complète de 82 matchs. Aucun téléchargement ni inscription requis." },
        { question: "Combien de compétences dois-je tirer ?", answer: "Vous tirez 13 compétences réparties en cinq catégories : Tir, Finition, Création de Jeu, Défense et Mental. Chaque compétence ajoute des points à des attributs spécifiques et façonne votre archétype." },
        { question: "Comment fonctionne la draft HooperVault ?", answer: "La draft compte 13 tours. À chaque tour, vous choisissez une compétence légendaire parmi un pool de grands joueurs de basketball. Vos choix déterminent vos notes d'attributs, votre archétype et l'accès aux badges. Vous pouvez jouer en mode Classique, Aveugle ou Chaos." },
        { question: "Quelle est la différence entre le mode Classique et le mode Aveugle ?", answer: "Le mode Classique affiche toutes les notes d'attributs pendant la draft, vous permettant d'optimiser stratégiquement. Le mode Aveugle masque les notes pour que vous tiriez uniquement sur les noms des compétences et vos connaissances du basketball." },
        { question: "Quel mode de draft est le meilleur pour les débutants ?", answer: "Le mode Classique est le meilleur pour les débutants car il affiche toutes les notes d'attributs. Vous pouvez apprendre comment les compétences répartissent les points en observant les chiffres évoluer pendant la draft." },
        { question: "Qu'est-ce qu'un archétype ?", answer: "Un archétype est l'identité de votre build, déterminée par vos 13 choix de compétences. Les exemples incluent Légende Splash (shooteur d'élite), Meneur de Jeu (créateur) et Protecteur de Cercle (pilier défensif). Chaque archétype débloque des badges spécifiques." },
        { question: "Quels sont les archétypes dans HooperVault ?", answer: "HooperVault compte 6 archétypes : Légende Splash (shooteur), Meneur de Jeu (créateur), Superstar à Deux Voies (équilibré), Slasheur Légendaire (finition), Protecteur de Cercle (défenseur) et Ailier Polyvalent (complet). Votre archétype est déterminé par vos choix de compétences." },
        { question: "Puis-je partager mon build ?", answer: "Oui ! Chaque build obtient une page partageable permanente avec votre carte d'héritage complète : attributs, statistiques de saison, résultats de playoffs, récompenses et histoire. Vous pouvez aussi télécharger une image de carte pour les réseaux sociaux." },
        { question: "HooperVault est-il gratuit ?", answer: "Oui, HooperVault est entièrement gratuit. Aucune inscription requise, aucune mécanique pay-to-win. Tirez, construisez, simulez et partagez." },
        { question: "Est-ce un jeu NBA officiel ?", answer: "Non. HooperVault est un projet indépendant réalisé par des fans, non affilié à, approuvé par, ou lié à la NBA, la NBPA, 2K, ou toute organisation de basketball. Les noms de joueurs et les références de compétences sont utilisés uniquement à des fins de divertissement et d'information." },
      ])} />
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-12 overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-[position:30%_70%] opacity-40"
          style={{ backgroundImage: "url('/images/guides-bg.jpg')" }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111317]/40 via-[#111317]/60 to-[#111317]" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">Apprenez le Vault</p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">Guides</h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">Tout ce que vous devez savoir pour tirer plus malin, construire plus fort et simuler une saison légendaire.</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto grid gap-10">
            <GuideItem number="01" title="Comment Fonctionne la Draft" body="Vous avez 13 choix. Chaque choix est une compétence légendaire qui ajoute des points à un attribut spécifique. L'ordre et la combinaison des compétences déterminent les notes finales, l'archétype et l'histoire de votre Hooper." />
            <GuideItem number="02" title="Choisissez un Mode" body="Le mode Classique vous offre une draft équilibrée avec une visibilité complète. Le mode Aveugle masque les notes, vous forçant à faire confiance aux noms et à votre instinct. Les deux modes débloquent les mêmes archétypes — le défi, c'est la manière d'y arriver." />
            <GuideItem number="03" title="Lisez l'Archétype" body="Après 13 choix, vous recevez un archétype comme Superstar à Deux Voies, Légende Splash ou Meneur de Jeu. C'est l'identité de votre build et elle détermine les badges que vous pouvez débloquer." />
            <GuideItem number="04" title="Simulez la Saison" body="Un calendrier de 82 matchs teste votre build contre des adversaires générés. Victoires, duels de rivalité et séries de victoires alimentent la légende de votre Hooper. Atteignez les playoffs et traversez quatre tours pour remporter le championnat." />
            <GuideItem number="05" title="Partagez Votre Héritage" body="Chaque build obtient une page de résultat permanente avec votre carte d'héritage complète — attributs, statistiques de saison, parcours en playoffs, récompenses et histoire. Partagez le lien ou téléchargez une image de carte à poster où vous voulez." />
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6 text-center">Explorer Plus</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <ExploreCard href="/fr/builds" title="Guides de Builds" body="20 builds optimisés avec compétences et objectifs d'attributs." />
              <ExploreCard href="/fr/archetypes" title="Archétypes" body="Découvrez chaque style de jeu que votre Hooper peut devenir." />
              <ExploreCard href="/fr/legends" title="Compétences Légendaires" body="Parcourez les compétences légendaires par catégorie et inspiration." />
              <ExploreCard href="/fr/basketball-player-builder" title="Créateur de Joueur de Basketball" body="Créez votre joueur personnalisé avec le créateur gratuit basé sur navigateur." />
              <ExploreCard href="/fr/blog" title="Blog Stratégie" body="Guides de stratégie de draft, analyses de builds et conseils de saison." />
              <ExploreCard href="/fr/blog/build-a-bucket-nba-game" title="Build a Bucket" body="Comment tirer un scoreur qui tient 82 matchs." />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

function ExploreCard({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link href={href} className="group glass-card rounded-2xl p-6 hover:bg-white/5 transition-all block">
      <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors mb-2">{title}</h3>
      <p className="text-sm text-[#A8A8B3] mb-4">{body}</p>
      <span className="inline-flex items-center gap-1 text-sm text-[#F2CA50]">Voir <ChevronRight className="h-4 w-4" /></span>
    </Link>
  );
}

function GuideItem({ number, title, body }: { number: string; title: string; body: string }) {
  return (
    <div className="glass-card rounded-xl p-6 md:p-8">
      <div className="flex items-start gap-5">
        <span className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]">{number}</span>
        <div>
          <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-2">{title}</h2>
          <p className="text-[#A8A8B3] leading-relaxed">{body}</p>
        </div>
      </div>
    </div>
  );
}
