# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: critical-path.spec.ts >> legacy page (Sprint B strengths/weaknesses) >> renders rule-based strengths/weaknesses module from a real build
- Location: e2e/critical-path.spec.ts:100:7

# Error details

```
Error: legacy page shows strengths and/or weaknesses module

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e4]:
      - link "HooperVault HooperVault" [ref=e5] [cursor=pointer]:
        - /url: /en
        - img "HooperVault" [ref=e6]
        - generic [ref=e7]: HooperVault
      - navigation [ref=e8]:
        - link "Build" [ref=e9] [cursor=pointer]:
          - /url: /en/build/mode
        - link "Leaderboard" [ref=e10] [cursor=pointer]:
          - /url: /en/leaderboard
        - link "Daily Challenge" [ref=e11] [cursor=pointer]:
          - /url: /en/challenge
        - button "Explore" [ref=e13]
      - generic [ref=e16]:
        - button [ref=e17]:
          - link "Start Building" [ref=e18] [cursor=pointer]:
            - /url: /en/build/mode
        - link "EN" [ref=e19] [cursor=pointer]:
          - /url: /zh-CN/hooper
  - main [ref=e24]:
    - paragraph [ref=e29]: Loading Hooper legacy...
  - contentinfo [ref=e30]:
    - generic [ref=e32]:
      - generic [ref=e33]:
        - generic [ref=e34]:
          - link [ref=e35] [cursor=pointer]:
            - /url: /en
            - img "HooperVault" [ref=e36]
            - text: HooperVault
          - paragraph [ref=e37]: Build your dream hooper with legendary skills, simulate your career, and create your basketball legacy.
        - generic [ref=e38]:
          - generic [ref=e39]:
            - heading "Build" [level=4] [ref=e40]
            - list [ref=e41]:
              - listitem [ref=e42]:
                - link "Start Building" [ref=e43] [cursor=pointer]:
                  - /url: /en/build/mode
              - listitem [ref=e44]:
                - link "Leaderboard" [ref=e45] [cursor=pointer]:
                  - /url: /en/leaderboard
              - listitem [ref=e46]:
                - link "Daily Challenge" [ref=e47] [cursor=pointer]:
                  - /url: /en/challenge
              - listitem [ref=e48]:
                - link "Player Builder" [ref=e49] [cursor=pointer]:
                  - /url: /en/basketball-player-builder
              - listitem [ref=e50]:
                - link "Build a Bucket Game" [ref=e51] [cursor=pointer]:
                  - /url: /en/build-a-bucket-nba-game
          - generic [ref=e52]:
            - heading "Explore" [level=4] [ref=e53]
            - list [ref=e54]:
              - listitem [ref=e55]:
                - link "Guides" [ref=e56] [cursor=pointer]:
                  - /url: /en/guides
              - listitem [ref=e57]:
                - link "Build Guides" [ref=e58] [cursor=pointer]:
                  - /url: /en/builds
              - listitem [ref=e59]:
                - link "Archetypes" [ref=e60] [cursor=pointer]:
                  - /url: /en/archetypes
              - listitem [ref=e61]:
                - link "Legend Skills" [ref=e62] [cursor=pointer]:
                  - /url: /en/legends
              - listitem [ref=e63]:
                - link "Blog" [ref=e64] [cursor=pointer]:
                  - /url: /en/blog
          - generic [ref=e65]:
            - heading "Legal" [level=4] [ref=e66]
            - list [ref=e67]:
              - listitem [ref=e68]:
                - link "Privacy Policy" [ref=e69] [cursor=pointer]:
                  - /url: /en/privacy
              - listitem [ref=e70]:
                - link "Terms of Use" [ref=e71] [cursor=pointer]:
                  - /url: /en/terms
              - listitem [ref=e72]:
                - link "About" [ref=e73] [cursor=pointer]:
                  - /url: /en/about
      - generic [ref=e74]:
        - paragraph [ref=e75]: HooperVault is an independent fan-made basketball project and is not affiliated with, endorsed by, or connected to NBA, NBPA, 2K, Take-Two Interactive, or any basketball organization. Player names and skill references are used for entertainment and informational purposes only.
        - paragraph [ref=e76]: © 2026 HooperVault. All rights reserved.
  - alert [ref=e77]
```

# Test source

```ts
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
  67  |       await expect(canonical, `${route} canonical`).toHaveAttribute(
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
> 125 |     ).toBeTruthy();
      |       ^ Error: legacy page shows strengths and/or weaknesses module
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