/**
 * English copy and client-safe model for the nba draft simulator landing page.
 * Same seed always rebuilds the same one-season draft order and career arcs.
 * No network, clock, or Math.random — safe to import from a client component.
 */

export const title =
  "nba draft simulator: one-season draft order and career trajectory";

export const h1 = "nba draft simulator";

export const description =
  "Run a seeded nba draft simulator for one season: a lottery sets the full draft order, then every pick gets a multi-year career trajectory with a role, a peak, and an outcome.";

export const body =
  "This nba draft simulator answers one question at a time: what does a single draft class look like, and what careers does that order produce? A seeded lottery sets the one-season draft order from worst-record odds through the rest of the board. Each selection then receives a career trajectory — the role they settle into, the season they peak, and the outcome that career produces. Replay the same seed to get the same order and the same arcs, or change the seed to run another season. When a class lands, keep going in the basketball player builder, test a scoring identity in the build-a-bucket game, or return to the home page.";

export const NBA_DRAFT_SIMULATOR_LINKS = [
  {
    href: "/en/basketball-player-builder",
    label: "Basketball player builder",
    body: "Turn a drafted career into a 13-skill hooper and simulate that player's own season.",
  },
  {
    href: "/en/build-a-bucket-nba-game",
    label: "Build a bucket NBA game",
    body: "If the arc says scorer, draft legendary scoring skills and test the identity over 82 games.",
  },
  {
    href: "/en",
    label: "Home",
    body: "Back to the home builder to start a new hooper from a blank sheet.",
  },
] as const;

export type DraftSimulatorSection = {
  id: string;
  heading: string;
  body: string;
};

export const sections: DraftSimulatorSection[] = [
  {
    id: "one-season-order",
    heading: "One-season draft order",
    body: "Each run covers one season, not a multi-year draft calendar. Thirty clubs are reordered by a seeded record, the worst fourteen enter a weighted lottery, and the top four picks are drawn without replacement. The other lottery clubs keep their pre-lottery order, then the sixteen playoff clubs follow from worst record to best. That full order is the draft order for the season: round one is picks 1–30, round two is picks 31–60, and the consensus board only shifts by small seeded neighbor swaps so talent still clusters at the top.",
  },
  {
    id: "career-trajectory",
    heading: "Career trajectory: role, peak, and outcome",
    body: "Draft slot is not the career. Every pick is projected across eight seasons from prospect talent, where they were selected, and the same seed. The arc names a role (franchise star, starter, rotation piece, bench specialist, or fringe roster player), a peak season with a peak rating, and an outcome such as a long first-option career or a short stay before falling out of the league. Earlier picks get a development bump; later picks can still peak if the talent and the seed agree. Changing the seed changes both the order and the trajectories together.",
  },
  {
    id: "how-to-use",
    heading: "How to use the simulator",
    body: "Enter any whole-number seed and run the season. Read the lottery first, then the two-round order, then open a pick to see role, peak, and outcome. Use the same seed when you want to compare notes; use a new seed when you want another class. Nothing here is a live league board or an official result — it is a deterministic what-if for one draft season and the careers that order implies.",
  },
];

export const faq = [
  {
    question: "What does this nba draft simulator actually simulate?",
    answer:
      "One season of draft order, then a career trajectory for every pick. The lottery and the board come from your seed. Each career reports a role, a peak season, and an outcome across eight years.",
  },
  {
    question: "Why does the same seed always match?",
    answer:
      "The model never calls random number generators. Standings noise, lottery draws, board swaps, and career peaks are all hashed from the seed, so a shared seed is a shared season.",
  },
  {
    question: "Is the career the same thing as the 82-game season?",
    answer:
      "No. This page projects a multi-year role, peak, and outcome from draft position. To play one of those players through a full 82-game season, open the basketball player builder and draft their skills there.",
  },
];

const TEAMS = [
  "Wizards",
  "Hornets",
  "Pistons",
  "Trail Blazers",
  "Spurs",
  "Rockets",
  "Jazz",
  "Bulls",
  "Hawks",
  "Raptors",
  "Nets",
  "Pacers",
  "Magic",
  "Pelicans",
  "Heat",
  "Kings",
  "Suns",
  "Warriors",
  "Clippers",
  "Mavericks",
  "Timberwolves",
  "Nuggets",
  "Thunder",
  "Cavaliers",
  "Knicks",
  "Bucks",
  "76ers",
  "Celtics",
  "Lakers",
  "Grizzlies",
] as const;

const FIRST_NAMES = [
  "Amos",
  "Bennett",
  "Caleb",
  "Darius",
  "Ellis",
  "Felix",
  "Gideon",
  "Harlan",
  "Idris",
  "Jalen",
  "Keon",
  "Lukas",
  "Malik",
  "Nico",
  "Omar",
  "Paxton",
  "Quincy",
  "Rafael",
  "Soren",
  "Tariq",
  "Uriel",
  "Vance",
  "Wes",
  "Xavier",
  "Yusuf",
  "Andre",
  "Brooks",
  "Cole",
  "Dante",
  "Emil",
] as const;

const LAST_NAMES = [
  "Adler",
  "Cortez",
  "Dalton",
  "Ellison",
  "Farrow",
  "Gaines",
  "Hale",
  "Ibarra",
  "Jensen",
  "Kerr",
  "Lang",
  "Moreau",
  "Nash",
  "Okoye",
  "Pruitt",
  "Quill",
  "Reyes",
  "Sable",
  "Thorne",
  "Ulrich",
  "Voss",
  "Whitaker",
  "Young",
  "Zimmer",
  "Abebe",
  "Cho",
  "Diallo",
  "Espinoza",
  "Fontaine",
  "Iheanacho",
] as const;

const POSITIONS = ["PG", "SG", "SF", "PF", "C"] as const;

/** Combinations assigned to the worst 14 clubs before the four lottery draws. Sums to 1000. */
const LOTTERY_WEIGHTS = [140, 140, 140, 125, 105, 90, 75, 60, 45, 30, 20, 15, 10, 5];

export type DraftPosition = (typeof POSITIONS)[number];

export type Prospect = {
  id: string;
  name: string;
  position: DraftPosition;
  consensusRank: number;
  talent: number;
};

export type CareerSeason = {
  year: number;
  role: string;
  isPeak: boolean;
};

export type CareerArc = {
  role: string;
  peak: string;
  peakSeason: number;
  peakRating: number;
  outcome: string;
  seasons: CareerSeason[];
};

export type DraftPick = {
  pick: number;
  round: 1 | 2;
  team: string;
  prospect: Prospect;
  career: CareerArc;
};

export type LotteryDraw = {
  pick: number;
  team: string;
  preLotterySlot: number;
};

export type DraftSeason = {
  seed: number;
  lottery: LotteryDraw[];
  order: DraftPick[];
};

export const CONSENSUS_BOARD: Prospect[] = Array.from({ length: 60 }, (_, index) => {
  const first = FIRST_NAMES[index % FIRST_NAMES.length];
  const lastShift = index < 30 ? index : (index + 11) % LAST_NAMES.length;
  const last = LAST_NAMES[lastShift];
  const rank = index + 1;
  return {
    id: `prospect-${rank}`,
    name: `${first} ${last}`,
    position: POSITIONS[index % POSITIONS.length],
    consensusRank: rank,
    talent: Math.max(60, Math.round(94 - index * 0.52)),
  };
});

function hashSeed(seed: number, salt: number): number {
  let x = (seed + 1) * 374761393 + salt * 668265263;
  x = Math.imul(x ^ (x >>> 13), 1274126177);
  return (x ^ (x >>> 16)) >>> 0;
}

function unit(seed: number, salt: number): number {
  return hashSeed(seed, salt) / 4294967296;
}

function normalizeSeed(seed: number): number {
  if (!Number.isFinite(seed)) return 1;
  return Math.floor(Math.abs(seed)) % 1000000000;
}

function standingsOrder(seed: number): string[] {
  return TEAMS.map((team, index) => ({
    team,
    score: index * 3 + unit(seed, index + 41) * 8,
  }))
    .sort((a, b) => a.score - b.score || a.team.localeCompare(b.team))
    .map((row) => row.team);
}

function drawLottery(preLottery: string[], seed: number): { draws: LotteryDraw[]; order: string[] } {
  const pool = preLottery.slice(0, 14).map((team, index) => ({
    team,
    preLotterySlot: index + 1,
    weight: LOTTERY_WEIGHTS[index],
  }));
  const draws: LotteryDraw[] = [];

  for (let pick = 1; pick <= 4; pick += 1) {
    const total = pool.reduce((sum, row) => sum + row.weight, 0);
    let ticket = unit(seed, 200 + pick) * total;
    let chosen = pool.length - 1;
    for (let i = 0; i < pool.length; i += 1) {
      ticket -= pool[i].weight;
      if (ticket < 0) {
        chosen = i;
        break;
      }
    }
    const [row] = pool.splice(chosen, 1);
    draws.push({ pick, team: row.team, preLotterySlot: row.preLotterySlot });
  }

  const rest = pool
    .sort((a, b) => a.preLotterySlot - b.preLotterySlot)
    .map((row) => row.team);
  return {
    draws,
    order: [...draws.map((draw) => draw.team), ...rest, ...preLottery.slice(14)],
  };
}

function boardForSeed(seed: number): Prospect[] {
  const board = CONSENSUS_BOARD.map((prospect) => ({ ...prospect }));
  for (let i = 0; i < board.length - 1; i += 1) {
    if (unit(seed, 500 + i) < 0.22) {
      const next = board[i + 1];
      board[i + 1] = board[i];
      board[i] = next;
    }
  }
  return board;
}

export function projectCareerArc(prospect: Prospect, pick: number, seed: number): CareerArc {
  const noise = Math.round((unit(seed, 900 + pick * 13) - 0.5) * 8);
  const slotBoost = pick <= 5 ? 6 : pick <= 14 ? 3 : pick <= 30 ? 1 : pick <= 45 ? -1 : -3;
  const peakRating = Math.max(58, Math.min(97, prospect.talent + slotBoost + noise));
  const peakSeason = 2 + (hashSeed(seed, 1200 + pick) % 5);

  let role: string;
  let outcome: string;
  if (peakRating >= 88) {
    role = "franchise star";
    outcome = "All-Star peak and a long first-option career";
  } else if (peakRating >= 80) {
    role = "starter";
    outcome = "Multi-year starter who tops out as a second option";
  } else if (peakRating >= 74) {
    role = "rotation piece";
    outcome = "Reliable rotation career with one clear peak season";
  } else if (peakRating >= 68) {
    role = "bench specialist";
    outcome = "Short peak as a specialist, then a journeyman finish";
  } else {
    role = "fringe roster player";
    outcome = "Brief stay on the roster before falling out of the league";
  }

  const seasons: CareerSeason[] = Array.from({ length: 8 }, (_, index) => {
    const year = index + 1;
    const isPeak = year === peakSeason;
    let yearRole = role;
    if (year < peakSeason - 1) yearRole = "developing";
    else if (year > peakSeason + 2) yearRole = peakRating >= 80 ? "veteran starter" : "declining";
    else if (isPeak) yearRole = role;
    return { year, role: yearRole, isPeak };
  });

  return {
    role,
    peak: `Year ${peakSeason} peak (${peakRating} peak rating) as a ${role}`,
    peakSeason,
    peakRating,
    outcome,
    seasons,
  };
}

/** Deterministic one-season lottery, two-round order, and career arc for every pick. */
export function simulateDraftSeason(seed: number): DraftSeason {
  const safeSeed = normalizeSeed(seed);
  const preLottery = standingsOrder(safeSeed);
  const lottery = drawLottery(preLottery, safeSeed);
  const board = boardForSeed(safeSeed);
  const teamOrder = [...lottery.order, ...lottery.order];

  const order: DraftPick[] = board.map((prospect, index) => {
    const pick = index + 1;
    return {
      pick,
      round: pick <= 30 ? 1 : 2,
      team: teamOrder[index],
      prospect,
      career: projectCareerArc(prospect, pick, safeSeed),
    };
  });

  return { seed: safeSeed, lottery: lottery.draws, order };
}

export const nbaDraftSimulator = {
  title,
  h1,
  description,
  body,
  links: NBA_DRAFT_SIMULATOR_LINKS,
  sections,
  faq,
  simulateDraftSeason,
};
