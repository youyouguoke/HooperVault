import type { Metadata } from "next";
import { Challenge } from "@/components/challenge/Challenge";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Défi du Vault — Prompt de draft quotidien",
  description: "Un nouveau Défi Vault chaque jour. Construisez sous une contrainte commune, puis comparez vos résultats avec la communauté sur le classement HooperVault.",
  keywords: ["hooper vault", "créateur de joueur de basket", "défi vault", "draft quotidien", "jeu de build NBA"],
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Défi quotidien",
    description: "Un nouveau prompt de draft chaque jour. Construisez sous une contrainte commune, puis comparez vos résultats avec la communauté.",
    url: "/fr/challenge",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "fr_FR",
  },
  alternates: {
    canonical: "/fr/challenge",
    languages: {
      en: "/en/challenge",
      "zh-CN": "/zh-CN/challenge",
      fr: "/fr/challenge",
      de: "/de/challenge",
      es: "/es/challenge",
    },
  },
  robots: { index: true, follow: true },
};

export default function DailyChallengePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Accueil", href: "/fr" }, { name: "Défi quotidien", href: "/fr/challenge" }])} />
      <Challenge lang="fr" />
    </>
  );
}
