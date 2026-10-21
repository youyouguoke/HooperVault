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

const ATTRIBUTE_LABELS_FR: Record<Attribute, string> = {
  shooting: "Tir à 3pts",
  mid_range: "Mi-distance",
  finishing: "Finition",
  dunk: "Dunk",
  passing: "Passe",
  ball_handle: "Dribble",
  perimeter_defense: "Déf. extérieure",
  interior_defense: "Déf. intérieure",
  block: "Contre",
  rebound: "Rebond",
  speed: "Vitesse",
  strength: "Force",
  clutch: "Clutch",
};

const PLAYOFF_ROUND_EMOJI: Record<string, string> = {
  "First Round": "🏀",
  "Conference Semifinals": "🔥",
  "Conference Finals": "⚡",
  "NBA Finals": "🏆",
};

const ARCHETYPE_DESCS: Record<string, { en: string; fr: string }> = {
  "Two-Way Superstar": { en: "Elite on both ends of the floor.", fr: "D'élite des deux côtés du terrain." },
  "Legendary Slasher": { en: "Unstoppable at the rim.", fr: "Irrésistible près du cercle." },
  "Floor General": { en: "Controls the tempo.", fr: "Maître du tempo." },
  "Splash Legend": { en: "Elite perimeter threat.", fr: "Menace périphérique d'élite." },
  "Rim Protector": { en: "Anchor of the defense.", fr: "Ancre de la défense." },
  "Versatile Wing": { en: "No weaknesses, all-around threat.", fr: "Sans faille, menace complète." },
  "Rising Prospect": { en: "A solid foundation with room to grow.", fr: "Des bases solides avec du potentiel." },
};

function archetypeDesc(name: string, lang: "en" | "zh-CN" | "fr" | "de" | "es"): string {
  const d = ARCHETYPE_DESCS[name];
  if (!d) return "";
  return lang === "fr" ? d.fr : d.en;
}

const BADGE_DESCS: Record<string, { en: string; fr: string }> = {
  "Generational Talent": { en: "A once-in-a-generation build.", fr: "Un build unique en une génération." },
  "NBA Champion": { en: "Won the title in their rookie season.", fr: "Titre remporté dès la saison rookie." },
  "Clutch Killer": { en: "Raises their game in the biggest moments.", fr: "Élève son jeu dans les moments décisifs." },
  "Shot Creator": { en: "Elite scorer from all three levels.", fr: "Scoreur d'élite à tous les niveaux." },
  "Rim Terror": { en: "Defenses collapse at the rim.", fr: "Les défenses s'effondrent près du cercle." },
  "Floor General": { en: "Dictates the tempo for the whole offense.", fr: "Dicte le tempo pour tout l'attaque." },
  "Lockdown Defender": { en: "Neutralizes opposing stars.", fr: "Neutralise les stars adverses." },
  "Paint Protector": { en: "Anchors the defense inside.", fr: "Ancre la défense dans la raquette." },
  "Rising Prospect": { en: "A solid foundation with room to grow.", fr: "Des bases solides avec du potentiel." },
};

function badgeDesc(name: string, lang: "en" | "zh-CN" | "fr" | "de" | "es"): string {
  const d = BADGE_DESCS[name];
  if (!d) return "";
  return lang === "fr" ? d.fr : d.en;
}

const ARCHETYPES = [
  {
    name: "Two-Way Superstar",
    icon: Shield,
    conditions: (attrs: Record<Attribute, number>) =>
      (attrs.perimeter_defense >= 80 || attrs.interior_defense >= 80 || attrs.block >= 80) &&
      (attrs.shooting >= 80 || attrs.finishing >= 80 || attrs.mid_range >= 80),
  },
  {
    name: "Legendary Slasher",
    icon: Swords,
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.finishing >= 85 && attrs.dunk >= 80 && attrs.speed >= 75,
  },
  {
    name: "Floor General",
    icon: Zap,
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.passing >= 85 && attrs.ball_handle >= 80 && attrs.speed >= 75,
  },
  {
    name: "Splash Legend",
    icon: Star,
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.shooting >= 85 && attrs.mid_range >= 75,
  },
  {
    name: "Rim Protector",
    icon: Shield,
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.block >= 85 && (attrs.interior_defense >= 80 || attrs.rebound >= 80),
  },
  {
    name: "Versatile Wing",
    icon: Swords,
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
  legendSecured: { en: "Legend Secured", "zh-CN": "传奇已锁定", fr: "Légende assurée" , de: "Legende gesichert", es: "Leyenda asegurada"},
  yourHooperLegacy: { en: "Your Hooper Legacy", "zh-CN": "你的 Hooper 传奇", fr: "Votre légende Hooper" , de: "Dein Hooper-Vermächtnis", es: "Tu legado Hooper"},
  loading: { en: "Loading Hooper legacy...", "zh-CN": "正在加载 Hooper 传奇...", fr: "Chargement de la légende Hooper..." , de: "Hooper-Vermächtnis wird geladen...", es: "Cargando el legado Hooper..."},
  noBuild: { en: "Build a Hooper", "zh-CN": "Build a Hooper", fr: "Build a Hooper" , de: "Build a Hooper", es: "Build a Hooper"},
  noBuildDesc: { en: "No Hooper build found here yet. Build your Hooper first, and your legacy card will appear on this page.", "zh-CN": "这里还没有找到 Hooper 构建。先打造你的 Hooper，传奇卡会显示在此页面。", fr: "Aucune build Hooper trouvée ici pour le moment. Créez d'abord votre Hooper, et votre carte de légende apparaîtra sur cette page." , de: "Hier wurde noch kein Hooper-Build gefunden. Erstelle zuerst deinen Hooper, und deine Legenden-Karte erscheint auf dieser Seite.", es: "Aún no hay ninguna build de Hooper aquí. Crea primero tu Hooper y tu carta de leyenda aparecerá en esta página."},
  notFound: { en: "Hooper Not Found", "zh-CN": "未找到 Hooper", fr: "Hooper introuvable" , de: "Hooper nicht gefunden", es: "Hooper no encontrado"},
  notFoundDesc: { en: "We couldn't find a build with that slug in the vault.", "zh-CN": "在 Vault 中找不到该编号的构建。", fr: "Impossible de trouver une build avec ce slug dans le Vault." , de: "Wir konnten keinen Build mit diesem Slug im Vault finden.", es: "No pudimos encontrar una build con ese slug en el Vault."},
  buildAnother: { en: "Build Another", "zh-CN": "重新构建", fr: "Créer un autre" , de: "Neuen erstellen", es: "Crear otro"},
  errorLoading: { en: "Error Loading Legacy", "zh-CN": "加载传奇时出错", fr: "Erreur lors du chargement de la légende" , de: "Fehler beim Laden des Vermächtnisses", es: "Error al cargar el legado"},
  tryAgain: { en: "Try Again", "zh-CN": "重试", fr: "Réessayer" , de: "Erneut versuchen", es: "Reintentar"},
  ovr: { en: "OVR", "zh-CN": "总评", fr: "OVR" , de: "OVR", es: "OVR"},
  archetype: { en: "Archetype", "zh-CN": "球风", fr: "Archétype" , de: "Archetyp", es: "Arquetipo"},
  fin: { en: "FIN", "zh-CN": "终结", fr: "FIN" , de: "FIN", es: "FIN"},
  sht: { en: "SHT", "zh-CN": "投射", fr: "TIR" , de: "WUR", es: "TIR"},
  ply: { en: "PLY", "zh-CN": "组织", fr: "JEU" , de: "SPI", es: "JUE"},
  def: { en: "DEF", "zh-CN": "防守", fr: "DEF" , de: "DEF", es: "DEF"},
  legacyStory: { en: "Legacy Story", "zh-CN": "传奇故事", fr: "Histoire de légende" , de: "Legenden-Story", es: "Historia de la leyenda"},
  hofBadges: { en: "Hall of Fame Badges", "zh-CN": "名人堂徽章", fr: "Badges du Hall of Fame" , de: "Hall-of-Fame-Badges", es: "Badges del Hall of Fame"},
  attributeRadar: { en: "Attribute Radar", "zh-CN": "属性雷达", fr: "Radar des attributs" , de: "Attributs-Radar", es: "Radar de atributos"},
  noBadges: { en: "No badges earned. Build again for greatness.", "zh-CN": "尚未获得徽章。再次构建，追求卓越。", fr: "Aucun badge obtenu. Reconstruisez pour atteindre la grandeur." , de: "Keine Badges erhalten. Baue erneut, um Größe zu erreichen.", es: "Sin badges obtenidos. Crea otra build para alcanzar la grandeza."},
  shareLegacy: { en: "Share Legacy", "zh-CN": "分享传奇", fr: "Partager la légende" , de: "Legende teilen", es: "Compartir legado"},
  emergedAs: { en: "emerged as a", "zh-CN": "成长为一名", fr: "s'est imposé comme un" , de: "hat sich als", es: "se consagró como"},
  blending: { en: "blending the", "zh-CN": "融合了", fr: "alliant l'héritage de" , de: "etabliert und verbindet das Erbe von", es: "combinando el legado de"},
  ofGreatest: { en: "of the greatest to ever play. With a", "zh-CN": "等伟大球员的特质。总评", fr: "parmi les plus grands de tous les temps. Avec un" , de: "von den größten Spielern aller Zeiten. Mit einem", es: "de los más grandes de la historia. Con un"},
  statusMark: { en: "OVR rating and", "zh-CN": "分，", fr: "OVR et un statut" , de: "OVR und dem Status", es: "de OVR y el estatus de"},
  permanentMark: { en: "status, this build leaves a permanent mark on the HooperVault archives.", "zh-CN": "级别，这一构建将在 HooperVault 档案中留下永久印记。", fr: ", cette build laisse une empreinte permanente dans les archives de HooperVault." , de: "hinterlässt dieser Build einen bleibenden Eindruck in den Archiven von HooperVault.", es: ", esta build deja una marca permanente en los archivos de HooperVault."},
  seoSubtitle: { en: "Your custom basketball player built from legendary NBA skills.", "zh-CN": "你的自定义篮球球员，由传奇 NBA 技能打造而成。", fr: "Votre joueur de basket personnalisé, construit à partir de skills légendaires NBA." , de: "Dein eigener Basketballspieler, gebaut aus legendären NBA-Skills.", es: "Tu jugador de baloncesto personalizado, construido a partir de skills legendarias de la NBA."},
  seoBlockTitle: { en: "Build a Hooper", "zh-CN": "Build a Hooper", fr: "Build a Hooper" , de: "Build a Hooper", es: "Build a Hooper"},
  seoBlockP1: { en: "Build a Hooper by combining legendary basketball skills from iconic NBA players. Choose your position, draft legendary players, and steal the skills that define your custom basketball player.", "zh-CN": "通过组合 NBA 标志性传奇球员的篮球技能来 Build a Hooper。选择你的位置，选秀传奇球员，偷师定义你自定义篮球球员的技能。", fr: "Construisez un Hooper en combinant des skills de basket légendaires de joueurs NBA iconiques. Choisissez votre position, draftez des joueurs légendaires et volez les skills qui définissent votre joueur personnalisé." , de: "Baue einen Hooper, indem du legendäre Basketball-Skills ikonischer NBA-Spieler kombinierst. Wähle deine Position, drafte legendäre Spieler und stiehl die Skills, die deinen eigenen Basketballspieler definieren.", es: "Crea un Hooper combinando skills legendarias de baloncesto de jugadores icónicos de la NBA. Elige tu posición, haz el draft de jugadores legendarios y roba las skills que definen a tu jugador personalizado."},
  seoBlockP2: { en: "Every choice changes your Hooper's 13-skill profile. Build a dominant scorer, elite playmaker, defensive specialist, or create a completely unique combination of skills.", "zh-CN": "每个选择都会改变 Hooper 的 13 项技能画像。打造得分霸主、精英组织者、防守专家，或创造完全独特的技能组合。", fr: "Chaque choix modifie le profil de 13 skills de votre Hooper. Créez un scoreur dominant, un meneur d'élite, un spécialiste défensif, ou une combinaison de skills totalement unique." , de: "Jede Wahl verändert das 13-Skill-Profil deines Hoopers. Baue einen dominanten Scorer, einen Elite-Playmaker, einen Defensivspezialisten oder eine völlig einzigartige Skill-Kombination.", es: "Cada elección cambia el perfil de 13 skills de tu Hooper. Crea un anotador dominante, un playmaker de élite, un especialista defensivo o una combinación de skills totalmente única."},
  seoBlockP3: { en: "Once your Hooper is complete, simulate a full NBA season and see how your custom player performs.", "zh-CN": "完成你的 Hooper 后，模拟完整 NBA 赛季，看看你的自定义球员表现如何。", fr: "Une fois votre Hooper terminé, simulez une saison NBA complète et voyez comment votre joueur personnalisé performe." , de: "Sobald dein Hooper fertig ist, simuliere eine komplette NBA-Saison und sieh nach, wie dein eigener Spieler abschneidet.", es: "Una vez completado tu Hooper, simula una temporada completa de la NBA y mira cómo rinde tu jugador personalizado."},
  buildAnotherTitle: { en: "Build Another Hooper", "zh-CN": "再打造一个 Hooper", fr: "Créer un autre Hooper" , de: "Einen weiteren Hooper bauen", es: "Crea otro Hooper"},
  buildAnotherDesc: { en: "Want to build another Hooper?", "zh-CN": "想再打造一个 Hooper？", fr: "Envie de créer un autre Hooper ?" , de: "Lust, einen weiteren Hooper zu bauen?", es: "¿Quieres crear otro Hooper?"},
  buildAnotherCta: { en: "Build a Hooper", "zh-CN": "Build a Hooper", fr: "Build a Hooper" , de: "Build a Hooper", es: "Build a Hooper"},
  moreHoopers: { en: "More Hoopers to Build", "zh-CN": "更多可打造的 Hooper", fr: "Plus de Hoopers à créer" , de: "Mehr Hoopers zum Bauen", es: "Más Hoopers para crear"},
  buildTarget: { en: "Build Target", "zh-CN": "构建目标", fr: "Objectif de build" , de: "Build-Ziel", es: "Objetivo de build"},
  targetLabel: { en: "Target", "zh-CN": "目标", fr: "Objectif" , de: "Ziel", es: "Objetivo"},
  actualLabel: { en: "Your Build", "zh-CN": "实际成果", fr: "Votre build" , de: "Dein Build", es: "Tu build"},
  targetAchieved: { en: "Target Achieved", "zh-CN": "目标达成", fr: "Objectif atteint" , de: "Ziel erreicht", es: "Objetivo logrado"},
  differentResult: { en: "Different Result", "zh-CN": "不同结果", fr: "Résultat différent" , de: "Anderes Ergebnis", es: "Resultado diferente"},
  targetAchievedBody: { en: "You built the archetype you aimed for.", "zh-CN": "你成功打造出了目标球风。", fr: "Vous avez créé l'archétype visé." , de: "Du hast den angestrebten Archetyp gebaut.", es: "Creaste el arquetipo que buscabas."},
  differentResultBody: { en: "Your skill choices created a different player identity.", "zh-CN": "你的技能选择塑造了另一种球员身份。", fr: "Vos choix de skills ont créé une identité de joueur différente." , de: "Deine Skill-Wahl hat eine andere Spieler-Identität erschaffen.", es: "Tus elecciones de skills crearon una identidad de jugador diferente."},
  buildAgain: { en: "Build Again", "zh-CN": "再构建一次", fr: "Reconstruire" , de: "Erneut bauen", es: "Crear de nuevo"},
  exploreArchetype: { en: "Explore This Archetype", "zh-CN": "查看该球风", fr: "Explorer cet archétype" , de: "Diesen Archetyp erkunden", es: "Explorar este arquetipo"},
  strengthsHeader: { en: "Strengths", "zh-CN": "优势项", fr: "Points forts" , de: "Stärken", es: "Puntos fuertes"},
  weaknessesHeader: { en: "Weaknesses", "zh-CN": "短板项", fr: "Points faibles" , de: "Schwächen", es: "Puntos débiles"},
  eliteTag: { en: "Elite", "zh-CN": "精英", fr: "Élite" , de: "Elite", es: "Élite"},
  holeTag: { en: "Hole", "zh-CN": "薄弱", fr: "Faible" , de: "Schwach", es: "Débil"},
  linkScoring: { en: "Build a Scoring Hooper", "zh-CN": "打造得分型 Hooper", fr: "Créer un Hooper scoreur" , de: "Baue einen Scoring-Hooper", es: "Crea un Hooper anotador"},
  linkDefensive: { en: "Build a Defensive Hooper", "zh-CN": "打造防守型 Hooper", fr: "Créer un Hooper défensif" , de: "Baue einen Defensive-Hooper", es: "Crea un Hooper defensivo"},
  linkPlaymaking: { en: "Build a Playmaking Hooper", "zh-CN": "打造组织型 Hooper", fr: "Créer un Hooper meneur" , de: "Baue einen Playmaking-Hooper", es: "Crea un Hooper playmaker"},
  linkThreePt: { en: "Build a 3PT Hooper", "zh-CN": "打造三分型 Hooper", fr: "Créer un Hooper à 3 points" , de: "Baue einen 3PT-Hooper", es: "Crea un Hooper de 3 puntos"},
} as const;

function t(key: keyof typeof UI, lang: "en" | "zh-CN" | "fr" | "de" | "es"): string {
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

export function HooperResult({ slug, lang = "en" }: { slug: string; lang?: "en" | "zh-CN" | "fr" | "de" | "es" }) {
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

  const archetype = ARCHETYPES.find(a => a.name === archetypeName) || { name: archetypeName, icon: Dices };

  // Rule-based strengths/weaknesses (lib/build-analysis): thresholds are
  // absolute so the same build always renders the same readout.
  const attrMap = attributes as unknown as AttributeMap;
  const strengths = useMemo(() => computeStrengths(attrMap), [attrMap]);
  const weaknesses = useMemo(() => computeWeaknesses(attrMap), [attrMap]);
  const attrLabel = (key: keyof AttributeMap) =>
    lang === "zh-CN" ? ATTRIBUTE_LABELS_ZH[key] : lang === "fr" ? ATTRIBUTE_LABELS_FR[key as Attribute] : ATTRIBUTE_LABELS[key as Attribute];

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

    const title = lang === "fr"
      ? `Créez votre Hooper : ${playerName} — ${overall} OVR ${archetypeName} | HooperVault`
      : `Build a Hooper: ${playerName} — ${overall} OVR ${archetypeName} | HooperVault`;
    const desc = lang === "fr"
      ? `Découvrez cette build ${overall} OVR ${archetypeName} sur HooperVault. Créez votre Hooper à partir de skills NBA légendaires et simulez une saison complète.`
      : `Check out this ${overall} OVR ${archetypeName} build in HooperVault. Build a Hooper from legendary NBA skills and simulate a full season.`;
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
  }, [effectiveSimResult, playerName, overall, archetypeName, lang]);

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
    const list: { name: string; icon: React.ComponentType<{ className?: string }> }[] = [];
    if (overall >= 92) list.push({ name: "Generational Talent", icon: Crown });
    if (isChampion) list.push({ name: "NBA Champion", icon: Trophy });
    if (attributes.clutch >= 88) list.push({ name: "Clutch Killer", icon: Flame });
    if (attributes.shooting >= 88 && attributes.mid_range >= 80) list.push({ name: "Shot Creator", icon: Star });
    if (attributes.finishing >= 85 && attributes.dunk >= 80) list.push({ name: "Rim Terror", icon: Swords });
    if (attributes.passing >= 85 && attributes.ball_handle >= 80) list.push({ name: "Floor General", icon: Zap });
    if (attributes.perimeter_defense >= 85 || attributes.interior_defense >= 85) list.push({ name: "Lockdown Defender", icon: Shield });
    if (attributes.block >= 85 && attributes.rebound >= 80) list.push({ name: "Paint Protector", icon: Medal });
    if (list.length === 0) list.push({ name: "Rising Prospect", icon: Dices });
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
            {lang === "fr" ? "Créez votre Hooper" : "Build a Hooper"}: {playerName}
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
                    {mode === "blind"
                      ? lang === "fr" ? "Draft aveugle" : "Blind Draft"
                      : mode === "chaos"
                      ? lang === "fr" ? "Draft chaos" : "Chaos Draft"
                      : lang === "fr" ? "Draft classique" : "Classic Draft"}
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
                      <p className="text-[#A8A8B3] text-xs">{badgeDesc(badge.name, lang)}</p>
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
              {lang === "fr" ? "Statistiques de saison" : "Season Stats"}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              <div className="bg-[#111317] rounded-xl p-3 text-center border border-white/5">
                <p className="text-[#A8A8B3] text-xs uppercase tracking-wider mb-1">{lang === "fr" ? "Bilan" : "Record"}</p>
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
                {lang === "fr" ? "Parcours en playoffs" : "Playoff Journey"}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {effectiveSimResult.playoffs.series.map((series, idx) => (
                  <div key={idx} className="bg-[#111317] rounded-xl p-3 border border-white/5">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base">{PLAYOFF_ROUND_EMOJI[series.round] || "🏀"}</span>
                      <p className="text-[#F2CA50] font-bold text-sm">{series.round}</p>
                    </div>
                    <p className="text-white font-bold text-sm">{series.result}</p>
                    <p className="text-[#A8A8B3] text-xs">{lang === "fr" ? "contre" : "vs"} {series.opponent}</p>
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
                {lang === "fr" ? "Créer un autre" : "Build Another"}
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
