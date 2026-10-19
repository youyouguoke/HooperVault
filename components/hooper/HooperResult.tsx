"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import {
  Radar,
  RadarChart as ReRadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import {
  ATTRIBUTES,
  type Attribute,
  POSITION_MODIFIERS,
} from "@/data/legends";
import {
  getSkillById,
  type PlayerSkill,
  type LegendaryPlayer,
  type HistoricTeam,
} from "@/data/teams";
import {
  Trophy,
  Share2,
  RefreshCw,
  Swords,
  Zap,
  Shield,
  Star,
  Dices,
  Flame,
  Medal,
  Crown,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Radar as RadarChartIcon,
} from "lucide-react";
import { ShareModal } from "@/components/ui/ShareModal";
import { trackEvent } from "@/lib/analytics";
import { ARCHETYPES as SEO_ARCHETYPES } from "@/data/seo-content";
import Link from "next/link";
import { deterministicIndex, generatePlayerName } from "@/lib/seeded-names";
import {
  computeStrengths,
  computeWeaknesses,
  ATTRIBUTE_LABELS_ZH,
  type AttributeMap,
} from "@/lib/build-analysis";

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

const PLAYOFF_ROUND_EMOJI: Record<string, string> = {
  "First Round": "🏀",
  "Conference Semifinals": "🔥",
  "Conference Finals": "⚡",
  "NBA Finals": "🏆",
};

const ARCHETYPES = [
  {
    name: "Two-Way Superstar",
    icon: Shield,
    desc: "Elite on both ends of the floor.",
    conditions: (attrs: Record<Attribute, number>) =>
      (attrs.perimeter_defense >= 80 || attrs.interior_defense >= 80 || attrs.block >= 80) &&
      (attrs.shooting >= 80 || attrs.finishing >= 80 || attrs.mid_range >= 80),
  },
  {
    name: "Legendary Slasher",
    icon: Swords,
    desc: "Unstoppable at the rim.",
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.finishing >= 85 && attrs.dunk >= 80 && attrs.speed >= 75,
  },
  {
    name: "Floor General",
    icon: Zap,
    desc: "Controls the tempo.",
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.passing >= 85 && attrs.ball_handle >= 80 && attrs.speed >= 75,
  },
  {
    name: "Splash Legend",
    icon: Star,
    desc: "Elite perimeter threat.",
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.shooting >= 85 && attrs.mid_range >= 75,
  },
  {
    name: "Rim Protector",
    icon: Shield,
    desc: "Anchor of the defense.",
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.block >= 85 && (attrs.interior_defense >= 80 || attrs.rebound >= 80),
  },
  {
    name: "Versatile Wing",
    icon: Swords,
    desc: "No weaknesses, all-around threat.",
    conditions: (attrs: Record<Attribute, number>) => {
      const vals = Object.values(attrs);
      return vals.every((v) => v >= 70) && vals.reduce((a, b) => a + b, 0) / vals.length >= 78;
    },
  }];

// 10 cartoon basketball avatars — picked by slug hash for consistency
const CARTOON_AVATARS = [
  "/images/cartoon-avatars/avatar-01.jpg",
  "/images/cartoon-avatars/avatar-02.jpg",
  "/images/cartoon-avatars/avatar-03.jpg",
  "/images/cartoon-avatars/avatar-04.jpg",
  "/images/cartoon-avatars/avatar-05.jpg",
  "/images/cartoon-avatars/avatar-06.jpg",
  "/images/cartoon-avatars/avatar-07.jpg",
  "/images/cartoon-avatars/avatar-08.jpg",
  "/images/cartoon-avatars/avatar-09.jpg",
  "/images/cartoon-avatars/avatar-10.jpg"];

function hashSlug(s: string): number {
  let hash = 0;
  for (let i = 0; i < s.length; i++) {
    hash = ((hash << 5) - hash + s.charCodeAt(i)) & 0xffffffff;
  }
  hash ^= hash >>> 16;
  hash = (hash * 0x85ebca6b) & 0xffffffff;
  hash ^= hash >>> 13;
  hash = (hash * 0xc2b2ae35) & 0xffffffff;
  hash ^= hash >>> 16;
  return Math.abs(hash);
}

type HooperApiData = {
  slug: string;
  position: string;
  mode: string;
  seed: number;
  history: string;
  overall: number;
  archetype: string;
  first_name: string | null;
  last_name: string | null;
  custom_image: string | null;
  season_wins: number | null;
  season_losses: number | null;
  ppg: number | null;
  rpg: number | null;
  apg: number | null;
  championship: number | null;
  playoffs: SimResult["playoffs"] | null;
  created_at: string;
};

type SimResult = {
  customName: string;
  customImage: string | null;
  overall: number;
  position: string;
  mode: string;
  seed: number;
  history: string;
  archetype: string;
  attributes: Record<string, number>;
  season: { wins: number; losses: number; ppg: number; rpg: number; apg: number };
  playoffs: {
    qualified: boolean;
    seed: number;
    champion: boolean;
    series: { round: string; opponent: string; wins: number; losses: number; result: string }[];
  };
  awards: string[];
  timestamp: number;
};

function parseHistory(history: string): (PlayerSkill & { player: LegendaryPlayer; team: HistoricTeam })[] {
  return history
    .split(",")
    .map((id) => getSkillById(id))
    .filter(Boolean) as (PlayerSkill & { player: LegendaryPlayer; team: HistoricTeam })[];
}

const UI = {
  legendSecured: { en: "Legend Secured", "zh-CN": "传奇已锁定" },
  yourHooperLegacy: { en: "Your Hooper Legacy", "zh-CN": "你的 Hooper 传奇" },
  loading: { en: "Loading Hooper legacy...", "zh-CN": "正在加载 Hooper 传奇..." },
  noBuild: { en: "Build a Hooper", "zh-CN": "Build a Hooper" },
  noBuildDesc: { en: "No Hooper build found here yet. Build your Hooper first, and your legacy card will appear on this page.", "zh-CN": "这里还没有找到 Hooper 构建。先打造你的 Hooper，传奇卡会显示在此页面。" },
  notFound: { en: "Hooper Not Found", "zh-CN": "未找到 Hooper" },
  notFoundDesc: { en: "We couldn't find a build with that slug in the vault.", "zh-CN": "在 Vault 中找不到该编号的构建。" },
  buildAnother: { en: "Build Another", "zh-CN": "重新构建" },
  errorLoading: { en: "Error Loading Legacy", "zh-CN": "加载传奇时出错" },
  tryAgain: { en: "Try Again", "zh-CN": "重试" },
  ovr: { en: "OVR", "zh-CN": "总评" },
  archetype: { en: "Archetype", "zh-CN": "球风" },
  fin: { en: "FIN", "zh-CN": "终结" },
  sht: { en: "SHT", "zh-CN": "投射" },
  ply: { en: "PLY", "zh-CN": "组织" },
  def: { en: "DEF", "zh-CN": "防守" },
  legacyStory: { en: "Legacy Story", "zh-CN": "传奇故事" },
  hofBadges: { en: "Hall of Fame Badges", "zh-CN": "名人堂徽章" },
  attributeRadar: { en: "Attribute Radar", "zh-CN": "属性雷达" },
  noBadges: { en: "No badges earned. Build again for greatness.", "zh-CN": "尚未获得徽章。再次构建，追求卓越。" },
  shareLegacy: { en: "Share Legacy", "zh-CN": "分享传奇" },
  emergedAs: { en: "emerged as a", "zh-CN": "成长为一名" },
  blending: { en: "blending the", "zh-CN": "融合了" },
  ofGreatest: { en: "of the greatest to ever play. With a", "zh-CN": "等伟大球员的特质。总评" },
  statusMark: { en: "OVR rating and", "zh-CN": "分，" },
  permanentMark: { en: "status, this build leaves a permanent mark on the HooperVault archives.", "zh-CN": "级别，这一构建将在 HooperVault 档案中留下永久印记。" },
  seoSubtitle: { en: "Your custom basketball player built from legendary NBA skills.", "zh-CN": "你的自定义篮球球员，由传奇 NBA 技能打造而成。" },
  seoBlockTitle: { en: "Build a Hooper", "zh-CN": "Build a Hooper" },
  seoBlockP1: { en: "Build a Hooper by combining legendary basketball skills from iconic NBA players. Choose your position, draft legendary players, and steal the skills that define your custom basketball player.", "zh-CN": "通过组合 NBA 标志性传奇球员的篮球技能来 Build a Hooper。选择你的位置，选秀传奇球员，偷师定义你自定义篮球球员的技能。" },
  seoBlockP2: { en: "Every choice changes your Hooper's 13-skill profile. Build a dominant scorer, elite playmaker, defensive specialist, or create a completely unique combination of skills.", "zh-CN": "每个选择都会改变 Hooper 的 13 项技能画像。打造得分霸主、精英组织者、防守专家，或创造完全独特的技能组合。" },
  seoBlockP3: { en: "Once your Hooper is complete, simulate a full NBA season and see how your custom player performs.", "zh-CN": "完成你的 Hooper 后，模拟完整 NBA 赛季，看看你的自定义球员表现如何。" },
  buildAnotherTitle: { en: "Build Another Hooper", "zh-CN": "再打造一个 Hooper" },
  buildAnotherDesc: { en: "Want to build another Hooper?", "zh-CN": "想再打造一个 Hooper？" },
  buildAnotherCta: { en: "Build a Hooper", "zh-CN": "Build a Hooper" },
  moreHoopers: { en: "More Hoopers to Build", "zh-CN": "更多可打造的 Hooper" },
  buildTarget: { en: "Build Target", "zh-CN": "构建目标" },
  targetLabel: { en: "Target", "zh-CN": "目标" },
  actualLabel: { en: "Your Build", "zh-CN": "实际成果" },
  targetAchieved: { en: "Target Achieved", "zh-CN": "目标达成" },
  differentResult: { en: "Different Result", "zh-CN": "不同结果" },
  targetAchievedBody: { en: "You built the archetype you aimed for.", "zh-CN": "你成功打造出了目标球风。" },
  differentResultBody: { en: "Your skill choices created a different player identity.", "zh-CN": "你的技能选择塑造了另一种球员身份。" },
  buildAgain: { en: "Build Again", "zh-CN": "再构建一次" },
  exploreArchetype: { en: "Explore This Archetype", "zh-CN": "查看该球风" },
  strengthsHeader: { en: "Strengths", "zh-CN": "优势项" },
  weaknessesHeader: { en: "Weaknesses", "zh-CN": "短板项" },
  eliteTag: { en: "Elite", "zh-CN": "精英" },
  holeTag: { en: "Hole", "zh-CN": "薄弱" },
  linkScoring: { en: "Build a Scoring Hooper", "zh-CN": "打造得分型 Hooper" },
  linkDefensive: { en: "Build a Defensive Hooper", "zh-CN": "打造防守型 Hooper" },
  linkPlaymaking: { en: "Build a Playmaking Hooper", "zh-CN": "打造组织型 Hooper" },
  linkThreePt: { en: "Build a 3PT Hooper", "zh-CN": "打造三分型 Hooper" },
} as const;

function t(key: keyof typeof UI, lang: "en" | "zh-CN"): string {
  return UI[key][lang];
}

// Deterministically rebuild attributes from the build parameters stored in DB.
// This matches the simulate/build pages so the radar chart always reflects the
// actual build result, even for older records saved before attributes were stored.
function buildAttributesFromHistory(
  seed: number,
  position: string,
  history: string
): Record<Attribute, number> {
  const attrs: Record<Attribute, number> = {
    shooting: 75, mid_range: 75, finishing: 75, dunk: 75, passing: 75,
    ball_handle: 75, perimeter_defense: 75, interior_defense: 75, block: 75,
    rebound: 75, speed: 75, strength: 75, clutch: 75,
  };
  (Object.keys(attrs) as Attribute[]).forEach((attr) => {
    const offset = deterministicIndex(seed, attr, 20, "base");
    attrs[attr] = 65 + offset;
  });
  const modifiers = POSITION_MODIFIERS[(position || "SG").toUpperCase()] || {};
  Object.entries(modifiers).forEach(([key, value]) => {
    attrs[key as Attribute] += value;
  });
  const skills = parseHistory(history);
  skills.forEach((skill) => {
    attrs[skill.attribute as Attribute] = Math.min(99, attrs[skill.attribute as Attribute] + skill.bonus);
  });
  return attrs;
}

export function HooperResult({ slug, lang = "en" }: { slug: string; lang?: "en" | "zh-CN" }) {
  const [data, setData] = useState<HooperApiData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [simResult, setSimResult] = useState<SimResult | null>(null);

  // Try to load sim result from localStorage ONLY for own builds (no slug or "sample")
  useEffect(() => {
    const isOwnBuild = !slug || slug === "sample";
    if (isOwnBuild) {
      try {
        const stored = localStorage.getItem("hoopervault_sim_result");
        if (stored) {
          const parsed = JSON.parse(stored) as SimResult;
          if (parsed.timestamp && Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
            setSimResult(parsed);
            setLoading(false);
            return;
          }
        }
      } catch {}
    }
    // For specific slugs (from leaderboard/challenge), always fetch from API
    if (!slug || slug === "sample") {
      setLoading(false);
      return;
    }
    let cancelled = false;
    fetch(`/api/hoopers/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (res.status === 404) throw new Error("NOT_FOUND");
        if (!res.ok) throw new Error("Failed to load Hooper data");
        const json = await res.json();
        if (!cancelled) setData(json);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Failed to load Hooper data");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [slug]);

  // Build a synthetic SimResult from DB data so shared slugs render season/playoffs.
  const dbSimResult: SimResult | null = useMemo(() => {
    if (!data) return null;
    if (
      data.season_wins == null ||
      data.season_losses == null ||
      data.ppg == null ||
      data.rpg == null ||
      data.apg == null
    ) {
      return null;
    }
    return {
      customName: data.first_name && data.last_name ? `${data.first_name} ${data.last_name}` : "",
      customImage: data.custom_image,
      overall: data.overall,
      position: data.position,
      mode: data.mode,
      seed: data.seed,
      history: data.history,
      archetype: data.archetype,
      attributes: buildAttributesFromHistory(data.seed, data.position, data.history),
      season: {
        wins: data.season_wins,
        losses: data.season_losses,
        ppg: data.ppg,
        rpg: data.rpg,
        apg: data.apg,
      },
      playoffs: data.playoffs || { qualified: false, seed: 0, champion: false, series: [] },
      awards: data.championship ? ["NBA Champion"] : [],
      timestamp: new Date(data.created_at).getTime(),
    };
  }, [data]);

  const effectiveSimResult = simResult || dbSimResult;
  const hasSim = effectiveSimResult !== null;
  const isChampion = hasSim && effectiveSimResult?.playoffs?.champion === true;

  const position = (effectiveSimResult?.position || data?.position || "SG") as keyof typeof POSITION_MODIFIERS;
  const mode = effectiveSimResult?.mode || data?.mode || "classic";
  const seed = effectiveSimResult?.seed ?? data?.seed ?? 1;
  const historyStr = effectiveSimResult?.history || data?.history || "";
  const skills = useMemo(() => parseHistory(historyStr), [historyStr]);

  const attributes: Record<Attribute, number> = useMemo(() => {
    if (hasSim && effectiveSimResult?.attributes && Object.keys(effectiveSimResult.attributes).length > 0) {
      return effectiveSimResult!.attributes as Record<Attribute, number>;
    }
    // Fallback: rebuild deterministically from stored build parameters.
    return buildAttributesFromHistory(seed, position, historyStr);
  }, [hasSim, effectiveSimResult, position, historyStr, seed]);

  const computedOverall = useMemo(() => {
    return data?.overall ?? 0;
  }, [data?.overall]);
  const overall = effectiveSimResult?.overall ?? computedOverall;

  const computedArchetypeName = useMemo(() => {
    return ARCHETYPES.find((a) => a.conditions(attributes))?.name || "Rising Prospect";
  }, [attributes]);
  const archetypeName = effectiveSimResult?.archetype || computedArchetypeName;

  const archetype = ARCHETYPES.find(a => a.name === archetypeName) || { name: archetypeName, icon: Dices, desc: "A solid foundation with room to grow." };

  // Rule-based strengths/weaknesses (lib/build-analysis): thresholds are
  // absolute so the same build always renders the same readout.
  const attrMap = attributes as unknown as AttributeMap;
  const strengths = useMemo(() => computeStrengths(attrMap), [attrMap]);
  const weaknesses = useMemo(() => computeWeaknesses(attrMap), [attrMap]);
  const attrLabel = (key: keyof AttributeMap) =>
    lang === "zh-CN" ? ATTRIBUTE_LABELS_ZH[key] : ATTRIBUTE_LABELS[key as Attribute];

  // V2.3: archetype target feedback (Content → Builder entry). Target rides in via
  // ?target=<archetypeId> from /build/preset through simulate; never changes the
  // archetype algorithm — it only compares target vs actual on the result card.
  const searchParams = useSearchParams();
  const targetId = searchParams.get("target") || "";
  const seoTarget = SEO_ARCHETYPES.find((a) => a.id === targetId);
  const targetName = seoTarget ? (lang === "zh-CN" ? seoTarget.nameZh : seoTarget.name) : "";
  const targetMatched = !!seoTarget && seoTarget.name === archetypeName;
  const actualSeoArchetype = SEO_ARCHETYPES.find((a) => a.name === archetypeName);

  // Fallback: read name/image from localStorage only for own builds (no slug or "sample")
  const [fallbackName, setFallbackName] = useState<string | null>(null);
  const [fallbackImage, setFallbackImage] = useState<string | null>(null);
  const isOwnBuild = !slug || slug === "sample";
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!isOwnBuild) return;
    try {
      const n = localStorage.getItem("hoopervault_hooper_name");
      if (n && !effectiveSimResult?.customName) setFallbackName(n);
      const img = localStorage.getItem("hoopervault_hooper_image");
      if (img && !effectiveSimResult?.customImage) setFallbackImage(img);
    } catch {}
  }, [effectiveSimResult, slug, isOwnBuild]);

  // last_name = NULL is legitimate: a logged-in user's single-word Google
  // name, or a single-word name typed in the input. Per spec, no auto-assign
  // — display the first name only.
  const dbFullName = data?.first_name
    ? [data.first_name, data.last_name || null].filter(v => v && v !== "undefined").join(" ")
    : null;
  const playerName = effectiveSimResult?.customName || dbFullName || fallbackName || generatePlayerName(seed, position);

  // Dynamically update OG meta tags when simulation data is available
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (!effectiveSimResult) return;

    const title = `Build a Hooper: ${playerName} — ${overall} OVR ${archetypeName} | HooperVault`;
    const desc = `Check out this ${overall} OVR ${archetypeName} build in HooperVault. Build a Hooper from legendary NBA skills and simulate a full season.`;
    const url = typeof window !== "undefined" ? window.location.href : "";

    const setMeta = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    document.title = title;
    setMeta("og:title", title);
    setMeta("og:description", desc);
    setMeta("og:url", url);
    setMeta("twitter:title", title);
    setMeta("twitter:description", desc);
  }, [effectiveSimResult, playerName, overall, archetypeName]);

  // Analytics: track result view once loaded
  useEffect(() => {
    if (!hasSim) return;
    trackEvent("result_view", {
      slug,
      mode,
      overall,
      archetype: archetypeName,
      champion: isChampion ? "yes" : "no",
    });
  }, [hasSim, slug, mode, overall, archetypeName, isChampion]);

  // V2.3: archetype target outcome (fired only for Content → Builder target entries)
  useEffect(() => {
    if (!seoTarget || !hasSim) return;
    trackEvent("archetype_target_result", {
      target: seoTarget.id,
      actual: actualSeoArchetype?.id || archetypeName,
      matched: targetMatched,
    });
  }, [seoTarget, hasSim, actualSeoArchetype, archetypeName, targetMatched]);

  const [isShareOpen, setIsShareOpen] = useState(false);

  const radarData = useMemo(() => {
    return ATTRIBUTES.map((attr) => ({
      attr: ATTRIBUTE_LABELS[attr],
      full: attr,
      value: attributes[attr] ?? 0,
    }));
  }, [attributes]);

  const badges = useMemo(() => {
    const list: { name: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [];
    if (overall >= 92) list.push({ name: "Generational Talent", desc: "A once-in-a-generation build.", icon: Crown });
    if (isChampion) list.push({ name: "NBA Champion", desc: "Won the title in their rookie season.", icon: Trophy });
    if (attributes.clutch >= 88) list.push({ name: "Clutch Killer", desc: "Raises their game in the biggest moments.", icon: Flame });
    if (attributes.shooting >= 88 && attributes.mid_range >= 80) list.push({ name: "Shot Creator", desc: "Elite scorer from all three levels.", icon: Star });
    if (attributes.finishing >= 85 && attributes.dunk >= 80) list.push({ name: "Rim Terror", desc: "Defenses collapse at the rim.", icon: Swords });
    if (attributes.passing >= 85 && attributes.ball_handle >= 80) list.push({ name: "Floor General", desc: "Dictates the tempo for the whole offense.", icon: Zap });
    if (attributes.perimeter_defense >= 85 || attributes.interior_defense >= 85) list.push({ name: "Lockdown Defender", desc: "Neutralizes opposing stars.", icon: Shield });
    if (attributes.block >= 85 && attributes.rebound >= 80) list.push({ name: "Paint Protector", desc: "Anchors the defense inside.", icon: Medal });
    if (list.length === 0) list.push({ name: "Rising Prospect", desc: "A solid foundation with room to grow.", icon: Dices });
    return list.slice(0, 5);
  }, [attributes, overall, isChampion]);

  const story = useMemo(() => {
    if (!hasSim) return "";
    const name = playerName;
    const archetypeLabel = archetypeName;
    const legendNames = skills.map((s) => s.player.nickname).filter(Boolean);
    const uniqueLegends = Array.from(new Set(legendNames));
    const legendPhrase = uniqueLegends.length
      ? uniqueLegends.slice(0, 3).join(", ")
      : "legendary skills";
    return `${name} ${t("emergedAs", lang)} ${archetypeLabel}, ${t("blending", lang)} ${legendPhrase} ${t("ofGreatest", lang)} ${overall} ${t("statusMark", lang)} ${archetypeLabel} ${t("permanentMark", lang)}`;
  }, [hasSim, playerName, archetypeName, skills, overall, lang]);

  // Analytics: track legacy story section visibility (Legacy engagement)
  const legacyStoryRef = useRef<HTMLDivElement | null>(null);
  const legacyViewedRef = useRef(false);
  useEffect(() => {
    const el = legacyStoryRef.current;
    if (!el || legacyViewedRef.current) return;
    if (typeof IntersectionObserver === "undefined") {
      legacyViewedRef.current = true;
      trackEvent("legacy_view", { slug, mode, source: "story_section" });
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !legacyViewedRef.current) {
          legacyViewedRef.current = true;
          trackEvent("legacy_view", { slug, mode, source: "story_section" });
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [story, slug, mode]);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const handleShare = async () => {
    setIsShareOpen(true);
    trackEvent("share_click", { slug, channel: "modal_open" });
  };

  if (loading) {
    return (
      <Section className="min-h-[60vh] flex items-center justify-center">
        <Container>
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-4 border-[#F2CA50] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-[#A8A8B3]">{t("loading", lang)}</p>
          </div>
        </Container>
      </Section>
    );
  }

  if (error === "NOT_FOUND") {
    return (
      <Section className="min-h-[60vh] flex items-center justify-center">
        <Container>
          <div className="text-center space-y-4">
            <h1 className="font-[family-name:var(--font-anton)] text-3xl text-white uppercase">{t("notFound", lang)}</h1>
            <p className="text-[#A8A8B3]">{t("notFoundDesc", lang)}</p>
            <Link href={`/${lang}/build/position`}>
              <Button className="mt-4">{t("buildAnother", lang)}</Button>
            </Link>
          </div>
        </Container>
      </Section>
    );
  }

  if (error) {
    return (
      <Section className="min-h-[60vh] flex items-center justify-center">
        <Container>
          <div className="text-center space-y-4">
            <h1 className="font-[family-name:var(--font-anton)] text-3xl text-white uppercase">{t("errorLoading", lang)}</h1>
            <p className="text-[#A8A8B3]">{error}</p>
            <Button onClick={() => window.location.reload()}>{t("tryAgain", lang)}</Button>
          </div>
        </Container>
      </Section>
    );
  }

  if (!hasSim) {
    // No slug and no stored build (or stats missing): render a friendly
    // empty state instead of crashing on effectiveSimResult! dereferences.
    return (
      <Section className="min-h-[60vh] flex items-center justify-center">
        <Container>
          <div className="text-center space-y-4">
            <h1 className="font-[family-name:var(--font-anton)] text-3xl text-white uppercase">{t("noBuild", lang)}</h1>
            <p className="text-[#A8A8B3]">{t("noBuildDesc", lang)}</p>
            <Link href={`/${lang}/build/position`}>
              <Button className="mt-4">{t("buildAnother", lang)}</Button>
            </Link>
          </div>
        </Container>
      </Section>
    );
  }

  const avatarUrl = effectiveSimResult?.customImage || fallbackImage || CARTOON_AVATARS[hashSlug(slug || "sample") % CARTOON_AVATARS.length];

  return (
    <div className="relative overflow-hidden" ref={cardRef}>
      <div className="absolute inset-0 stadium-glow opacity-60 pointer-events-none" />
      <Container>
        {/* Semantic page title for SEO: keyword stays visible but light, the game
            card below keeps its own visual hierarchy. */}
        <div className="max-w-6xl mx-auto pt-4 md:pt-6">
          <h1 className="font-[family-name:var(--font-anton)] text-lg md:text-2xl text-white uppercase tracking-wide">
            Build a Hooper: {playerName}
          </h1>
          <p className="text-[#A8A8B3] text-xs md:text-sm mt-1">{t("seoSubtitle", lang)}</p>
        </div>
        <div className="max-w-6xl mx-auto">
          {/* Header card with avatar + radar */}
          <div className="relative legendary-card rounded-2xl p-5 md:p-8 mb-6 overflow-hidden">
            <div className="grid md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-3 flex justify-center">
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-[#F2CA50]/30 bg-[#1A1D24]">
                  {avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={avatarUrl} alt={playerName} className="w-full h-full object-cover object-top" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[#A8A8B3]">
                      <Star className="w-12 h-12" />
                    </div>
                  )}
                </div>
              </div>

              <div className="md:col-span-5 text-center md:text-left space-y-3">
                <div>
                  <p className="text-[#F2CA50] font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest font-bold mb-1">
                    {t("legendSecured", lang)}
                  </p>
                  <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase leading-none">
                    {playerName}
                  </h1>
                </div>

                <div className="flex flex-wrap justify-center md:justify-start gap-2">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F2CA50]/10 border border-[#F2CA50]/30 text-[#F2CA50] font-bold text-sm">
                    {t("ovr", lang)} {overall}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white text-sm">
                    {position}
                  </span>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white text-sm">
                    {mode === "blind" ? "Blind Draft" : mode === "chaos" ? "Chaos Draft" : "Classic Draft"}
                  </span>
                  {isChampion && (
                    <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F2CA50]/20 border border-[#F2CA50]/50 text-[#F2CA50] font-bold text-sm">
                      <Trophy className="w-3.5 h-3.5" />
                      NBA Champion
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <archetype.icon className="w-5 h-5 text-[#F2CA50]" />
                  <div>
                    <p className="text-[#A8A8B3] text-xs">{t("archetype", lang)}</p>
                    <p className="text-white font-bold">{archetypeName}</p>
                  </div>
                </div>
              </div>

              {/* Radar chart */}
              <div className="md:col-span-4">
                <div className="h-[200px] w-full max-w-[240px] mx-auto">
                  <ResponsiveContainer width="100%" height="100%">
                    <ReRadarChart cx="50%" cy="50%" outerRadius="60%" data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.1)" />
                      <PolarAngleAxis
                        dataKey="attr"
                        tick={{ fill: "#A8A8B3", fontSize: 10 }}
                      />
                      <Radar
                        name={playerName}
                        dataKey="value"
                        stroke="#F2CA50"
                        strokeWidth={2}
                        fill="#F2CA50"
                        fillOpacity={0.25}
                      />
                    </ReRadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          {/* Strengths & Weaknesses (rule-based) */}
          {hasSim && (strengths.length > 0 || weaknesses.length > 0) && (
            <div className="legendary-card rounded-2xl p-5 md:p-6 mb-6">
              <div className="grid md:grid-cols-2 gap-5">
                {strengths.length > 0 && (
                  <div>
                    <p className="text-[#F2CA50] font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest font-bold mb-3 flex items-center gap-2">
                      <TrendingUp className="w-3.5 h-3.5" /> {t("strengthsHeader", lang)}
                    </p>
                    <div className="space-y-2">
                      {strengths.map((s) => (
                        <div key={s.key} className="flex items-center justify-between gap-3">
                          <span className="text-white text-sm">{attrLabel(s.key)}</span>
                          <span className="flex items-center gap-2">
                            <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#F2CA50]">{s.value}</span>
                            <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#F2CA50]/15 text-[#F2CA50] font-bold">
                              {t("eliteTag", lang)}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {weaknesses.length > 0 && (
                  <div>
                    <p className="text-[#FF5E07] font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest font-bold mb-3 flex items-center gap-2">
                      <TrendingDown className="w-3.5 h-3.5" /> {t("weaknessesHeader", lang)}
                    </p>
                    <div className="space-y-2">
                      {weaknesses.map((w) => (
                        <div key={w.key} className="flex items-center justify-between gap-3">
                          <span className="text-white text-sm">{attrLabel(w.key)}</span>
                          <span className="flex items-center gap-2">
                            <span className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-[#FF5E07]">{w.value}</span>
                            <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[#FF5E07]/15 text-[#FF5E07] font-bold">
                              {t("holeTag", lang)}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Build Target feedback (V2.3 Content → Builder entry) */}
          {seoTarget && hasSim && (
            <div className="legendary-card rounded-2xl p-5 md:p-6 mb-6">
              <div className="flex items-start justify-between flex-wrap gap-4">
                <div className="min-w-0">
                  <p className="text-[#F2CA50] font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest font-bold mb-2">
                    {t("buildTarget", lang)}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-white">
                    <span className="text-[#A8A8B3]">{t("targetLabel", lang)}</span>
                    <b>{targetName}</b>
                    <ChevronRight className="h-4 w-4 text-[#A8A8B3]" />
                    <span className="text-[#A8A8B3]">{t("actualLabel", lang)}</span>
                    <b>{archetypeName}</b>
                  </div>
                  <p className="text-[#A8A8B3] text-sm mt-1">
                    {targetMatched ? t("targetAchievedBody", lang) : t("differentResultBody", lang)}
                  </p>
                </div>
                <span
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-bold shrink-0 ${
                    targetMatched
                      ? "bg-[#F2CA50]/15 border border-[#F2CA50]/40 text-[#F2CA50]"
                      : "bg-[#FF5E07]/10 border border-[#FF5E07]/40 text-[#FF5E07]"
                  }`}
                >
                  {targetMatched ? `✓ ${t("targetAchieved", lang)}` : t("differentResult", lang)}
                </span>
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                {actualSeoArchetype && (
                  <Button asChild href={`/${lang}/archetypes/${actualSeoArchetype.id}`} variant="outline" size="sm">
                    <span className="flex items-center gap-2">
                      {t("exploreArchetype", lang)} <ChevronRight className="h-4 w-4" />
                    </span>
                  </Button>
                )}
                <Button asChild href={`/${lang}/build/mode?target=${seoTarget.id}`} variant="primary" size="sm">
                  <span className="flex items-center gap-2">
                    {t("buildAgain", lang)} <ChevronRight className="h-4 w-4" />
                  </span>
                </Button>
              </div>
            </div>
          )}

          {/* Badges + Story */}
          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            {/* Badges */}
            <div className="legendary-card rounded-2xl p-5 md:p-6">
              <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase mb-4 flex items-center gap-2">
                <Medal className="w-4 h-4 text-[#F2CA50]" />
                {t("hofBadges", lang)}
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {badges.map((badge) => (
                  <div key={badge.name} className="flex items-center gap-3 bg-[#111317] rounded-xl p-3 border border-white/5">
                    <div className="w-9 h-9 rounded-full bg-[#F2CA50]/10 flex items-center justify-center shrink-0">
                      <badge.icon className="w-4 h-4 text-[#F2CA50]" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">{badge.name}</p>
                      <p className="text-[#A8A8B3] text-xs">{badge.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Story */}
            {story && (
              <div ref={legacyStoryRef} className="legendary-card rounded-2xl p-5 md:p-6">
                <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase mb-3 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#F2CA50]" />
                  {t("legacyStory", lang)}
                </h2>
                <p className="text-[#A8A8B3] leading-relaxed">{story}</p>
              </div>
            )}
          </div>

          {/* Season stats */}
          <div className="legendary-card rounded-2xl p-5 md:p-6 mb-6">
            <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase mb-4 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-[#F2CA50]" />
              Season Stats
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              <div className="bg-[#111317] rounded-xl p-3 text-center border border-white/5">
                <p className="text-[#A8A8B3] text-xs uppercase tracking-wider mb-1">Record</p>
                <p className="text-white font-bold text-lg">{effectiveSimResult!.season.wins}-{effectiveSimResult!.season.losses}</p>
              </div>
              <div className="bg-[#111317] rounded-xl p-3 text-center border border-white/5">
                <p className="text-[#A8A8B3] text-xs uppercase tracking-wider mb-1">PPG</p>
                <p className="text-white font-bold text-lg">{effectiveSimResult!.season.ppg}</p>
              </div>
              <div className="bg-[#111317] rounded-xl p-3 text-center border border-white/5">
                <p className="text-[#A8A8B3] text-xs uppercase tracking-wider mb-1">RPG</p>
                <p className="text-white font-bold text-lg">{effectiveSimResult!.season.rpg}</p>
              </div>
              <div className="bg-[#111317] rounded-xl p-3 text-center border border-white/5">
                <p className="text-[#A8A8B3] text-xs uppercase tracking-wider mb-1">APG</p>
                <p className="text-white font-bold text-lg">{effectiveSimResult!.season.apg}</p>
              </div>
              <div className="bg-[#111317] rounded-xl p-3 text-center border border-white/5">
                <p className="text-[#A8A8B3] text-xs uppercase tracking-wider mb-1">Seed</p>
                <p className="text-white font-bold text-lg">{effectiveSimResult!.playoffs?.seed || "—"}</p>
              </div>
            </div>
          </div>

          {/* Playoff journey */}
          {effectiveSimResult?.playoffs?.series && effectiveSimResult.playoffs.series.length > 0 && (
            <div className="legendary-card rounded-2xl p-5 md:p-6 mb-6">
              <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase mb-4 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#F2CA50]" />
                Playoff Journey
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {effectiveSimResult.playoffs.series.map((series, idx) => (
                  <div key={idx} className="bg-[#111317] rounded-xl p-3 border border-white/5">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base">{PLAYOFF_ROUND_EMOJI[series.round] || "🏀"}</span>
                      <p className="text-[#F2CA50] font-bold text-sm">{series.round}</p>
                    </div>
                    <p className="text-white font-bold text-sm">{series.result}</p>
                    <p className="text-[#A8A8B3] text-xs">vs {series.opponent}</p>
                    <p className="text-[#A8A8B3] text-xs mt-1">{series.wins}-{series.losses}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-8">
            <Link href={`/${lang}/build/position`}>
              <Button variant="primary">
                <RefreshCw className="w-4 h-4 mr-2" />
                Build Another
              </Button>
            </Link>
            <Button variant="primary" onClick={handleShare}>
              <Share2 className="w-4 h-4 mr-2" />
              {t("shareLegacy", lang)}
            </Button>
          </div>

          {/* SEO content block: plain-language product explanation. Sits outside
              the game UI so it reads naturally to search engines without
              cluttering the experience. */}
          <div className="legendary-card rounded-2xl p-5 md:p-6 mb-6">
            <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase mb-3">
              {t("seoBlockTitle", lang)}
            </h2>
            <div className="space-y-3 text-[#A8A8B3] leading-relaxed text-sm">
              <p>{t("seoBlockP1", lang)}</p>
              <p>{t("seoBlockP2", lang)}</p>
              <p>{t("seoBlockP3", lang)}</p>
            </div>
          </div>

          {/* Internal links: keep the build-a-hooper flow going */}
          <div className="text-center space-y-4 mb-8">
            <h2 className="font-[family-name:var(--font-anton)] text-xl text-white uppercase">
              {t("buildAnotherTitle", lang)}
            </h2>
            <p className="text-[#A8A8B3] text-sm">{t("buildAnotherDesc", lang)}</p>
            <Link href={`/${lang}/build/position`}>
              <Button variant="secondary">{t("buildAnotherCta", lang)}</Button>
            </Link>
            <div className="pt-2">
              <p className="text-[#A8A8B3] text-[10px] uppercase tracking-widest mb-3">{t("moreHoopers", lang)}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {(["linkScoring", "linkDefensive", "linkPlaymaking", "linkThreePt"] as const).map((key) => (
                  <Link
                    key={key}
                    href={`/${lang}/build/position`}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white text-sm hover:border-[#F2CA50]/40 hover:text-[#F2CA50] transition-colors"
                  >
                    {t(key, lang)}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>

      <ShareModal
        open={isShareOpen}
        onOpenChange={setIsShareOpen}
        playerName={playerName}
        overall={overall}
        archetype={archetypeName}
        position={position}
        attributes={attributes}
        season={effectiveSimResult?.season}
        playoffs={effectiveSimResult?.playoffs}
        awards={badges.map((b) => b.name)}
        champion={isChampion}
        legacyStory={story}
        customImage={effectiveSimResult?.customImage}
        shareUrl={shareUrl}
        cardRef={cardRef}
        lang={lang}
      />
    </div>
  );
}
