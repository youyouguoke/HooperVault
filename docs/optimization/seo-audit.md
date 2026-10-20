# HooperVault SEO 审计报告（Sprint C）

**日期：** 2026-10-19
**方法：** 程序化盘点——线上抓取 sitemap.xml 全量 URL + 12 个应用路由，逐 URL 实测 HTTP 状态 / canonical / hreflang / noindex，交叉比对 sitemap 收录与索引信号一致性。

## 1. URL 盘点总表

**共探测 113 个 URL，HTTP 200 率 100%**（详见 `/tmp/url-inventory.json` 快照）。

| 类别 | 数量 | 索引状态 | canonical | 结论 |
|---|---|---|---|---|
| en 静态页 | 47 | index | 自指绝对 URL ✅ | 健康 |
| zh-CN 静态页 | 47 | index | 自指 ✅ | 健康 |
| 应用路由（build/{draft,position,preview,team}、simulate、profile）×双语 | 12 | **noindex,follow** | 自指（规范形式备份）✅ | Sprint A 修复后健康 |
| en 博客 5 篇 + 列表页 | 6 | index | 自指 ✅ | 健康 |
| robots.txt / sitemap.xml | 2 | — | — | 正常 |

**双语对称性：** en/zh-CN 各 47 静态页一一对应，hreflang 双向 + x-default 全量齐备。

## 2. 发现与修复

### C-1（已修）：sitemap 收录 noindex 页，信号自相矛盾
- **问题：** sitemap.xml 收录 4 个 noindex 页——en/privacy、en/terms、zh-CN/blog、zh-CN/basketball-player-builder。Google 官方口径 sitemap 应只含可索引 URL， contradictory 信号稀释抓取配额信任。
- **修复：** app/sitemap.ts 移除 4 条，加 NOTE 注释防止回归。zh privacy/terms 是 indexable，保留。
- **验证：** 部署后重新比对，sitemap 101 → 97 条，全部 indexable。

### C-2（确认无需改）：博客内链
- 审计前grep 低估：best-archetypes-ranked 全文用模板字符串链向 6 个 `/en/archetypes/[id]` 页（排行榜每项 + All Archetypes 网格），5 篇博文互相内链 + 每篇 1-3 条 builds/guides 内容链接。
- 结论：内链现状已不错，不做为改而改的改动（方案 1.1.7 不为 SEO 批量改动）。

### C-3（记录）：zh-CN/basketball-player-builder noindex 但有 en 对应页 index
- 双语不对齐是有意取舍（zh 落地页 301 到 en 系策略的遗留）。zh 用户从 SERP 进 en 页有语言切换器。暂不改动，若要做 zh 落地页索引需独立内容策略。

## 3. 遗留（Sprint D 范围）

- CWV 实验室基线（Lighthouse CI 或 PageSpeed API）
- Playwright E2E 含 SEO 断言（canonical/noindex 回归网）
- GSC 数据观察（noindex 回收 + sitemap 新信号生效，需数日）
