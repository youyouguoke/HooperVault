# HooperVault 优化实施与交付报告（Sprint A）

**日期：** 2026-10-19
**基线 commit：** `4b6e162` → **本批 commit：** 见 git log
**方案：** 优化方案1019.md v1.0（Phase 0–8 按 Sprint A–D 执行）

---

## A. 执行摘要

**已完成（Sprint A 全量 + 部分 B/C）：**

1. **Phase 0 强制审计** → `docs/optimization/audit-report.md`（架构、页面清单、状态盘点、竞品观察、P0–P2 缺陷表）
2. **P0-2/P1-3 SEO 修复**：12 个应用路由（en/zh 的 build/{draft,position,preview,team}、simulate、profile）新增路由级 `layout.tsx`，统一 `noindex,follow` + 自指 canonical + hreflang；消除"客户端页面继承全局 canonical=/en"的信号合并错误
3. **P1-4 埋点补齐**：新增 `share_success` 事件（copy_link / discord / download_image / download_moments_image 四个可确认渠道），与 `share_click` 区分
4. **P0-1 测试基建**：vitest + 9 个单元测试全绿（`lib/seeded-names.test.ts`），`npm test` 入 scripts
5. **P2-5 名单/seed 逻辑收编**：新建 `lib/seeded-names.ts` 为唯一真源，替换 6 处拷贝（en/zh preview、HooperResult、en/zh team、en simulate）；Leaderboard 的短名单属不同用途，保留并记录
6. **P2-6 首页文案对齐方案 4.1**：en/zh 副文案写明 "13 项技能 + 82 场赛季 + 免费无需注册"；主 CTA "Start Your Draft — Free/开始选秀 — 免费"，次 CTA 从 leaderboard 改为 builds（方案 4.3 要求次级 CTA 指向攻略/构建内容）；HeroCta 事件枚举扩 `explore_builds`

**审计确认无需重做（方案 1.3 条款）：** GA4+Plausible 双轨埋点已覆盖方案 3.2 事件表 90%（仅缺 share_success，已补）；Leaderboard 分页/空态/错误态齐备；Challenge UTC 日期正确；三模式真实可用；sitemap/robots 健康。

**未完成（留 Sprint B–D）：** 选秀轮次 UI 逐行审计（UNKNOWN 项）；Legacy 页 strengths/weaknesses 规则模块；Playwright E2E（浏览器二进制未安装）；CWV 实验室基线；URL 盘点表。

**发布建议：可以发布。** 本批无 schema 变更、无 URL 变更、无引擎改动；埋点只增不改。

## B. 修改文件清单

| 文件 | 目的 | 影响 |
|---|---|---|
| `app/{en,zh-CN}/{build/{draft,position,preview,team},simulate,profile}/layout.tsx` ×12（新增） | noindex + canonical + hreflang | 仅 SEO 信号，零 UI/功能影响 |
| `lib/analytics.ts` | 事件枚举 +`share_success` | 纯增量 |
| `components/ui/ShareModal.tsx` | 4 个可确认渠道补 `share_success` | 上报时机修正，无 UI 变化 |
| `lib/seeded-names.ts`（新增） | 名单/哈希唯一真源 | 行为不变（回归锚点测试锁死 Slate Reign 对） |
| `lib/seeded-names.test.ts`（新增）+ `vitest.config.ts` | 9 个单元测试 | — |
| `app/{en,zh-CN}/build/preview/page.tsx`、`components/hooper/HooperResult.tsx`、`app/{en,zh-CN}/build/team/page.tsx`、`app/en/simulate/page.tsx` | 删除本地拷贝改 import | 零行为变化（tsc+build+测试验证） |
| `app/{en,zh-CN}/page.tsx`、`components/analytics/HeroCta.tsx` | 文案 + CTA 对齐方案 | 转化向 |

## C. 测试结果（真实执行）

- `npx vitest run` → **9/9 通过**（1 文件）
- `npm run build` → **exit 0**（Turbopack 编译 + 118 页静态导出 + critical CSS inline）
- `npm run lint` → 仓库基线 48 errors / 3110 warnings（**全部为历史遗留**，`no-explicit-any` 集中于 canvas 代码）；本次新增 5 文件 lint 全净
- 部署后线上验证：/en、/zh-CN、/en/build/draft、/zh-CN/simulate 等 HTTP 200；noindex 与 canonical 在 HTML `<head>` 实测

## D. 指标基线

修改前无 RUM 转化数据（如实记录，不虚构）。发布后以 GA4 已有事件（start_building、hero_cta_click、draft_complete、simulation_complete）观察 2 周对比。

## E. SEO 结果

- canonical 汇聚错误修复（12 路由）
- sitemap/robots 无变更（本就健康）
- hreflang 双向：12 个应用路由补齐 en/zh-CN/x-default
- 待 GSC 验证：noindex 生效回收（数日）

## F. 风险与回滚

- 零数据库迁移；零 URL 变更；零依赖新增（vitest 仅 devDependencies）
- 回滚：`git revert` 本批 commit 即可，无不可回滚项
- 注意：Leaderboard.tsx 仍持独立短名单（有意保留，若未来统一需单独评估对存量显示名的影响）

## G. 遗留决策（需人工确认）

1. 选秀页（draft）等应用路由 noindex 是本次按"参数化无限空间"原则决定——若希望 /build/mode 之外的入口页被索引，单独说，我改成 index
2. Playwright E2E 是否装浏览器执行（约 300MB），或维持 vitest 单元测试层级
