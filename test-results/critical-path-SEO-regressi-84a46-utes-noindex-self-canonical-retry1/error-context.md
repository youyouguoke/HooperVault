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
    12 × locator resolved to <link rel="canonical" href="https://hoopervault.com/en/build/team"/>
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
  - link "EN":
    - /url: /zh-CN/build/team
  - link "SIGN IN":
    - /url: /auth/google/start
    - img
    - text: SIGN IN
- main:
  - main:
    - text: HooperVault Round 0 / 13
    - 'heading "Build a Hooper: Steal Skills From NBA Legends" [level=1]'
    - text: Classic Draft
    - button "Sound on": 🔊
    - text: Round 0 / 13
    - button "Reset Team · 3 Left"
    - text: 2000-01
    - heading "Choose a Legend From Los Angeles Lakers" [level=2]
    - paragraph: Choose one legendary player to inherit a skill from.
    - button "Shaquille O’Neal Shaquille O’Neal Shaq Diesel C OVR 76":
      - img "Shaquille O’Neal"
      - text: Shaquille O’Neal Shaq Diesel C OVR 76
    - button "Kobe Bryant Kobe Bryant Black Mamba SG OVR 76":
      - img "Kobe Bryant"
      - text: Kobe Bryant Black Mamba SG OVR 76
    - button "Derek Fisher Derek Fisher D-Fish PG OVR 71":
      - img "Derek Fisher"
      - text: Derek Fisher D-Fish PG OVR 71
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
  116 |     // wait for the client-side fetch + render before asserting
  117 |     await expect(page.locator("body")).toContainText("Archetype", { timeout: 15_000 });
  118 |     const bodyText = await page.locator("body").innerText();
  119 |     // headers render uppercase via CSS — innerText returns transformed text
  120 |     const hasStrengths = /strengths/i.test(bodyText);
  121 |     const hasWeaknesses = /weaknesses/i.test(bodyText);
  122 |     expect(
  123 |       hasStrengths || hasWeaknesses,
  124 |       "legacy page shows strengths and/or weaknesses module"
  125 |     ).toBeTruthy();
  126 |   });
  127 | });
  128 | 
  129 | test.describe("challenge & leaderboard integrity", () => {
  130 |   test("leaderboard loads with real rows or honest empty state", async ({ page }) => {
  131 |     await page.goto("/en/leaderboard");
  132 |     const body = await page.locator("body").innerText();
  133 |     expect(/Hooper|OVR|Empty|No builds|Leaderboard/i.test(body)).toBeTruthy();
  134 |   });
  135 | 
  136 |   test("daily challenge page renders status", async ({ page }) => {
  137 |     const res = await page.goto("/en/challenge");
  138 |     expect(res?.status()).toBe(200);
  139 |   });
  140 | });
  141 | 
```