import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd, buildBreadcrumbList, buildFAQSchema, buildArticleSchema, buildHowToSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Jeu NBA Build a Bucket | HooperVault",
  description:
    "Jouez gratuitement au jeu NBA Build a Bucket. Draftez des légendes du basket, volez leurs compétences, construisez votre joueur personnalisé et simulez une saison de 82 matchs.",
  keywords: [
    "jeu NBA build a bucket",
    "jeu build a bucket",
    "créer un joueur",
    "jeu créer un joueur bucket",
    "créateur de joueur NBA",
    "joueur style NBA",
    "créateur de joueur de basket",
    "joueur de basket personnalisé",
    "joueur NBA personnalisé",
    "compétences de basket",
    "légende du basket",
    "jeu de joueur de basket",
    "saison de 82 matchs",
    "simulateur de saison de basket",
  ],
  alternates: {
    canonical: "/fr/build-a-bucket-nba-game",
    languages: {
      en: "/en/build-a-bucket-nba-game",
      "zh-CN": "/zh-CN/build-a-bucket-nba-game",
      fr: "/fr/build-a-bucket-nba-game",
      de: "/de/build-a-bucket-nba-game",
      es: "/es/build-a-bucket-nba-game",
      "x-default": "/en/build-a-bucket-nba-game",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Jeu NBA Build a Bucket | HooperVault",
    description:
      "Jouez gratuitement au jeu NBA Build a Bucket. Draftez des légendes du basket, volez leurs compétences, construisez votre joueur personnalisé et simulez une saison de 82 matchs.",
    url: "/fr/build-a-bucket-nba-game",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

const faqs = [
  {
    question: "Qu'est-ce que le jeu NBA Build a Bucket ?",
    answer:
      "Le jeu NBA Build a Bucket est un jeu de création de joueur de basket où vous créez un joueur personnalisé en draftant des joueurs légendaires du basket et en sélectionnant leurs compétences. HooperVault vous permet de construire votre joueur et de tester le résultat sur une saison de 82 matchs.",
  },
  {
    question: "Puis-je créer un joueur style NBA ?",
    answer:
      "Oui. HooperVault vous permet de créer un joueur de basket personnalisé style NBA en sélectionnant les compétences de joueurs légendaires lors d'une draft de 13 tours.",
  },
  {
    question: "Ce jeu NBA Build a Bucket est-il gratuit ?",
    answer:
      "Oui. HooperVault est gratuit dans votre navigateur. Vous pouvez construire votre joueur de basket, drafteer des compétences légendaires et lancer une simulation de saison complète.",
  },
  {
    question: "Comment fonctionne le créateur de joueur de basket ?",
    answer:
      "Chaque tour vous propose une équipe de basket légendaire et un nouveau groupe de joueurs. Sélectionnez un joueur, volez une compétence et continuez à construire votre Hooper jusqu'à compléter les 13 compétences.",
  },
  {
    question: "Combien de compétences puis-je choisir ?",
    answer:
      "Votre Hooper se construit sur 13 compétences de basket couvrant le score, la création, la défense, le rebond, l'athlétisme, la force et les performances dans le money-time.",
  },
  {
    question: "Que se passe-t-il après la création de mon joueur ?",
    answer:
      "Votre joueur de basket personnalisé entre dans une simulation de saison de 82 matchs. Vous pouvez voir le bilan de la saison, les statistiques, les résultats des playoffs et le résultat final de votre Hooper.",
  },
  {
    question: "Quel est le meilleur build de joueur de basket ?",
    answer:
      "Il n'existe pas de meilleur build unique. Les Hooper les plus forts dépendent des compétences disponibles pendant la draft et de la façon dont elles fonctionnent ensemble sur une saison complète.",
  },
  {
    question: "Ça fonctionne sur mobile ?",
    answer:
      "Oui. HooperVault est conçu comme un jeu de basket dans le navigateur qui fonctionne sur ordinateur, tablette et appareils mobiles.",
  },
];

const howToSteps = [
  {
    name: "Tirez une équipe légendaire",
    text: "Chaque tour commence avec une équipe de basket légendaire et un nouveau groupe de joueurs parmi lesquels choisir.",
  },
  {
    name: "Choisissez une légende",
    text: "Choisissez le joueur dont le jeu correspond le mieux au Hooper que vous voulez construire.",
  },
  {
    name: "Volez une compétence",
    text: "Prenez une compétence de basket auprès de votre légende choisie et ajoutez-la à votre joueur personnalisé.",
  },
  {
    name: "Simulez la saison",
    text: "Complétez vos 13 choix de compétences, puis envoyez votre Hooper dans une saison de 82 matchs pour voir comment le build se comporte.",
  },
];

const skills = [
  { abbr: "3PT", name: "Tir à trois points", group: "Score" },
  { abbr: "MID", name: "Mi-distance", group: "Score" },
  { abbr: "FIN", name: "Finition", group: "Score" },
  { abbr: "DNK", name: "Dunk", group: "Score" },
  { abbr: "HAN", name: "Contrôle de balle", group: "Création" },
  { abbr: "PAS", name: "Passe", group: "Création" },
  { abbr: "PDEF", name: "Défense extérieure", group: "Défense" },
  { abbr: "IDEF", name: "Défense intérieure", group: "Défense" },
  { abbr: "BLK", name: "Contre", group: "Défense" },
  { abbr: "REB", name: "Rebond", group: "Rebond" },
  { abbr: "ATH", name: "Athlétisme", group: "Physique" },
  { abbr: "STR", name: "Force", group: "Physique" },
  { abbr: "CLU", name: "Money-time", group: "Mental" },
];

export default function BuildABucketNBAGameFrPage() {
  return (
    <>
      {/* JSON-LD Schemas */}
      <JsonLd
        data={buildBreadcrumbList([
          { name: "Accueil", href: "/fr" },
          { name: "Jeu NBA Build a Bucket", href: "/fr/build-a-bucket-nba-game" },
        ])}
      />
      <JsonLd
        data={buildArticleSchema({
          title: "Jeu NBA Build a Bucket — Créez votre propre joueur de basket | HooperVault",
          description:
            "Draftez des légendes du basket, volez des compétences individuelles, construisez votre joueur personnalisé et testez-le sur une saison complète de 82 matchs.",
          url: "/fr/build-a-bucket-nba-game",
        })}
      />
      <JsonLd data={buildFAQSchema(faqs)} />
      <JsonLd
        data={buildHowToSchema(
          "Comment construire un joueur Build a Bucket NBA",
          "Draftez des légendes du basket, volez une compétence à la fois et construisez votre propre Hooper personnalisé pour une saison de 82 matchs.",
          howToSteps
        )}
      />

      {/* ==================== 01 HERO ==================== */}
      <Section className="relative border-b border-white/8 bg-[#111317] pt-20 pb-16 overflow-hidden">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-4">
              Jeu de basket gratuit dans le navigateur
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              Jeu NBA Build a Bucket
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
              Draftez des légendes du basket, volez une compétence à la fois et construisez votre
              propre Hooper personnalisé. Puis faites passer votre création au travers d'une saison
              complète de 82 matchs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button asChild href="/fr/build/mode" variant="primary" size="xl">
                <span className="flex items-center gap-2">
                  Construisez votre Hooper <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
              <Button asChild href="#how-it-works" variant="outline" size="xl">
                <span className="flex items-center gap-2">
                  Comment ça marche <ArrowRight className="h-5 w-5" />
                </span>
              </Button>
            </div>

            {/* Hero Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {[
                { value: "13", label: "Choix de compétences" },
                { value: "30", label: "Équipes légendaires" },
                { value: "1", label: "Compétence par tour" },
                { value: "82", label: "Matchs de saison" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
                  <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]">
                    {stat.value}
                  </div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#A8A8B3] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 02 HOW IT WORKS ==================== */}
      <Section id="how-it-works">
        <Container>
          <div className="text-center mb-12">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              Comment fonctionne le jeu NBA Build a Bucket
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
              Quatre étapes de la draft légendaire à la simulation de saison. Chaque choix façonne
              votre joueur de basket personnalisé.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {howToSteps.map((step, i) => (
              <div
                key={step.name}
                className="glass-card rounded-xl p-6 hover:bg-white/5 transition-colors"
              >
                <div className="font-[family-name:var(--font-anton)] text-3xl text-[#F2CA50]/30 mb-3">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-2">
                  {step.name}
                </h3>
                <p className="text-[#A8A8B3] text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ==================== 03 WHAT IS A BUILD A BUCKET NBA GAME ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Qu'est-ce que le jeu NBA Build a Bucket ?
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Le jeu NBA Build a Bucket est un jeu de basket où vous créez votre propre joueur en
                choisissant les compétences de joueurs légendaires. Au lieu de simplement ajuster des
                curseurs, vous prenez une série de décisions de draft qui façonnent votre joueur de
                basket personnalisé.
              </p>
              <p>
                Dans HooperVault, vous draftez des légendes du basket, volez des compétences
                individuelles, complétez votre build de 13 tours, puis testez votre joueur sur une
                saison complète de 82 matchs. Chaque décision prise pendant la draft affecte les
                performances de votre joueur personnalisé dans les moments décisifs.
              </p>
              <p>
                Le concept est simple : chaque légende du basket sur le tableau de draft possède un
                jeu unique. Vous choisissez la légende dont les compétences correspondent à votre
                stratégie, vous volez une compétence de basket, puis vous passez au tour suivant.
                Après 13 tours, votre joueur NBA personnalisé est prêt pour la saison.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 04 BUILD A BUCKET VS BUILD A PLAYER ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Build a Bucket vs Build a Player
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Un jeu Build a Player se concentre généralement sur la création d'un personnage
                personnalisé à partir d'un large ensemble d'options. Un jeu Build a Bucket met
                davantage l'accent sur l'identité de basket et la capacité à marquer.
              </p>
              <p>
                HooperVault combine les deux idées. Vous construisez un joueur de basket
                personnalisé en draftant des légendes et en volant des compétences individuelles,
                puis vous découvrez si votre build peut réellement performer sur une saison
                complète.
              </p>
              <p>
                La différence compte, car un jeu Build a Bucket vous oblige à penser la stratégie
                du basket. Vous ne choisissez pas simplement la statistique la mieux notée. Vous
                choisissez des compétences qui fonctionnent ensemble pour créer une identité de
                joueur — un scoreur, un meneur créateur, un défenseur des deux côtés ou un Hooper
                polyvalent et équilibré.
              </p>
            </div>

            {/* Comparison Table */}
            <div className="grid md:grid-cols-2 gap-4 mt-8">
              <div className="glass-card rounded-xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">
                  Build a Player
                </h3>
                <ul className="space-y-2 text-[#A8A8B3] text-sm">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Personnage personnalisé à partir d'un large ensemble d'options</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Accent sur l'apparence et le choix de rôle</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Répartition de stats basée sur des curseurs</span>
                  </li>
                </ul>
              </div>
              <div className="glass-card rounded-xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-3">
                  Build a Bucket
                </h3>
                <ul className="space-y-2 text-[#A8A8B3] text-sm">
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Identité de basket et focus sur le score</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Décisions de draft stratégiques parmi des joueurs légendaires</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 flex-shrink-0" />
                    <span>Testé sur une simulation de saison de 82 matchs</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 05 NBA PLAYER BUILDER ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Créateur de joueur NBA
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Vous cherchez un créateur de joueur NBA ? HooperVault vous permet de créer un joueur
                style NBA sans modifier manuellement des dizaines de curseurs. Draftez des légendes
                du basket, choisissez les compétences qui correspondent à votre stratégie et regardez
                votre Hooper évoluer au fil de la draft.
              </p>
              <p>
                Chaque créateur de joueur de basket vous offre une façon différente de créer.
                Certains utilisent des systèmes d'achat de points. D'autres utilisent des archétypes
                prédéfinis. HooperVault utilise une draft de compétences où chaque choix provient
                d'une légende réelle du basket. Vous ne construisez pas simplement une ligne de
                stats — vous empruntez les capacités des plus grands de la NBA pour créer un joueur
                de basket personnalisé qui vous appartient entièrement.
              </p>
              <p>
                Le créateur de joueur de basket prend en charge chaque style de jeu. Que vous
                souhaitiez créer un tireur périphérique, un pivot protecteur de la raquette, un
                meneur passeur ou un ailier slasher, la draft vous donne les outils pour le
                construire. La saison de 82 matchs teste ensuite si votre joueur style NBA est à la
                hauteur du build.
              </p>
            </div>

            <div className="mt-8 text-center">
              <Button asChild href="/fr/build/mode" variant="primary" size="lg">
                <span className="flex items-center gap-2">
                  Commencez à construire votre joueur <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 06 INTERACTIVE BUILDER PREVIEW ==================== */}
      <Section>
        <Container>
          <div className="text-center mb-10">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
              Aperçu interactif du créateur
            </h2>
            <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
              Voici comment fonctionne la draft. Chaque tour, choisissez une légende et volez une
              compétence.
            </p>
          </div>

          {/* Draft Mockup */}
          <div className="max-w-2xl mx-auto glass-card rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#A8A8B3]">
                Construisez votre Hooper
              </span>
              <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F2CA50]">
                Tour 4 / 13
              </span>
            </div>

            <p className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">
              Choisissez votre légende
            </p>

            {/* Legend Cards */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {["Légende A", "Légende B", "Légende C"].map((name, i) => (
                <div
                  key={name}
                  className={`rounded-xl p-4 text-center border transition-colors ${
                    i === 1
                      ? "border-[#F2CA50]/50 bg-[#F2CA50]/10"
                      : "border-white/8 bg-white/5 hover:bg-white/8"
                  }`}
                >
                  <div className="w-12 h-12 mx-auto rounded-full bg-white/10 mb-2 flex items-center justify-center">
                    <span className="font-[family-name:var(--font-anton)] text-sm text-[#A8A8B3]">
                      {i === 1 ? "★" : "?"}
                    </span>
                  </div>
                  <span className="font-[family-name:var(--font-space-grotesk)] text-xs text-[#A8A8B3]">
                    {name}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-[family-name:var(--font-anton)] text-sm text-white uppercase tracking-wide mb-3">
              Choisissez une compétence
            </p>

            {/* Skill Options */}
            <div className="grid grid-cols-4 gap-2 mb-6">
              {["3PT", "MID", "FIN", "CLU"].map((skill, i) => (
                <div
                  key={skill}
                  className={`rounded-lg p-3 text-center border transition-colors ${
                    i === 0
                      ? "border-[#F2CA50]/50 bg-[#F2CA50]/10"
                      : "border-white/8 bg-white/5 hover:bg-white/8"
                  }`}
                >
                  <span className="font-[family-name:var(--font-anton)] text-sm text-white">
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            <Button asChild href="/fr/build/mode" variant="primary" size="lg" className="w-full">
              <span className="flex items-center justify-center gap-2">
                Continuer <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>

          <div className="text-center mt-8">
            <Button asChild href="/fr/build/mode" variant="primary" size="xl">
              <span className="flex items-center gap-2">
                Commencez à construire votre joueur <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </Container>
      </Section>

      {/* ==================== 07 13 BASKETBALL SKILLS ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide">
                Construisez votre joueur de basket personnalisé
              </h2>
              <p className="mt-4 text-[#A8A8B3] max-w-2xl mx-auto">
                Chaque Hooper est façonné par 13 compétences de basket. Vos choix déterminent le
                type de joueur que vous créez et ses performances pendant la simulation de saison.
              </p>
            </div>

            {/* Skill Grid */}
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
              {skills.map((skill) => (
                <div
                  key={skill.abbr}
                  className="glass-card rounded-xl p-4 text-center hover:bg-white/5 transition-colors"
                >
                  <div className="font-[family-name:var(--font-anton)] text-xl text-[#F2CA50]">
                    {skill.abbr}
                  </div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-widest text-[#A8A8B3] mt-1">
                    {skill.name}
                  </div>
                </div>
              ))}
            </div>

            {/* Skill Groups */}
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  group: "Score",
                  skills: "3PT, MID, FIN, DNK",
                  desc: "Combien de points votre joueur peut marquer depuis tous les niveaux du terrain.",
                },
                {
                  group: "Création",
                  skills: "HAN, PAS",
                  desc: "Qualité et création des tirs. Une meilleure création signifie de meilleures occasions dans la simulation.",
                },
                {
                  group: "Défense",
                  skills: "PDEF, IDEF, BLK",
                  desc: "Arrêts extérieurs et intérieurs, ainsi que la protection de la raquette. La défense gagne les matchs serrés.",
                },
                {
                  group: "Rebond",
                  skills: "REB",
                  desc: "Points de seconde chance et rebonds défensifs. Contrôle le rythme du match.",
                },
                {
                  group: "Physique",
                  skills: "ATH, STR",
                  desc: "Vitesse, explosivité et puissance. Les qualités physiques amplifient toutes les autres compétences.",
                },
                {
                  group: "Mental",
                  skills: "CLU",
                  desc: "Performance dans le money-time et sous la pression des playoffs.",
                },
              ].map((cat) => (
                <div key={cat.group} className="glass-card rounded-xl p-5">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-1">
                    {cat.group}
                  </h3>
                  <p className="text-xs text-white/60 font-[family-name:var(--font-space-grotesk)] mb-2">
                    {cat.skills}
                  </p>
                  <p className="text-sm text-[#A8A8B3] leading-relaxed">{cat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 08 BUILD A BETTER BASKETBALL PLAYER ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Construisez un meilleur joueur de basket
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                La compétence la mieux notée n'est pas toujours le meilleur choix. Un grand joueur
                de basket a besoin de plus d'une façon d'impacter un match.
              </p>
              <p>
                Vous pouvez construire un scoreur d'élite, un défenseur des deux côtés, un finisseur
                puissant ou un joueur polyvalent et équilibré. Le vrai test intervient lorsque votre
                joueur personnalisé entre dans la saison de 82 matchs.
              </p>
              <p>
                Le meilleur build de joueur de basket est celui où chaque compétence renforce la
                même identité. Un build à 75 de note globale avec une cohérence interne parfaite
                surpassera un build à 85 avec des choix contradictoires. Pensez stratégie de basket,
                pas seulement notes d'attributs individuelles.
              </p>
            </div>

            {/* Build Strategy Cards */}
            <div className="grid gap-4 md:grid-cols-3 mt-8">
              {[
                {
                  title: "Scoreur d'élite",
                  desc: "Maximisez 3PT, MID et FIN. Ajoutez CLU pour les fins de match serrées. Idéal pour dominer offensivement.",
                },
                {
                  title: "Défenseur des deux côtés",
                  desc: "Équilibrez PDEF, IDEF et BLK avec un score suffisant pour rester sur le parquet. Les builds axées défense gagnent les séries de playoffs.",
                },
                {
                  title: "Polyvalent équilibré",
                  desc: "Répartissez vos choix entre score, création et défense. Aucune faiblesse exploitable pour les adversaires.",
                },
              ].map((build) => (
                <div key={build.title} className="glass-card rounded-xl p-5">
                  <h3 className="font-[family-name:var(--font-anton)] text-lg text-[#F2CA50] uppercase tracking-wide mb-2">
                    {build.title}
                  </h3>
                  <p className="text-sm text-[#A8A8B3] leading-relaxed">{build.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 09 82-GAME SEASON ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Testez votre joueur sur une saison de 82 matchs
            </h2>
            <div className="space-y-4 text-[#A8A8B3] leading-relaxed">
              <p>
                Votre build ne s'arrête pas à la fin de la draft. Après 13 choix de compétences,
                votre joueur de basket personnalisé entre dans une saison complète de 82 matchs.
                Suivez victoires, défaites, statistiques de joueur, résultats des matchs et
                performances en playoffs pour découvrir si votre build fonctionne réellement.
              </p>
              <p>
                Le simulateur de saison de basket évalue chaque attribut de manière holistique. Un
                scoreur incapable de créer son propre tir souffrira contre les bonnes défenses. Un
                défenseur qui ne peut pas marquer mettra trop de pression sur ses coéquipiers. La
                saison de 82 matchs révèle chaque force et chaque faiblesse de votre build.
              </p>
            </div>

            {/* Season Stats Visual */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {[
                { value: "82", label: "Matchs", sub: "Saison complète" },
                { value: "58–24", label: "Bilan", sub: "1re tête de série" },
                { value: "Playoffs", label: "4 tours", sub: "Au meilleur des 7" },
                { value: "Champion", label: "Finales", sub: "Bague remportée" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card rounded-xl p-5 text-center">
                  <div className="font-[family-name:var(--font-anton)] text-2xl text-[#F2CA50]">
                    {stat.value}
                  </div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-white mt-1">
                    {stat.label}
                  </div>
                  <div className="text-[10px] text-[#A8A8B3] mt-1">{stat.sub}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Button asChild href="/fr/build/mode" variant="primary" size="lg">
                <span className="flex items-center gap-2">
                  Construisez votre joueur <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 10 YOUR HOOPER RESULT ==================== */}
      <Section>
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-6">
              Voyez ce que devient votre Hooper
            </h2>
            <p className="text-[#A8A8B3] leading-relaxed mb-8">
              Chaque build produit une identité de joueur, un bilan de saison et une légende
              différents.
            </p>

            {/* Result Card Mockup */}
            <div className="glass-card rounded-2xl p-6 md:p-8 max-w-md mx-auto">
              <div className="text-center mb-6">
                <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#A8A8B3] mb-1">
                  Votre Hooper
                </p>
                <div className="font-[family-name:var(--font-anton)] text-5xl text-[#F2CA50]">
                  OVR 82
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { abbr: "3PT", val: "97" },
                  { abbr: "MID", val: "91" },
                  { abbr: "FIN", val: "95" },
                  { abbr: "PDEF", val: "88" },
                  { abbr: "REB", val: "82" },
                  { abbr: "CLU", val: "96" },
                ].map((attr) => (
                  <div key={attr.abbr} className="text-center">
                    <div className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-widest text-[#A8A8B3]">
                      {attr.abbr}
                    </div>
                    <div className="font-[family-name:var(--font-anton)] text-lg text-white">
                      {attr.val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/8 pt-4 flex items-center justify-between">
                <div>
                  <div className="font-[family-name:var(--font-space-grotesk)] text-[10px] uppercase tracking-widest text-[#A8A8B3]">
                    Bilan
                  </div>
                  <div className="font-[family-name:var(--font-anton)] text-xl text-white">
                    61–21
                  </div>
                </div>
                <div className="glass-card rounded-lg px-4 py-2">
                  <span className="font-[family-name:var(--font-anton)] text-sm text-[#F2CA50] uppercase">
                    Champion
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Button asChild href="/fr/hooper" variant="outline" size="lg">
                <span className="flex items-center gap-2">
                  Voir des exemples de résultats <ChevronRight className="h-5 w-5" />
                </span>
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* ==================== 11 FAQ ==================== */}
      <Section className="border-t border-white/8 bg-[#111317]">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-4xl text-white uppercase tracking-wide mb-2 text-center">
              Des questions avant le coup d'envoi ?
            </h2>
            <p className="text-[#A8A8B3] text-center mb-8">
              Tout ce que vous devez savoir avant de construire votre joueur de basket
              personnalisé.
            </p>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group glass-card rounded-xl overflow-hidden"
                >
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

      {/* ==================== 12 FINAL CTA ==================== */}
      <Section>
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Prêt à construire votre Hooper ?
            </h2>
            <p className="text-lg text-[#A8A8B3] mb-8">
              13 choix de compétences. 30 équipes légendaires. 82 matchs. Une carte de légende.
            </p>
            <Button asChild href="/fr/build/mode" variant="primary" size="xl">
              <span className="flex items-center justify-center gap-2">
                Construisez votre Hooper <ChevronRight className="h-5 w-5" />
              </span>
            </Button>

            {/* Internal Links */}
            <div className="mt-12 pt-8 border-t border-white/8">
              <h3 className="font-[family-name:var(--font-anton)] text-lg text-white uppercase tracking-wide mb-4">
                Explorer plus
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { href: "/fr/basketball-player-builder", label: "Créateur de joueur de basket" },
                  { href: "/fr/guides", label: "Guide de draft HooperVault" },
                  { href: "/fr/blog/build-a-bucket-nba-game", label: "Guide stratégique Build a Bucket" },
                  { href: "/fr/challenge", label: "Défi quotidien" },
                  { href: "/fr/leaderboard", label: "Classement" },
                  { href: "/fr/blog/classic-vs-blind-vs-chaos", label: "Mode Classique vs Aveugle vs Chaos" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all"
                  >
                    <span className="text-white font-medium group-hover:text-[#F2CA50] transition-colors">
                      {link.label}
                    </span>
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
