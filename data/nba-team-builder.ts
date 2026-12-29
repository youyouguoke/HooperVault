/**
 * English-only copy for /en/nba-team-builder.
 * Title and H1 include the exact phrase "nba team builder".
 * Example slots use position and archetype pairs from data/seo-content.ts
 * so a reader can check them on /en/archetypes and /en/builds.
 * No other locales. No ads, analytics, or payment language.
 */

export const canonical = "/en/nba-team-builder";

export const title = "nba team builder | Assemble a 5-Player Lineup";

export const h1 = "nba team builder";

export const H1 = h1;

export const subtitle =
  "Pair five positions with five archetypes so every hole in the lineup has an owner.";

export const description =
  "Assemble a five-player lineup by position and archetype: a Floor General point guard, a Splash Legend shooting guard, a Two-Way Superstar small forward, a Legendary Slasher power forward, and a Rim Protector center.";

export const keywords = [
  "nba team builder",
  "5 player lineup",
  "basketball lineup by position",
  "archetype pairing",
];

export const kicker = "Five positions · Five archetypes · One lineup";

export const body =
  "Give each of the five positions one job, pair that job with one archetype, and do not let two slots share the same hole. The example lineup is a full starting five you can check against published builds.";

export type GuideSection = {
  id: string;
  heading: string;
  body: string;
};

export const sections: GuideSection[] = [
  {
    id: "fill-five-positions",
    heading: "Fill one job at each position",
    body: "A five-player lineup is five jobs, not five copies of the same player. Reserve one slot for point guard, shooting guard, small forward, power forward, and center. If two players share a position, one job on the floor is empty — usually creation, spacing, or rim protection — and a lineup that covered all five beats you. Fill them in this order: point guard first, because someone has to start the possession; center second, because someone has to end the opponent's possession; then the wings and the power forward, who cover the holes those two ends leave.",
  },
  {
    id: "pair-the-guards",
    heading: "Pair guards with a creator and a spacer",
    body: "Position says where the player stands. Archetype says which hole they are paid to cover. Pair them so a neighbor covers the weakness that archetype lists, and follow the recommended position on the archetype list when one exists. Point guard pairs with Floor General: passing and ball handle run the offense, and this archetype gives up scoring volume on purpose, so do not also ask the point guard to be the shooter. Shooting guard pairs with Splash Legend: three-point shooting and mid-range replace the points the Floor General does not take. Splash Legend is soft inside and in physical matchups, which is why it belongs on the wing and not at center. A Splash Legend built at center wastes the shooting bonus.",
  },
  {
    id: "pair-the-frontcourt",
    heading: "Pair the frontcourt so the holes close",
    body: "Small forward pairs with Two-Way Superstar. This is the one slot that has to score and guard the opponent's best wing. A second pure shooter here leaves nobody who can switch onto a bigger creator. Power forward pairs with Legendary Slasher. Finishing and dunk punish a defense that sags onto the Splash Legend. The archetype list recommends Legendary Slasher at shooting guard, but that slot is already Splash Legend, and no archetype lists power forward as its home. The checkable pair is the Inside Finisher Build: Legendary Slasher at PF. Outside shooting is a listed weakness of the slasher, so do not ask this slot to space the corner — that job already belongs to the shooting guard. Center pairs with Rim Protector. Block, interior defense, and rebound erase the paint mistakes a shooter and a creator will make. Do not swap this pair with the point guard: a Rim Protector cannot initiate, and a Floor General cannot anchor the paint.",
  },
  {
    id: "three-checks",
    heading: "Three checks before you lock the lineup",
    body: "One archetype per slot. Five Splash Legends space the floor and lose the glass. Five Rim Protectors protect the rim and cannot start a half-court possession. Match the archetype to a position you can verify. Floor General at point guard, Splash Legend at shooting guard, Two-Way Superstar at small forward, and Rim Protector at center all follow the recommended position on the archetype list. Legendary Slasher is recommended at shooting guard, so do not stack it on top of Splash Legend. Put it at power forward, which is the Inside Finisher Build, and leave the shooting guard as the spacer. Read the hole, not only the strength. If two neighbors share the same weakness — both soft inside, or both unable to create a shot — the lineup fails even when every individual rating looks high.",
  },
  {
    id: "build-and-check",
    heading: "Build the five, then check the pairs",
    body: "Draft each of the five in the basketball player builder at /en/basketball-player-builder: pick the position, draft 13 skills that reinforce that one archetype, and stop when the archetype readout matches the slot. Confirm the six identities and their recommended positions on /en/archetypes before you swap anyone. If you want attribute targets that are already written down, open /en/builds and copy the published template for that slot instead of guessing the ratings.",
  },
];

export const lineupGuidance = [
  "An nba team builder lineup is five jobs. Assign one position to each slot, then pair that position with a single archetype whose strengths cover a hole the other four leave open.",
  ...sections.map((section) => `${section.heading}\n\n${section.body}`),
].join("\n\n");

export type LineupPosition = "PG" | "SG" | "SF" | "PF" | "C";

export type ExampleLineupSlot = {
  slot: string;
  name: string;
  position: LineupPosition;
  positionLabel: string;
  archetype: string;
  archetypeId: string;
  archetypeHref: string;
  pairing: string;
  buildSlug: string;
  buildHref: string;
};

export const exampleLineupIntro =
  "This five-player example is checkable. Four slots follow the recommended position on /en/archetypes: Floor General at PG, Splash Legend at SG, Two-Way Superstar at SF, and Rim Protector at C. The power forward is Legendary Slasher, which that list recommends at shooting guard; the checkable source for the PF pair is the Inside Finisher Build on /en/builds, so the shooting guard can stay the Splash Legend. Versatile Wing is the sixth identity — a balanced small forward you can swap in for Two-Way Superstar if you want no specialty and no extra hole. The example keeps the specialist pairings. To rebuild a slot, draft it in /en/basketball-player-builder with that position selected until the archetype readout matches.";

export const exampleLineupNote =
  "Hayes initiates, Lane spaces and scores, Brooks takes the hardest wing, Malone finishes inside, and Okonkwo anchors the paint. No two slots ask for the same job, and each archetype's listed weakness sits next to a player built to cover it.";

export const exampleLineup: ExampleLineupSlot[] = [
  {
    slot: "Lead creator",
    name: "Dime Hayes",
    position: "PG",
    positionLabel: "Point guard",
    archetype: "Floor General",
    archetypeId: "floor-general",
    archetypeHref: "/en/archetypes/floor-general",
    pairing:
      "Creates every possession so the shooting guard can stay a scorer. Check the Floor General Build: Floor General at PG.",
    buildSlug: "floor-general-build",
    buildHref: "/en/builds/floor-general-build",
  },
  {
    slot: "Spacer",
    name: "Logo Lane",
    position: "SG",
    positionLabel: "Shooting guard",
    archetype: "Splash Legend",
    archetypeId: "splash-legend",
    archetypeHref: "/en/archetypes/splash-legend",
    pairing:
      "Scores from the arc to cover the Floor General's missing scoring volume. Check the Best Basketball Shooter Build: Splash Legend at SG.",
    buildSlug: "best-shooter-build",
    buildHref: "/en/builds/best-shooter-build",
  },
  {
    slot: "Wing stopper",
    name: "Switch Brooks",
    position: "SF",
    positionLabel: "Small forward",
    archetype: "Two-Way Superstar",
    archetypeId: "two-way-superstar",
    archetypeHref: "/en/archetypes/two-way-superstar",
    pairing:
      "Guards the opponent's best wing and still scores, so the specialists can stay in their roles. Check the Two-Way Star Build: Two-Way Superstar at SF.",
    buildSlug: "two-way-star-build",
    buildHref: "/en/builds/two-way-star-build",
  },
  {
    slot: "Paint finisher",
    name: "Cut Malone",
    position: "PF",
    positionLabel: "Power forward",
    archetype: "Legendary Slasher",
    archetypeId: "legendary-slasher",
    archetypeHref: "/en/archetypes/legendary-slasher",
    pairing:
      "Finishes when the defense collapses on the Splash Legend. The archetype list recommends Legendary Slasher at SG; this slot uses the Inside Finisher Build instead, Legendary Slasher at PF, so the shooting guard can stay a Splash Legend.",
    buildSlug: "inside-finisher-build",
    buildHref: "/en/builds/inside-finisher-build",
  },
  {
    slot: "Rim anchor",
    name: "Wall Okonkwo",
    position: "C",
    positionLabel: "Center",
    archetype: "Rim Protector",
    archetypeId: "rim-protector",
    archetypeHref: "/en/archetypes/rim-protector",
    pairing:
      "Protects the rim and rebounds the shots the shooter misses. Check the Rim Protector Build: Rim Protector at C.",
    buildSlug: "rim-protector-build",
    buildHref: "/en/builds/rim-protector-build",
  },
];

export const exampleLineupText = exampleLineup
  .map(
    (player, index) =>
      `${index + 1}. ${player.slot} — ${player.name}, ${player.positionLabel} (${player.position}), ${player.archetype}. ${player.pairing}`,
  )
  .join("\n");

export const internalLinks = [
  {
    href: "/en/basketball-player-builder",
    label: "Basketball player builder",
    body: "Draft each of the five slots: pick the position, then 13 skills that lock the archetype named in the example.",
  },
  {
    href: "/en/archetypes",
    label: "Archetypes",
    body: "Read the six identities, their recommended positions, and the holes each one leaves before you swap a pairing.",
  },
  {
    href: "/en/builds",
    label: "Builds",
    body: "Open the published template for each slot and confirm the position and archetype match the example lineup.",
  },
] as const;

export const NBA_TEAM_BUILDER_LINKS = internalLinks;

export const linkTargets = internalLinks.map((link) => link.href);

export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: "How many players does an nba team builder lineup need?",
    answer:
      "Five. One point guard, one shooting guard, one small forward, one power forward, and one center. Each slot gets a different archetype so creation, spacing, wing defense, finishing, and rim protection each have an owner.",
  },
  {
    question: "Can I put the same archetype at two positions?",
    answer:
      "You can, but the lineup gets worse. Two Splash Legends share a soft interior and nobody new covers it. Pair archetypes that fill each other's holes instead of stacking the same strength.",
  },
  {
    question: "How do I check the example lineup?",
    answer:
      "Open /en/builds and match each slot to the named template: Floor General at PG, Splash Legend at SG, Two-Way Superstar at SF, Legendary Slasher at PF, and Rim Protector at C. The archetype definitions, including which position each one recommends, are on /en/archetypes. Draft a replacement for any slot at /en/basketball-player-builder.",
  },
];
