# 古月居 v6.1 全站多维审查报告

## 0. 总体结论

综合评分：**8.4 / 10**。

项目已经具备正式产品化雏形：架构分层清晰、功能闭环完整、页面覆盖充分、维护文档齐备、体验细节已补强。剩余主要不是代码结构问题，而是上线前配置、真实内容填充、以及需要在本地安装依赖后执行官方编译链路。

## 1. 评分矩阵

| 维度 | 评分 | 结论 |
|---|---:|---|
| 代码架构 | 9.0 | config/lib/components/pages/content 分层合理，模块化程度较高。 |
| 功能闭环 | 8.8 | 内容、搜索、筛选、归档、图谱、CLI、部署文档形成闭环。 |
| 逻辑一致性 | 8.6 | 内容归一化、关系计算、图片 fallback、base 路径策略基本统一。 |
| 页面覆盖 | 9.0 | 核心页面基本齐全。 |
| 视觉设计 | 8.2 | 月光数字花园风格统一，但高级细节仍有继续打磨空间。 |
| 布局响应式 | 8.3 | 卡片和网格结构完整，移动端筛选已可折叠。 |
| 交互丝滑度 | 8.5 | URL 同步、deferred、图谱 hover、阅读进度等已补齐。 |
| 可维护性 | 9.1 | 文档、脚本、CLI、审计体系较完整。 |
| 部署准备 | 8.0 | 配置齐全，但仍需真实域名、GitHub 链接和 lockfile。 |
| 内容准备 | 6.8 | 样例内容偏少，正式上线需补内容。 |

## 2. 项目规模

- 文件总数：171
- src 文件数：103
- 组件数：30
- 页面数：25
- lib 逻辑文件数：13
- config 文件数：9
- 内容 MDX 数：9

## 3. 内置检查结果

### `node scripts/audit-project.mjs`
- 退出码：`0`
```txt
Project audit passed.
```

### `node scripts/scan-project.mjs`
- 退出码：`0`
```txt
Static scan passed: no known high-risk runtime/template issues found.
```

### `node scripts/validate-project.mjs`
- 退出码：`0`
```txt
Validation passed: static project checks found no known high-risk issues.
```

### `node scripts/check-architecture.mjs`
- 退出码：`0`
```txt
Architecture check passed.
```

### `node scripts/check-imports.mjs`
- 退出码：`0`
```txt
Import check passed.
```

### `node scripts/check-deploy-config.mjs`
- 退出码：`0`
```txt
Deploy config check passed.
```

### `node scripts/check-config.mjs`
- 退出码：`0`
```txt
Config check passed.
```

### `node scripts/check-content.mjs`
- 退出码：`0`
```txt
Content check passed. Checked 9 files.
```

## 4. 全页面逐一审查

### / — `src/pages/index.astro`
- 行数：20
- 使用组件：CommandPalette, ContentMap, CreationDesk, ExtraSections, FeaturedContent, HeroSection, ProjectShowcase
- 正向点：使用 BaseLayout; 存在局部 client island
- 风险点：未发现明显页面级问题
- 设计/体验建议：首页结构完整；后续可增加 Hero 微交互和更聚焦的主 CTA。

### /about — `src/pages/about.astro`
- 行数：12
- 使用组件：SectionHeader
- 正向点：使用 BaseLayout
- 风险点：未发现明显页面级问题
- 设计/体验建议：关于页可加入更个人化的叙事和联系 CTA。

### /ai-lab — `src/pages/ai-lab/index.astro`
- 行数：30
- 使用组件：ListingExplorer, SectionHeader
- 正向点：使用 BaseLayout; 接入 ListingExplorer 即时筛选; 存在局部 client island; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：AI 实验可增加工具/模型筛选。

### /ai-lab/[...slug] — `src/pages/ai-lab/[...slug].astro`
- 行数：57
- 使用组件：无明显组件引用
- 正向点：动态路由有 getStaticPaths; 有内容数据接入
- 风险点：未使用 BaseLayout，需确认 SEO/全局布局是否覆盖
- 设计/体验建议：详情页体验已包含 TOC、进度、相邻内容、相关内容；后续可增加阅读时间。

### /archive — `src/pages/archive.astro`
- 行数：56
- 使用组件：ContentDashboard, SectionHeader
- 正向点：使用 BaseLayout; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：归档统计完整；后续可增加月份折叠。

### /docs — `src/pages/docs/index.astro`
- 行数：30
- 使用组件：ListingExplorer, SectionHeader
- 正向点：使用 BaseLayout; 接入 ListingExplorer 即时筛选; 存在局部 client island; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：列表页筛选已完善；后续可增加难度筛选。

### /docs/[...slug] — `src/pages/docs/[...slug].astro`
- 行数：57
- 使用组件：无明显组件引用
- 正向点：动态路由有 getStaticPaths; 有内容数据接入
- 风险点：未使用 BaseLayout，需确认 SEO/全局布局是否覆盖
- 设计/体验建议：详情页体验已包含 TOC、进度、相邻内容、相关内容；后续可增加阅读时间。

### /garden — `src/pages/garden.astro`
- 行数：74
- 使用组件：ContentStatsPanel, GardenGraph, SectionHeader
- 正向点：使用 BaseLayout; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：图谱已可交互；内容多后建议升级布局算法。

### /ideas — `src/pages/ideas/index.astro`
- 行数：30
- 使用组件：ListingExplorer, SectionHeader
- 正向点：使用 BaseLayout; 接入 ListingExplorer 即时筛选; 存在局部 client island; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：灵感页可增加随机灵感或种子墙视图。

### /ideas/[...slug] — `src/pages/ideas/[...slug].astro`
- 行数：57
- 使用组件：无明显组件引用
- 正向点：动态路由有 getStaticPaths; 有内容数据接入
- 风险点：未使用 BaseLayout，需确认 SEO/全局布局是否覆盖
- 设计/体验建议：详情页体验已包含 TOC、进度、相邻内容、相关内容；后续可增加阅读时间。

### /life — `src/pages/life/index.astro`
- 行数：30
- 使用组件：ListingExplorer, SectionHeader
- 正向点：使用 BaseLayout; 接入 ListingExplorer 即时筛选; 存在局部 client island; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：生活页可增强图片瀑布流。

### /life/[...slug] — `src/pages/life/[...slug].astro`
- 行数：57
- 使用组件：无明显组件引用
- 正向点：动态路由有 getStaticPaths; 有内容数据接入
- 风险点：未使用 BaseLayout，需确认 SEO/全局布局是否覆盖
- 设计/体验建议：详情页体验已包含 TOC、进度、相邻内容、相关内容；后续可增加阅读时间。

### /now — `src/pages/now.astro`
- 行数：22
- 使用组件：Badge, SectionHeader
- 正向点：使用 BaseLayout
- 风险点：未发现明显页面级问题
- 设计/体验建议：Now 页可做成手动更新的近况面板。

### /projects — `src/pages/projects/index.astro`
- 行数：30
- 使用组件：ListingExplorer, SectionHeader
- 正向点：使用 BaseLayout; 接入 ListingExplorer 即时筛选; 存在局部 client island; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：项目列表可进一步增加状态看板视图。

### /projects/[...slug] — `src/pages/projects/[...slug].astro`
- 行数：57
- 使用组件：无明显组件引用
- 正向点：动态路由有 getStaticPaths; 有内容数据接入
- 风险点：未使用 BaseLayout，需确认 SEO/全局布局是否覆盖
- 设计/体验建议：详情页体验已包含 TOC、进度、相邻内容、相关内容；后续可增加阅读时间。

### /reviews — `src/pages/reviews/index.astro`
- 行数：30
- 使用组件：ListingExplorer, SectionHeader
- 正向点：使用 BaseLayout; 接入 ListingExplorer 即时筛选; 存在局部 client island; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：复盘页可增加阶段漏斗视图。

### /reviews/[...slug] — `src/pages/reviews/[...slug].astro`
- 行数：57
- 使用组件：无明显组件引用
- 正向点：动态路由有 getStaticPaths; 有内容数据接入
- 风险点：未使用 BaseLayout，需确认 SEO/全局布局是否覆盖
- 设计/体验建议：详情页体验已包含 TOC、进度、相邻内容、相关内容；后续可增加阅读时间。

### /rss.xml — `src/pages/rss.xml.ts`
- 行数：18
- 使用组件：无明显组件引用
- 正向点：有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：详情页体验已包含 TOC、进度、相邻内容、相关内容；后续可增加阅读时间。

### /settings — `src/pages/settings.astro`
- 行数：65
- 使用组件：SectionHeader
- 正向点：使用 BaseLayout
- 风险点：未发现明显页面级问题
- 设计/体验建议：设置页定位清晰；可继续做成只读配置仪表盘。

### /status — `src/pages/status/index.astro`
- 行数：25
- 使用组件：SectionHeader
- 正向点：使用 BaseLayout
- 风险点：未发现明显页面级问题
- 设计/体验建议：状态页可增加生命周期流程图。

### /status/[status] — `src/pages/status/[status].astro`
- 行数：38
- 使用组件：ListingExplorer, SectionHeader
- 正向点：使用 BaseLayout; 接入 ListingExplorer 即时筛选; 动态路由有 getStaticPaths; 存在局部 client island; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：详情页体验已包含 TOC、进度、相邻内容、相关内容；后续可增加阅读时间。

### /tags — `src/pages/tags/index.astro`
- 行数：24
- 使用组件：SectionHeader
- 正向点：使用 BaseLayout
- 风险点：未发现明显页面级问题
- 设计/体验建议：标签索引可增加热度/字母排序切换。

### /tags/[tag] — `src/pages/tags/[tag].astro`
- 行数：34
- 使用组件：ListingExplorer, SectionHeader
- 正向点：使用 BaseLayout; 接入 ListingExplorer 即时筛选; 动态路由有 getStaticPaths; 存在局部 client island; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：详情页体验已包含 TOC、进度、相邻内容、相关内容；后续可增加阅读时间。

### /timeline — `src/pages/timeline.astro`
- 行数：31
- 使用组件：Badge, SectionHeader
- 正向点：使用 BaseLayout; 有内容数据接入
- 风险点：未发现明显页面级问题
- 设计/体验建议：时间线可增加按类型筛选。

### /uses — `src/pages/uses.astro`
- 行数：28
- 使用组件：SectionHeader
- 正向点：使用 BaseLayout
- 风险点：未发现明显页面级问题
- 设计/体验建议：工具箱页可增加分类和推荐理由。

## 5. 组件审查摘要

- 组件总数：30
- 有潜在问题组件数：1
- `src/components/listing/ListingExplorer.tsx`：文件较长，后续可拆分

## 6. 发现项与优先级

### [已修复] 配置：站点 URL 已改为可配置站点根路径
- 当前：`src/config/site.ts` 使用 `PUBLIC_SITE_ROOT || pathConfig.canonicalRoot`
- 默认仓库部署路径来源：`site-path.config.json`
- 建议：上线前必须改成真实域名；否则 canonical、sitemap、OG URL 会不准确。

### [P2] 配置：GitHub 社交链接为空
- 证据：`src/config/social.ts` 中 GitHub disabled/empty
- 建议：如果要展示 GitHub，填写链接并启用；不展示则保持 disabled 即可。

### [P1] 工程稳定性：缺少 package-lock.json
- 证据：项目根目录未发现 package-lock.json
- 建议：本地 `npm install` 后提交 lockfile，避免部署依赖漂移。

### [P2] 内容运营：首发内容偏少
- 证据：当前 MDX 内容 9 条
- 建议：正式上线建议至少 12-20 条内容，让首页、归档、图谱更饱满。

### [P1] 验证：官方 typecheck/lint/build 仍需本地执行
- 证据：当前环境未安装 npm 依赖，不能真实执行 `astro check` / `eslint` / `build`
- 建议：本地执行 `npm run ci`，以官方编译器结果为最终准绳。

### [OK] 部署：站内静态绝对 href 清理完成
- 证据：未发现 `href="/..."` 残留
- 建议：保持新增链接也走 `withBase()`。

### [OK] 交互：栏目筛选体验已增强
- 证据：含 URLSearchParams / useDeferredValue / sort
- 建议：后续可增加多标签筛选和分页。

### [OK] 主题：system 模式实时监听已实现
- 证据：ThemeScript 监听 media change
- 建议：后续可加主题过渡动画。

### [OK] 详情页体验：阅读进度条
- 证据：ContentLayout 包含 ReadingProgress
- 建议：保持详情页统一入口，后续可做阅读时间估算。

### [OK] 详情页体验：代码复制
- 证据：ContentLayout 包含 CodeCopyScript
- 建议：保持详情页统一入口，后续可做阅读时间估算。

### [OK] 详情页体验：TOC 高亮
- 证据：ContentLayout 包含 TocHighlighter
- 建议：保持详情页统一入口，后续可做阅读时间估算。

### [OK] 详情页体验：上一篇/下一篇
- 证据：ContentLayout 包含 AdjacentContent
- 建议：保持详情页统一入口，后续可做阅读时间估算。

### [OK] 数字花园：图谱交互已增强
- 证据：支持 filter 和 hover highlight
- 建议：节点超过 40 后建议引入 force layout 或缩放拖拽。

### [OK] 移动端：筛选区域支持折叠
- 证据：ListingExplorer 使用 details/summary
- 建议：后续可根据屏幕默认折叠。

### [OK] 内容工作流：内容模板完整
- 证据：模板数 6
- 建议：继续用 CLI 创建内容，避免字段漂移。

## 7. 从大到小的最终建议


### 7.1 上线前必须做

1. 修改 `src/config/site.ts` 的 `url`。
2. 根据需要填写 `src/config/social.ts` 的 GitHub 链接。
3. 本地执行 `npm install`，提交 `package-lock.json`。
4. 本地执行 `npm run ci`，以 Astro/ESLint/Prettier/build 的真实结果为准。

### 7.2 正式上线前建议补内容

建议首发内容达到 12-20 条：

- 技术文档 5 篇
- 项目 3 个
- AI 实验 3 篇
- 产品复盘 2 篇
- 生活随笔 2 篇
- 灵感碎片 5 条

### 7.3 后续体验增强

1. 数字花园图谱内容超过 40 条后，引入 force layout / zoom / pan。
2. 文章详情页增加阅读时间估算。
3. 代码块支持语言标签。
4. 标签页支持热度/字母排序切换。
5. 首页 Hero 增加更细腻微交互。
6. 生活页增加照片瀑布流。


## 8. 最终判断

v6.1 已经是一个可继续上线打磨的稳定版本。当前最大价值在于：它不是普通博客模板，而是一个围绕个人创作、技术沉淀、AI 实验和数字花园组织起来的长期内容系统。