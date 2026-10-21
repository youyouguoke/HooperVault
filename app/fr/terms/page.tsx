import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions d'utilisation",
  description: "Conditions d'utilisation de HooperVault. Consultez les règles et directives pour utiliser notre plateforme de simulateur de build basketball.",
  alternates: {
    canonical: "/fr/terms",
    languages: { en: "/en/terms", "zh-CN": "/zh-CN/terms", fr: "/fr/terms", de: "/de/terms", es: "/es/terms", "x-default": "/en/terms" },
  },
  robots: { index: false, follow: true },
};

export default function TermsofUsePage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-black tracking-tight text-white">Conditions d'utilisation</h1>
      <p className="mt-4 max-w-md text-[#A8A8B3]">Cette page est en construction. Revenez bientôt pour découvrir l'expérience HooperVault complète.</p>
    </div>
  );
}
