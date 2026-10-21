import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: "Datenschutzerklärung von HooperVault. Erfahre, wie wir deine personenbezogenen Daten auf unserem Basketball-Build-Simulator sammeln, nutzen und schützen.",
  alternates: {
    canonical: "/de/privacy",
    languages: { en: "/en/privacy", "zh-CN": "/zh-CN/privacy", fr: "/fr/privacy", de: "/de/privacy", es: "/es/privacy", "x-default": "/en/privacy" },
  },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-black tracking-tight text-white">Datenschutzerklärung</h1>
      <p className="mt-4 max-w-md text-[#A8A8B3]">Diese Seite befindet sich im Aufbau. Schau bald wieder vorbei für das komplette HooperVault-Erlebnis.</p>
    </div>
  );
}
