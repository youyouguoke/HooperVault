import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegendSkillPageComponent } from "@/components/seo/LegendSkillPage";
import { JsonLd, buildBreadcrumbList, buildArticleSchema } from "@/components/seo/JsonLd";
import { LEGEND_SKILL_PAGES, getLegendSkillPageById } from "@/data/seo-content";

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGEND_SKILL_PAGES.map((legend) => ({ slug: legend.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const legend = getLegendSkillPageById(slug);
  if (!legend) return { title: "Habilidad legendaria no encontrada" };
  return {
    title: `${legend.displayNameEs} Habilidades Legendarias`,
    description: legend.descriptionEs,
    keywords: legend.keywordsEs,
    openGraph: {
      type: "article",
      title: `${legend.displayNameEs} Habilidades Legendarias`,
      description: legend.descriptionEs,
      url: `/es/legends/${legend.id}`,
      siteName: "HooperVault",
      images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
      locale: "es_ES",
    },
    alternates: {
      canonical: `/es/legends/${legend.id}`,
      languages: {
        en: `/en/legends/${legend.id}`,
        "zh-CN": `/zh-CN/legends/${legend.id}`,
        fr: `/fr/legends/${legend.id}`,
        de: `/de/legends/${legend.id}`,
        es: `/es/legends/${legend.id}`,
        "x-default": `/en/legends/${legend.id}`,
      },
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const legend = getLegendSkillPageById(slug);
  if (!legend) return notFound();
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Inicio", href: "/es" },
        { name: "Habilidades Legendarias", href: "/es/legends" },
        { name: legend.displayNameEs, href: `/es/legends/${legend.id}` },
      ])} />
      <JsonLd data={buildArticleSchema({ title: `${legend.displayNameEs} Habilidades Legendarias`, description: legend.descriptionEs, url: `/es/legends/${legend.id}` })} />
      <LegendSkillPageComponent legend={legend} lang="es" />
    </>
  );
}
