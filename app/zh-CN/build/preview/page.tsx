"use client";

import { useMemo, useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import {
  ATTRIBUTES,
  type Attribute,
  POSITION_MODIFIERS,
} from "@/data/legends";
import {
  getTeamById,
  getSkillById as getTeamSkillById,
  type HistoricTeam,
  type LegendaryPlayer,
  type PlayerSkill,
} from "@/data/teams";
import {
  Swords,
  ChevronRight,
  Trophy,
  Zap,
  Shield,
  Star,
} from "lucide-react";
import { useAuth } from "@/components/providers/AuthProvider";

const FIRST_NAMES = [
  "Orion", "Jax", "Kai", "Mason", "Eli", "Titan", "Duke", "Cade", "Axel", "Blaze",
  "Ryder", "Knox", "Zane", "Crew", "Jett", "Rhett", "Kash", "Slate", "Vance", "Dray",
  "Tate", "Miles", "Leo", "Finn", "Kobe", "Kyrie", "Giannis", "Luka", "Jalen", "Zion",
  "Asher", "Beck", "Dash", "Enzo", "Felix", "Grey", "Huck", "Ira", "Jude", "Koa",
  "Lennox", "Milo", "Nico", "Otto", "Pax", "Quinn", "Remy", "Sage", "Tobe", "Wolf"];
const LAST_NAMES = [
  "Steele", "Vale", "Cross", "Knight", "Storm", "Frost", "Holt", "Reign", "Brooks", "Prime",
  "Blaze", "King", "Ward", "Dane", "Cruz", "Hale", "Stone", "Fox", "Graves", "Mercer",
  "Wright", "Young", "Carter", "Davis", "Evans", "Green", "Hall", "Lewis", "Morgan", "Parker",
  "Adams", "Baker", "Cooper", "Fisher", "Gray", "Hayes", "Ingram", "Jennings", "Kemp", "Lane",
  "Mason", "Newton", "Owens", "Perry", "Reed", "Sloan", "Tate", "Underwood", "Vaughn", "Wells"];

function deterministicIndex(seed: number, position: string, length: number, salt = ""): number {
  const combined = `${salt}${seed}:${position.toUpperCase()}`;
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = ((hash << 5) - hash + combined.charCodeAt(i)) & 0xffffffff;
  }
  hash ^= hash >>> 16;
  hash = (hash * 0x85ebca6b) & 0xffffffff;
  hash ^= hash >>> 13;
  hash = (hash * 0xc2b2ae35) & 0xffffffff;
  hash ^= hash >>> 16;
  // JS % keeps the sign of the dividend, so a negative hash would index
  // arrays with a negative offset and yield `undefined`. Abs keeps all
  // previously positive results identical.
  return Math.abs(hash) % length;
}

function generatePlayerName(seed: number, position: string): { firstName: string; lastName: string } {
  const posKey = (position || "SG").toUpperCase();
  const firstName = FIRST_NAMES[deterministicIndex(seed, posKey, FIRST_NAMES.length, "first")];
  const lastName = LAST_NAMES[deterministicIndex(seed, posKey, LAST_NAMES.length, "last")];
  return { firstName, lastName };
}

function generateBaseAttributes(seed: number): Record<Attribute, number> {
  // Deterministic per-seed attribute variance: base 55..74 keeps a wider
  // OVR spread so the leaderboard is not all identical scores.
  const base: Record<Attribute, number> = {
    shooting: 55, mid_range: 55, finishing: 55, dunk: 55, passing: 55,
    ball_handle: 55, perimeter_defense: 55, interior_defense: 55, block: 55,
    rebound: 55, speed: 55, strength: 55, clutch: 55,
  };
  (Object.keys(base) as Attribute[]).forEach((attr) => {
    const offset = deterministicIndex(seed, attr, 20, "base");
    base[attr] = 55 + offset;
  });
  return base;
}

const ATTRIBUTE_LABELS: Record<Attribute, string> = {
  shooting: "三分",
  mid_range: "中距离",
  finishing: "终结",
  dunk: "扣篮",
  passing: "传球",
  ball_handle: "控球",
  perimeter_defense: "外线防守",
  interior_defense: "内线防守",
  block: "盖帽",
  rebound: "篮板",
  speed: "速度",
  strength: "力量",
  clutch: "关键球",
};

const ARCHETYPES = [
  {
    name: "Two-Way Superstar",
    icon: Shield,
    desc: "攻防两端都 elite 的全能球星。",
    conditions: (attrs: Record<Attribute, number>) =>
      (attrs.perimeter_defense >= 80 || attrs.interior_defense >= 80 || attrs.block >= 80) &&
      (attrs.shooting >= 80 || attrs.finishing >= 80 || attrs.mid_range >= 80),
  },
  {
    name: "Legendary Slasher",
    icon: Swords,
    desc: "篮下不可阻挡。",
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.finishing >= 85 && attrs.dunk >= 80 && attrs.speed >= 75,
  },
  {
    name: "Floor General",
    icon: Zap,
    desc: "掌控比赛节奏。",
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.passing >= 85 && attrs.ball_handle >= 80 && attrs.speed >= 75,
  },
  {
    name: "Splash Legend",
    icon: Trophy,
    desc: "精英级外线威胁。",
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.shooting >= 85 && attrs.mid_range >= 75,
  },
  {
    name: "Rim Protector",
    icon: Shield,
    desc: "防守支柱。",
    conditions: (attrs: Record<Attribute, number>) =>
      attrs.block >= 85 && (attrs.interior_defense >= 80 || attrs.rebound >= 80),
  },
  {
    name: "Versatile Wing",
    icon: Swords,
    desc: "没有明显弱点，全面威胁。",
    conditions: (attrs: Record<Attribute, number>) => {
      const vals = Object.values(attrs);
      return vals.every((v) => v >= 70) && vals.reduce((a, b) => a + b, 0) / vals.length >= 78;
    },
  }];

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

export default function PreviewPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#111317]" />}>
      <PreviewPageInner />
    </Suspense>
  );
}

function PreviewPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const position = (searchParams.get("position") || "SG") as keyof typeof POSITION_MODIFIERS;
  const mode = searchParams.get("mode") || "classic";
  const teamId = searchParams.get("team") || "95-96-bulls";
  const seedParam = parseInt(searchParams.get("seed") || "1", 10);
  const historyParam = searchParams.get("history") || "";
  const challengeId = searchParams.get("challenge");
  const presetParam = searchParams.get("preset");
  const targetParam = searchParams.get("target");

  const team = useMemo(() => getTeamById(teamId), [teamId]);

  const skills = useMemo(() => {
    if (historyParam) {
      return historyParam
        .split(",")
        .map((id) => getTeamSkillById(id))
        .filter(Boolean) as (PlayerSkill & { player: LegendaryPlayer; team: HistoricTeam })[];
    }
    return [];
  }, [historyParam, team]);

  const [saving, setSaving] = useState(false);
  const { user } = useAuth();

  // Deterministic fallback name for guests; logged-in users default to their real name.
  // A single-word Google name keeps lastName = NULL: no auto-assign, first name only.
  const playerName = useMemo(() => {
    if (user?.name) {
      const parts = user.name.trim().split(/\s+/);
      const firstName = parts[0] || "Guest";
      const lastName = parts.length > 1 ? parts.slice(1).join(" ") : null;
      return { firstName, lastName };
    }
    return generatePlayerName(seedParam, position);
  }, [user, seedParam, position]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [avatarIndex, setAvatarIndex] = useState(() => Math.floor(Math.random() * CARTOON_AVATARS.length));
  const [customImage, setCustomImage] = useState<string | null>(null);
  const displayImage = customImage || CARTOON_AVATARS[avatarIndex];
  const shuffleAvatar = () => { setAvatarIndex((i) => (i + 1) % CARTOON_AVATARS.length); };
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxW = 400, maxH = 840;
        let w = img.width, h = img.height;
        if (w > maxW || h > maxH) {
          const ratio = Math.min(maxW / w, maxH / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d")!.drawImage(img, 0, 0, w, h);
        setCustomImage(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const attributes: Record<Attribute, number> = useMemo(() => {
    const attrs = generateBaseAttributes(seedParam);
    const modifiers = POSITION_MODIFIERS[position] || {};
    for (const [key, value] of Object.entries(modifiers)) {
      attrs[key as Attribute] += value;
    }
    skills.forEach((skill) => {
      attrs[skill.attribute as Attribute] = Math.min(99, attrs[skill.attribute as Attribute] + skill.bonus);
    });
    return attrs;
  }, [position, skills, seedParam]);

  // Chaos drafts steal 11 skills (2 attributes locked), so normalize
  // the OVR ceiling by draft length to keep cross-mode balance.
  const ovrDenominator = (mode === "chaos" ? 11 : 13) * 10; // 技能 bonus 上限是 10，*12 把 OVR 天花板压到 ~82

  const overall = useMemo(() => {
    const totalBonus = skills.reduce((sum, s) => sum + s.bonus, 0);
    return Math.max(0, Math.min(99, Math.round(totalBonus / ovrDenominator * 99)));
  }, [skills]);

  const archetype = useMemo(() => {
    return ARCHETYPES.find((a) => a.conditions(attributes)) || { name: "Rising Prospect", icon: Swords, desc: "A solid foundation with room to grow." };
  }, [attributes]);


  const positionNames: Record<string, string> = {
    PG: "控球后卫",
    SG: "得分后卫",
    SF: "小前锋",
    PF: "大前锋",
    C: "中锋",
  };

  return (
    <>
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-6">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-2">
              第 5 步（共 5 步）
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide">
              构建预览
            </h1>
          </div>
        </Container>
      </div>

      <Section className="relative">
        <Container>
          <div className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <div className="legendary-card rounded-2xl p-6 md:p-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p className="text-[#A8A8B3] font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-wider mb-1">
                      {positionNames[position]}
                    </p>
                    {team && (
                      <p className="text-[#F2CA50] text-xs uppercase tracking-wider font-bold mb-2">
                        {team.season} {team.teamName} · {team.record}
                      </p>
                    )}
                    <h2 className="font-[family-name:var(--font-anton)] text-4xl md:text-5xl text-white uppercase tracking-wide">
                      {archetype.name}
                    </h2>
                    <p className="text-[#A8A8B3] mt-2">{archetype.desc}</p>
                  </div>
                  <div className="text-center bg-[#F2CA50]/10 border border-[#F2CA50]/30 rounded-xl px-4 py-3">
                    <div className="text-[10px] uppercase tracking-wider text-[#A8A8B3]">总评</div>
                    <div className="font-[family-name:var(--space-grotesk)] text-4xl font-bold text-[#F2CA50]">
                      {overall}
                    </div>
                  </div>
                </div>
                <div className="relative h-[630px] rounded-lg overflow-hidden mb-6 border border-white/10">
                  <img
                    src={displayImage}
                    alt="Player avatar"
                    className="absolute inset-0 w-full h-full object-cover object-top opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-transparent" />
                  <div className="absolute bottom-3 right-3 z-20 flex gap-2">
                    <button onClick={shuffleAvatar} className="px-3 py-1.5 rounded-lg bg-black/60 text-white text-xs backdrop-blur-sm hover:bg-black/80 transition-colors">
                      ↻ 换一个
                    </button>
                    <button onClick={() => fileInputRef.current?.click()} className="px-3 py-1.5 rounded-lg bg-black/60 text-white text-xs backdrop-blur-sm hover:bg-black/80 transition-colors">
                      📷 上传
                    </button>
                  </div>
                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </div>

              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
                {ATTRIBUTES.map((attr) => (
                  <div key={attr} className="bg-[#1a1c20] border border-white/5 rounded-lg p-3 text-center">
                    <div className="text-[10px] uppercase tracking-wider text-[#A8A8B3]">{ATTRIBUTE_LABELS[attr]}</div>
                    <div
                      className={`font-[family-name:var(--font-space-grotesk)] text-xl font-bold ${
                        attributes[attr] >= 90 ? "text-[#F2CA50]" : attributes[attr] >= 75 ? "text-white" : "text-[#A8A8B3]"
                      }`}
                    >
                      {attributes[attr]}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">
                  已选技能
                </h3>
                <div className="space-y-3 max-h-[360px] overflow-y-auto hide-scrollbar pr-1">
                  {skills.map((skill, i) => (
                    <div
                      key={`${skill.id}-${i}`}
                      className="flex items-center justify-between bg-[#1a1c20]/70 rounded-lg p-3 border border-white/5"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-2 h-8 rounded-full ${
                            skill.rarity === "legendary" ? "bg-[#F2CA50]" : skill.rarity === "epic" ? "bg-[#6CB9FF]" : "bg-[#A8A8B3]"
                          }`}
                        />
                        <div>
                          <div className="text-white font-medium text-sm">{skill.name}</div>
                          <div className="text-[10px] uppercase tracking-wider text-[#A8A8B3]">
                            {skill.player.fullName} &middot; {ATTRIBUTE_LABELS[skill.attribute as Attribute]} +{skill.bonus}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`text-[10px] uppercase tracking-wider px-2 py-1 rounded border ${
                          skill.rarity === "legendary"
                            ? "text-[#F2CA50] border-[#F2CA50]/30 bg-[#F2CA50]/10"
                            : skill.rarity === "epic"
                            ? "text-[#6CB9FF] border-[#6CB9FF]/30 bg-[#6CB9FF]/10"
                            : "text-[#A8A8B3] border-white/10 bg-white/5"
                        }`}
                      >
                        {skill.rarity}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">
                  锁定此构建
                </h3>
                <p className="text-sm text-[#A8A8B3] mb-6">
                  将该 Hooper 保存到 Vault，模拟完整赛季，并生成你的永久传奇页面。
                </p>
                <Button
                  onClick={async () => {
                    setSaving(true);
                    try {
                      const payload = {
                        position,
                        mode,
                        team: teamId,
                        seed: seedParam,
                        history: historyParam || skills.map((s) => s.id).join(","),
                        overall,
                        archetype: archetype.name,
                        firstName: playerName.firstName,
                        lastName: playerName.lastName,
                      };
                      const res = await fetch("/api/hoopers", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(payload),
                      });
                      const data = await res.json();
                      if (!res.ok || !data.slug) {
                        console.error("保存失败:", res.status, data);
                        return;
                      }
                      const challengeParam = challengeId ? `&challenge=${challengeId}` : "";
                      const entryParam = `${presetParam ? `&preset=${presetParam}` : ""}${targetParam ? `&target=${targetParam}` : ""}`;
                      const redirectUrl = `/zh-CN/simulate?position=${position}&mode=${mode}&team=${teamId}&seed=${seedParam}&slug=${data.slug}&history=${encodeURIComponent(historyParam || skills.map((s) => s.id).join(","))}${challengeParam}${entryParam}`;
                      router.push(redirectUrl);
                    } catch (err) {
                      console.error("保存并模拟出错:", err);
                    } finally {
                      setSaving(false);
                    }
                  }}
                  disabled={saving}
                  variant="secondary"
                  fullWidth
                  size="xl"
                >
                  {saving ? "保存中..." : <><Trophy className="h-5 w-5 mr-2" /> 保存并模拟</>}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
