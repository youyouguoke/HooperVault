import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BuildGuidePage } from "@/components/seo/BuildGuidePage";
import { JsonLd, buildBreadcrumbList, buildArticleSchema } from "@/components/seo/JsonLd";
import { BUILDS, getBuildBySlug } from "@/data/seo-content";
import { PageEvent } from "@/components/analytics/PageEvent";

export const dynamicParams = false;

export function generateStaticParams() {
  return BUILDS.map((build) => ({ slug: build.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const build = getBuildBySlug(slug);
  if (!build) return { title: "Build Introuvable" };
  return {
    title: build.titleFr,
    description: build.descriptionFr,
    keywords: build.keywordsFr,
    openGraph: {
      type: "article",
      title: build.titleFr,
      description: build.descriptionFr,
      url: `/fr/builds/${build.slug}`,
      siteName: "HooperVault",
      images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
      locale: "fr_FR",
    },
    alternates: {
      canonical: `/fr/builds/${build.slug}`,
      languages: {
        en: `/en/builds/${build.slug}`,
        "zh-CN": `/zh-CN/builds/${build.slug}`,
        fr: `/fr/builds/${build.slug}`,
        de: `/de/builds/${build.slug}`, es: `/es/builds/${build.slug}`,
        "x-default": `/en/builds/${build.slug}`,
      },
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const build = getBuildBySlug(slug);
  if (!build) return notFound();
  return (
    <>
      <JsonLd data={buildBreadcrumbList([
        { name: "Accueil", href: "/fr" },
        { name: "Guides de Builds", href: "/fr/builds" },
        { name: build.titleFr, href: `/fr/builds/${build.slug}` },
      ])} />
      <JsonLd data={buildArticleSchema({ title: build.titleFr, description: build.descriptionFr, url: `/fr/builds/${build.slug}` })} />
      <PageEvent event="build_guide_view" data={{ build_id: build.slug, lang: "fr" }} />
      <BuildGuidePage build={build} lang="fr" />
    </>
  );
}
