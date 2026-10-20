# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: critical-path.spec.ts >> SEO regression net >> app routes: noindex + self canonical
- Location: e2e/critical-path.spec.ts:49:7

# Error details

```
Error: /en/build/draft canonical

expect(locator).toHaveAttribute(expected) failed

Locator:  locator('link[rel="canonical"]').first()
Expected: "https://hoopervault.com/en/build/draft"
Received: "https://hoopervault.com/en/build/team"
Timeout:  5000ms

Call log:
  - /en/build/draft canonical locator('link[rel="canonical"]').first() with timeout 5000ms
  - waiting for locator('link[rel="canonical"]').first()
    - waiting for "https://hoopervault.com/en/build/team?" navigation to finish...
    - navigated to "https://hoopervault.com/en/build/team?"
    13 × locator resolved to <link rel="canonical" href="https://hoopervault.com/en/build/team"/>
       - unexpected value "https://hoopervault.com/en/build/team"

```

```yaml
- banner:
  - link "HooperVault HooperVault":
    - /url: /en
    - img "HooperVault"
    - text: HooperVault
  - navigation:
    - link "Build":
      - /url: /en/build/mode
    - link "Leaderboard":
      - /url: /en/leaderboard
    - link "Daily Challenge":
      - /url: /en/challenge
    - button "Explore"
  - button "Start Building":
    - link "Start Building":
      - /url: /en/build/mode
  - button "Language": EN
  - link "Sign In":
    - /url: /auth/google/start
    - img
    - text: Sign In
- main:
  - main:
    - text: HooperVault Round 0 / 13
    - 'heading "Build a Hooper: Steal Skills From NBA Legends" [level=1]'
    - text: Classic Draft
    - button "Sound on": 🔊
    - text: Round 0 / 13
    - button "Reset Team · 3 Left"
    - text: 1999-00
    - heading "Choose a Legend From Portland Trail Blazers" [level=2]
    - paragraph: Choose one legendary player to inherit a skill from.
    - button "Rasheed Wallace Rasheed Wallace Sheed PF/C OVR 78":
      - img "Rasheed Wallace"
      - text: Rasheed Wallace Sheed PF/C OVR 78
    - button "Scottie Pippen Scottie Pippen Pip SF OVR 78":
      - img "Scottie Pippen"
      - text: Scottie Pippen Pip SF OVR 78
    - button "Damon Stoudamire Damon Stoudamire Mighty Mouse PG OVR 70":
      - img "Damon Stoudamire"
      - text: Damon Stoudamire Mighty Mouse PG OVR 70
    - paragraph: Select a player card above to steal a skill.
    - complementary:
      - text: Overall 0
      - img: 3PT MID FIN DNK PAS HAN PDEF IDEF BLK REB SPD STR CLU
- contentinfo:
  - link "HooperVault HooperVault":
    - /url: /en
    - img "HooperVault"
    - text: HooperVault
  - paragraph: Build your dream hooper with legendary skills, simulate your career, and create your basketball legacy.
  - heading "Build" [level=4]
  - list:
    - listitem:
      - link "Start Building":
        - /url: /en/build/mode
    - listitem:
      - link "Leaderboard":
        - /url: /en/leaderboard
    - listitem:
      - link "Daily Challenge":
        - /url: /en/challenge
    - listitem:
      - link "Player Builder":
        - /url: /en/basketball-player-builder
    - listitem:
      - link "Build a Bucket Game":
        - /url: /en/build-a-bucket-nba-game
  - heading "Explore" [level=4]
  - list:
    - listitem:
      - link "Guides":
        - /url: /en/guides
    - listitem:
      - link "Build Guides":
        - /url: /en/builds
    - listitem:
      - link "Archetypes":
        - /url: /en/archetypes
    - listitem:
      - link "Legend Skills":
        - /url: /en/legends
    - listitem:
      - link "Blog":
        - /url: /en/blog
  - heading "Legal" [level=4]
  - list:
    - listitem:
      - link "Privacy Policy":
        - /url: /en/privacy
    - listitem:
      - link "Terms of Use":
        - /url: /en/terms
    - listitem:
      - link "About":
        - /url: /en/about
  - paragraph: HooperVault is an independent fan-made basketball project and is not affiliated with, endorsed by, or connected to NBA, NBPA, 2K, Take-Two Interactive, or any basketball organization. Player names and skill references are used for entertainment and informational purposes only.
  - paragraph: © 2026 HooperVault. All rights reserved.
- alert
- button "Send feedback"
```

# Test source

```ts
  1   | import { expect, test } from "@playwright/test";
  2   | 
  3   | // Sprint D E2E: critical-path smoke + SEO regression net (lives against
  4   | // production by default; override with E2E_BASE_URL for preview deploys).
  5   | 
  6   | test.describe("homepage", () => {
  7   |   test("loads with canonical, hero CTA to position picker, analytics scripts", async ({ page }) => {
  8   |     const res = await page.goto("/en");
  9   |     expect(res?.status()).toBe(200);
  10  |     await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
  11  |       "href",
  12  |       "https://hoopervault.com/en"
  13  |     );
  14  |     // primary CTA goes to the mode picker (mode → position → draft)
  15  |     const cta = page.locator('main a[href="/en/build/mode"]').first();
  16  |     await expect(cta).toBeVisible();
  17  |     // analytics: GA4 + Plausible both present
  18  |     await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(1);
  19  |     await expect(page.locator('script[src*="plausible"]')).toHaveCount(1);
  20  |   });
  21  | });
  22  | 
  23  | test.describe("builder flow plumbing", () => {
  24  |   test("mode page offers three modes routing to position picker", async ({ page }) => {
  25  |     await page.goto("/en/build/mode");
  26  |     for (const mode of ["classic", "blind", "chaos"]) {
  27  |       await expect(
  28  |         page.locator(`main a[href="/en/build/position?mode=${mode}"]`).first()
  29  |       ).toBeVisible();
  30  |     }
  31  |   });
  32  | 
  33  |   test("position picker: 5 positions, each carries mode+position to draft", async ({ page }) => {
  34  |     await page.goto("/en/build/position?mode=blind");
  35  |     for (const pos of ["PG", "SG", "SF", "PF", "C"]) {
  36  |       const href = `/en/build/team?mode=blind&position=${pos}`;
  37  |       await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
  38  |     }
  39  |   });
  40  | 
  41  |   test("draft page enters team draft with chosen position", async ({ page }) => {
  42  |     const res = await page.goto("/en/build/team?mode=classic&position=C");
  43  |     expect(res?.status()).toBe(200);
  44  |     await expect(page).toHaveTitle(/HooperVault/i);
  45  |   });
  46  | });
  47  | 
  48  | test.describe("SEO regression net", () => {
  49  |   test("app routes: noindex + self canonical", async ({ page }) => {
  50  |     for (const route of [
  51  |       "/en/build/draft",
  52  |       "/en/build/position",
  53  |       "/en/build/preview",
  54  |       "/en/build/team",
  55  |       "/en/simulate",
  56  |       "/en/profile",
  57  |       "/zh-CN/build/team",
  58  |       "/zh-CN/simulate",
  59  |     ]) {
  60  |       const res = await page.goto(route);
  61  |       expect(res?.status(), route).toBe(200);
  62  |       await expect(
  63  |         page.locator('meta[name="robots"]'),
  64  |         `${route} robots meta`
  65  |       ).toHaveAttribute("content", /noindex/);
  66  |       const canonical = page.locator('link[rel="canonical"]').first();
> 67  |       await expect(canonical, `${route} canonical`).toHaveAttribute(
      |                                                     ^ Error: /en/build/draft canonical
  68  |         "href",
  69  |         `https://hoopervault.com${route}`
  70  |       );
  71  |     }
  72  |   });
  73  | 
  74  |   test("indexable pages have no noindex; sitemap lists no noindexed URL", async ({ page, request }) => {
  75  |     for (const route of ["/en", "/zh-CN", "/en/blog", "/en/leaderboard", "/en/build/mode"]) {
  76  |       await page.goto(route);
  77  |       // some pages declare an explicit index-capable robots meta — only
  78  |       // "noindex" is a failure
  79  |       const robots = page.locator('meta[name="robots"]');
  80  |       if (await robots.count() > 0) {
  81  |         await expect(robots.first()).not.toHaveAttribute("content", /noindex/);
  82  |       }
  83  |     }
  84  |     const sm = await request.get("/sitemap.xml");
  85  |     const body = await sm.text();
  86  |     for (const blocked of [
  87  |       "/en/privacy",
  88  |       "/en/terms",
  89  |       "/zh-CN/blog",
  90  |       "/zh-CN/basketball-player-builder",
  91  |       "/en/build/team",
  92  |       "/en/simulate",
  93  |     ]) {
  94  |       expect(body, `${blocked} must not be in sitemap`).not.toContain(blocked);
  95  |     }
  96  |   });
  97  | });
  98  | 
  99  | test.describe("legacy page (Sprint B strengths/weaknesses)", () => {
  100 |   test("renders rule-based strengths/weaknesses module from a real build", async ({ page, request }) => {
  101 |     // fetch a real published slug from the leaderboard API
  102 |     const api = await request.get("/api/hoopers?limit=50");
  103 |     expect(api.status()).toBe(200);
  104 |     const json = await api.json();
  105 |     // pick the highest-OVR build — a max-OVR build is guaranteed by game
  106 |     // design to have elite (>=80) attributes, so the Sprint B module
  107 |     // must render; leaderboard default order is not top-OVR-first.
  108 |     const best = (json.hoopers || []).reduce(
  109 |       (a: { overall: number }, b: { overall: number }) => (b.overall > a.overall ? b : a),
  110 |       json.hoopers?.[0]
  111 |     );
  112 |     const slug = best?.slug;
  113 |     expect(slug, "leaderboard returned at least one hooper").toBeTruthy();
  114 | 
  115 |     await page.goto(`/en/hooper?slug=${slug}`);
  116 |     // wait for the detail fetch to complete (the FAQ section contains the
  117 |     // word "archetype" statically, so text assertions alone race the fetch)
  118 |     await page.waitForResponse(
  119 |       (r) => r.url().includes(`/api/hoopers/${slug}`) && r.status() === 200,
  120 |       { timeout: 15_000 }
  121 |     );
  122 |     await page.waitForTimeout(500); // allow render commit
  123 |     const bodyText = await page.locator("body").innerText();
  124 |     // headers render uppercase via CSS — innerText returns transformed text
  125 |     const hasStrengths = /strengths/i.test(bodyText);
  126 |     const hasWeaknesses = /weaknesses/i.test(bodyText);
  127 |     expect(
  128 |       hasStrengths || hasWeaknesses,
  129 |       "legacy page shows strengths and/or weaknesses module"
  130 |     ).toBeTruthy();
  131 |   });
  132 | });
  133 | 
  134 | test.describe("french locale (fr mirror)", () => {
  135 |   test("home: French content, self canonical, hreflang triplet", async ({ page }) => {
  136 |     const res = await page.goto("/fr");
  137 |     expect(res?.status()).toBe(200);
  138 |     await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
  139 |       "href",
  140 |       "https://hoopervault.com/fr"
  141 |     );
  142 |     const html = await page.content();
  143 |     expect(html).toContain('hreflang="fr"');
  144 |     // French hero copy actually renders
  145 |     await expect(page.locator("body")).toContainText(/Hooper/i);
  146 |   });
  147 | 
  148 |   test("builder flow in French: mode -> position -> team", async ({ page }) => {
  149 |     await page.goto("/fr/build/mode");
  150 |     for (const mode of ["classic", "blind", "chaos"]) {
  151 |       await expect(
  152 |         page.locator(`main a[href="/fr/build/position?mode=${mode}"]`).first()
  153 |       ).toBeVisible();
  154 |     }
  155 |     await page.goto("/fr/build/position?mode=classic");
  156 |     for (const pos of ["PG", "SG", "SF", "PF", "C"]) {
  157 |       await expect(
  158 |         page.locator(`main a[href="/fr/build/team?mode=classic&position=${pos}"]`).first()
  159 |       ).toBeVisible();
  160 |     }
  161 |   });
  162 | 
  163 |   test("app routes noindex in French too", async ({ page }) => {
  164 |     for (const route of ["/fr/build/team", "/fr/simulate", "/fr/profile"]) {
  165 |       await page.goto(route);
  166 |       await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
  167 |         "content",
```