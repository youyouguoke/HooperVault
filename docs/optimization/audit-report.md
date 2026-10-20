# HooperVault 优化审计报告（Phase 0）

**日期：** 2026-10-19（审计执行日，以机器时钟为准）
**基线 commit：** `4b6e162`（Slate Reign 修复后）
**方案版本：** 优化方案1019.md v1.0

---

## 1. 当前技术架构

| 项 | 实际 | 方案假设 | 结论 |
|---|---|---|---|
| 框架 | Next.js 16.3.0 App Router, `output: export`（静态导出到 `dist/`） | Next.js | ✅ 一致 |
| 数据库 | **Cloudflare D1 (SQLite)**，binding `DB`，database `hoopervault-db` | Supabase/PostgreSQL | ⚠️ 方案技术基线有误，以仓库为准 |
| 后端 | Cloudflare Pages Functions（`functions/api/*`），JWT 认证（Google OAuth） | Supabase Edge Functions | ⚠️ 同上 |
| 部署 | Cloudflare Pages 项目 `hoopervault` | — | ✅ |
| 样式 | Tailwind CSS v4 + PostCSS，Anton/Hanken Grotesk 字体 | — | ✅ |
| 分析 | GA4 + Plausible 双轨（`lib/analytics.ts`，带 pending 队列重试） | 待接入 | ✅ 已存在，方案 Phase 3 大部分已完成 |
| 测试 | **无**（无 vitest/jest/playwright 配置） | 需补齐 | ❌ P0 |

## 2. 页面及功能清单

公开路由（en + zh-CN 双语，共 ~48 个页面文件）：

- 首页 `/en` `/zh-CN`（根 `/` 为 meta-refresh 跳 `/en`）
- 构建流：`/build/mode` → `/build/position` → `/build/preset|team` → `/build/draft` → `/build/preview` → `/simulate` → 结果保存
- 内容页：`/guides` `/about` `/privacy` `/terms` `/blog`（en 5 篇，zh 列表页 301 跳 en 并 noindex）
- 游戏数据页：`/builds` `/builds/[slug]` `/archetypes` `/archetypes/[slug]` `/legends` `/legends/[slug]`
- 功能页：`/leaderboard`（分页/空态/错误态齐备）`/challenge`（UTC 日期 challenge_id，时区正确）`/profile`
- 玩法页：`/basketball-player-builder` `/build-a-bucket-nba-game`（SEO 着陆页）
- 结果页：`/hooper`（查询参数驱动）

## 3. 状态盘点（已实现 / 部分 / 未实现 / 缺陷）

### 已实现 ✅
- 完整 13 轮选秀流（Classic / Blind / Chaos 三模式真实可用）
- 82 场常规赛 + 季后赛模拟（`simulate` 有 `simulatingRef` 防重复启动、错误态）
- GA4+Plausible 双轨埋点，30 个事件含 pending 队列（模式选择、选秀轮次、模拟、分享、重建、挑战全链路覆盖）
- Leaderboard：真实 D1 数据、分页、空态、错误态、重复提交防护（近期 commit 加分页控件）
- Daily Challenge：UTC 日期种子，时区一致
- sitemap（39+ URL）、静态 robots.txt、OG 图片 API（`functions/api/og/[slug]`）
- 多语言 canonical + hreflang（大多数页面）
- 移动端 Tailwind 响应式（360–1440px 由流式布局覆盖）

### 部分实现 ◐
- **埋点缺口**：有 `share_click` 无 `share_success`（方案 3.2 明确要求区分）；`draft_complete` 无 mode/duration 属性
- **SEO 页面级 alternates**：12 个页面缺 `alternates`（见 P0-2），继承 layout 的 `canonical: /en` 造成全站 canonical 汇聚错误

### 缺陷 ❌（本方案修复范围内）
| # | 问题 | 证据 | 影响 | 严重 |
|---|---|---|---|---|
| P0-1 | 无任何自动化测试 | 无 vitest/jest/playwright 配置 | 方案 Phase 8 发布门槛无法满足；重构无回归网 | P0 |
| P0-2 | 12 个页面缺 alternates，canonical 泄漏到 /en | grep 全量：en/zh 的 simulate、profile、build/{draft,preview,team,position} 无 alternates 字段 | Google 可能将模拟器/选秀页信号合并到首页；参数化 URL 无限空间被错误 canonical | P0（SEO） |
| P1-3 | 参数化游戏页（simulate/preview/draft）未 noindex | 同上，且 sitemap 未收录这些页（说明无意索引）但未显式 noindex | 索引膨胀、爬取浪费；profile 页（需登录）同理 | P1 |
| P1-4 | `share_click` ≠ `share_success` | lib/analytics.ts 事件表 | 分享成功率指标失真 | P1 |
| P2-5 | 确定性命名/seed 逻辑在 8 个文件各存一份 | en/zh preview、simulate、team + HooperResult、Leaderboard 各持 FIRST_NAMES/deterministicIndex 拷贝 | 改名单要改 8 处（本轮 Slate Reign 事故的根源之一）；无测试 | P2 |
| P2-6 | 首页文案未达方案 4.1 推荐方向（无 "Free"、无 82-game 说明） | app/en/page.tsx hero | 转化文案弱于竞品 | P2 |
| P2-7 | 根 `/` 用 meta-refresh 跳转 | app/page.tsx | 非 301，SEO 权重传递次优 | P2 |

### 竞品观察（buildahooper.app）
- 首屏即游戏：模式三卡 + 球员卡占位 + "Start Classic draft" 直达 CTA，零注册
- 核心卖点文案结构：Spin team → Draft legend → Steal skill → Sim 82
- 有 "Today's Top 10" 日榜（Live window 倒计时）
- HooperVault 首页已有同构模块（TopHoopersToday/Featured/Challenge/Demo），差距主要在**文案锐度**与首屏 CTA 直达性，不在功能

### UNKNOWN（未验证项，如实标注）
- ~~选秀轮次 UI 组件细节~~ → **Sprint B 已逐行审计（2026-10-19）：完全实现，无缺陷**。team/page.tsx 828 行覆盖抽队（drawn 标记/池计数）→ 选人（blind/chaos 藏名）→ 偷技能（属性占用锁定 + "Stolen · R<n>" 回溯 + 稀有度标签）→ 完成态（OVR/重开/预览）；draft board 每轮 rarity 回填；移动端 2 列压缩布局 + 内联雷达齐备。`draft_complete` 已补 `duration_s`（方案 3.2）
- ~~**新发现（设计层，未改动）**：Classic/Blind/Chaos 直达流（mode 卡 → team）从不选择位置，`handlePreview` 硬编码 `position=SG`，preview 的命名与 `POSITION_MODIFIERS` 均按 SG 计算——该流所有构建恒为 SG。Preset 流位置来自 preset 本身。~~ → **已修（2026-10-19，commit 见 git）**：mode 卡 → 新增 `/build/position` 选择页（5 位置 + POSITION_MODIFIERS 真实加成展示）→ team 页透传 `position` → preview/simulate。入口：ModeCards×6、LegendSkillPage CTA、PresetBuilder "Draft instead"。Daily Challenge 保留固定 SG（排行榜公平性，历史数据一致）。埋点新增 `position_select`
- 真实 CWV 数据（无 RUM 接入，实验室数据亦未跑）
- Playwright E2E 可行性（浏览器二进制未安装，见测试报告）

## 4. 核心游戏流程

```
/en (HeroCta) → /build/mode (mode_view) → /build/position → /build/preset|team(随机seed)
  → /build/draft ×13轮 (draft_round) → /build/preview (start_build)
  → /simulate (simulation_start/complete) → 保存 /api/hoopers (published=1)
  → /hooper?slug= (legacy_view) → share_click / rebuild_start
```

## 5. 建议实施顺序（与方案 Sprint 对齐）

- **Sprint A（本次执行）**：P0-2/P1-3 canonical+noindex 修复 → P1-4 share_success → P0-1 测试基建（vitest + 单元测试，覆盖确定性命名/索引、模拟统计、挑战日期）→ P2-5 名单/seed 逻辑抽取为共享 lib（同时消除 8 份拷贝）→ P2-6 首页文案 → 全部门禁（lint/typecheck/test/build）
- **Sprint B**：选秀轮次 UI 细节审计补齐（UNKNOWN 项）、分享卡片、Legacy 页 strengths/weaknesses 规则化模块
- **Sprint C**：URL 盘点表、博客内链加强（现状已不错）
- **Sprint D**：Playwright E2E（需装浏览器，评估网络）、CWV 实验室基线

## 6. 安全与数据检查

- 密钥：env 均经 functions 服务端读取，未见 service key 打包进客户端的迹象（抽查 `_shared/env.ts`、`jwt.ts`）
- 排行榜提交：服务端写入 D1，challenge submit 有 challenge_id 绑定
- 生产数据库：本次改动**不涉及 schema 变更**，零迁移风险
