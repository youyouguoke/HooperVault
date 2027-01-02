import type { MetadataRoute } from "next";
import { BUILDS, LEGEND_SKILL_PAGES, ARCHETYPES } from "@/data/seo-content";

export const dynamic = "force-static";

const SITE_URL = "https://hoopervault.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/en`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/zh-CN`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/fr`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/de`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/es`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/en/guides`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/zh-CN/guides`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/de/guides`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/es/guides`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/fr/guides`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/en/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/zh-CN/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/de/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/es/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/fr/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/en/builds`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/zh-CN/builds`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/de/builds`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/es/builds`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/fr/builds`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/en/archetypes`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/zh-CN/archetypes`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/de/archetypes`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/es/archetypes`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/fr/archetypes`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/en/legends`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/zh-CN/legends`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/de/legends`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/es/legends`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/fr/legends`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/en/leaderboard`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/zh-CN/leaderboard`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/de/leaderboard`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/es/leaderboard`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/fr/leaderboard`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/en/challenge`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/zh-CN/challenge`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/de/challenge`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/es/challenge`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/fr/challenge`, lastModified: now, changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/en/build/mode`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/zh-CN/build/mode`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/de/build/mode`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/es/build/mode`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/fr/build/mode`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/basketball-player-builder`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/nba-draft-simulator`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/nba-team-builder`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/nba-career-simulator`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/random-nba-player-generator`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/hooper-lab`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/de/basketball-player-builder`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/es/basketball-player-builder`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/fr/basketball-player-builder`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/build-a-bucket`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/buildabucket`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/build-a-bucket-nba-game`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/zh-CN/build-a-bucket-nba-game`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/de/build-a-bucket-nba-game`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/es/build-a-bucket-nba-game`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/fr/build-a-bucket-nba-game`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/en/build-a-hooper`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/build-a-player-nba`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/en/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/de/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/es/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/fr/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/en/blog/build-a-bucket-nba-game`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/de/blog/build-a-bucket-nba-game`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/es/blog/build-a-bucket-nba-game`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/fr/blog/build-a-bucket-nba-game`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/en/blog/how-to-get-99-overall`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/de/blog/how-to-get-99-overall`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/es/blog/how-to-get-99-overall`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/fr/blog/how-to-get-99-overall`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/en/blog/classic-vs-blind-vs-chaos`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/de/blog/classic-vs-blind-vs-chaos`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/es/blog/classic-vs-blind-vs-chaos`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/fr/blog/classic-vs-blind-vs-chaos`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/en/blog/best-archetypes-ranked`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/de/blog/best-archetypes-ranked`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/es/blog/best-archetypes-ranked`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/fr/blog/best-archetypes-ranked`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/en/blog/basketball-player-builder-achievements`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/de/blog/basketball-player-builder-achievements`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/es/blog/basketball-player-builder-achievements`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/fr/blog/basketball-player-builder-achievements`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    // NOTE: en/privacy + en/terms are noindex (utility pages) — intentionally
    // excluded from sitemap (sitemap must only list indexable URLs).

    // NOTE: zh-CN/basketball-player-builder + zh-CN/blog are noindex — excluded.
    { url: `${SITE_URL}/zh-CN/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/zh-CN/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  // Dynamic build pages
  const buildPages: MetadataRoute.Sitemap = BUILDS.flatMap((build) => [
    { url: `${SITE_URL}/en/builds/${build.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/zh-CN/builds/${build.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/de/builds/${build.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/es/builds/${build.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/fr/builds/${build.slug}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
  ]);

  // Dynamic legend pages
  const legendPages: MetadataRoute.Sitemap = LEGEND_SKILL_PAGES.flatMap((legend) => [
    { url: `${SITE_URL}/en/legends/${legend.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/zh-CN/legends/${legend.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/fr/legends/${legend.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/de/legends/${legend.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/es/legends/${legend.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
  ]);

  // Dynamic archetype pages
  const archetypePages: MetadataRoute.Sitemap = ARCHETYPES.flatMap((archetype) => [
    { url: `${SITE_URL}/en/archetypes/${archetype.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/zh-CN/archetypes/${archetype.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/fr/archetypes/${archetype.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/de/archetypes/${archetype.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${SITE_URL}/es/archetypes/${archetype.id}`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.6 },
  ]);

  return [...staticPages, ...buildPages, ...legendPages, ...archetypePages];
}
