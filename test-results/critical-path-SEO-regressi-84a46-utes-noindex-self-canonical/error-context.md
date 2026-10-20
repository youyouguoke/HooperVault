# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: critical-path.spec.ts >> SEO regression net >> app routes: noindex + self canonical
- Location: e2e/critical-path.spec.ts:49:7

# Error details

```
Error: page.goto: net::ERR_ABORTED at https://hoopervault.com/en/build/position
Call log:
  - navigating to "https://hoopervault.com/en/build/position", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - banner [ref=f1e2]:
    - generic [ref=f1e4]:
      - link "HooperVault HooperVault" [ref=f1e5] [cursor=pointer]:
        - /url: /en
        - img "HooperVault" [ref=f1e6]
        - generic [ref=f1e7]: HooperVault
      - navigation [ref=f1e8]:
        - link "Build" [ref=f1e9] [cursor=pointer]:
          - /url: /en/build/mode
        - link "Leaderboard" [ref=f1e10] [cursor=pointer]:
          - /url: /en/leaderboard
        - link "Daily Challenge" [ref=f1e11] [cursor=pointer]:
          - /url: /en/challenge
        - button "Explore" [ref=f1e13]
      - generic [ref=f1e16]:
        - button [ref=f1e17]:
          - link "Start Building" [ref=f1e18] [cursor=pointer]:
            - /url: /en/build/mode
        - link "EN" [ref=f1e19] [cursor=pointer]:
          - /url: /zh-CN/build/team
        - link "SIGN IN" [ref=f1e24] [cursor=pointer]:
          - /url: /auth/google/start
  - main [ref=f1e31]:
    - main [ref=f1e32]:
      - generic [ref=f1e33]:
        - generic [ref=f1e34]: HooperVault
        - generic [ref=f1e35]:
          - generic [ref=f1e36]: Round 0 / 13
          - 'heading "Build a Hooper: Steal Skills From NBA Legends" [level=1] [ref=f1e37]'
        - generic [ref=f1e38]:
          - generic [ref=f1e39]: Classic Draft
          - button "Sound on" [ref=f1e40]: 🔊
      - generic [ref=f1e41]:
        - generic [ref=f1e44]:
          - generic [ref=f1e45]:
            - generic [ref=f1e46]: Round 0 / 13
            - heading "Draw Your Legendary Team" [level=2] [ref=f1e47]
            - paragraph [ref=f1e48]: Your journey starts with a legendary basketball era.
          - generic [ref=f1e49]:
            - generic [ref=f1e50]:
              - heading "Spinning..." [level=2] [ref=f1e51]
              - paragraph [ref=f1e52]: 19 legendary teams remaining in pool
            - generic [ref=f1e53]:
              - generic [ref=f1e54]:
                - img "Bulls" [ref=f1e56]
                - generic [ref=f1e57]: Bulls
                - generic [ref=f1e58]: 1995-96
              - generic [ref=f1e59]:
                - img "Bulls" [ref=f1e61]
                - generic [ref=f1e62]: Bulls
                - generic [ref=f1e63]: 1997-98
              - generic [ref=f1e64]:
                - img "Lakers" [ref=f1e66]
                - generic [ref=f1e67]: Lakers
                - generic [ref=f1e68]: 2000-01
              - generic [ref=f1e69]:
                - img "Lakers" [ref=f1e71]
                - generic [ref=f1e72]: Lakers
                - generic [ref=f1e73]: 2008-09
              - generic [ref=f1e74]:
                - img "Rockets" [ref=f1e76]
                - generic [ref=f1e77]: Rockets
                - generic [ref=f1e78]: 2004-05
              - generic [ref=f1e79]:
                - img "Rockets" [ref=f1e81]
                - generic [ref=f1e82]: Rockets
                - generic [ref=f1e83]: 2007-08
              - generic [ref=f1e84]:
                - img "Warriors" [ref=f1e86]
                - generic [ref=f1e87]: Warriors
                - generic [ref=f1e88]: 2014-15
              - generic [ref=f1e89]:
                - img "Warriors" [ref=f1e91]
                - generic [ref=f1e92]: Warriors
                - generic [ref=f1e93]: 2015-16
              - generic [ref=f1e94]:
                - img "76ers" [ref=f1e96]
                - generic [ref=f1e97]: 76ers
                - generic [ref=f1e98]: 2000-01
              - generic [ref=f1e99]:
                - img "Spurs" [ref=f1e101]
                - generic [ref=f1e102]: Spurs
                - generic [ref=f1e103]: 2013-14
              - generic [ref=f1e104]:
                - img "Heat" [ref=f1e106]
                - generic [ref=f1e107]: Heat
                - generic [ref=f1e108]: 2011-12
              - generic [ref=f1e109]:
                - img "Kings" [ref=f1e111]
                - generic [ref=f1e112]: Kings
                - generic [ref=f1e113]: 2001-02
              - generic [ref=f1e114]:
                - img "Mavericks" [ref=f1e116]
                - generic [ref=f1e117]: Mavericks
                - generic [ref=f1e118]: 2002-03
              - generic [ref=f1e119]:
                - img "Suns" [ref=f1e121]
                - generic [ref=f1e122]: Suns
                - generic [ref=f1e123]: 2004-05
              - generic [ref=f1e124]:
                - img "Mavericks" [ref=f1e126]
                - generic [ref=f1e127]: Mavericks
                - generic [ref=f1e128]: 2006-07
              - generic [ref=f1e129]:
                - img "Cavaliers" [ref=f1e131]
                - generic [ref=f1e132]: Cavaliers
                - generic [ref=f1e133]: 2008-09
              - generic [ref=f1e134]:
                - img "Celtics" [ref=f1e136]
                - generic [ref=f1e137]: Celtics
                - generic [ref=f1e138]: 2007-08
              - generic [ref=f1e139]:
                - img "Pistons" [ref=f1e141]
                - generic [ref=f1e142]: Pistons
                - generic [ref=f1e143]: 2004-05
              - generic [ref=f1e144]:
                - img "Blazers" [ref=f1e146]
                - generic [ref=f1e147]: Blazers
                - generic [ref=f1e148]: 1999-00
        - complementary [ref=f1e149]:
          - generic [ref=f1e150]:
            - generic [ref=f1e151]: Overall
            - generic [ref=f1e152]: "0"
          - img [ref=f1e155]:
            - generic [ref=f1e173]: 3PT
            - generic [ref=f1e174]: MID
            - generic [ref=f1e175]: FIN
            - generic [ref=f1e176]: DNK
            - generic [ref=f1e177]: PAS
            - generic [ref=f1e178]: HAN
            - generic [ref=f1e179]: PDEF
            - generic [ref=f1e180]: IDEF
            - generic [ref=f1e181]: BLK
            - generic [ref=f1e182]: REB
            - generic [ref=f1e183]: SPD
            - generic [ref=f1e184]: STR
            - generic [ref=f1e185]: CLU
  - contentinfo [ref=f1e186]:
    - generic [ref=f1e188]:
      - generic [ref=f1e189]:
        - generic [ref=f1e190]:
          - link [ref=f1e191] [cursor=pointer]:
            - /url: /en
            - img "HooperVault" [ref=f1e192]
            - text: HooperVault
          - paragraph [ref=f1e193]: Build your dream hooper with legendary skills, simulate your career, and create your basketball legacy.
        - generic [ref=f1e194]:
          - generic [ref=f1e195]:
            - heading "Build" [level=4] [ref=f1e196]
            - list [ref=f1e197]:
              - listitem [ref=f1e198]:
                - link "Start Building" [ref=f1e199] [cursor=pointer]:
                  - /url: /en/build/mode
              - listitem [ref=f1e200]:
                - link "Leaderboard" [ref=f1e201] [cursor=pointer]:
                  - /url: /en/leaderboard
              - listitem [ref=f1e202]:
                - link "Daily Challenge" [ref=f1e203] [cursor=pointer]:
                  - /url: /en/challenge
              - listitem [ref=f1e204]:
                - link "Player Builder" [ref=f1e205] [cursor=pointer]:
                  - /url: /en/basketball-player-builder
              - listitem [ref=f1e206]:
                - link "Build a Bucket Game" [ref=f1e207] [cursor=pointer]:
                  - /url: /en/build-a-bucket-nba-game
          - generic [ref=f1e208]:
            - heading "Explore" [level=4] [ref=f1e209]
            - list [ref=f1e210]:
              - listitem [ref=f1e211]:
                - link "Guides" [ref=f1e212] [cursor=pointer]:
                  - /url: /en/guides
              - listitem [ref=f1e213]:
                - link "Build Guides" [ref=f1e214] [cursor=pointer]:
                  - /url: /en/builds
              - listitem [ref=f1e215]:
                - link "Archetypes" [ref=f1e216] [cursor=pointer]:
                  - /url: /en/archetypes
              - listitem [ref=f1e217]:
                - link "Legend Skills" [ref=f1e218] [cursor=pointer]:
                  - /url: /en/legends
              - listitem [ref=f1e219]:
                - link "Blog" [ref=f1e220] [cursor=pointer]:
                  - /url: /en/blog
          - generic [ref=f1e221]:
            - heading "Legal" [level=4] [ref=f1e222]
            - list [ref=f1e223]:
              - listitem [ref=f1e224]:
                - link "Privacy Policy" [ref=f1e225] [cursor=pointer]:
                  - /url: /en/privacy
              - listitem [ref=f1e226]:
                - link "Terms of Use" [ref=f1e227] [cursor=pointer]:
                  - /url: /en/terms
              - listitem [ref=f1e228]:
                - link "About" [ref=f1e229] [cursor=pointer]:
                  - /url: /en/about
      - generic [ref=f1e230]:
        - paragraph [ref=f1e231]: HooperVault is an independent fan-made basketball project and is not affiliated with, endorsed by, or connected to NBA, NBPA, 2K, Take-Two Interactive, or any basketball organization. Player names and skill references are used for entertainment and informational purposes only.
        - paragraph [ref=f1e232]: © 2026 HooperVault. All rights reserved.
  - alert [ref=f1e233]
  - button "Send feedback" [ref=f1e234] [cursor=pointer]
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
> 60  |       const res = await page.goto(route);
      |                              ^ Error: page.goto: net::ERR_ABORTED at https://hoopervault.com/en/build/position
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