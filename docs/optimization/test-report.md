# HooperVault 测试报告（Sprint D）

**日期：** 2026-10-19
**环境：** 系统 Chrome（/usr/bin/google-chrome，headless），playwright channel 复用，零额外浏览器下载

## 1. 测试资产

| 层 | 工具 | 文件 | 数量 |
|---|---|---|---|
| 单元 | vitest 3 | `lib/*.test.ts` | 15 通过（seeded-names 9 + build-analysis 6） |
| E2E | @playwright/test | `e2e/critical-path.spec.ts` | 9 通过（1 时序 flaky，retry 配置内通过） |
| CWV 基线 | playwright + PerformanceObserver | `scripts/cwv-baseline.mjs` | 5 页实测 |

运行：`npm run test` / `npm run test:e2e` / `npm run test:all` / `node scripts/cwv-baseline.mjs`

## 2. E2E 覆盖（对生产 hoopervault.com，可用 E2E_BASE_URL 指向预览）

- **首页**：200、canonical 自指、主 CTA → /build/mode、GA4+Plausible 双脚本在场
- **构建流管道**：mode 页三卡 → position 页；position 页 5 位置各自携带 `mode+position` → team 页；team 页 200
- **SEO 回归网**（本次优化的防回归锁）：
  - 8 个应用路由 noindex(content 属性断言) + 自指 canonical
  - 5 个索引页无 noindex；sitemap.xml 不含 6 个已知 noindex URL
- **Sprint B 实证**：从 leaderboard API 取真实最高 OVR 构建，Legacy 页 strengths/weaknesses 模块真实渲染
- **数据诚实性**：leaderboard 渲染（真实行或诚实空态）；challenge 页 200

## 3. CWV 实验室基线（headless Chrome，1366×900）

| 页面 | TTFB* | LCP | CLS | 传输量 |
|---|---|---|---|---|
| /en | ~1654ms | **308ms** | 0.078 ✅ | 20KB |
| /zh-CN | ~2280ms | **444ms** | 0.078 ✅ | 21KB |
| /en/build/mode | ~2165ms | **320ms** | 0.156 ⚠️ | 17KB |
| /en/blog | ~2255ms | **340ms** | 0.002 ✅ | 19KB |
| /en/leaderboard | ~1971ms | **232ms** | **0.265 ❌** | 17KB |

\* TTFB 含本机到 CF 边缘的跨洋网络，不代表真实用户；LCP/CLS 为渲染指标，可信。

**结论：**
- **LCP 全部优秀**（阈值 2500ms）——静态导出 + critical CSS inline 的工程红利
- **CLS 发现 P2 缺陷**：leaderboard 0.265 超标（阈值 0.1）——排行榜异步数据注入未预留占位空间导致布局位移；/en/build/mode 0.156 临界（模式卡 hydration 推挤）。修复方向：列表区 min-height 骨架或 reserved space。**记录为遗留项，本次未改**（Sprint D 定位是建立基线，非新改动）

## 4. 修复过程中发现并纠正的测试自身缺陷（如实记录）

1. `toContainText` 用于 `<meta>`（无文本节点）→ 改 `toHaveAttribute("content", ...)`
2. 首页 CTA 断言误指 position 页（实际首页 → mode 页）→ 修正
3. strengths 正则大小写：CSS `uppercase` 使 innerText 返回 "STRENGTHS" → `/i` 标志
4. leaderboard API 默认排序非 OVR 降序 → 测试内取 max(overall) 样本，断言依据改为"满 OVR 构建必有精英属性"的游戏设计事实
