import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nutzungsbedingungen",
  description: "Nutzungsbedingungen von HooperVault. Lies die Regeln und Richtlinien für die Nutzung unserer Basketball-Build-Simulator-Plattform.",
  alternates: {
    canonical: "/de/terms",
    languages: { en: "/en/terms", "zh-CN": "/zh-CN/terms", fr: "/fr/terms", de: "/de/terms", es: "/es/terms", "x-default": "/en/terms" },
  },
  robots: { index: false, follow: true },
};

export default function TermsofUsePage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-black tracking-tight text-white">Nutzungsbedingungen</h1>
      <p className="mt-4 max-w-md text-[#A8A8B3]">Diese Seite befindet sich im Aufbau. Schau bald wieder vorbei für das komplette HooperVault-Erlebnis.</p>
    </div>
  );
}
