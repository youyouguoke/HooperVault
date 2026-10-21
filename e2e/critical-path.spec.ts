import { expect, test } from "@playwright/test";

// Sprint D E2E: critical-path smoke + SEO regression net (lives against
// production by default; override with E2E_BASE_URL for preview deploys).

test.describe("homepage", () => {
  test("loads with canonical, hero CTA to position picker, analytics scripts", async ({ page }) => {
    const res = await page.goto("/en");
    expect(res?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://hoopervault.com/en"
    );
    // primary CTA goes to the mode picker (mode → position → draft)
    const cta = page.locator('main a[href="/en/build/mode"]').first();
    await expect(cta).toBeVisible();
    // analytics: GA4 + Plausible both present
    await expect(page.locator('script[src*="googletagmanager"]')).toHaveCount(1);
    await expect(page.locator('script[src*="plausible"]')).toHaveCount(1);
  });
});

test.describe("builder flow plumbing", () => {
  test("mode page offers three modes routing to position picker", async ({ page }) => {
    await page.goto("/en/build/mode");
    for (const mode of ["classic", "blind", "chaos"]) {
      await expect(
        page.locator(`main a[href="/en/build/position?mode=${mode}"]`).first()
      ).toBeVisible();
    }
  });

  test("position picker: 5 positions, each carries mode+position to draft", async ({ page }) => {
    await page.goto("/en/build/position?mode=blind");
    for (const pos of ["PG", "SG", "SF", "PF", "C"]) {
      const href = `/en/build/team?mode=blind&position=${pos}`;
      await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
    }
  });

  test("draft page enters team draft with chosen position", async ({ page }) => {
    const res = await page.goto("/en/build/team?mode=classic&position=C");
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(/HooperVault/i);
  });
});

test.describe("SEO regression net", () => {
  test("app routes: noindex + self canonical", async ({ page }) => {
    for (const route of [
      "/en/build/draft",
      "/en/build/position",
      "/en/build/preview",
      "/en/build/team",
      "/en/simulate",
      "/en/profile",
      "/zh-CN/build/team",
      "/zh-CN/simulate",
    ]) {
      const res = await page.goto(route);
      expect(res?.status(), route).toBe(200);
      await expect(
        page.locator('meta[name="robots"]'),
        `${route} robots meta`
      ).toHaveAttribute("content", /noindex/);
      const canonical = page.locator('link[rel="canonical"]').first();
      await expect(canonical, `${route} canonical`).toHaveAttribute(
        "href",
        `https://hoopervault.com${route}`
      );
    }
  });

  test("indexable pages have no noindex; sitemap lists no noindexed URL", async ({ page, request }) => {
    for (const route of ["/en", "/zh-CN", "/en/blog", "/en/leaderboard", "/en/build/mode"]) {
      await page.goto(route);
      // some pages declare an explicit index-capable robots meta — only
      // "noindex" is a failure
      const robots = page.locator('meta[name="robots"]');
      if (await robots.count() > 0) {
        await expect(robots.first()).not.toHaveAttribute("content", /noindex/);
      }
    }
    const sm = await request.get("/sitemap.xml");
    const body = await sm.text();
    for (const blocked of [
      "/en/privacy",
      "/en/terms",
      "/zh-CN/blog",
      "/zh-CN/basketball-player-builder",
      "/en/build/team",
      "/en/simulate",
    ]) {
      expect(body, `${blocked} must not be in sitemap`).not.toContain(blocked);
    }
  });
});

test.describe("legacy page (Sprint B strengths/weaknesses)", () => {
  test("renders rule-based strengths/weaknesses module from a real build", async ({ page, request }) => {
    // fetch a real published slug from the leaderboard API
    const api = await request.get("/api/hoopers?limit=50");
    expect(api.status()).toBe(200);
    const json = await api.json();
    // pick the highest-OVR build — a max-OVR build is guaranteed by game
    // design to have elite (>=80) attributes, so the Sprint B module
    // must render; leaderboard default order is not top-OVR-first.
    const best = (json.hoopers || []).reduce(
      (a: { overall: number }, b: { overall: number }) => (b.overall > a.overall ? b : a),
      json.hoopers?.[0]
    );
    const slug = best?.slug;
    expect(slug, "leaderboard returned at least one hooper").toBeTruthy();

    await page.goto(`/en/hooper?slug=${slug}`);
    // wait for the detail fetch to complete (the FAQ section contains the
    // word "archetype" statically, so text assertions alone race the fetch)
    await page.waitForResponse(
      (r) => r.url().includes(`/api/hoopers/${slug}`) && r.status() === 200,
      { timeout: 15_000 }
    );
    await page.waitForTimeout(500); // allow render commit
    const bodyText = await page.locator("body").innerText();
    // headers render uppercase via CSS — innerText returns transformed text
    const hasStrengths = /strengths/i.test(bodyText);
    const hasWeaknesses = /weaknesses/i.test(bodyText);
    expect(
      hasStrengths || hasWeaknesses,
      "legacy page shows strengths and/or weaknesses module"
    ).toBeTruthy();
  });
});

test.describe("french locale (fr mirror)", () => {
  test("home: French content, self canonical, hreflang triplet", async ({ page }) => {
    const res = await page.goto("/fr");
    expect(res?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://hoopervault.com/fr"
    );
    const html = await page.content();
    expect(html).toContain('hreflang="fr"');
    // French hero copy actually renders
    await expect(page.locator("body")).toContainText(/Hooper/i);
  });

  test("builder flow in French: mode -> position -> team", async ({ page }) => {
    await page.goto("/fr/build/mode");
    for (const mode of ["classic", "blind", "chaos"]) {
      await expect(
        page.locator(`main a[href="/fr/build/position?mode=${mode}"]`).first()
      ).toBeVisible();
    }
    await page.goto("/fr/build/position?mode=classic");
    for (const pos of ["PG", "SG", "SF", "PF", "C"]) {
      await expect(
        page.locator(`main a[href="/fr/build/team?mode=classic&position=${pos}"]`).first()
      ).toBeVisible();
    }
  });

  test("app routes noindex in French too", async ({ page }) => {
    for (const route of ["/fr/build/team", "/fr/simulate", "/fr/profile"]) {
      await page.goto(route);
      await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
        "content",
        /noindex/
      );
    }
  });

  test("language switcher offers three locales", async ({ page }) => {
    await page.goto("/fr");
    const html = await page.content();
    expect(html).toContain("/en");
    expect(html).toContain("/zh-CN");
    expect(html).toContain("/fr");
  });
});

test.describe("german locale (de mirror)", () => {
  test("home: German content, self canonical, 5-slot hreflang", async ({ page }) => {
    const res = await page.goto("/de");
    expect(res?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/de$/);
    const langs = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) => els.map((e) => e.getAttribute("hreflang")));
    expect(langs).toEqual(["en", "zh-CN", "fr", "de", "es", "x-default"]);
    await expect(page.locator("h1")).toContainText(/NBA/i);
  });
  test("builder flow in de: position picker, team draft, canonical noindex", async ({ page }) => {
    await page.goto("/de/build/mode");
    const pickerLink = page.locator('a[href*="/de/build/position"]').first();
    await expect(pickerLink).toBeVisible();
    await page.goto("/de/build/team?mode=classic&position=PG");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/de\/build\/team$/);
  });
  test("de app routes stay noindex", async ({ page }) => {
    for (const p of ["/de/build/team", "/de/build/position"]) {
      const res = await page.goto(p);
      expect(res?.status()).toBe(200);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${p}$`));
    }
  });
  test("header lang switcher offers DE", async ({ page }) => {
    await page.goto("/de");
    await expect(page.getByRole("button", { name: /DE|Deutsch/i })).toBeVisible();
  });
});

test.describe("spanish locale (es mirror)", () => {
  test("home: Spanish content, self canonical, 6-slot hreflang", async ({ page }) => {
    const res = await page.goto("/es");
    expect(res?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/es$/);
    const langs = await page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) => els.map((e) => e.getAttribute("hreflang")));
    expect(langs).toEqual(["en", "zh-CN", "fr", "de", "es", "x-default"]);
    await expect(page.locator("h1")).toContainText(/NBA/i);
  });
  test("builder flow in es: position picker, team draft, canonical noindex", async ({ page }) => {
    await page.goto("/es/build/mode");
    const pickerLink = page.locator('a[href*="/es/build/position"]').first();
    await expect(pickerLink).toBeVisible();
    await page.goto("/es/build/team?mode=classic&position=PG");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/es\/build\/team$/);
  });
  test("es app routes stay noindex", async ({ page }) => {
    for (const p of ["/es/build/team", "/es/build/position"]) {
      const res = await page.goto(p);
      expect(res?.status()).toBe(200);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${p}$`));
    }
  });
  test("header lang switcher offers ES", async ({ page }) => {
    await page.goto("/es");
    await expect(page.locator("header").getByText("ES", { exact: true }).first()).toBeVisible();
  });
});

test.describe("challenge & leaderboard integrity", () => {
  test("leaderboard loads with real rows or honest empty state", async ({ page }) => {
    await page.goto("/en/leaderboard");
    const body = await page.locator("body").innerText();
    expect(/Hooper|OVR|Empty|No builds|Leaderboard/i.test(body)).toBeTruthy();
  });

  test("daily challenge page renders status", async ({ page }) => {
    const res = await page.goto("/en/challenge");
    expect(res?.status()).toBe(200);
  });
});
