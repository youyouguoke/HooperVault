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
  if (!build) return { title: "Build nicht gefunden" };
  return {
    title: build.titleDe,
    description: build.descriptionDe,
    keywords: build.keywordsDe,
    openGraph: {
      type: "article",
      title: build.titleDe,
      description: build.descriptionDe,
      url: `/de/builds/${build.slug}`,
      siteName: "HooperVault",
      images: [{ url: "/images/og-default.jpg", width: 1200, height: 630 }],
      locale: "de_DE",
    },
    alternates: {
      canonical: `/de/builds/${build.slug}`,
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
        { name: "Startseite", href: "/de" },
        { name: "Build-Guides", href: "/de/builds" },
        { name: build.titleDe, href: `/de/builds/${build.slug}` },
      ])} />
      <JsonLd data={buildArticleSchema({ title: build.titleDe, description: build.descriptionDe, url: `/de/builds/${build.slug}` })} />
      <PageEvent event="build_guide_view" data={{ build_id: build.slug, lang: "de" }} />
      <BuildGuidePage build={build} lang="de" />
    </>
  );
}
