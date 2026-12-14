"use client";

import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { SeoPageHeader, SeoSection, RelatedLinks } from "@/components/seo/SeoPage";
import type { BuildTarget } from "@/data/seo-content";
import { ARCHETYPES, LEGEND_SKILL_PAGES } from "@/data/seo-content";
import { ATTRIBUTES, type Attribute } from "@/data/legends";
import { trackEvent } from "@/lib/analytics";

const ATTRIBUTE_LABELS: Record<Attribute, string> = {
  shooting: "3PT",
  mid_range: "Mid",
  finishing: "Finishing",
  dunk: "Dunk",
  passing: "Passing",
  ball_handle: "Handle",
  perimeter_defense: "Perim D",
  interior_defense: "Interior D",
  block: "Block",
  rebound: "Rebound",
  speed: "Speed",
  strength: "Strength",
  clutch: "Clutch",
};

const UI = {
  potential: { en: "Potential OVR", "zh-CN": "潜力总评", fr: "OVR Potentiel", de: "Potenzial-OVR", es: "OVR Potencial" },
  position: { en: "Position", "zh-CN": "位置", fr: "Poste", de: "Position", es: "Posición" },
  archetype: { en: "Archetype", "zh-CN": "球风", fr: "Archétype", de: "Archetyp", es: "Arquetipo" },
  attributeProfile: { en: "Attribute Profile", "zh-CN": "属性配置", fr: "Profil d'attributs", de: "Attributsprofil", es: "Perfil de Atributos" },
  recommendedSkills: { en: "Recommended Skills", "zh-CN": "推荐技能", fr: "Compétences recommandées", de: "Empfohlene Skills", es: "Habilidades Recomendadas" },
  howToBuild: { en: "How to Build This Hooper", "zh-CN": "如何构建这个 Hooper", fr: "Comment construire ce Hooper", de: "So baust du diesen Hooper", es: "Cómo Construir Este Hooper" },
  tryThisBuild: { en: "Use This Build", "zh-CN": "使用这个构建", fr: "Utiliser ce build", de: "Diesen Build nutzen", es: "Usar Este Build" },
  readyTitle: { en: "Ready to test this build?", "zh-CN": "准备好验证这个构建了吗？", fr: "Prêt à tester ce build ?", de: "Bereit, diesen Build zu testen?", es: "¿Listo para probar este build?" },
  readyBody: { en: "Take this build into the Player Builder and simulate a full season.", "zh-CN": "把这个构建带进球员打造器，模拟完整赛季。", fr: "Emmenez ce build dans le Player Builder et simulez une saison complète.", de: "Nimm diesen Build in den Player Builder und simuliere eine komplette Saison.", es: "Lleva este build al Creador de Jugadores y simula una temporada completa." },
  relatedArchetypes: { en: "Related Archetypes", "zh-CN": "相关球风", fr: "Archétypes associés", de: "Verwandte Archetypen", es: "Arquetipos Relacionados" },
  relatedLegends: { en: "Related Legend Skills", "zh-CN": "相关传奇技能", fr: "Compétences légendaires associées", de: "Verwandte legendäre Skills", es: "Habilidades Legendarias Relacionadas" },
  disclaimer: { en: "Player names and skill references are used for entertainment and informational purposes only.", "zh-CN": "球员名称及技能参考仅用于娱乐和信息展示。", fr: "Les noms de joueurs et les références de compétences sont utilisés uniquement à des fins de divertissement et d'information.", de: "Spielernamen und Skill-Referenzen werden nur zu Unterhaltungs- und Informationszwecken verwendet.", es: "Los nombres de los jugadores y las referencias de habilidades se utilizan únicamente con fines de entretenimiento e información." },
};

const DEFENSIVE_SKILL_PICKS: { attr: string; pick: string; why: string }[] = [
  { attr: "Shooting", pick: "Lowest available tier", why: "a center rim protector build barely shoots threes; save the points." },
  { attr: "Mid-Range", pick: "Low tier", why: "enough to punish open looks, nothing more." },
  { attr: "Finishing", pick: "Mid tier", why: "lets the big finish dump-offs around the rim." },
  { attr: "Dunk", pick: "Low tier", why: "not the job of a defensive anchor." },
  { attr: "Passing", pick: "Low tier", why: "short rolls and outlet passes only need a baseline." },
  { attr: "Ball Handling", pick: "Lowest available tier", why: "a center never brings the ball up." },
  { attr: "Perimeter Defense", pick: "Mid tier", why: "adds switch versatility on the perimeter." },
  { attr: "Interior Defense", pick: "Top tier", why: "the defensive core of this build." },
  { attr: "Block", pick: "Top tier", why: "the signature stat of a rim protector build." },
  { attr: "Rebound", pick: "High tier", why: "finishes the defensive possession and wins the glass." },
  { attr: "Speed", pick: "Low tier", why: "a defensive center can afford to be slow." },
  { attr: "Strength", pick: "High tier", why: "holds position against post-ups and box-outs." },
  { attr: "Clutch", pick: "Low tier", why: "free up points for the defensive core." },
];

function DefensiveBuildSections() {
  return (
    <>
      <div className="mt-8 glass-card rounded-2xl p-6 md:p-8">
        <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">
          Why a defensive build wins games in the 82-game sim
        </h2>
        <p className="text-[#A8A8B3] leading-relaxed mb-4">
          HooperVault&apos;s archetype pages define the Rim Protector by four attributes: block, interior defense, rebound and strength.
          Those four form the defensive core of any best defensive build, and the season simulator rewards them — rebounding and interior
          defense feed directly into your per-game rebound line, while a higher overall lifts your win probability across the 82-game schedule.
        </p>
        <p className="text-[#A8A8B3] leading-relaxed">
          A defensive build is also a consistent build: it does not depend on hot shooting nights. If you want one rim protector build to
          grind out a full season, this is the template to copy.
        </p>
      </div>

      <div className="mt-8 glass-card rounded-2xl p-6 md:p-8">
        <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">
          Step by step: the 13 skill picks for this build
        </h2>
        <ul className="space-y-3">
          {DEFENSIVE_SKILL_PICKS.map((p) => (
            <li key={p.attr} className="flex items-start gap-3 bg-[#1a1c20]/50 p-3 rounded-lg border border-white/5 text-sm">
              <ArrowRight className="h-4 w-4 text-[#F2CA50] mt-0.5 shrink-0" />
              <span className="text-white">
                <span className="font-bold">{p.attr}:</span> {p.pick} — <span className="text-[#A8A8B3]">{p.why}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 glass-card rounded-2xl p-6 md:p-8">
        <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">
          Rim Protector or Two-Way Superstar: where this build can end up
        </h2>
        <p className="text-[#A8A8B3] leading-relaxed mb-4">
          HooperVault judges archetypes from your final attributes. Keep block at the top with interior defense and rebound close behind,
          and this defensive build lands as a Rim Protector — the pure anchor version.
        </p>
        <p className="text-[#A8A8B3] leading-relaxed">
          Push shooting, finishing or perimeter defense over the threshold while keeping a defensive attribute elite, and the same point
          spread can flip to Two-Way Superstar. Both are valid endpoints for the best defensive build; pick the anchor if you love blocks,
          the two-way star if you want to score too.
        </p>
      </div>

      <div className="mt-8 glass-card rounded-2xl p-6 md:p-8">
        <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">
          A second look: the lockdown defender version
        </h2>
        <p className="text-[#A8A8B3] leading-relaxed">
          Prefer clamping guards to protecting the paint? See the{" "}
          <Link href="/en/builds/lockdown-defender-build" className="text-[#F2CA50] underline underline-offset-2 hover:text-[#F2CA50]/80">
            lockdown defender build
          </Link>{" "}
          — the perimeter-first sibling of this defensive build, built around perimeter defense and speed instead of block and interior defense.
        </p>
      </div>

      <div className="mt-8 glass-card rounded-2xl p-6 md:p-8">
        <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">
          FAQ: does defense matter in the season sim
        </h2>
        <div className="space-y-5">
          <div>
            <h3 className="text-white font-bold mb-1">Does defense change my record in the 82-game sim?</h3>
            <p className="text-[#A8A8B3] text-sm leading-relaxed">Yes. Your overall rating, driven by all 13 skill picks including block and interior defense, feeds directly into your team&apos;s win probability each game.</p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-1">Which stats show up for a rim protector build?</h3>
            <p className="text-[#A8A8B3] text-sm leading-relaxed">Rebound, strength and interior defense drive your per-game rebounding line, so a defensive build shows up on the glass night after night.</p>
          </div>
          <div>
            <h3 className="text-white font-bold mb-1">Can a defensive build win a title?</h3>
            <p className="text-[#A8A8B3] text-sm leading-relaxed">Playoff win probability scales with overall, so a maxed-out rim protector build competes like any other high-rated build — qualify with 38+ wins and battle through the bracket.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 glass-card rounded-2xl p-6 md:p-8 text-center">
        <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">
          Build it now
        </h2>
        <p className="text-[#A8A8B3] mb-6">
          Copy the 13 skill picks above into the player builder and simulate a full 82-game season with your own rim protector build.
        </p>
        <Button asChild href="/en/basketball-player-builder" variant="primary" size="lg">
          <span className="flex items-center justify-center gap-2">
            build a nba player <ChevronRight className="h-5 w-5" />
          </span>
        </Button>
      </div>
    </>
  );
}

function t(key: keyof typeof UI, lang: "en" | "zh-CN" | "fr" | "de" | "es"): string {
  return UI[key][lang];
}

export function BuildGuidePage({ build, lang }: { build: BuildTarget; lang: "en" | "zh-CN" | "fr" | "de" | "es" }) {
  const isZh = lang === "zh-CN";
  const isFr = lang === "fr";
  const isDe = lang === "de";
  const isEs = lang === "es";
  const title = isEs ? build.titleEs : isDe ? build.titleDe : isFr ? build.titleFr : isZh ? build.titleZh : build.title;
  const description = isEs ? build.descriptionEs : isDe ? build.descriptionDe : isFr ? build.descriptionFr : isZh ? build.descriptionZh : build.description;
  const archetype = isEs ? build.archetypeEs : isDe ? build.archetypeDe : isFr ? build.archetypeFr : isZh ? build.archetypeZh : build.archetype;
  const position = isEs ? build.positionEs : isDe ? build.positionDe : isFr ? build.positionFr : isZh ? build.positionZh : build.position;
  const summary = isEs ? build.summaryEs : isDe ? build.summaryDe : isFr ? build.summaryFr : isZh ? build.summaryZh : build.summary;

  const attributeBars = (Object.entries(build.targetAttrs) as [Attribute, number][])
    .sort((a, b) => b[1] - a[1])
    .map(([attr, value]) => ({ attr, label: ATTRIBUTE_LABELS[attr], value }));

  const ctaHref = `/${lang}/build/mode?preset=${build.slug}`;
  const trackUseBuild = (position: string) =>
    trackEvent("build_use_click", { build_id: build.slug, source: "build-guide", position, lang });

  const relatedArchetypeLinks = ARCHETYPES.slice(0, 3).map((a) => ({
    href: `/${lang}/archetypes/${a.id}`,
    label: isEs ? a.nameEs : isDe ? a.nameDe : isFr ? a.nameFr : isZh ? a.nameZh : a.name,
  }));

  const relatedLegendLinks = LEGEND_SKILL_PAGES.slice(0, 3).map((l) => ({
    href: `/${lang}/legends/${l.id}`,
    label: isEs ? l.displayNameEs : isDe ? l.displayNameDe : isFr ? l.displayNameFr : isZh ? l.displayNameZh : l.displayName,
  }));

  return (
    <>
      <SeoPageHeader
        title={title}
        subtitle={description}
        ctaHref={ctaHref}
        ctaLabel={t("tryThisBuild", lang)}
        lang={lang}
        onCtaClick={() => trackUseBuild("hero")}
      />

      <SeoSection>
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="text-[10px] uppercase tracking-widest text-[#A8A8B3] mb-2">{t("position", lang)}</div>
            <div className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F2CA50]">{position}</div>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="text-[10px] uppercase tracking-widest text-[#A8A8B3] mb-2">{t("archetype", lang)}</div>
            <div className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">{archetype}</div>
          </div>
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="text-[10px] uppercase tracking-widest text-[#A8A8B3] mb-2">{t("potential", lang)}</div>
            <div className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-[#F2CA50]">{build.potentialOvr}+</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6">
              {t("attributeProfile", lang)}
            </h2>
            <div className="space-y-4">
              {attributeBars.map(({ attr, label, value }) => (
                <div key={attr} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#A8A8B3]">{label}</span>
                    <span className="font-bold text-white">{value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#F2CA50]"
                      style={{ width: `${Math.min(value, 99)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 md:p-8">
            <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-6">
              {t("recommendedSkills", lang)}
            </h2>
            <ul className="space-y-3">
              {build.recommendedSkills.map((skillId) => {
                // Map skill IDs to readable names (best-effort)
                const nameMap: Record<string, string> = {
                  "deep-range": "Deep Range",
                  "clutch-shooter": "Clutch Shooter",
                  "off-ball-gravity": "Off-Ball Gravity",
                  "basketball-iq": "Basketball IQ",
                  "mamba-mentality": "Mamba Mentality",
                  "mamba-focus": "Mamba Focus",
                  "perimeter-lock": "Perimeter Lock",
                  "midrange-mastery": "Midrange Mastery",
                  "backboard-breaker": "Backboard Breaker",
                  "post-presence": "Post Presence",
                  "footwork-master": "Footwork Master",
                  "fundamental-d": "Fundamental Defense",
                  "rim-protector": "Rim Protector",
                  "rebound-machine": "Rebound Machine",
                  "court-vision": "Court Vision",
                  "no-look-pass": "No-Look Pass",
                };
                return (
                  <li key={skillId} className="flex items-center gap-3 bg-[#1a1c20]/50 p-3 rounded-lg border border-white/5">
                    <ArrowRight className="h-4 w-4 text-[#F2CA50]" />
                    <span className="text-white">{nameMap[skillId] || skillId}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-8 glass-card rounded-2xl p-6 md:p-8">
          <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">
            {t("howToBuild", lang)}
          </h2>
          <p className="text-[#A8A8B3] text-lg leading-relaxed">{summary}</p>
          <div className="mt-6">
            <Button asChild href={ctaHref} variant="primary" size="lg">
              <span className="flex items-center justify-center gap-2" onClick={() => trackUseBuild("inline")}>
                {t("tryThisBuild", lang)} <ChevronRight className="h-5 w-5" />
              </span>
            </Button>
          </div>
        </div>

        {build.slug === "best-defensive-build" && lang === "en" && <DefensiveBuildSections />}

        <div className="mt-8 glass-card rounded-2xl p-6 md:p-8 text-center">
          <h2 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-3">
            {t("readyTitle", lang)}
          </h2>
          <p className="text-[#A8A8B3] mb-6">{t("readyBody", lang)}</p>
          <Button asChild href={ctaHref} variant="primary" size="lg" fullWidth>
            <span className="flex items-center justify-center gap-2" onClick={() => trackUseBuild("bottom")}>
              {t("tryThisBuild", lang)} <ChevronRight className="h-5 w-5" />
            </span>
          </Button>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4">
              {t("relatedArchetypes", lang)}
            </h3>
            <RelatedLinks links={relatedArchetypeLinks} lang={lang} />
          </div>
          <div>
            <h3 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase tracking-wide mb-4">
              {t("relatedLegends", lang)}
            </h3>
            <RelatedLinks links={relatedLegendLinks} lang={lang} />
          </div>
        </div>

        <p className="mt-12 text-xs text-[#A8A8B3]/60 text-center">{t("disclaimer", lang)}</p>
      </SeoSection>
    </>
  );
}
