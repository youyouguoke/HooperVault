/**
 * Homepage copy (data module) — seven sections in display order.
 * Keywords embedded verbatim once each: basketball build simulator,
 * build your dream player, simulate your career, create a shareable legacy.
 */

export type FaqItem = { question: string; answer: string };
export type StepItem = { title: string; body: string };
export type ComparisonStat = { label: string; before: string; after: string };

export interface HomeContent {
  hero: {
    kicker: string;
    heading: string;
    body: string;
    cta: string;
  };
  steps: {
    kicker: string;
    heading: string;
    body: string;
    items: StepItem[];
  };
  example: {
    kicker: string;
    heading: string;
    body: string;
    playerName: string;
    beforeLabel: string;
    afterLabel: string;
    beforeSummary: string;
    afterSummary: string;
    stats: ComparisonStat[];
  };
  skills: {
    kicker: string;
    heading: string;
    body: string;
    points: StepItem[];
  };
  career: {
    kicker: string;
    heading: string;
    body: string;
    bullets: string[];
  };
  faq: {
    kicker: string;
    heading: string;
    items: FaqItem[];
  };
  closing: {
    heading: string;
    body: string;
    cta: string;
  };
}

export const HOME_CONTENT: HomeContent = {
  hero: {
    kicker: "Start right here, right now",
    heading: "Build your dream player before you scroll",
    body: "This page is a full basketball build simulator — the tool lives right here in the first screen. Combine legendary skills, shape your player attribute by attribute, and watch the overall rating climb as you go. No account, no setup: start building your player now and tweak it as many times as you like.",
    cta: "Start building your player",
  },
  steps: {
    kicker: "How it works",
    heading: "Three steps to a player",
    body: "You do not need a tutorial to get going. The whole flow takes about two minutes from a blank sheet to a finished build.",
    items: [
      {
        title: "Draft legendary skills",
        body: "Spin through historic teams, pick a legend, and steal one of their signature skills. Each pick feeds a real attribute bonus into your player.",
      },
      {
        title: "Lock in your archetype",
        body: "Stack skills across shooting, playmaking, defense, and athleticism until your player settles into an archetype — splash legend, rim protector, floor general, and more.",
      },
      {
        title: "Name it and simulate",
        body: "Give your hooper a name, confirm the build, and send them into a simulated career to see how the attributes hold up over a full season.",
      },
    ],
  },
  example: {
    kicker: "See the difference",
    heading: "Example player: before and after",
    body: "Here is what one focused build session does. We started from a blank roster player, drafted three legendary skills, and ended with a playoff-caliber two-way guard.",
    playerName: "\"Clutch\" Carter, SG",
    beforeLabel: "Before the build",
    afterLabel: "After three skill picks",
    beforeSummary: "Blank sheet: base attributes, no identity, no archetype.",
    afterSummary: "Two-Way Superstar: elite defense, reliable shooting, clutch gene.",
    stats: [
      { label: "Overall", before: "68", after: "84" },
      { label: "3PT shooting", before: "71", after: "86" },
      { label: "Perimeter defense", before: "70", after: "90" },
      { label: "Clutch", before: "65", after: "88" },
    ],
  },
  skills: {
    kicker: "The mechanics",
    heading: "How skills and archetypes combine",
    body: "Every skill you steal maps to one of thirteen attributes, from shooting and ball handle to block and rebound. The archetype is not chosen from a list — it emerges from where you spend your picks, so every build tells its own story.",
    points: [
      {
        title: "Skills feed attributes",
        body: "Legendary skills add the biggest bonuses, epic skills shore up weaknesses, and rare picks add the glue that rounds a build out.",
      },
      {
        title: "Archetypes emerge",
        body: "Load up on passing and handle and you drift toward Floor General. Stack block and rebound and the Rim Protector takes over. Your overall rating reflects the whole picture.",
      },
      {
        title: "Trade-offs are real",
        body: "Chase elite shooting and you may give up interior presence. The fun is in finding the balance that fits how you want to play.",
      },
    ],
  },
  career: {
    kicker: "The payoff",
    heading: "Simulate the career, share the results",
    body: "A build only matters once it hits the floor. Run your player through a simulated career and see game logs, season averages, and awards pile up — then create a shareable legacy your friends can compare against their own builds.",
    bullets: [
      "Full season simulation driven by your final attributes",
      "Career stats, peaks, and milestones in one summary card",
      "A shareable result link so others can react and rebuild",
    ],
  },
  faq: {
    kicker: "Questions",
    heading: "Frequently asked questions",
    items: [
      {
        question: "Do I need an account to build a player?",
        answer: "No. The builder on this page runs in your browser with no signup. You can draft skills, finish a build, and simulate your career without leaving the page.",
      },
      {
        question: "How many skills can one player have?",
        answer: "A full build drafts 13 skills, one for each attribute. The quick demo in the first screen shows one spin and one steal; the full flow unlocks the complete set.",
      },
      {
        question: "Can I change my build after simulating?",
        answer: "Yes. Builds are never locked in. Tweak a skill, re-run the simulation, and compare the results side by side.",
      },
      {
        question: "How do I share my player?",
        answer: "After a simulation you get a shareable results card with your build summary and career stats. Send the link to friends and see whose build holds up.",
      },
      {
        question: "What is the daily challenge?",
        answer: "Build a Bucket is a daily scoring puzzle with a fixed seed, so everyone solves the same draft problem and compares results on the leaderboard.",
      },
    ],
  },
  closing: {
    heading: "Ready to build another one?",
    body: "Jump back into the tool and try a different path — a stretch big, a lockdown wing, a pass-first point god. Every build is a new career waiting to be simulated and shared.",
    cta: "Build another player",
  },
};
