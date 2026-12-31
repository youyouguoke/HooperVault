/**
 * English-only copy for /en/random-nba-player-generator.
 * Title and H1 include the exact phrase "random nba player generator".
 * The example player uses a position and archetype pair from data/seo-content.ts
 * (Splash Legend at SG, Best Basketball Shooter Build) and the name already
 * published for that pair in data/nba-team-builder.ts, so a reader can check it
 * on /en/archetypes and /en/builds.
 * No other locales. No ads, analytics, or payment language.
 */

export const canonical = "/en/random-nba-player-generator";

export const title = "random nba player generator | Draw a Position and Archetype";

export const h1 = "random nba player generator";

export const H1 = h1;

export const subtitle =
  "Draw one position, pair it with one archetype, and check the named result against a published build.";

export const description =
  "Randomly generate an NBA player by drawing a position and an archetype. The checkable example is Logo Lane, a Splash Legend shooting guard you can verify on the archetype list and the build list.";

export const keywords = [
  "random nba player generator",
  "random nba player",
  "nba player by position",
  "nba archetype generator",
];

export const kicker = "One position · One archetype · One checkable draw";

export const body =
  "A random nba player generator here is two draws, not a name pulled from a live roster. To randomly generate an NBA player, draw one position and then one archetype you can read on /en/archetypes, and confirm the pair on /en/builds before you treat it as a player. The checkable example is Logo Lane, a shooting guard paired with Splash Legend. Draft that same pair in /en/basketball-player-builder with shooting guard selected until the archetype readout matches.";

export type GuideSection = {
  id: string;
  heading: string;
  body: string;
};

export const sections: GuideSection[] = [
  {
    id: "draw-a-position",
    heading: "Draw one position before you draw a name",
    body: "Start with the job on the floor. A random nba player generator that skips position just hands you a label. Write five equal choices and pick one at random: point guard, shooting guard, small forward, power forward, or center. That draw is the position you will select in the builder, and it decides which archetype can be checked against the published lists. A point guard and a center are not the same draw. If you are generating more than one player, do not repeat a position until all five have an owner.",
  },
  {
    id: "draw-an-archetype",
    heading: "Pair the position with one archetype",
    body: "Position says where the player stands. Archetype says which hole they cover. After the position draw, pick one identity from the six on /en/archetypes: Floor General, Splash Legend, Legendary Slasher, Two-Way Superstar, Rim Protector, or Versatile Wing. Keep the result checkable by following the recommended position on that list. Point guard pairs with Floor General. Shooting guard pairs with Splash Legend, or with Legendary Slasher, which also lists shooting guard as its home. Small forward pairs with Two-Way Superstar or Versatile Wing. Center pairs with Rim Protector. Power forward is the exception: no archetype lists it as home, so the checkable power-forward draw is the Inside Finisher Build on /en/builds, Legendary Slasher at power forward. One position, one archetype. Do not stack a second job on the same draw.",
  },
  {
    id: "checkable-example",
    heading: "One checkable example: Logo Lane",
    body: "If the position draw is shooting guard and the archetype draw is Splash Legend, the named player is Logo Lane. You can check that pair without trusting this page. On /en/archetypes, Splash Legend recommends shooting guard, lists three-point shooting and mid-range as strengths, and shows a potential overall of 84. On /en/builds, the Best Basketball Shooter Build is the same pair: Splash Legend at SG, with target attributes shooting 95, mid-range 85, clutch 80, and speed 75. The same name, position, and archetype are already published as the spacer slot in the lineup example. If those pages still show Splash Legend at shooting guard with those targets, Logo Lane is a fair draw. Any other draw uses the same check: match the recommended position on /en/archetypes, then match a published template on /en/builds before you keep the name.",
  },
  {
    id: "build-the-draw",
    heading: "Draft the draw in the player builder",
    body: "A name is not a player until the skills lock the archetype. Open /en/basketball-player-builder, select the position you drew, and draft 13 skills that reinforce that one archetype. Stop when the archetype readout matches the draw. For Logo Lane, select shooting guard and draft toward Splash Legend until the readout matches the Best Basketball Shooter Build. Read the identity on /en/archetypes before you swap anyone, and copy attribute targets from /en/builds instead of guessing ratings. Those three pages cover every fair draw: the builder makes the player, the archetype list defines the job, and the build list is the check.",
  },
];

export type ExamplePlayer = {
  name: string;
  position: "SG";
  positionLabel: string;
  archetype: string;
  archetypeId: string;
  archetypeHref: string;
  buildTitle: string;
  buildSlug: string;
  buildHref: string;
  potentialOvr: number;
  targetSummary: string;
  check: string;
};

export const examplePlayerIntro =
  "The worked draw is shooting guard, then Splash Legend. The named player is Logo Lane. Confirm Splash Legend and its recommended position on /en/archetypes, then confirm the Best Basketball Shooter Build on /en/builds: Splash Legend at SG, shooting 95, mid-range 85, clutch 80, speed 75, potential overall 84. Draft it at /en/basketball-player-builder with shooting guard selected.";

export const examplePlayer: ExamplePlayer = {
  name: "Logo Lane",
  position: "SG",
  positionLabel: "Shooting guard",
  archetype: "Splash Legend",
  archetypeId: "splash-legend",
  archetypeHref: "/en/archetypes/splash-legend",
  buildTitle: "Best Basketball Shooter Build",
  buildSlug: "best-shooter-build",
  buildHref: "/en/builds/best-shooter-build",
  potentialOvr: 84,
  targetSummary: "Shooting 95, mid-range 85, clutch 80, speed 75.",
  check:
    "Checkable against Splash Legend (recommended position SG, potential overall 84) on /en/archetypes and the Best Basketball Shooter Build on /en/builds. The same Splash Legend shooting guard is published as Logo Lane in the lineup example.",
};

export const examplePlayerText = `${examplePlayer.name}, ${examplePlayer.positionLabel} (${examplePlayer.position}), ${examplePlayer.archetype}. ${examplePlayer.check}`;

export const internalLinks = [
  {
    href: "/en/basketball-player-builder",
    label: "Basketball player builder",
    body: "Select the position you drew and draft 13 skills until the archetype readout matches the random pair.",
  },
  {
    href: "/en/archetypes",
    label: "Archetypes",
    body: "Read the six identities and the recommended position for each one before you accept a draw.",
  },
  {
    href: "/en/builds",
    label: "Builds",
    body: "Open the published template for the drawn pair and confirm the position and archetype match.",
  },
] as const;

export const RANDOM_NBA_PLAYER_GENERATOR_LINKS = internalLinks;

export const linkTargets = internalLinks.map((link) => link.href);

export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: "How do I randomly generate an NBA player?",
    answer:
      "Draw one position from point guard, shooting guard, small forward, power forward, and center. Then draw one archetype from the six identities on /en/archetypes, using the recommended position so the pair can be checked. Confirm a published template on /en/builds, then draft that position at /en/basketball-player-builder until the archetype readout matches. This random nba player generator does not pull a name from a live NBA roster.",
  },
  {
    question: "Who is the checkable example player?",
    answer:
      "Logo Lane, a shooting guard paired with Splash Legend. On /en/archetypes, Splash Legend recommends shooting guard and lists a potential overall of 84. On /en/builds, the Best Basketball Shooter Build is Splash Legend at SG with shooting 95, mid-range 85, clutch 80, and speed 75. Build that pair at /en/basketball-player-builder.",
  },
  {
    question: "What if the position draw is not shooting guard?",
    answer:
      "Use the same rule. Point guard checks as Floor General. Center checks as Rim Protector. Small forward checks as Two-Way Superstar or Versatile Wing. Shooting guard can also check as Legendary Slasher. Power forward checks as the Inside Finisher Build, Legendary Slasher at power forward, because no archetype lists power forward as its home. Confirm each pair on /en/archetypes and /en/builds before you draft it.",
  },
];
