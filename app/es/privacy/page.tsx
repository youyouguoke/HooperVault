import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad de HooperVault. Descubre cómo recopilamos, usamos y protegemos tus datos personales en nuestro simulador de builds de baloncesto.",
  alternates: {
    canonical: "/es/privacy",
    languages: { en: "/en/privacy", "zh-CN": "/zh-CN/privacy", fr: "/fr/privacy", de: "/de/privacy", es: "/es/privacy", "x-default": "/en/privacy" },
  },
  robots: { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-black tracking-tight text-white">Política de Privacidad</h1>
      <p className="mt-4 max-w-md text-[#A8A8B3]">Esta página está en construcción. Vuelve pronto para la experiencia completa de HooperVault.</p>
    </div>
  );
}
