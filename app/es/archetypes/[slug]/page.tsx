import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchetypePage } from "@/components/seo/ArchetypePage";
import { JsonLd, buildBreadcrumbList, buildArticleSchema } from "@/components/seo/JsonLd";
import { ARCHETYPES, getArchetypeById } from "@/data/seo-content";
import { PageEvent } from "@/components/analytics/PageEvent";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARCHETYPES.map((archetype) => ({ slug: archetype.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const archetype = getArchetypeById(slug);
  if (!archetype) return { title: "Arquetipo no encontrado" };
  return {
    title: `Arquetipo ${archetype.nameEs}`,
    description: archetype.descriptionEs,
    keywords: archetype.keywordsEs,
    openGraph: {
      type: "article",
      title: `Arquetipo ${archetype.nameEs}`,
      description: archetype.descriptionEs,
      url: `/es/archetypes/${archetype.id}`,
      siteName: "HooperVault",
      images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
      locale: "es_ES",
    },
    alternates: {
      canonical: `/es/archetypes/${archetype.id}`,
      languages: {
        en: `/en/archetypes/${archetype.id}`,
        "zh-CN": `/zh-CN/archetypes/${archetype.id}`,
        fr: `/fr/archetypes/${archetype.id}`,
        de: `/de/archetypes/${archetype.id}`,
        es: `/es/archetypes/${archetype.id}`,
        "x-default": `/en/archetypes/${archetype.id}`,
      },
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const archetype = getArchetypeById(slug);
  if (!archetype) return notFound();
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Inicio", href: "/es" },
        { name: "Arquetipos", href: "/es/archetypes" },
        { name: archetype.nameEs, href: `/es/archetypes/${archetype.id}` },
      ])} />
      <JsonLd data={buildArticleSchema({ title: `Arquetipo ${archetype.nameEs}`, description: archetype.descriptionEs, url: `/es/archetypes/${archetype.id}` })} />
      <PageEvent event="archetype_view" data={{ archetype_id: archetype.id, lang: "es" }} />
      <ArchetypePage archetype={archetype} lang="es" />
    </>
  );
}
