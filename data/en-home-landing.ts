/**
 * English /en landing copy module — hero plus eight sections in display order.
 * Keywords embedded verbatim once each: build a hooper, build your hooper.
 * No pricing, paywall or upgrade language — the tool on this page is open to everyone.
 */

export type LandingFaqItem = { question: string; answer: string };
export type LandingPointItem = { title: string; body: string };
export type LandingComparisonStat = { label: string; before: string; after: string };

export type LandingSectionId =
  | "hero-tool"
  | "position-and-skills"
  | "archetype-emerges"
  | "worked-example"
  | "career-and-share"
  | "can-and-cannot"
  | "faq"
  | "back-to-tool";

export interface LandingHero {
  kicker: string;
  heading: string;
  body: string;
  cta: string;
  ctaHref: string;
  presetCtas: { label: string; slug: string }[];
}

export interface LandingSection {
  id: LandingSectionId;
  kicker: string;
  heading: string;
  body: string;
  items?: LandingPointItem[];
  faq?: LandingFaqItem[];
  example?: {
    playerName: string;
    beforeLabel: string;
    afterLabel: string;
    beforeSummary: string;
    afterSummary: string;
    stats: LandingComparisonStat[];
  };
  cta?: string;
  ctaHref?: string;
}

export interface EnHomeLanding {
  hero: LandingHero;
  sections: LandingSection[];
}

export const EN_HOME_LANDING: EnHomeLanding = {
  hero: {
    kicker: "Start building right on this screen",
    heading: "Build a hooper before you scroll",
    body: "The basketball player builder lives right here in the first screen. Pick a position, steal skills from legendary players, and watch a prototype take shape on its own — no account, no setup, nothing between you and your first draft. Want a head start? Load one of the ready-made builds below and tweak it from there.",
    cta: "Start building now",
    ctaHref: "/en/build/mode",
    presetCtas: [
      { label: "Splash legend", slug: "best-shooter-build" },
      { label: "Floor general", slug: "floor-general-build" },
      { label: "Rim protector", slug: "rim-protector-build" },
      { label: "Two-way star", slug: "two-way-star-build" },
    ],
  },
  sections: [
    {
      id: "hero-tool",
      kicker: "First screen",
      heading: "Start building your player right away",
      body: "You came here to build your hooper, not to read about it. The builder is embedded at the top of this page: choose a position, spin through historic teams, steal a legendary skill, and the draft is already underway. If you would rather not start from a blank sheet, tap a preset — splash legend, floor general, rim protector, two-way star — and a full 13-skill loadout drops straight into the tool for you to adjust.",
      items: [
        {
          title: "Presets do the setup",
          body: "Each preset maps a proven build guide onto 13 real skills, one per attribute, so you start from a working player instead of an empty grid.",
        },
        {
          title: "Every pick is live",
          body: "Attributes and the overall rating update as you swap skills, so you see the cost and the gain of every decision immediately.",
        },
        {
          title: "Nothing to unlock",
          body: "The full builder runs in your browser on this page. Draft skills, finish the build, and simulate a career without signing up for anything.",
        },
      ],
    },
    {
      id: "position-and-skills",
      kicker: "Step 1 and 2",
      heading: "Pick a position, then steal a legend's skills",
      body: "Every build starts with one choice: point guard, shooting guard, small forward, power forward, or center. Your position sets the base attributes, and from there you spin through historic teams and steal signature skills from the legends on them — one skill for each of the 13 attributes, from shooting and ball handle to block and rebound.",
      items: [
        {
          title: "Position shapes the floor",
          body: "A center starts with different base attributes than a point guard. The position you pick frames every trade-off that follows.",
        },
        {
          title: "Steal from the greats",
          body: "Legendary skills add the biggest bonuses, epic skills shore up weaknesses, and rare picks add the glue that rounds a build out.",
        },
        {
          title: "13 attributes, 13 picks",
          body: "Shooting, mid-range, finishing, dunk, passing, ball handle, perimeter defense, interior defense, block, rebound, speed, strength, and clutch — every slot gets exactly one skill.",
        },
      ],
    },
    {
      id: "archetype-emerges",
      kicker: "The mechanics",
      heading: "How the archetype emerges on its own",
      body: "You never pick an archetype from a list. It surfaces from where you spend your picks: load up on passing and handle and you drift toward Floor General; stack block and rebound and the Rim Protector takes over. Your overall rating reflects the whole picture, so every build tells its own story before you even name it.",
      items: [
        {
          title: "Skills feed attributes",
          body: "Each stolen skill maps to a real attribute bonus. The shape of your 13 bonuses is the shape of your player.",
        },
        {
          title: "Trade-offs are real",
          body: "Chase elite shooting and you may give up interior presence. The fun is in finding the balance that fits how you want to play.",
        },
        {
          title: "The rating tells the truth",
          body: "As the archetype settles, the overall rating climbs or dips with every change — an honest readout of the build you are actually making.",
        },
      ],
    },
    {
      id: "worked-example",
      kicker: "A worked example",
      heading: "One build, start to finish: a scoring guard",
      body: "Here is what one focused session looks like. We picked shooting guard, stole three legendary skills aimed at buckets, and watched the build settle into a playoff-caliber scorer with enough defense to stay on the floor.",
      example: {
        playerName: "\"Clutch\" Carter, SG",
        beforeLabel: "Blank sheet",
        afterLabel: "After the skill picks",
        beforeSummary: "Base attributes, no identity, no archetype.",
        afterSummary: "Splash Legend: elite shooting, reliable handle, clutch gene.",
        stats: [
          { label: "Overall", before: "68", after: "86" },
          { label: "3PT shooting", before: "71", after: "92" },
          { label: "Mid-range", before: "70", after: "88" },
          { label: "Clutch", before: "65", after: "90" },
        ],
      },
    },
    {
      id: "career-and-share",
      kicker: "The payoff",
      heading: "Simulate the career, share the result",
      body: "A build only matters once it hits the floor. Name your hooper, send them into a simulated career, and watch game logs, season averages, and awards pile up — then share the result and let your friends try to top it.",
      items: [
        {
          title: "Full season simulation",
          body: "An 82-game season driven by your final attributes, with peaks, slumps, and milestones in one summary card.",
        },
        {
          title: "A shareable result",
          body: "After the simulation you get a results card with your build summary and career stats — send the link and compare builds.",
        },
        {
          title: "Nothing is locked in",
          body: "Tweak a skill, re-run the simulation, and see whether the change held up. Builds stay editable forever.",
        },
      ],
    },
    {
      id: "can-and-cannot",
      kicker: "Honest expectations",
      heading: "What you can and cannot build here",
      body: "This is a basketball player builder and season simulator, and it is good at exactly that. Here is the honest line between what it does and what it does not.",
      items: [
        {
          title: "You can build any kind of hooper",
          body: "Stretch bigs, lockdown wings, pass-first point gods, athletic freaks — millions of skill combinations across all five positions.",
        },
        {
          title: "You can simulate and share",
          body: "Run careers, collect stats and awards, and share a results card with anyone.",
        },
        {
          title: "You cannot play live games",
          body: "Careers are simulated from attributes, not played shot by shot. This is a build-and-simulate tool, not a basketball video game.",
        },
        {
          title: "You cannot import real rosters",
          body: "You steal skills inspired by legends, but the player you build is always your own creation.",
        },
      ],
    },
    {
      id: "faq",
      kicker: "Questions",
      heading: "Frequently asked questions",
      body: "Short answers to the things people ask before their first build.",
      faq: [
        {
          question: "Do I need an account to build a player?",
          answer: "No. The builder on this page runs in your browser with no signup. You can draft skills, finish a build, and simulate a career without leaving the page.",
        },
        {
          question: "How many skills can one player have?",
          answer: "A full build drafts 13 skills, one for each attribute. Presets come with all 13 filled in; from a blank sheet you fill them one by one.",
        },
        {
          question: "How is the archetype decided?",
          answer: "It is not decided for you — it emerges from your skill picks. Where your bonuses concentrate determines whether you land as a splash legend, rim protector, floor general, or something else entirely.",
        },
        {
          question: "Can I change my build after simulating?",
          answer: "Yes. Builds are never locked in. Swap a skill, re-run the simulation, and compare the results side by side.",
        },
        {
          question: "How do I share my player?",
          answer: "After a simulation you get a shareable results card with your build summary and career stats. Send the link to friends and see whose build holds up.",
        },
      ],
    },
    {
      id: "back-to-tool",
      kicker: "One more?",
      heading: "Back to the tool, build another",
      body: "Now build your hooper — jump back into the tool and try a different path: a stretch big, a lockdown wing, a pass-first point god. Every build is a new career waiting to be simulated and shared.",
      cta: "Build another player",
      ctaHref: "/en/build/mode",
    },
  ],
};
