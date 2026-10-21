import type { Metadata } from "next";
import { Challenge } from "@/components/challenge/Challenge";
import { JsonLd, buildBreadcrumbList } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Vault-Challenge — Täglicher Draft-Prompt",
  description: "Jeden Tag eine neue Vault-Challenge. Baue unter einer gemeinsamen Einschränkung und vergleiche dein Ergebnis mit der Community im HooperVault-Leaderboard.",
  keywords: ["hooper vault", "basketball spieler builder", "vault challenge", "täglicher draft", "nba build game"],
  openGraph: {
    type: "website",
    siteName: "HooperVault",
    title: "Tägliche Challenge",
    description: "Jeden Tag ein neuer Draft-Prompt. Baue unter einer gemeinsamen Einschränkung und vergleiche dein Ergebnis mit der Community.",
    url: "/de/challenge",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
    locale: "de_DE",
  },
  alternates: {
    canonical: "/de/challenge",
    languages: {
      en: "/en/challenge",
      "zh-CN": "/zh-CN/challenge",
      fr: "/fr/challenge",
      de: "/de/challenge",
      es: "/es/challenge",
      "x-default": "/en/challenge",
    },
  },
  robots: { index: true, follow: true },
};

export default function DailyChallengePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbList([{ name: "Startseite", href: "/de" }, { name: "Tägliche Challenge", href: "/de/challenge" }])} />
      <Challenge lang="de" />
    </>
  );
}
