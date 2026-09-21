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

function deterministicIndex(seed: number, position: string, length: number, salt = ""): number {
  const combined = `${salt}${seed}:${position.toUpperCase()}`;
  let hash = 0;
  for (let i = 0; i < combined.length; i++) {
    hash = ((hash << 5) - hash + combined.charCodeAt(i)) & 0xffffffff;
  }
  // mix bits (MurmurHash-style finalization) for better distribution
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
  // Deterministic per-seed attribute variance: base 65..84 gives more
  // variety across builds while keeping the same build reproducible.
  const base: Record<Attribute, number> = {
    shooting: 75, mid_range: 75, finishing: 75, dunk: 75, passing: 75,
    ball_handle: 75, perimeter_defense: 75, interior_defense: 75, block: 75,
    rebound: 75, speed: 75, strength: 75, clutch: 75,
  };
  (Object.keys(base) as Attribute[]).forEach((attr) => {
    const offset = deterministicIndex(seed, attr, 20, "base");
    base[attr] = 65 + offset;
  });
  return base;
}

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
    icon: Trophy,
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
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Random initial cartoon avatar
  const [avatarIndex, setAvatarIndex] = useState(() => Math.floor(Math.random() * CARTOON_AVATARS.length));
  const defaultImage = CARTOON_AVATARS[avatarIndex];
  const [customImage, setCustomImage] = useState<string | null>(null);
  const shuffleAvatar = () => { setAvatarIndex((i) => (i + 1) % CARTOON_AVATARS.length); };
  const [customName, setCustomName] = useState("");

  // Set default name from auth or generated name
  useEffect(() => {
    if (user?.name) {
      setCustomName(user.name);
    } else {
      const generated = generatePlayerName(seedParam, position);
      setCustomName(generated.lastName ? `${generated.firstName} ${generated.lastName}` : generated.firstName);
    }
  }, [user, seedParam, position]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Scale to fit 400x560 box, preserve aspect ratio, no crop
        const maxW = 400, maxH = 840;
        let w = img.width, h = img.height;
        if (w > maxW || h > maxH) {
          const ratio = Math.min(maxW / w, maxH / h);
          w = Math.round(w * ratio);
          h = Math.round(h * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0, w, h);
        const compressed = canvas.toDataURL("image/jpeg", 0.7);
        setCustomImage(compressed);
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  };

  const displayImage = customImage || defaultImage;
  const displayName = customName.trim() || "Your Hooper";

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
  const ovrDenominator = (mode === "chaos" ? 11 : 13) * 10; // max skill bonus is 10; *12 capped classic OVR at ~82

  const overall = useMemo(() => {
    const totalBonus = skills.reduce((sum, s) => sum + s.bonus, 0);
    return Math.max(0, Math.min(99, Math.round(totalBonus / ovrDenominator * 99)));
  }, [skills]);

  const archetype = useMemo(() => {
    return ARCHETYPES.find((a) => a.conditions(attributes)) || { name: "Rising Prospect", icon: Swords, desc: "A solid foundation with room to grow." };
  }, [attributes]);


  const positionNames: Record<string, string> = {
    PG: "Point Guard",
    SG: "Shooting Guard",
    SF: "Small Forward",
    PF: "Power Forward",
    C: "Center",
  };

  return (
    <>
      <div className="relative overflow-hidden border-b border-white/8 bg-[#111317] pt-16 pb-6">
        <div className="stadium-glow" />
        <Container>
          <div className="relative z-10 text-center">
            <p className="font-[family-name:var(--font-space-grotesk)] text-xs uppercase tracking-widest text-[#F2CA50] font-bold mb-2">
              Step 5 of 5
            </p>
            <h1 className="font-[family-name:var(--font-anton)] text-3xl md:text-5xl text-white uppercase tracking-wide">
              Build Preview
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
                    <div className="text-[10px] uppercase tracking-wider text-[#A8A8B3]">OVR</div>
                    <div className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-[#F2CA50]">
                      {overall}
                    </div>
                  </div>
                </div>
                <div className="relative h-[630px] rounded-lg overflow-hidden mb-6 border border-white/10">
                  <img
                    src={displayImage}
                    alt={displayName}
                    className="absolute inset-0 w-full h-full object-cover object-top opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-transparent" />
                  <div className="absolute bottom-3 right-3 z-20 flex gap-2">
                    <button onClick={(e) => { e.stopPropagation(); shuffleAvatar(); }} className="px-3 py-1.5 rounded-lg bg-black/60 text-white text-xs backdrop-blur-sm hover:bg-black/80 transition-colors">
                      ↻ Shuffle
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }} className="px-3 py-1.5 rounded-lg bg-black/60 text-white text-xs backdrop-blur-sm hover:bg-black/80 transition-colors">
                      📷 Upload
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
                  Drafted Skills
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

              {/* Player Identity */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">
                  Name Your Hooper
                </h3>
                <p className="text-sm text-[#A8A8B3] mb-4">
                  {user ? "Signed in as " + user.name + ". Customize your Hooper's name below." : "Give your Hooper a name. Click the image to upload a photo."}
                </p>
                <input
                  type="text"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Your Hooper Name"
                  maxLength={30}
                  className="w-full bg-[#1a1c20] border border-white/10 rounded-lg px-4 py-3 text-white font-[family-name:var(--font-space-grotesk)] text-sm placeholder:text-[#A8A8B3]/50 focus:outline-none focus:border-[#F2CA50]/50 transition-colors"
                />
                <p className="text-[10px] text-[#A8A8B3] mt-2">
                  {user ? "Using your Google account name. Edit to customize." : "Click the player image above to upload a custom photo."}
                </p>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-[family-name:var(--font-anton)] text-2xl text-white uppercase tracking-wide mb-4">
                  Lock This Build
                </h3>
                <p className="text-sm text-[#A8A8B3] mb-6">
                  Save this Hooper to the Vault, simulate the season, and generate your permanent legacy page.
                </p>
                <Button
                  onClick={async () => {
                    setSaving(true);
                    try {
                      // The input box has top priority: what the user typed wins over
                      // the Google account name and the generated name. A single-word
                      // name is stored with last_name = NULL and displays as the
                      // first name only (no auto-assign).
                      const trimmedName = customName.trim();
                      let nameParts: string[];
                      if (trimmedName) {
                        nameParts = trimmedName.split(/\s+/);
                      } else if (user?.name) {
                        nameParts = user.name.trim().split(/\s+/).filter(Boolean);
                      } else {
                        const generated = generatePlayerName(seedParam, position);
                        nameParts = [generated.firstName, generated.lastName];
                      }
                      const firstName = nameParts[0] || null;
                      const lastName = nameParts.length > 1 ? nameParts.slice(1).join(" ") : null;
                      const payload = {
                        position,
                        mode,
                        team: teamId,
                        seed: seedParam,
                        history: historyParam || skills.map((s) => s.id).join(","),
                        overall,
                        archetype: archetype.name,
                        firstName,
                        lastName,
                      };
                      const res = await fetch("/api/hoopers", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(payload),
                      });
                      const data = await res.json();
                      if (!res.ok || !data.slug) {
                        console.error("Save failed:", res.status, data);
                        return;
                      }
                      // Store name and image for simulate page to pick up
                      try {
                        localStorage.setItem("hoopervault_hooper_name", displayName);
                        if (customImage) {
                          localStorage.setItem("hoopervault_hooper_image", customImage);
                        } else {
                          localStorage.removeItem("hoopervault_hooper_image");
                        }
                      } catch {}
                      const challengeParam = challengeId ? `&challenge=${challengeId}` : "";
                      const entryParam = `${presetParam ? `&preset=${presetParam}` : ""}${targetParam ? `&target=${targetParam}` : ""}`;
                      const redirectUrl = `/en/simulate?position=${position}&mode=${mode}&team=${teamId}&seed=${seedParam}&slug=${data.slug}&history=${encodeURIComponent(historyParam || skills.map((s) => s.id).join(","))}${challengeParam}${entryParam}`;
                      router.push(redirectUrl);
                    } catch (err) {
                      console.error("Save & Simulate error:", err);
                    } finally {
                      setSaving(false);
                    }
                  }}
                  disabled={saving}
                  variant="secondary"
                  fullWidth
                  size="xl"
                >
                  {saving ? "Saving..." : <><Trophy className="h-5 w-5 mr-2" /> Save & Simulate</>}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
