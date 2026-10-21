import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos de Uso",
  description: "Términos de uso de HooperVault. Lee las reglas y políticas para usar nuestra plataforma de simulador de builds de baloncesto.",
  alternates: {
    canonical: "/es/terms",
    languages: { en: "/en/terms", "zh-CN": "/zh-CN/terms", fr: "/fr/terms", de: "/de/terms", es: "/es/terms", "x-default": "/en/terms" },
  },
  robots: { index: false, follow: true },
};

export default function TermsofUsePage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-black tracking-tight text-white">Términos de Uso</h1>
      <p className="mt-4 max-w-md text-[#A8A8B3]">Esta página está en construcción. Vuelve pronto para la experiencia completa de HooperVault.</p>
    </div>
  );
}
