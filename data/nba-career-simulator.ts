/**
 * English-only copy for /en/nba-career-simulator.
 * Role tool_variant for the query "nba career simulator".
 * The playable example is an editable preset from data/build-presets.ts.
 * Career results come from the existing simulate/share flow on /en and /en/simulate.
 * This module is copy and a preset pointer only. It does not simulate games.
 * English only. No other locales. No ads, analytics, or payment language.
 */

import { getPresetBySlug, type BuildPreset } from "./build-presets";

export const role = "tool_variant" as const;

export const query = "nba career simulator";

export const lang = "en" as const;

export const canonical = "/en/nba-career-simulator";

export const title = "nba career simulator | Run a Reproducible Career";

export const h1 = "nba career simulator";

export const H1 = h1;

/** One short sentence shown immediately after the H1. */
export const hint =
  "Edit the example player, run the career, and read the result under the tool.";

export const postH1Hint = hint;

export const subtitle = hint;

export const description =
  "Run an nba career simulator with a player you built: open an editable example, replay the same career from that build, and read the result under the tool.";

export const keywords = [
  "nba career simulator",
  "reproducible nba career",
  "simulate a career",
  "share career result",
] as const;

export const kicker = "Editable example · Same build, same career · Result under the tool";

export const body =
  "Run a reproducible career with a player you built and read the result under the tool. Start from the editable example or your own skills, then run the career on the home simulator: the same skills and the same position rebuild the same record, including wins, losses, points, rebounds, and assists. Share that result from the same screen. The season view at /en/simulate is the existing full-season screen for a build you already have. This page does not add another one.";

/** Real editable preset id from data/build-presets.ts (BUILD_PRESETS slug). */
export const examplePresetId = "two-way-star-build";

export const presetId = examplePresetId;

const loadedExample = getPresetBySlug(examplePresetId);

if (!loadedExample) {
  throw new Error(`Missing editable career example preset: ${examplePresetId}`);
}

export const examplePreset: BuildPreset = loadedExample;

export const exampleSkillIds = examplePreset.skillIds;

export const examplePosition = examplePreset.position;

export const editHref = `/en/build/preset/${examplePresetId}`;

export const simulateHref = "/en/simulate";

export const shareHref = "/en";

export const exampleCareer = {
  presetId: examplePresetId,
  label: "Two-Way Star",
  position: examplePreset.position,
  archetypeId: examplePreset.archetypeId,
  skillIds: examplePreset.skillIds,
  editHref,
  simulateHref,
  shareHref,
  summary:
    "Two-Way Star is a real preset you can change. Swap any skill or the position, run the career, and read the new result under the tool.",
};

export const emptyResult = {
  presetId: examplePresetId,
  editHref,
  heading: "No career result yet",
  body: "Load the Two-Way Star example, change any skill, and run the career. The result shows up here, under the tool.",
};

export type GuideSection = {
  id: string;
  heading: string;
  body: string;
};

export const sections: GuideSection[] = [
  {
    id: "run-your-career",
    heading: "Run a career with a player you built",
    body: "This nba career simulator is for a player you already built. Keep the skills and the position, run the career, and read the record under the tool. On the home simulator the same build replays the same career, so you can change one skill, run again, and see what moved.",
  },
  {
    id: "editable-example",
    heading: "Start from an editable example",
    body: "The example is the Two-Way Star preset (two-way-star-build), a small forward already published with the other builds. Open it, change any of the 13 skills or the position, and run the career. The preset is a starting point, not a locked demo.",
  },
  {
    id: "result-under-the-tool",
    heading: "Read the result under the tool",
    body: "When the run finishes, the answer sits under the tool: player name, overall, win-loss record, points, rebounds, and assists, plus a share action for that record. If nothing has run yet, the empty state loads the same editable example so you can start without guessing which skills to pick.",
  },
  {
    id: "existing-flow",
    heading: "Use the career flow that is already here",
    body: "Edit the example at the preset link, run it on the home tool, and share the result from that screen. Open /en/simulate when you want the existing full-season view of a build you already have. This page only points at that flow.",
  },
];

export const internalLinks = [
  {
    href: "/en/builds",
    label: "Builds",
    body: "Browse published templates, including the Two-Way Star example, and change any skill before you run the career.",
  },
  {
    href: "/en/nba-team-builder",
    label: "nba team builder",
    body: "After one career makes sense, pair five roles into a lineup on the team builder page.",
  },
  {
    href: "/en/nba-draft-simulator",
    label: "nba draft simulator",
    body: "See a seeded draft class and the career arcs that order implies, then come back and run one player.",
  },
] as const;

export const NBA_CAREER_SIMULATOR_LINKS = internalLinks;

export const linkTargets = internalLinks.map((link) => link.href);

export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: "What does this nba career simulator show?",
    answer:
      "A reproducible career for a player you built, with the result under the tool. Start from the editable Two-Way Star example or your own skills, run the career, and read the record on the same screen.",
  },
  {
    question: "Can I change the example?",
    answer:
      "Yes. The example is the two-way-star-build preset. Change any skill or the position, then run the career again. The home simulator rebuilds the record from that build.",
  },
  {
    question: "Where do I see the result?",
    answer:
      "Under the tool. The run lists overall, wins and losses, points, rebounds, and assists, and you can share that result from the same screen. The empty state offers the same editable example until you run one.",
  },
  {
    question: "Do I need a new season setup?",
    answer:
      "No. Edit the preset, then use the career simulation and share flow already on the home page, or open /en/simulate for the existing full-season view. This page only points at that flow.",
  },
];

export const metadata = {
  title,
  description,
  keywords,
};

export const nbaCareerSimulator = {
  role,
  query,
  lang,
  canonical,
  title,
  h1,
  hint,
  postH1Hint,
  description,
  keywords,
  kicker,
  body,
  examplePresetId,
  examplePreset,
  exampleCareer,
  emptyResult,
  links: NBA_CAREER_SIMULATOR_LINKS,
  sections,
  faq,
  metadata,
};
