import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "À propos",
  description: "HooperVault est un laboratoire de basketball créé par des fans, où vous draftez des compétences légendaires, créez un Hooper unique et simulez une saison de 82 matchs. Pas de vrais effectifs, pas de pay-to-win.",
  keywords: ["hooper vault", "créateur de joueur de basketball", "jeu de build NBA", "simulateur de saison de basketball"],
  alternates: {
    canonical: "/fr/about",
    languages: { en: "/en/about", "zh-CN": "/zh-CN/about", fr: "/fr/about", de: "/de/about", es: "/es/about", "x-default": "/en/about" },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "À propos",
    description: "HooperVault est un laboratoire de basketball créé par des fans, où vous draftez des compétences légendaires, créez un Hooper unique et simulez une saison de 82 matchs.",
    url: "/fr/about",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Accueil", href: "/fr" }, { name: "À propos", href: "/fr/about" }])} />
      <Section className="relative border-b border-white/8 bg-[#111317] pt-16 pb-8">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Notre mission
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-4xl md:text-6xl text-white uppercase tracking-wide mb-6">
              À propos de HooperVault
            </h1>
            <p className="text-[#A8A8B3] text-lg leading-relaxed">
              HooperVault est un laboratoire de basketball créé par des fans, où vous draftez des compétences légendaires, créez un Hooper unique et simulez une saison de 82 matchs. Pas de vrais effectifs. Pas de pay-to-win. Juste vos décisions, votre joueur et les statistiques qui le prouvent.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="max-w-4xl mx-auto grid gap-12">
            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Qu'est-ce que HooperVault ?</h2>
              <p className="text-[#A8A8B3] leading-relaxed">
                Nous adorons les builds basketball. Mais au lieu de vous enfermer derrière des notes que vous ne contrôlez pas, HooperVault vous offre une table de draft épurée : 13 tours, 3 pools de compétences, un Hooper permanent. Chaque compétence modifie vos attributs, vos badges et votre histoire. Le résultat est une fiche joueur que vous avez réellement créée.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Draft", desc: "Choisissez 13 compétences légendaires parmi la finition, le tir, la création de jeu et la défense." },
                { title: "Création", desc: "Choisissez un poste et un mode qui définissent vos attributs de base." },
                { title: "Simulation", desc: "Lancez une saison de 82 matchs et voyez comment vos choix se traduisent en victoires." },
              ].map((item) => (
                <div key={item.title} className="glass-card rounded-xl p-6">
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm uppercase tracking-wider text-[#F2CA50] mb-2">{item.title}</h3>
                  <p className="text-[#A8A8B3] text-sm leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">Pour qui ?</h2>
              <p className="text-[#A8A8B3] leading-relaxed">
                Les passionnés de basketball, les joueurs de fantasy, les accros aux builds 2K et tous ceux qui ont déjà débattu du meneur all-time parfait. HooperVault est conçu pour ceux qui aiment la théorie du basketball autant que le jeu lui-même.
              </p>
            </div>

            <div className="glass-card rounded-xl p-6 md:p-8 border-l-4 border-[#F2CA50]">
              <p className="text-white/90 italic leading-relaxed">
                « Nous ne cherchons pas à remplacer la NBA ou 2K. Nous créons l'outil de build basketball le plus simple et le plus rejouable sur internet. »
              </p>
              <p className="text-[#F2CA50] text-sm mt-4 font-[family-name:var(--font-space-grotesk)] uppercase tracking-wider">— L'équipe HooperVault</p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
