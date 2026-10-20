/* CWV lab baseline — run: node scripts/cwv-baseline.mjs [baseUrl] */
import { chromium } from "playwright";

const BASE = process.argv[2] || "https://hoopervault.com";
const PAGES = ["/en", "/zh-CN", "/en/build/mode", "/en/blog", "/en/leaderboard"];

const browser = await chromium.launch({ channel: "chrome", headless: true });

for (const path of PAGES) {
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  await page.addInitScript(() => {
    window.__vitals = { lcp: 0, cls: 0 };
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) window.__vitals.lcp = e.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) if (!e.hadRecentInput) window.__vitals.cls += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  const t0 = Date.now();
  await page.goto(BASE + path, { waitUntil: "networkidle", timeout: 30_000 });
  const ttfb = Date.now() - t0;
  await page.waitForTimeout(2500); // let LCP settle
  const v = await page.evaluate(() => window.__vitals);
  const transfer = await page.evaluate(() =>
    performance.getEntriesByType("navigation")[0]?.transferSize ?? 0
  );
  console.log(
    `${path} | TTFB~${ttfb}ms | LCP ${Math.round(v.lcp)}ms | CLS ${v.cls.toFixed(3)} | HTML+subresources ${(transfer / 1024).toFixed(0)}KB`
  );
  await page.close();
}
await browser.close();
