import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Politique de confidentialité de HooperVault. Découvrez comment nous collectons, utilisons et protégeons vos informations personnelles sur notre simulateur de build basketball.",
  alternates: {
    canonical: "/fr/privacy",
    languages: { en: "/en/privacy", "zh-CN": "/zh-CN/privacy", fr: "/fr/privacy", de: "/de/privacy", es: "/es/privacy", "x-default": "/en/privacy" },
  },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-black tracking-tight text-white">Politique de confidentialité</h1>
      <p className="mt-4 max-w-md text-[#A8A8B3]">Cette page est en construction. Revenez bientôt pour découvrir l'expérience HooperVault complète.</p>
    </div>
  );
}
