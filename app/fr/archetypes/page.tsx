import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { JsonLd, buildBreadcrumbList, buildItemListSchema } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { ARCHETYPES } from "@/data/seo-content";

export const metadata: Metadata = {
  title: "Archétypes",
  description: "Explorez chaque archétype de basketball dans HooperVault. Légende Splash, Meneur de Jeu, Protecteur de Cercle, Superstar à Deux Voies et plus.",
  alternates: {
    canonical: "/fr/archetypes",
    languages: {
      en: "/en/archetypes",
      "zh-CN": "/zh-CN/archetypes",
      fr: "/fr/archetypes",
      de: "/de/archetypes", es: "/es/archetypes",
      "x-default": "/en/archetypes",
    },
  },
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Archétypes",
    description: "Explorez chaque archétype de basketball dans HooperVault. Légende Splash, Meneur de Jeu, Protecteur de Cercle, Superstar à Deux Voies et plus.",
    url: "/fr/archetypes",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
};

const ICONS = {
  "two-way-superstar": "🛡️",
  "legendary-slasher": "⚔️",
  "floor-general": "⚡",
  "splash-legend": "🎯",
  "rim-protector": "🧱",
  "versatile-wing": "⭐",
};

export default function ArchetypesIndexPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Accueil", href: "/fr" }, { name: "Archétypes", href: "/fr/archetypes" }])} />
      <JsonLd data={buildItemListSchema(ARCHETYPES.map(a => ({ name: a.nameFr, url: `/fr/archetypes/${a.id}` })))} />
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-10">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-3">
              Styles de Jeu
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide mb-4">
              Archétypes
            </h1>
            <p className="text-lg text-[#A8A8B3]">
              Découvrez l'identité que votre Hooper peut devenir.
            </p>
          </div>
        </Container>
      </div>

      <Section>
        <Container>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ARCHETYPES.map((archetype) => (
              <Link
                key={archetype.id}
                href={`/fr/archetypes/${archetype.id}`}
                className="group glass-card rounded-2xl p-6 hover:bg-white/5 transition-all"
              >
                <div className="text-3xl mb-3">{ICONS[archetype.id as keyof typeof ICONS] || "🏀"}</div>
                <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide group-hover:text-[#F2CA50] transition-colors">
                  {archetype.nameFr}
                </h2>
                <p className="text-sm text-[#A8A8B3] mt-2 line-clamp-2">{archetype.descriptionFr}</p>
                <div className="mt-4 flex items-center gap-1 text-sm text-[#F2CA50]">
                  Voir l'Archétype <ChevronRight className="h-4 w-4" />
                </div>
              </Link>
            ))}
          </div>

          {/* Guide étendu : sept sections dans l'ordre imposé */}
          <div className="max-w-3xl mx-auto mt-16 space-y-12">
            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Chaque archétype en une phrase
              </h2>
              <ul className="space-y-3 text-[#A8A8B3] leading-relaxed">
                <li><strong className="text-white">Légende Splash :</strong> une menace extérieure qui gagne du espace par la portée à trois points et un tir rapide.</li>
                <li><strong className="text-white">Meneur de Jeu :</strong> un organisateur qui contrôle le tempo par la passe, la vision et le dribble.</li>
                <li><strong className="text-white">Slasheur Légendaire :</strong> un attaquant qui finit au cercle par la finition, le dunk et la vitesse.</li>
                <li><strong className="text-white">Protecteur de Cercle :</strong> un ancrage défensif qui verrouille la raquette par le contre, le rebond et la présence intérieure.</li>
                <li><strong className="text-white">Superstar à Deux Voies :</strong> elle marque efficacement et neutralise le meilleur joueur adverse.</li>
                <li><strong className="text-white">Ailier Polyvalent :</strong> aucun point faible, il comporte n'importe quel rôle sur le terrain.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Le compte des arbitrages : ce que l'archétype sacrifie
              </h2>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">
                Chaque archétype de basketball est un échange : ce que vous gagnez d'un côté, vous le payez de l'autre. Six archétypes, six comptes à régler avant de charger un preset dans le créateur de joueur.
              </p>
              <ul className="space-y-3 text-[#A8A8B3] leading-relaxed">
                <li><strong className="text-white">Légende Splash</strong> — vous gagnez : la portée à trois points attire son défenseur hors de la raquette et ouvre des couloirs pour toute l'équipe. Vous donnez : la défense intérieure et les duels physiques restent faibles, un grand intérieur vous chasse de l'autre côté du terrain.</li>
                <li><strong className="text-white">Meneur de Jeu</strong> — vous gagnez : chaque coéquipier devient meilleur, les doubles équipes ne vous coûtent pas le ballon. Vous donnez : votre volume de points personnel chute, sans finisseurs à côté beaucoup de passes ne débouchent sur rien.</li>
                <li><strong className="text-white">Slasheur Légendaire</strong> — vous gagnez : chaque pénétration se termine au cercle, même contre des défenseurs en place. Vous donnez : le tir extérieur reste la faille, les défenseurs vous laissent shooter de loin.</li>
                <li><strong className="text-white">Protecteur de Cercle</strong> — vous gagnez : chaque drive se heurte à votre main, votre rebond arrête la possession adverse. Vous donnez : la vitesse et le scoring extérieur souffrent, chaque changement sur un ailier rapide est un désavantage.</li>
                <li><strong className="text-white">Superstar à Deux Voies</strong> — vous gagnez : scorer efficace d'un côté, prise en charge du meilleur ailier adverse de l'autre. Vous donnez : aucune catégorie où vous êtes le meilleur, et l'équilibre demande l'investissement global le plus élevé.</li>
                <li><strong className="text-white">Ailier Polyvalent</strong> — vous gagnez : une réponse à chaque alignement adverse, gardien comme intérieur. Vous donnez : aucune compétence d'élite, vous perdez le duel direct contre le spécialiste sur son terrain favori.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Comment les skills se renforcent ou se gênent
              </h2>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">
                Un build fonctionne quand les 13 compétences tirent dans la même direction. Tir, mi-distance et clutch se renforcent mutuellement chez un shooteur ; contre et rebond se soutiennent chez un pivot. À l'inverse, certaines combinaisons se gênent : chaque skill consacré au tir extérieur d'un Protecteur de Cercle est un point enlevé à la défense intérieure qui fait son identité.
              </p>
              <p className="text-[#A8A8B3] leading-relaxed">
                Règle pratique : choisissez d'abord deux ou trois attributs centraux, laissez les autres suivre. Un build à 75 avec une cohérence interne battra un build à 85 aux compétences contradictoires — c'est vrai dans chaque archétype ci-dessus.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Un exemple reproductible : du preset au résultat simulé
              </h2>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">
                Prenons la Légende Splash : position Arrière (SG), preset « Meilleur build de shooteur » chargé dans l'outil — les 13 compétences sont pré-remplies, tir et mi-distance en tête, speed et clutch en soutien. Dans le simulateur, ce profil atteint un OVR potentiel de 84+, domine l'espacement et les fins de quart-temps, et la simulation d'une saison de 82 matchs le confirme : volume à trois points élevé, cartes de légende à la clé.
              </p>
              <p className="text-[#A8A8B3] leading-relaxed">
                Le même chemin existe pour chaque archétype : chargez le preset correspondant, vérifiez que les attributs centraux correspondent au compte des arbitrages ci-dessus, ajustez une ou deux compétences, puis lancez la simulation. Si le résultat s'écarte du profil visé, c'est qu'une compétence a été échangée contre une catégorie qui se gêne avec le cœur du build.
              </p>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Quel archétype pour quel style de jeu
              </h2>
              <ul className="space-y-3 text-[#A8A8B3] leading-relaxed">
                <li>Vous voulez régler le match depuis la ligne à trois points : <strong className="text-white">Légende Splash</strong>.</li>
                <li>Vous préférez faire briller vos coéquipiers et lire la défense : <strong className="text-white">Meneur de Jeu</strong>.</li>
                <li>Vous voulez attaquer le cercle et finir au-dessus de l'arceau : <strong className="text-white">Slasheur Légendaire</strong>.</li>
                <li>Vous aimez verrouiller la raquette et ramasser chaque rebond : <strong className="text-white">Protecteur de Cercle</strong>.</li>
                <li>Vous voulez prendre le meilleur joueur adverse des deux côtés : <strong className="text-white">Superstar à Deux Voies</strong>.</li>
                <li>Vous voulez une réponse à tout, sans point faible : <strong className="text-white">Ailier Polyvalent</strong>.</li>
              </ul>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Questions fréquentes
              </h2>
              <div className="space-y-4">
                <details className="group glass-card rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold list-none">
                    Peut-on choisir directement son archétype de basketball ?
                    <ChevronRight className="h-5 w-5 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                  </summary>
                  <div className="px-6 pb-6"><p className="text-[#A8A8B3] leading-relaxed">Non : l'archétype est déduit de votre position et de vos 13 compétences. Si le résultat ne vous convient pas, ajuster deux ou trois compétences suffit souvent à basculer vers l'archétype voisin.</p></div>
                </details>
                <details className="group glass-card rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold list-none">
                    Peut-on changer d'archétype après une simulation ?
                    <ChevronRight className="h-5 w-5 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                  </summary>
                  <div className="px-6 pb-6"><p className="text-[#A8A8B3] leading-relaxed">Oui : modifiez le build, appliquez les arbitrages vus plus haut et relancez la simulation de saison ; le profil se recalcule automatiquement.</p></div>
                </details>
                <details className="group glass-card rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold list-none">
                    Combien d'archétypes existe-t-il ?
                    <ChevronRight className="h-5 w-5 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                  </summary>
                  <div className="px-6 pb-6"><p className="text-[#A8A8B3] leading-relaxed">Six : Légende Splash, Meneur de Jeu, Slasheur Légendaire, Protecteur de Cercle, Superstar à Deux Voies et Ailier Polyvalent.</p></div>
                </details>
                <details className="group glass-card rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-[family-name:var(--font-space-grotesk)] text-white font-semibold list-none">
                    Comment vérifier qu'un archétype est fait pour moi ?
                    <ChevronRight className="h-5 w-5 text-[#A8A8B3] group-open:rotate-90 transition-transform flex-shrink-0 ml-4" />
                  </summary>
                  <div className="px-6 pb-6"><p className="text-[#A8A8B3] leading-relaxed">Chargez le preset de l'archétype dans le créateur de joueur, simulez une saison de 82 matchs et comparez les statistiques moyennes à ce que le style de jeu exige : volume à trois points pour un shooteur, contres et rebonds pour un intérieur.</p></div>
                </details>
              </div>
            </div>

            <div>
              <h2 className="font-[family-name:var(--font-anton)] text-2xl md:text-3xl text-white uppercase tracking-wide mb-4">
                Retour au constructeur : charger un preset
              </h2>
              <p className="text-[#A8A8B3] leading-relaxed mb-4">
                Le prochain step appartient au créateur de joueur : chargez le preset de votre archétype, ajustez les 13 compétences, puis simulez une saison complète de 82 matchs pour voir votre carrière se dérouler — de la draft des skills à la carte de légende.
              </p>
              <div className="space-y-3">
                {[
                  { id: "splash-legend", label: "Légende Splash — charger le preset", href: "/fr/build/preset?preset=best-shooter-build" },
                  { id: "floor-general", label: "Meneur de Jeu — charger le preset", href: "/fr/build/preset?preset=floor-general-build" },
                  { id: "legendary-slasher", label: "Slasheur Légendaire — charger le preset", href: "/fr/build/preset?preset=slasher-build" },
                  { id: "rim-protector", label: "Protecteur de Cercle — charger le preset", href: "/fr/build/preset?preset=rim-protector-build" },
                  { id: "two-way-superstar", label: "Superstar à Deux Voies — charger le preset", href: "/fr/build/preset?preset=two-way-star-build" },
                  { id: "versatile-wing", label: "Ailier Polyvalent — charger le preset", href: "/fr/build/preset?preset=complete-superstar-build" },
                ].map((p) => (
                  <Link key={p.id} href={p.href} className="group flex items-center justify-between glass-card rounded-xl p-4 hover:bg-white/5 transition-all">
                    <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">{p.label}</span>
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                  </Link>
                ))}
                <Link href="/fr/basketball-player-builder" className="group flex items-center justify-between rounded-xl border border-white/10 p-4 hover:bg-white/5 transition-all">
                  <span className="text-white font-medium text-sm group-hover:text-[#F2CA50] transition-colors">Ouvrir le créateur de joueur de basket</span>
                  <ChevronRight className="h-4 w-4 text-[#A8A8B3] group-hover:text-[#F2CA50]" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
