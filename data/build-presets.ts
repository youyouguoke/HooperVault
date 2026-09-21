/**
 * Build Presets — Content → Builder entry data (V2.3).
 * Each preset maps a Build Guide to 13 real skill IDs from data/teams.ts
 * (one per attribute, tiered from the guide's targetAttrs: 90+ → bonus 10,
 * 82+ → bonus 9, else bonus 8; ties rotated so guides pick different legends).
 * Consumed by /build/preset and the "Use This Build" CTAs on Build Guides.
 */

export interface BuildPreset {
  slug: string;
  position: string;
  archetypeId: string;
  skillIds: string[];
}

export const BUILD_PRESETS: BuildPreset[] = [
  {
    slug: "best-shooter-build",
    position: "SG",
    archetypeId: "splash-legend",
    skillIds: [
      "dwyane-wade-12-shooting", "dwyane-wade-12-mid_range", "chris-webber-02-finishing",
      "dennis-rodman-96-dunk", "ray-allen-08-passing", "kawhi-leonard-14-ball_handle",
      "klay-thompson-15-perimeter_defense", "rasheed-wallace-00-interior_defense", "z-ilgauskas-09-block",
      "dirk-nowitzki-03-rebound", "paul-pierce-08-speed", "rasheed-wallace-00-strength",
      "lebron-james-09-clutch",
    ],
  },
  {
    slug: "three-point-specialist-build",
    position: "SG",
    archetypeId: "splash-legend",
    skillIds: [
      "klay-thompson-15-shooting", "derek-fisher-01-mid_range", "dennis-rodman-96-finishing",
      "dennis-rodman-98-dunk", "scottie-pippen-00-passing", "klay-thompson-15-ball_handle",
      "klay-thompson-16-perimeter_defense", "chris-bosh-12-interior_defense", "amaré-stoudemire-05-block",
      "dirk-nowitzki-07-rebound", "peja-stojakovic-02-speed", "shane-battier-08-strength",
      "michael-finley-03-clutch",
    ],
  },
  {
    slug: "deep-range-build",
    position: "PG",
    archetypeId: "splash-legend",
    skillIds: [
      "klay-thompson-16-shooting", "kawhi-leonard-14-mid_range", "dennis-rodman-98-finishing",
      "dikembe-mutombo-01-dunk", "scottie-pippen-96-passing", "klay-thompson-16-ball_handle",
      "lamar-odom-09-perimeter_defense", "rasheed-wallace-00-interior_defense", "chris-bosh-12-block",
      "kawhi-leonard-14-rebound", "richard-hamilton-05-speed", "tim-duncan-14-strength",
      "mo-williams-09-clutch",
    ],
  },
  {
    slug: "elite-scorer-build",
    position: "SF",
    archetypeId: "legendary-slasher",
    skillIds: [
      "jason-terry-07-shooting", "michael-jordan-98-mid_range", "shawn-marion-05-finishing",
      "dirk-nowitzki-03-dunk", "scottie-pippen-98-passing", "kobe-bryant-09-ball_handle",
      "ray-allen-08-perimeter_defense", "chris-bosh-12-interior_defense", "chris-webber-02-block",
      "lebron-james-09-rebound", "stephen-curry-16-speed", "amaré-stoudemire-05-strength",
      "peja-stojakovic-02-clutch",
    ],
  },
  {
    slug: "inside-finisher-build",
    position: "PF",
    archetypeId: "legendary-slasher",
    skillIds: [
      "jason-williams-02-shooting", "lebron-james-09-mid_range", "tony-parker-14-finishing",
      "michael-jordan-96-dunk", "stephen-curry-15-passing", "lebron-james-09-ball_handle",
      "richard-hamilton-05-perimeter_defense", "rasheed-wallace-00-interior_defense", "dennis-rodman-96-block",
      "lebron-james-12-rebound", "scottie-pippen-98-speed", "dikembe-mutombo-01-strength",
      "rafer-alston-05-clutch",
    ],
  },
  {
    slug: "best-defensive-build",
    position: "C",
    archetypeId: "rim-protector",
    skillIds: [
      "kawhi-leonard-14-shooting", "lebron-james-12-mid_range", "draymond-green-15-finishing",
      "draymond-green-15-dunk", "tony-parker-14-passing", "lebron-james-12-ball_handle",
      "shane-battier-08-perimeter_defense", "dikembe-mutombo-01-interior_defense", "dikembe-mutombo-01-block",
      "chris-webber-02-rebound", "shane-battier-08-speed", "dennis-rodman-96-strength",
      "rasheed-wallace-00-clutch",
    ],
  },
  {
    slug: "lockdown-defender-build",
    position: "SF",
    archetypeId: "rim-protector",
    skillIds: [
      "kobe-bryant-01-shooting", "michael-finley-03-mid_range", "draymond-green-16-finishing",
      "draymond-green-16-dunk", "tracy-mcgrady-08-passing", "michael-jordan-96-ball_handle",
      "scottie-pippen-00-perimeter_defense", "rasheed-wallace-00-interior_defense", "dirk-nowitzki-07-block",
      "z-ilgauskas-09-rebound", "tony-parker-14-speed", "dennis-rodman-98-strength",
      "scottie-pippen-98-clutch",
    ],
  },
  {
    slug: "defensive-monster-build",
    position: "C",
    archetypeId: "rim-protector",
    skillIds: [
      "kobe-bryant-09-shooting", "mo-williams-09-mid_range", "jason-terry-07-finishing",
      "kawhi-leonard-14-dunk", "aaron-mckie-01-passing", "michael-jordan-98-ball_handle",
      "stephen-curry-16-perimeter_defense", "tim-duncan-14-interior_defense", "ben-wallace-05-block",
      "amaré-stoudemire-05-rebound", "stephen-curry-15-speed", "kevin-garnett-08-strength",
      "shane-battier-08-clutch",
    ],
  },
  {
    slug: "floor-general-build",
    position: "PG",
    archetypeId: "floor-general",
    skillIds: [
      "lamar-odom-09-shooting", "peja-stojakovic-02-mid_range", "josh-howard-07-finishing",
      "kevin-garnett-08-dunk", "chris-webber-02-passing", "rafer-alston-05-ball_handle",
      "steve-nash-05-perimeter_defense", "rasheed-wallace-00-interior_defense", "pau-gasol-09-block",
      "dirk-nowitzki-03-rebound", "tracy-mcgrady-08-speed", "dirk-nowitzki-07-strength",
      "shawn-marion-05-clutch",
    ],
  },
  {
    slug: "elite-passer-build",
    position: "PG",
    archetypeId: "floor-general",
    skillIds: [
      "lebron-james-12-shooting", "scottie-pippen-00-mid_range", "kawhi-leonard-14-finishing",
      "kobe-bryant-01-dunk", "damon-stoudamire-00-passing", "steve-nash-05-ball_handle",
      "tony-parker-14-perimeter_defense", "chris-bosh-12-interior_defense", "z-ilgauskas-09-block",
      "dirk-nowitzki-07-rebound", "jason-terry-07-speed", "draymond-green-16-strength",
      "steve-nash-03-clutch",
    ],
  },
  {
    slug: "two-way-star-build",
    position: "SF",
    archetypeId: "two-way-superstar",
    skillIds: [
      "stephen-curry-16-shooting", "scottie-pippen-96-mid_range", "kobe-bryant-09-finishing",
      "lebron-james-09-dunk", "klay-thompson-15-passing", "ray-allen-08-ball_handle",
      "draymond-green-16-perimeter_defense", "rasheed-wallace-00-interior_defense", "amaré-stoudemire-05-block",
      "kawhi-leonard-14-rebound", "damon-stoudamire-00-speed", "josh-howard-07-strength",
      "tony-parker-14-clutch",
    ],
  },
  {
    slug: "complete-superstar-build",
    position: "SF",
    archetypeId: "versatile-wing",
    skillIds: [
      "steve-nash-03-shooting", "scottie-pippen-98-mid_range", "amaré-stoudemire-05-finishing",
      "lebron-james-12-dunk", "draymond-green-15-passing", "richard-hamilton-05-ball_handle",
      "dwyane-wade-12-perimeter_defense", "chris-bosh-12-interior_defense", "chris-bosh-12-block",
      "lebron-james-09-rebound", "derek-fisher-01-speed", "lamar-odom-09-strength",
      "tracy-mcgrady-05-clutch",
    ],
  },
  {
    slug: "athletic-freak-build",
    position: "SG",
    archetypeId: "legendary-slasher",
    skillIds: [
      "michael-jordan-98-shooting", "shane-battier-08-mid_range", "dirk-nowitzki-03-finishing",
      "amaré-stoudemire-05-dunk", "scottie-pippen-00-passing", "scottie-pippen-00-ball_handle",
      "aaron-mckie-01-perimeter_defense", "rasheed-wallace-00-interior_defense", "chris-webber-02-block",
      "lebron-james-12-rebound", "allen-iverson-01-speed", "pau-gasol-09-strength",
      "aaron-mckie-01-clutch",
    ],
  },
  {
    slug: "point-god-build",
    position: "PG",
    archetypeId: "floor-general",
    skillIds: [
      "mo-williams-09-shooting", "shawn-marion-05-mid_range", "scottie-pippen-96-finishing",
      "pau-gasol-09-dunk", "steve-nash-05-passing", "rafer-alston-05-ball_handle",
      "allen-iverson-01-perimeter_defense", "chris-bosh-12-interior_defense", "dennis-rodman-96-block",
      "yao-ming-05-rebound", "klay-thompson-16-speed", "paul-pierce-08-strength",
      "lebron-james-12-clutch",
    ],
  },
  {
    slug: "stretch-big-build",
    position: "PF",
    archetypeId: "rim-protector",
    skillIds: [
      "dirk-nowitzki-07-shooting", "stephen-curry-15-mid_range", "scottie-pippen-98-finishing",
      "paul-pierce-08-dunk", "scottie-pippen-98-passing", "scottie-pippen-98-ball_handle",
      "damon-stoudamire-00-perimeter_defense", "rasheed-wallace-00-interior_defense", "draymond-green-15-block",
      "z-ilgauskas-09-rebound", "kobe-bryant-01-speed", "rasheed-wallace-00-strength",
      "damon-stoudamire-00-clutch",
    ],
  },
  {
    slug: "rim-protector-build",
    position: "C",
    archetypeId: "rim-protector",
    skillIds: [
      "shane-battier-08-shooting", "stephen-curry-16-mid_range", "tim-duncan-14-finishing",
      "peja-stojakovic-02-dunk", "stephen-curry-15-passing", "aaron-mckie-01-ball_handle",
      "derek-fisher-01-perimeter_defense", "dirk-nowitzki-03-interior_defense", "shaquille-oneal-01-block",
      "draymond-green-16-rebound", "kobe-bryant-09-speed", "ben-wallace-05-strength",
      "dennis-rodman-98-clutch",
    ],
  },
  {
    slug: "combo-guard-build",
    position: "SG",
    archetypeId: "versatile-wing",
    skillIds: [
      "stephen-curry-16-shooting", "steve-nash-03-mid_range", "tracy-mcgrady-05-finishing",
      "rasheed-wallace-00-dunk", "stephen-curry-16-passing", "stephen-curry-15-ball_handle",
      "jason-terry-07-perimeter_defense", "rasheed-wallace-00-interior_defense", "draymond-green-16-block",
      "dirk-nowitzki-03-rebound", "michael-jordan-96-speed", "tim-duncan-14-strength",
      "derek-fisher-01-clutch",
    ],
  },
  {
    slug: "slasher-build",
    position: "SG",
    archetypeId: "legendary-slasher",
    skillIds: [
      "tony-parker-14-shooting", "steve-nash-05-mid_range", "shane-battier-08-finishing",
      "michael-jordan-98-dunk", "tracy-mcgrady-08-passing", "chris-webber-02-ball_handle",
      "josh-howard-07-perimeter_defense", "chris-bosh-12-interior_defense", "pau-gasol-09-block",
      "dirk-nowitzki-07-rebound", "michael-jordan-98-speed", "amaré-stoudemire-05-strength",
      "dwyane-wade-12-clutch",
    ],
  },
  {
    slug: "clutch-king-build",
    position: "SG",
    archetypeId: "versatile-wing",
    skillIds: [
      "allen-iverson-01-shooting", "dwyane-wade-12-mid_range", "z-ilgauskas-09-finishing",
      "scottie-pippen-00-dunk", "aaron-mckie-01-passing", "dwyane-wade-12-ball_handle",
      "klay-thompson-15-perimeter_defense", "rasheed-wallace-00-interior_defense", "z-ilgauskas-09-block",
      "kawhi-leonard-14-rebound", "paul-pierce-08-speed", "chris-bosh-12-strength",
      "kobe-bryant-01-clutch",
    ],
  },
  {
    slug: "rebound-machine-build",
    position: "C",
    archetypeId: "rim-protector",
    skillIds: [
      "aaron-mckie-01-shooting", "z-ilgauskas-09-mid_range", "ben-wallace-05-finishing",
      "scottie-pippen-96-dunk", "chauncey-billups-05-passing", "jason-terry-07-ball_handle",
      "klay-thompson-16-perimeter_defense", "chris-bosh-12-interior_defense", "yao-ming-08-block",
      "pau-gasol-09-rebound", "peja-stojakovic-02-speed", "kawhi-leonard-14-strength",
      "jason-williams-02-clutch",
    ],
  },
];

export function getPresetBySlug(slug: string): BuildPreset | undefined {
  return BUILD_PRESETS.find((p) => p.slug === slug);
}
