# Changelog
## v12.2.0-adaptive-layout-recheck

### Fixed

- `home-fold` 从固定 `112rem` 改为使用 `--layout-editorial-max`。
- `page-list-shell` 从固定 `112rem` 改为使用 `--layout-list-max`。
- 文章详情页外壳改用 `reader-container` 语义容器。
- Footer 移除 `max-w-6xl` 与 `wide-container` 的混合约束，避免宽度策略不一致。
- 文档补充 v12.2 自适应复查结论。

### Checked

- 复查首页之外的栏目页、聚合页、时间线、归档、数字花园、设置页和文章详情页。
- 重点确认没有继续残留 `176rem / 144rem / 112rem` 这类手调页面宽度。


## v12.1.0-other-pages-adaptive-audit

### Changed

- 校验首页以外页面的自适应风险，修复 About、Archive、Garden、Tags、Status、Now、Uses、Settings、Timeline 等页面过度宽屏化问题。
- `PageHero` 与 `VisualStoryPanel` 从默认宽屏容器改为编辑型容器，避免页面顶部和图文面板横向空洞。
- 栏目列表和 Tag / Status 详情页增加 `page-list-shell`，在保留宽屏空间的同时限制列表内容过度拉伸。
- `content-list-grid` 在超宽屏最多两列，避免无限 auto-fit 产生过多列。
- 全局布局变量从“强铺开”改为更保守的渐进自适应。
- `check-real-browser-ux`、`check-web-visual-comfort`、`check-real-perspective-audit` 改为识别 semantic adaptive container，不再只认 `wide-container`。

### Added

- `V12_1_OTHER_PAGES_ADAPTIVE_AUDIT_REPORT.md`
- `V12_1_FINAL_CHECK_REPORT.md`

## v12.0.0-adaptive-layout-system

### Changed

- 将 `wide-container` 从固定最大宽度升级为基于 CSS 变量和 `clamp()` 的自适应容器。
- 新增 `editorial-container` / `reader-container` 语义容器。
- 首页 Hero 使用容器查询和自适应网格，避免宽屏下被横向拉成展示板。
- `CreationDesk` 重新限制右侧视觉区域，避免代码窗口或图文卡片无限放大。
- `ContentMap` 改为更自然的自动分列策略。
- `content-list-grid` 在大屏自动分列，列表不会横向拖得过长。
- 新增 `docs/ADAPTIVE_LAYOUT.md` 说明布局策略。

### Notes

- 自动适应不等于全屏铺满。文章正文仍保持阅读宽度，浏览型页面才会随屏幕扩展。

## v11.9.0-home-visual-redesign-fix

### Changed

- 根据真实截图反馈重新收束首页视觉比例。
- `wide-container` 从 176rem 回调到 112rem，避免超宽屏被过度铺满。
- `home-fold` 宽度同步回调，避免折叠内容在超宽屏失控。
- 首页 Hero 改为完整纸感大卡片布局，降低左右分裂感。
- `CreationDesk` 改为生活场景 + 小代码窗 + 图文入口的组合，减少抽象 UI 感。
- `ContentMap` 从 2xl 七列改为更稳定的 3/4 列节奏。
- `PageHero` 移除生硬的 `PAGE GUIDE` 侧栏。
- README、Manual UX Review、Reading Experience 与报告同步更新。

### Fixed

- 修复 v11.8 在超宽屏下首页显得怪异、横向拉伸过度的问题。



## v11.8.0-multi-device-real-check

### Changed

- `wide-container` 从 144rem 扩展到 176rem，并增加 2400px 以上超宽屏规则。
- `HomeFoldSection` 补回 `home-fold__shell` 卡片外壳，折叠区边界更明确。
- `ListingExplorer` 列表容器改为 `content-list-grid`，超宽屏使用自适应多列，避免内容横向拖得过长。
- `SiteFooter` 移除 `max-w-6xl` 限制，与全站宽屏策略一致。
- `ContentMap` 在超宽屏改为七列布局，七个内容入口更充分利用横向空间。
- `PageHero` 增加桌面导览卡，减少大屏 Hero 右侧空旷感。
- README、Manual UX Review、Reading Experience 和检查报告同步更新。

### Checked

- 按超宽桌面、常规桌面、平板、手机四类视口做源码级人工复核。


## v11.7.0-all-pages-multi-device-polish

### Changed

- `wide-container` 扩展到约 2304px，降低超宽桌面两侧空旷感。
- 首页折叠区改为原生 `details` / `summary`，点击展开收起不再完全依赖 JS。
- `HomeFoldController` 改为增强原生折叠，负责状态同步和 localStorage 记忆。
- 首页 CreationDesk、AtmosphereGallery、FeaturedContent 使用更有内容语义的 SVG 配图。
- ContentMap 增加图像入口，减少纯文字卡片感。
- ProjectShowcase 使用项目专属封面，避免项目卡片重复配图。
- ListingExplorer 大屏封面列扩大，改善图文列表比例。
- Settings 和 SiteFooter 纳入更宽版心体系。
- `check-home-fold`、`check-real-browser-ux`、`check-web-visual-comfort` 同步新的真实体验约束。

### Added

- 新增多张内容语义更明确的 SVG 封面：工作台、生活窗景、数字花园图谱、Docker 排障、MCP Agent、小说编辑器等。
- 新增 `V11_7_ALL_PAGES_MULTI_DEVICE_REVIEW_REPORT.md`。
- 新增 `V11_7_FINAL_CHECK_REPORT.md`。

### Checked

- 全页面、多组件、多端视角复核。
- 文章详情页仍保留阅读宽度，不参与超宽强铺满。

## v11.6.0-real-viewport-home-media-fixes

### Fixed

- 修复首页折叠模块脚本加载顺序问题，按钮点击现在可以正常展开 / 收起。
- `HomeFoldController` 增加 `DOMContentLoaded` 兜底，避免脚本早于 DOM 执行。
- Web 端主要页面容器从 `max-w-7xl` 扩展到 `max-w-[1680px]`，改善超宽屏两侧空旷。
- 首页 Hero 右侧增加生活、技术、数字花园图文卡片。
- 为三个项目内容增加差异化 SVG 封面，避免项目列表重复使用同一张封面。
- `ListingExplorer` 桌面端封面列加宽，提升图文比例。
- Featured 首页板块默认收起，降低首页信息密度。

### Docs

- 更新 README、Manual UX Review、Reading Experience 和 v11.6 报告。

## v11.5.0-viewport-interaction-polish

### Changed

- `CommandPalette` 增加 dialog 语义、搜索输入 aria-label、关闭按钮 aria-label。
- 搜索无结果状态增加数字花园和归档入口。
- `SiteFooter` 保持 `max-w-6xl` 的平稳收束，并提升页脚链接移动端触控高度。
- Tags 首页标签入口提升触控高度。
- Status 首页状态卡片增加内边距。
- 移动端文章目录增加 aria-label 并优化说明文案。
- Settings 主题设置步骤增加 aria-label。
- README、Manual UX Review、Reading Experience 文档同步更新。

### Checked

- 继续复核搜索、页脚、标签入口、状态入口、移动目录和设置页的真实使用细节。

## v11.4.0-manual-ux-interaction-details

### Changed

- 移动端菜单支持 Escape 关闭、外部点击关闭、桌面宽度自动关闭，并同步 `aria-hidden`。
- `ListingExplorer` 的搜索框和筛选下拉增加 `aria-label`。
- 当前筛选摘要改为可单独清除的按钮。
- 筛选无结果状态增加“清除筛选”操作。
- `AdjacentContent` 移除缺失上一篇时的移动端空白占位。
- 筛选 chip 触控高度从 `py-1` 提升到 `py-2`，避免移动端触控 warning。
- 移动端文章目录箭头增加展开状态反馈。
- Now 页面默认展开第一项，降低首次进入的空白感。
- Settings 页面增加三步主题设置说明。
- README、Manual UX Review 和 Reading Experience 文档同步更新。
- `check-real-perspective-audit` 同步识别新的移动菜单关闭逻辑。

### Checked

- 人工复核移动菜单、筛选、空状态、文章导航、移动目录、Now 页面和 Settings 页面。

## v11.3.0-deeper-manual-ux-polish

### Changed

- `archive` 新增 PageHero 与 VisualStoryPanel，避免归档页过于工具化。
- `garden` 新增 PageHero 与 VisualStoryPanel，强化数字花园的关系语境。
- `tags/index` 新增 PageHero 与 VisualStoryPanel，并扩展桌面标签网格。
- `status/index` 新增 PageHero 与 VisualStoryPanel，解释内容生长阶段。
- `tags/[tag]` 新增 PageHero 与 VisualStoryPanel，让标签聚合页具备上下文和返回入口。
- `status/[status]` 新增 PageHero 与 VisualStoryPanel，让状态聚合页具备上下文和返回入口。
- `now` 新增 PageHero 与 VisualStoryPanel，强化当前状态页面的真实使用语境。
- `uses` 新增 PageHero 与 VisualStoryPanel，把工具清单升级为工作台说明。
- `GardenGraph` 恢复 `matchMedia('(max-width: 767px)')` 的移动端默认收起判断。
- `docs/MANUAL_UX_REVIEW.md` 与 `docs/READING_EXPERIENCE.md` 补充 v11.3 人工审查记录。

### Checked

- 人工复核 Archive / Garden / Tags / Status / Now / Uses / Tag detail / Status detail 的真实浏览上下文。
- Web visual comfort check passed.
- Mobile visual comfort check passed.
- Real browser UX check passed.
- Real perspective audit passed.
- Page/component coverage check passed.
- Full surface adaptation check passed.
- Command reference check passed. Documented 53 scripts.

## v11.2.0-manual-real-ux-review

### Added

- 新增 `docs/MANUAL_UX_REVIEW.md`。
- 新增 `V11_2_MANUAL_REAL_UX_REVIEW_REPORT.md`。

### Changed

- `BaseLayout` viewport 补充 `initial-scale=1`。
- `SiteHeader` 桌面导航覆盖 main / secondary / archive，避免 About / Garden / Archive 无顶部 active 入口。
- `SiteHeader` 桌面导航改为 `xl:flex`，避免 1024 宽度下挤压。
- `SiteHeader` 移动菜单展示完整 navigationConfig。
- `SiteHeader` 对 `/tags` 和 `/status` 归档类路径映射到 `/archive` active 状态。
- `SiteHeader` 移动端隐藏副标题、缩小按钮尺寸，降低 320px 宽度顶部栏拥挤风险。
- `ThemeToggle` 移动端横向占用减少。
- `tags/[tag]` 与 `status/[status]` 聚合页列表项补充默认封面图。
- `timeline` 页面从窄版心改为宽版心，并增加桌面侧边说明 / 年份导航。

### Notes

本轮以人工真实体验审查为主，不把脚本通过作为结论。脚本仅作为回归辅助。
## v11.1.0-real-perspective-multidimensional-audit

### Added

- 新增 `scripts/check-real-perspective-audit.mjs`。
- 新增 `npm run real:perspective:check`。
- 新增 `docs/REAL_WORLD_QA.md`。

### Changed

- `npm run ci` 纳入多角色真实视角体验审查。
- `docs/COMMAND_REFERENCE.md` 更新到覆盖 53 个 npm scripts。
- README 补充真实视角 QA 入口。
- `docs/READING_EXPERIENCE.md` 补充真实视角 QA 链接。

### Checked

- 从普通访客、桌面用户、手机用户、内容读者、导航使用者、主题使用者、维护者、上线者等维度做静态体验审查。
- 现有真实浏览器体验检查、全表面适配、Web / 移动端视觉、文档一致性、命令手册一致性均通过。
## v11.0.0-real-browser-full-scope-coverage

### Added

- 新增 `scripts/check-real-browser-ux.mjs`。
- 新增 `npm run real:browser:check`。

### Changed

- `ListingExplorer` 增加 URL 状态同步，支持 `popstate` 回退 / 前进时同步筛选控件。
- `ListingExplorer` 增加当前筛选摘要，避免筛选后用户看不清当前状态。
- `ListingExplorer` 修复无封面列表项仍套用封面列宽导致内容挤窄的问题。
- `npm run ci` 纳入真实浏览器体验回归检查。
- README、命令手册和阅读体验文档同步更新。

### Checked

- Real browser UX check passed.
- Web visual comfort check passed.
- Mobile visual comfort check passed.
- Full surface adaptation check passed.
- Command reference check passed.
- Docs consistency check passed.
## v10.9.0-real-browser-ux-fixes

### Fixed

- 修复顶部导航高亮状态硬编码为第一个导航项的问题。
- 顶部导航和移动端导航现在根据 `Astro.url.pathname` 与当前路由自动设置 active 状态。
- 为当前导航项补充 `aria-current="page"` 语义。
- 扩大主要页面、栏目页、标签页、状态页和 About 页的桌面版心，缓解 Web 端内容缩在中间、两侧空旷的问题。
- 扩大 `PageHero` 与 `VisualStoryPanel` 桌面版心到 `max-w-7xl`。
- 扩大 `ListingExplorer` 桌面封面列宽，提升列表页横向空间利用率。
- 清理历史审查文档中的占位站点地址残留。

### Changed

- `scripts/check-web-visual-comfort.mjs` 增加真实体验回归检查：
  - 禁止 `SiteHeader` 硬编码第一个导航项为 active。
  - 要求 `SiteHeader` 使用当前路径判断 active。
  - 要求当前导航项具有 `aria-current`。
  - 要求主要桌面页面和图文组件使用更宽的 `max-w-7xl`。

### Checked

- Web visual comfort check passed.
- Full surface adaptation check passed.
- Page/component coverage check passed.
- Mobile visual comfort check passed.
- Docs consistency check passed.
- Command reference check passed. Documented 51 scripts.
- Theme quality check passed.
- Theme drift check passed.
## v10.8.0-full-web-mobile-surface-review

### Checked

- 重新枚举并复核全部页面：25 个。
- 重新枚举并复核全部组件：35 个。
- 重新枚举并复核全部布局：2 个。
- 重新枚举并复核主题文件：8 个。
- 覆盖首页、About 页面、栏目页、文章详情页、归档页、标签页、状态页、设置页和 RSS 输出。
- 覆盖 Web 端视觉舒适度、移动端视觉舒适度、移动端 UX、移动端覆盖、全表面适配、页面气质、主题系统、阅读体验相关文档与命令文档一致性。
- 三轮完整复扫通过。

### Notes

- 本轮不新增 npm scripts；`docs/COMMAND_REFERENCE.md` 保持 51 个命令覆盖，并复核通过。
- 唯一保留 warning 仍是本地尚未生成 `package-lock.json`。
## v10.7.0-reading-experience-docs

### Added

- 新增 `docs/READING_EXPERIENCE.md`，系统记录首页、栏目页、About 页面和文章详情页的阅读体验策略。
- 新增 `V10_7_READING_EXPERIENCE_DOCS_REPORT.md`。
- 新增 `V10_7_FINAL_CHECK_REPORT.md`。

### Changed

- 更新 `README.md`，补充阅读体验体系说明。
- 更新 `docs/COMMAND_REFERENCE.md`，补充阅读体验修改后的推荐检查命令。
- 更新 `docs/GITHUB_PROJECT_BEST_PRACTICES.md`，补充阅读体验维护建议。
- `package.json` 版本升级到 `10.7.0`。

### Checked

- Command reference check passed. Documented 51 scripts.
- Docs consistency check passed.
- Full surface adaptation check passed.
- Page/component coverage passed.
- Web visual comfort check passed.
- Mobile visual comfort check passed.
- Page atmosphere check passed.
- Theme workflow / theme quality / theme drift passed.
## v10.6.0-article-reading-rhythm

### Added

- 文章详情页新增阅读导语区 `article-reading-brief`。
- 文章详情页头部加入更完整的图文封面区域与阅读信息摘要。
- `prose.css` 增加正文纸感背景、标题分隔线、首段强化、横线节奏和移动端阅读保护。

### Changed

- `ContentLayout.astro` 从紧凑文章头升级为图文型文章 Hero。
- 文章详情页默认展示封面图，即使没有显式封面也会使用集合默认封面。
- 正文容器增加轻量纸感卡片，保持长文阅读舒适。
- 桌面端保持 `72ch + 230px TOC` 阅读网格，移动端保持单列安全阅读。

### Checked

- Theme workflow passed.
- Full surface adaptation check passed.
- Command reference check passed. Documented 51 scripts.
- Repository standards check passed.
- CI/CD check passed.
- Dependency install strategy check passed.
- Content / relations / SEO / UI checks passed.
- Mobile UX / mobile coverage / mobile visual comfort passed.
- Web visual comfort passed.
- Page atmosphere and page/component coverage passed.
- Theme system / drift / quality passed.
- Docs consistency passed.
- Deploy config, architecture, imports and config checks passed.
- Production readiness passed with the known lockfile warning.
## v10.5.0-section-visual-story-panels

### Added

- 新增 `src/components/common/VisualStoryPanel.astro`，作为栏目页通用图文氛围组件。

### Changed

- `docs / projects / ai-lab / reviews / life / ideas` 六个栏目页接入图文故事面板。
- 栏目页在 PageHero 与列表之间增加视觉缓冲区，降低信息密度。
- 每个栏目页根据主题使用不同封面图、入口卡片和气质文案。
- 更新页面 / 组件覆盖清单与全表面适配清单。

### Checked

- Page atmosphere check passed.
- Web visual comfort check passed.
- Mobile visual comfort check passed.
- Page/component coverage check passed.
- Full surface adaptation check passed.
- Docs consistency check passed.
- Command reference check passed. Documented 51 scripts.
- Theme quality / drift passed.
## v10.5.0-listing-visual-rhythm

### Added

- ListingExplorer 内容项增加 cover 图支持。

### Changed

- `toListingExplorerItem` 输出 `cover` 字段，自动使用内容封面或集合默认封面。
- `ListingExplorer` 卡片升级为图文结构，改善栏目页偏干、偏密的问题。
- `reviews` 与 `ideas` 栏目页统一使用 `PageHero`，页面气质与其他栏目保持一致。
- 所有主栏目列表页现在都能在列表项中展示视觉封面图。

### Checked

- Page atmosphere check passed.
- Web visual comfort check passed.
- Mobile visual comfort check passed.
- Page/component coverage check passed.
- Full surface adaptation check passed.
- Docs consistency check passed.
- Command reference check passed. Documented 51 scripts.
- Theme quality / drift passed.
## v10.4.0-editorial-home-about-page

### Added

- 新增 `src/components/home/AtmosphereGallery.astro`，用于在首页增加图文结合的舒展段落。
- About 页面升级为完整的“关于我”页面结构，补充自我介绍、原则、时间线、FAQ 与入口导航。

### Changed

- 首页新增图文节奏区，改善“页面偏干、内容偏密”的问题。
- 首页 `FeaturedContent` 增加视觉封面图，提升图文结合感。
- 首页 `ProjectShowcase` 增加视觉封面图与更舒展的信息层次。
- 首页 `ExtraSections` 中的生活区改为图文卡片，提升温度感与可读性。
- `src/pages/about.astro` 改为更完整、主流、可浏览的 About Me 页面。
- 更新 `scripts/check-page-component-coverage.mjs` 与 `scripts/check-full-surface-adaptation.mjs` 的组件清单，纳入 `AtmosphereGallery.astro`。
- 清理历史审查文档中的过时 placeholder 结论，移除历史文档中的占位站点地址残留。

### Checked

- Page atmosphere check passed.
- Web visual comfort check passed.
- Mobile visual comfort check passed.
- Page/component coverage check passed.
- Full surface adaptation check passed.
- Docs consistency check passed.
- Command reference check passed. Documented 51 scripts.
- Theme quality check passed.
- Theme drift check passed.

## v10.3.0-dependency-install-strategy

### Added

- 新增 `scripts/install-deps.mjs`。
- 新增 `scripts/check-deps-install-strategy.mjs`。
- 新增 `npm run deps:install`。
- 新增 `npm run deps:strategy:check`。

### Changed

- CI workflow 使用 `npm run deps:install`。
- GitHub Pages deploy workflow 使用 `npm run deps:install`。
- `check-ci-cd` 改为检查统一依赖安装命令。
- `docs/CI_CD.md`、`README.md`、`docs/COMMAND_REFERENCE.md`、`docs/GITHUB_PROJECT_BEST_PRACTICES.md` 同步说明统一依赖安装策略。
- `npm run ci` 纳入 `deps:strategy:check`。

### Behavior

`npm run deps:install` 会自动判断：

```txt
存在 package-lock.json -> npm ci
不存在 package-lock.json -> npm install
```

### Checked

- Dependency install strategy check 通过。
- CI/CD check 通过。
- Deploy config check 通过。
- Command reference check 通过，当前覆盖 51 个 npm scripts。
- 三轮完整复扫通过。


## v10.2.0-ci-cd-warning-free-lockfile-ready

### Changed

- CI workflow 移除 `cache: npm`。
- GitHub Pages deploy workflow 移除 `cache: npm`。
- 在未提交 `package-lock.json` 前，CI/CD 明确使用 `npm install` 且不启用 npm cache。
- `check-ci-cd` 增强为根据 lockfile 状态检查 install/cache 策略。
- `docs/CI_CD.md`、`README.md`、`docs/COMMAND_REFERENCE.md`、`docs/GITHUB_PROJECT_BEST_PRACTICES.md` 同步说明 lockfile 就绪策略。

### Rationale

当前交付包尚未包含 `package-lock.json`。在没有 lockfile 时启用 npm cache 会触发部署配置 warning；使用 `npm ci` 也会失败。因此当前最佳策略是：

```txt
npm install
不启用 npm cache
```

提交 `package-lock.json` 后，再切换为：

```txt
npm ci
cache: npm
```

### Checked

- CI/CD check 通过。
- Deploy config check 通过，已无 workflow cache / lockfile warning。
- Repository standards check 通过。
- Command reference check 通过，当前覆盖 49 个 npm scripts。
- Full surface adaptation check 通过。
- Theme workflow / Theme quality / Theme drift 均通过。
- 三轮完整复扫通过。


## v10.1.0-ci-cd-hardening

### Added

- 新增 `.github/workflows/ci.yml`。
- 重写 `.github/workflows/deploy-github-pages.yml`。
- 新增 `docs/CI_CD.md`。
- 新增 `scripts/check-ci-cd.mjs`。
- 新增 `npm run ci:cd:check`。

### Changed

- CI 与 CD 分离。
- CI 覆盖 pull_request、push 和 workflow_dispatch。
- CD 覆盖 main push 和 workflow_dispatch。
- Workflow 使用 `.nvmrc` 固定 Node 版本。
- Workflow 启用 npm cache。
- CI 权限最小化为 `contents: read`。
- CD 权限保留 GitHub Pages 必需的 `pages: write` 和 `id-token: write`。
- README、命令手册、仓库标准检查同步补充 CI/CD 内容。
- `npm run ci` 纳入 `ci:cd:check`。

### Checked

- CI/CD check 通过。
- Repository standards check 通过。
- Command reference check 通过，当前覆盖 49 个 npm scripts。
- Full surface adaptation check 通过。
- Theme workflow / Theme quality / Theme drift 均通过。
- 三轮完整复扫通过。


## v10.0.0-readme-github-standards

### Added

- 重写完整 README。
- 新增 `LICENSE`。
- 新增 `CODE_OF_CONDUCT.md`。
- 新增 `SECURITY.md`。
- 新增 `SUPPORT.md`。
- 新增 `.editorconfig`。
- 新增 `.nvmrc`。
- 新增 `.env.example`。
- 新增 `.github/PULL_REQUEST_TEMPLATE.md`。
- 新增 `.github/ISSUE_TEMPLATE/bug_report.yml`。
- 新增 `.github/ISSUE_TEMPLATE/feature_request.yml`。
- 新增 `.github/ISSUE_TEMPLATE/config.yml`。
- 新增 `.github/dependabot.yml`。
- 新增 `docs/GITHUB_PROJECT_BEST_PRACTICES.md`。
- 新增 `scripts/check-repo-standards.mjs`。
- 新增 `npm run repo:standards:check`。

### Changed

- `npm run ci` 纳入 `repo:standards:check`。
- `docs/COMMAND_REFERENCE.md` 更新为覆盖 48 个 npm scripts。
- README 从历史版本堆叠文档改为标准 GitHub 项目入口文档。

### Checked

- Repository standards check 通过。
- Command reference check 通过。
- Full surface adaptation check 通过。
- Theme workflow / Theme quality / Theme drift 均通过。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v9.9.0-command-reference-and-final-audit

### Added

- 新增 `docs/COMMAND_REFERENCE.md`。
- 新增 `scripts/check-command-reference.mjs`。
- 新增 `npm run docs:commands:check`。

### Changed

- `npm run ci` 纳入命令手册检查。
- 命令手册按开发、构建、项目质量、内容、UI、移动端、Web、主题、文档、格式、类型和发布前流程分类。
- 命令手册检查会确保 `package.json` 中所有 npm scripts 都被文档覆盖。
- 再次执行全表面适配审查、主题 workflow、主题质量、主题漂移、Web / 移动端视觉、页面组件覆盖和文档一致性检查。

### Checked

- Command reference check 通过，当前覆盖 47 个 npm scripts。
- Full surface adaptation check 通过，0 warning。
- Theme workflow / Theme quality / Theme drift 均通过。
- Page/component coverage 通过。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v9.8.0-full-surface-adaptation-audit

### Added

- 新增 `scripts/check-full-surface-adaptation.mjs`。
- 新增 `npm run surface:adaptation:check`。
- `global.css` 新增 `scroll-padding-top`，优化锚点跳转和固定导航遮挡问题。

### Changed

- `npm run ci` 纳入全表面适配检查。
- 全表面检查覆盖页面、布局、组件、主题文件、Settings 主题体验、移动端宽度风险、按钮类型、全局滚动偏移、主题 workflow、生成 CSS 和 GardenGraph 移动端宽度保护。
- 针对首页组合页和桌面断点 arbitrary grid 优化误报逻辑。

### Checked

- Full surface adaptation check 通过，0 warning。
- Page/component coverage 通过。
- Theme workflow / Theme quality / Theme drift 均通过。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v9.7.0-theme-usability-hardening

### Added

- Settings 主题控制台新增当前主题摘要。
- Settings 主题切换新增 aria-live 状态反馈。
- 主题预览卡片新增当前状态徽记。
- 主题按钮新增 aria-pressed 状态。

### Changed

- `ThemePreviewCard` 增强键盘焦点样式和当前主题标记。
- Settings 主题脚本增强当前状态同步、切换公告和键盘触发处理。
- `theme:quality:check` 增强为检查主题可用性 token。
- `theme:check` 增强为检查主题可用性结构。

### Checked

- Theme workflow 通过。
- Theme quality check 通过。
- Theme system check 通过。
- Page/component coverage 通过，当前组件数 33。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v9.6.0-theme-preview-quality

### Added

- 新增 `src/components/settings/ThemePreviewCard.astro`。
- 新增 `scripts/check-theme-quality.mjs`。
- 新增 `npm run theme:quality:check`。

### Changed

- Settings 页面视觉主题区域改为主题预览卡片。
- `theme:workflow` 纳入 `check-theme-quality`。
- `theme:check` 增强为检查主题预览组件和主题质量检查脚本。
- 全组件覆盖清单纳入 `ThemePreviewCard`。

### Checked

- Theme workflow 通过。
- Theme quality check 通过。
- Theme system check 通过。
- Page/component coverage 通过，当前组件数 33。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v9.5.0-theme-workflow-drift-guard

### Added

- 新增 `scripts/check-theme-drift.mjs`。
- 新增 `scripts/theme-workflow.mjs`。
- 新增 `npm run theme:drift:check`。
- 新增 `npm run theme:workflow`。

### Changed

- CI 使用 `theme:workflow` 统一执行主题同步、生成、检查和漂移检测。
- `theme:check` 增强为检查 workflow 和 drift guard。
- 主题生成文件过期时会给出明确修复命令。

### Theme workflow

```bash
npm run theme:workflow
```

等价于：

```txt
theme:sync
theme:generate
theme:check
theme:drift:check
```

### Checked

- Theme workflow 通过。
- Theme drift check 通过。
- Theme system check 通过。
- Import check 通过。
- Page/component coverage 通过。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v9.4.0-theme-registry-sync

### Added

- 新增 `scripts/sync-theme-registry.mjs`。
- 新增 `npm run theme:sync`。

### Changed

- `src/themes/index.ts` 改为由 `theme:sync` 自动扫描 `src/themes/packs/*.ts` 后生成。
- `npm run ci` 的主题流程改为 `theme:sync -> theme:generate -> theme:check`。
- `theme:check` 增强为检查 registry 是否由同步脚本生成、pack 导入是否完整、CI 顺序是否正确。

### Theme workflow

```bash
npm run theme:create -- bamboo-night
npm run theme:sync
npm run theme:generate
npm run theme:check
```

### Checked

- Theme sync 通过。
- Theme generate 通过。
- Theme system check 通过。
- Import check 通过。
- Page/component coverage 通过。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v9.3.0-theme-developer-experience

### Added

- 新增 `src/themes/templates/theme-pack.template.ts`。
- 新增 `scripts/create-theme-pack.mjs`。
- 新增 `docs/THEME_DEVELOPMENT.md`。
- 新增 `npm run theme:create`。

### Changed

- `theme:check` 增强为检查主题模板、主题创建脚本和主题开发文档。
- 修复主题检查中模板文件被误判为真实主题包的问题。
- 继续保留 `theme:generate` 与 `theme:check` 闭环。

### Theme workflow

```bash
npm run theme:create -- bamboo-night
npm run theme:generate
npm run theme:check
```

### Checked

- Theme creator 用法检查通过。
- Theme system check 通过。
- Page/component coverage 通过。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v9.2.0-theme-css-generator

### Added

- 新增 `scripts/generate-theme-css.mjs`。
- 新增 `src/styles/themes.generated.css`。
- 新增 `npm run theme:generate`。

### Changed

- `src/styles/themes.css` 改为导入生成文件，只保留基础色彩模式和动效强度规则。
- 主题 CSS token 由 `src/themes/packs/*.ts` 自动生成。
- `npm run ci` 在 `theme:check` 前自动执行 `theme:generate`。
- `theme:check` 增强为检查 generator、generated CSS、主题包和 CSS selector 的闭环。

### Theme workflow

- 新增主题包。
- 注册主题包。
- 运行 `npm run theme:generate`。
- 运行 `npm run theme:check`。

### Checked

- Theme generate 通过。
- Theme system check 通过。
- Page/component coverage 通过。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v9.1.0-theme-pack-foundation

### Added

- 新增 `src/themes/schema.ts`。
- 新增 `src/themes/packs/` 主题包目录。
- 新增 5 个主题包文件：
  - `moon-garden.ts`
  - `classic-paper.ts`
  - `tech-mist.ts`
  - `forest-calm.ts`
  - `minimal-paper.ts`

### Changed

- `src/themes/index.ts` 从内联主题列表改为导入主题包汇总。
- `theme:check` 增强为检查主题包结构、schema、必需 token、CSS selector 和注册一致性。
- 保留 v9.0 主题效果层和 Settings 切换行为。

### Theme pack foundation

- 每个主题包包含 metadata。
- 每个主题包包含 light / dark token。
- 每个主题包声明 cssSelector / darkCssSelector。
- `defineThemePack` 用于统一主题包定义。
- `requiredThemeTokenKeys` 固化主题 token 完整性。

### Checked

- Theme system check 通过。
- Page/component coverage 通过。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v9.0.0-theme-effects-pack

### Added

- 为 5 个视觉主题补充可感知的主题效果变量。
- 为 `oriental-modern.css` 增加主题专属氛围层、网格、标题标记和卡片质感差异。
- 为 `intro.css` 增加主题化开场效果。
- `theme:check` 扩展为检查主题效果层。

### Changed

- `moon-garden` 保持当前东方现代默认气质。
- `classic-paper` 更偏宣纸、淡墨、温金和低动效。
- `tech-mist` 更偏雾蓝、玻璃、细线科技网格。
- `forest-calm` 更偏竹青、晨雾和自然柔和。
- `minimal-paper` 更偏极简纸白、低装饰和专注阅读。
- `calm` 动效会降低粒子和网格存在感。
- `immersive` 动效会增强氛围层，但移动端自动收敛。

### Checked

- Theme system check 通过。
- Intro effect / Oriental visual / Mobile visual / Web visual / Coverage / Stability 均通过。
- 三轮完整复扫通过。


## v8.9.0-theme-system-foundation

### Added

- 新增 `src/themes/index.ts` 主题注册表。
- 新增 `src/styles/themes.css` 主题 token 层。
- 新增 `scripts/check-theme-system.mjs`。
- 新增 `npm run theme:check`。
- `npm run ci` 纳入主题系统检查。

### Changed

- `ThemeScript` 扩展为明暗模式、视觉主题、动效强度三层设置。
- `ThemeToggle` 显示当前明暗模式和视觉主题短名。
- `Settings` 页面升级为主题控制台。
- `tokens.css` 改为读取主题变量。
- `oriental-modern.css` 改为读取主题变量。
- 保留当前“月下数字花园”为默认主题。

### Theme foundation

- 明暗模式：system / light / dark。
- 视觉主题：moon-garden / classic-paper / tech-mist / forest-calm / minimal-paper。
- 动效强度：calm / standard / immersive。
- 运行时写入：data-theme / data-theme-mode / data-motion。
- 浏览器持久化：localStorage。
- 移动端沉浸动效自动收敛。
- 减少动态效果系统设置优先。

### Checked

- Theme system check 通过。
- Page/component coverage 通过。
- Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v8.8.0-full-page-component-coverage

### Added

- 新增 `scripts/check-page-component-coverage.mjs`。
- 新增 `npm run coverage:all`。
- `npm run ci` 纳入全页面、全布局、全组件覆盖检查。

### Checked

- 覆盖 25 个页面。
- 覆盖 2 个布局。
- 覆盖 32 个组件。
- 确认每个新增页面 / 布局 / 组件必须加入覆盖清单。
- 确认移动端大宽度风险不会出现在非桌面断点。
- 确认 BaseLayout 全局结构、东方现代氛围层、开场特效和主内容锚点仍在。
- 确认 GardenGraph 移动端宽度加固仍在。
- 三轮完整复扫通过。


## v8.7.0-page-atmosphere-unification

### Added

- 新增 `src/components/common/PageHero.astro`。
- 新增 `npm run page:atmosphere:check`。
- `npm run ci` 纳入栏目页与文章页气质一致性检查。

### Changed

- 技术文档、AI 实验室、生活随笔、项目作品集页面统一使用东方现代 PageHero。
- 不同栏目使用不同气质 tone：tech / life / project。
- 文章详情页头部升级为纸感阅读头部。
- 文章标题加入墨线式细分隔。
- 文章标签改为更温润的纸感标签样式。
- 保留移动端舒适圆角和阅读宽度。

### Checked

- Page atmosphere check 通过。
- Oriental visual / Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v8.6.1-mobile-hardening

### Fixed

- 修复 `GardenGraph` 在移动端强制 `min-w-[680px]` 的潜在横向溢出风险。
- 移动端图谱改为 `w-full`，桌面端继续保留 `md:min-w-[680px]`。
- 图谱容器移动端改为 `overflow-hidden`，桌面端保留 `md:overflow-x-auto`。

### Checked

- Mobile UX 通过。
- Mobile coverage 通过。
- Mobile visual comfort 通过。
- Web visual comfort 通过。
- Stability guard 通过。
- 三轮完整复扫通过。


## v8.6.0-oriental-modern-home

### Added

- 新增 `src/styles/oriental-modern.css`。
- 新增 `npm run visual:oriental`。
- `npm run ci` 纳入东方现代视觉气质检查。

### Changed

- 全站背景加入“自然闲适 + 古雅纸感 + 轻科技网格”的氛围层。
- 首页 Hero 升级为“月下数字花园 / 东方现代创作空间”。
- 创作台视觉升级为更温润的纸感玻璃卡片。
- 折叠模块加入书卷式展开动效。
- SectionHeader 加入东方现代标题标记与墨线分隔。
- Badge 加入更精致的纸感/雾面质感。
- 首页卡片 hover 统一为轻上浮、边缘光感增强。

### Checked

- Oriental modern visual check 通过。
- Home fold / Intro effect / Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v8.5.0-home-fold-optimization

### Added

- 新增 `src/config/home-fold.ts`，集中配置首页折叠模块。
- 新增 `src/components/home/HomeFoldSection.astro`。
- 新增 `src/components/home/HomeFoldController.astro`。
- 新增 `src/styles/home-fold.css`。
- 新增 `npm run home:fold:check`。
- `npm run ci` 纳入首页折叠体验检查。

### Changed

- 首页从长列表式布局调整为“核心首屏 + 可折叠模块”。
- 内容地图默认展开。
- 最近沉淀默认展开。
- 项目作品默认收起。
- 更多系统入口默认收起。
- 展开/收起状态写入浏览器 `localStorage`。
- `ContentMap`、`FeaturedContent`、`ProjectShowcase` 支持 `showHeader` 与 `embedded`，避免嵌套时重复标题和多余宽度。

### Checked

- Home fold check 通过。
- Mobile UX / Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v8.4.0-intro-effect

### Added

- 新增 `src/config/intro.ts`，集中配置首次进入网站特效。
- 新增 `src/components/common/IntroEffect.astro`。
- 新增 `src/styles/intro.css`。
- 新增 `npm run intro:check`。
- `npm run ci` 纳入开场特效稳定性检查。

### Features

- 首次进入网站显示“月光数字花园”开场特效。
- 支持 `session` / `once` / `always` 三种显示模式。
- 支持跳过按钮。
- 支持 `Esc` 跳过。
- 自动结束，不阻塞页面。
- 尊重 `prefers-reduced-motion: reduce`。
- 移动端适配 `100dvh` 和 safe-area。

### Checked

- Intro effect check 通过。
- Mobile UX / Mobile visual / Web visual / Stability guard 均通过。
- 三轮完整复扫通过。


## v8.3.0-configurable-site-path

### Added

- 新增 `site-path.config.json`，集中配置站点路径和项目短名。
- 新增 `src/config/project.ts`，统一生成项目详情页路径。

### Changed

- `astro.config.mjs` 默认读取 `site-path.config.json`。
- `src/config/site.ts` 默认读取 `site-path.config.json` 的 `canonicalRoot`。
- `scripts/check-seo-base.mjs` 改为读取 `site-path.config.json`。
- `scripts/check-docs-consistency.mjs` 改为读取 `site-path.config.json`。
- `scripts/check-deploy-config.mjs` 改为读取 `site-path.config.json`。
- `scripts/check-thorough.mjs` 的 manifest/base 检查改为读取 `site-path.config.json`。
- 搜索 fallback 和首页项目入口改为读取 `projectConfig.href`。

### Result

以后修改项目短名、GitHub Pages 子路径或 canonical root，只需要优先修改 `site-path.config.json`，再运行 `npm run ci`。


## v8.2.0-rename-to-blog

### Changed

- 项目包名从 `blog` 改为 `blog`。
- GitHub Pages 子路径从 `/blog` 改为 `/blog`。
- Canonical root 从 `https://guyue55.github.io/blog` 改为 `https://guyue55.github.io/blog`。
- `SITE_BASE` 从 `/blog` 改为 `/blog`。
- PWA manifest 的 `start_url`、`scope`、icon src 改为 `/blog/`。
- robots sitemap 改为 `https://guyue55.github.io/blog/sitemap-index.xml`。
- 项目 slug 从 `/projects/blog` 改为 `/projects/blog`。
- 内容文件 `src/content/projects/blog.mdx` 改名为 `src/content/projects/blog.mdx`。
- 搜索 fallback 和首页项目入口同步改为 `/projects/blog`。
- 所有检查脚本中的部署路径硬编码同步改为 `/blog`。

### Checked

- 全项目文本中已无 `blog` 残留。
- 三轮完整复扫全部通过。


## v8.1.0-docs-consistency

### Added

- 新增 `scripts/check-docs-consistency.mjs`。
- 新增命令 `npm run docs:check`。
- `npm run ci` 纳入文档一致性检查。

### Fixed

- 清理历史文档中的 `示例域名` 残留。
- 修正历史报告中可能混淆 `SITE_URL` 与 canonical root 的说明。
- 统一 GitHub Pages 部署语义：
  - `SITE_URL=https://guyue55.github.io`
  - `SITE_BASE=/blog`
  - `siteConfig.url=https://guyue55.github.io/blog`

### Checked

- 80 个 Markdown 文档一致性检查通过。
- 三轮完整复扫全部通过。


## v8.0.0-stability-guard

### Added

- 新增 `scripts/check-stability-guard.mjs`。
- 新增命令 `npm run stability:check`。
- `npm run ci` 纳入稳定性守护检查。

### Fixed

- 移除 `BaseLayout` 上的全局 `data-pagefind-body`，避免内容页和全局 main 双重 Pagefind 索引。
- 为 Header 搜索按钮、移动菜单按钮、Hero 搜索按钮、CommandPalette 关闭按钮补充 `type="button"`。
- Hero 区域 hover 位移动效改为 `motion-safe:hover`。
- 为 Pagefind excerpt 的 HTML 渲染增加来源注释。
- 修复移动端检查脚本对 button 属性顺序过于严格的问题。

### Checked

- 三轮复扫全部通过。
- Web visual / Mobile visual / Mobile coverage / Stability guard 全部通过。


## v7.9.0-web-visual-comfort

### Added

- 新增 `scripts/check-web-visual-comfort.mjs`。
- 新增命令 `npm run web:visual`。
- `npm run ci` 纳入 Web 端视觉舒适度检查。

### Changed

- `/settings` 页面桌面网格间距收敛，降低信息墙感。
- `CreationDesk` 组件圆角和阴影调整为响应式，移动端更轻，Web 端保留层次。
- `ExtraSections` 组件阴影层级降低，减少大屏卡片堆叠感。
- `CommandPalette` 搜索面板圆角和阴影调整为响应式，桌面更稳，移动端不受影响。
- 文章页桌面 TOC 宽度从 210px 提升到 230px，长目录更舒适。

### Checked

- 精确覆盖 24 个页面。
- 精确覆盖 28 个组件。
- Web visual comfort 检查通过。
- Mobile UX / Mobile coverage / Mobile visual 检查继续通过。
- 3 轮复扫全部通过。


## v7.8.0-three-round-rescan

### Added

- 新增 `scripts/check-rescan-3.mjs`。
- 新增命令 `npm run rescan:check`。
- 复扫标准从大规模 10/20 轮调整为 3 轮，减少开发等待时间，同时保持检查面完整。

### Checked

本轮按要求执行 3 轮复扫，覆盖：

- 内容 schema
- 内容关系
- SEO/base
- UI 一致性
- 移动端 UX
- 24 页面 / 12 关键组件移动端覆盖
- 移动端视觉舒适度
- 部署配置
- thorough 静态检查
- 项目审计
- 静态运行风险
- 架构与导入
- 配置与生产准备

### Result

3 轮复扫全部通过，没有发现新的错误或警告。


## v7.7.0-mobile-visual-comfort

### Added

- 新增 `scripts/check-mobile-visual-comfort.mjs`。
- 新增命令 `npm run mobile:visual`。
- `npm run ci` 纳入移动端视觉舒适度检查。

### Changed

- 首页区块移动端 padding 继续收敛。
- 首页卡片移动端圆角从大圆角收敛为更柔和的 `rounded-[1.5rem]`，桌面端保持原视觉。
- 首页大阴影改为移动端更轻、桌面端保留层次。
- 列表页卡片移动端 padding 和圆角继续收敛，提升内容浏览舒适度。
- 页脚宽度从 `max-w-7xl` 收敛为 `max-w-6xl`，移动端底部留白更自然。
- 页脚链接增加移动端触控 padding。
- 新增移动端视觉舒适度 token。

### Checked

- 移动端 UX 检查通过。
- 移动端页面/组件覆盖检查通过。
- 移动端视觉舒适度检查通过。
- 连续 20 轮移动端视觉复扫均为 0 errors / 0 warnings。


## v7.6.0-mobile-page-component-coverage

### Added

- 新增 `scripts/check-mobile-coverage.mjs`。
- 新增命令 `npm run mobile:coverage`。
- `npm run ci` 纳入逐页面、逐组件移动端覆盖检查。

### Changed

- 17 个页面的移动端水平 padding 进一步收敛为 `px-4` / `sm:px-5` / `md:px-8`。
- 栏目列表页宽度从 `max-w-7xl` 收敛到 `max-w-6xl`。
- `/settings` 页面宽度收敛到 `max-w-6xl`。
- 全站 `details > summary` 增加最小触控高度，改善折叠模块移动端体验。

### Checked

- 精确覆盖 24 个页面。
- 精确覆盖 12 个移动端关键组件。
- 连续执行 20 轮移动端覆盖复扫，结果全部为 0 errors / 0 warnings。


## v7.5.0-mobile-experience-polish

### Added

- 新增 `scripts/check-mobile-ux.mjs`。
- 新增命令 `npm run mobile:check`。
- `npm run ci` 纳入移动端体验检查。
- 新增全站 skip link，改善键盘与辅助技术访问。
- 新增移动端安全区、横向溢出、防误触、focus-visible、reduced motion 等全局体验规则。

### Changed

- 移动端顶部搜索按钮默认可见。
- 顶部按钮触控目标提升到 44px 以上。
- 移动端菜单点击链接后自动关闭。
- 搜索弹窗适配 `100dvh`、安全区和小屏高度。
- 文章详情页移动端标题、摘要、目录、标签间距继续收敛。
- 移动端目录链接触控区域增大。
- 数字花园图谱小屏默认收起，图谱最小宽度降低。
- 文章正文的代码块、表格、引用块在移动端更稳。
- 全站减少横向溢出风险。

### Checked

- 按要求执行移动端体验扫描 20 轮。
- 最终 20 轮移动端复扫全部为 0 errors / 0 warnings。


## v7.4.0-ten-pass-thorough-check

### Added

- 新增 `scripts/check-thorough.mjs`。
- 新增命令 `npm run thorough:check`。
- `npm run ci` 纳入 10 轮彻底检查。

### Checked

本轮按要求执行 10 轮反复扫描，覆盖：

- 静态绝对 href
- SSR window/document 访问
- 旧主题 key / 旧 theme-toggle
- Astro site/base/canonical root 语义
- robots sitemap
- manifest start_url / scope / icon
- RSS 全内容覆盖与 link 归一化
- GitHub Actions lockfile / npm install / npm ci / artifact
- MDX slug / title / cover 资源
- 推荐文档存在性

### Result

10 轮扫描均未发现新的高风险问题。


## v7.3.1-disable-astro-dev-toolbar

### Changed

- 默认关闭 Astro Dev Toolbar，避免本地预览页面设计时底部英文悬浮工具栏遮挡页面。
- `scripts/check-ui-consistency.mjs` 增加提醒：Dev Toolbar 未关闭时会提示其可能干扰 UI 评审。

### Notes

Astro Dev Toolbar 只存在于开发模式，不会进入生产构建。本次关闭主要是为了更准确地评审页面布局和视觉体验。


## v7.3.0-workflow-rss-hardening

### Fixed

- GitHub Pages workflow 在缺少 `package-lock.json` 时不再使用 `npm ci`，避免 Actions 直接失败。
- GitHub Pages workflow 移除无 lockfile 场景下不稳定的 npm cache。
- GitHub Pages workflow 新增 `npm run ci` 检查步骤，上传 artifact 前先跑完整检查。
- RSS item link 不再直接使用以 `/` 开头的 `entry.href`，避免带子路径 canonical root 下丢失 `/blog`。
- 更新 `DEPLOYMENT.md`，明确无 lockfile 时 workflow 使用 `npm install`，有真实 lockfile 后可改回 `npm ci`。

### Added

- `scripts/check-deploy-config.mjs` 增加 workflow lockfile/npm ci/cache 检查。
- `scripts/check-seo-base.mjs` 增加 RSS link 归一化检查。


## v7.2.0-deploy-semantics-rss-hardening

### Fixed

- 修正 `astro.config.mjs` 的 site/base 语义：
  - `site` 默认回到部署 origin：`https://guyue55.github.io`
  - `base` 继续由 `SITE_BASE` 控制子路径
  - `src/config/site.ts` 继续保存完整 canonical root：`https://guyue55.github.io/blog`
- 加强 `scripts/check-seo-base.mjs`，防止 Astro site 与 canonical root 混用。
- RSS 从只输出 docs 改为输出所有 normalized content entries。
- `public/site.webmanifest` 的 icon src 补充 `/blog` base path。
- 更新 `DEPLOY_BASE_POLICY.md`，明确 Astro site / Astro base / canonical root 三者边界。

### Notes

本轮修复的是部署后 sitemap / RSS / manifest 最容易出现语义错位的问题。


## v7.1.0-seo-relations-hardening

### Fixed

- 修复 `public/robots.txt` 中残留的 `https://guyue55.github.io/blog/sitemap-index.xml`。
- 修复 `public/site.webmanifest` 的 `start_url` / `scope`，适配 GitHub Pages `/blog/` 子路径。
- 统一 `astro.config.mjs` 默认 `site` 与 `src/config/site.ts` 的公开 canonical 根地址。
- 更新 `DEPLOY_BASE_POLICY.md` 的 GitHub Pages 环境变量建议。

### Added

- 新增 `scripts/check-content-relations.mjs`，检查 `relatedProjects` / `relatedArticles` / `evolvedTo` 是否引用真实内容。
- 新增 `scripts/check-seo-base.mjs`，检查 robots、manifest、SEO base 和 astro config 的一致性。
- 新增命令：
  - `npm run relations:check`
  - `npm run seo:check`
- `npm run ci` 纳入关系检查和 SEO/base 检查。


## v7.0.0-thorough-polish

### Added

- 新增 `scripts/check-ui-consistency.mjs`。
- 新增命令 `npm run ui:check`。
- `npm run ci` 纳入 UI/一致性检查。
- 新增 `DEPLOY_BASE_POLICY.md`，明确本地开发与 GitHub Pages 生产部署的 base 策略。

### Fixed

- 修复 `ListingExplorer` 中可能触发 React hooks 依赖告警的 effect。
- 合并 `src/styles/prose.css` 中多次覆盖的正文样式定义，降低后续维护风险。

### Checked

- 静态绝对 href。
- 疑似未 base-aware 动态 href。
- SSR 中直接访问 window/document。
- 旧主题 key / 旧 theme-toggle 残留。
- 动态 Astro 页面 getStaticPaths。
- 必要页面覆盖。
- MDX cover 资源存在性。
- SEO absoluteUrl 是否可能丢失 GitHub Pages base path。


## v6.9.0-page-layout-refinement

### Fixed

- 修复 canonical / OG URL 在 GitHub Pages 子路径场景下丢失 `/blog` 的问题。
- `absoluteUrl()` 现在把 `src/config/site.ts` 的 `url` 作为完整公开根地址处理，避免 `new URL('/path', root)` 重置 path。
- `astro.config.mjs` 保持本地开发友好的默认 `SITE_BASE=/`，GitHub Pages 仍通过 Actions 环境变量传入 `/blog`。

### Changed

- 栏目列表页改为更轻的纵向列表，减少双列大卡片带来的视觉噪音。
- 归档仪表盘降噪，辅助索引改为折叠。
- 数字花园统计模块降噪，年份/状态分布改为折叠。
- 数字花园图谱高度降低。
- 标签页改为更清晰的轻量列表。
- 状态页改为轻量纵向列表。
- Now / Uses / Timeline 页面减小卡片重量与默认展开内容。


## v6.8.0-article-reading-redesign

### Changed

- 重构文章详情页布局，改为更克制的专注阅读结构。
- 默认 fallback 封面不再占据文章首屏，只有显式 cover 才显示小型封面缩略区。
- 正文区域收敛为 `72ch`，整体容器从大卡片式改为轻量边界式。
- TOC 从大卡片改为轻量阅读辅助卡。
- 上一篇/下一篇、相关内容、反链模块统一收窄并降低视觉重量。
- 移动端目录样式减轻。
- 新增文章阅读设计报告。


## v6.7.2-content-schema-fix

### Fixed

- 修复 `src/content/ideas/documentation-compound-interest.mdx` 的非法 `status: evergreen`。
- `ideas` 集合的合法状态为 `seed | sprout | growing | grown | archived`，已改为 `status: grown`。
- 增强 `scripts/check-content.mjs`，新增 content schema 枚举校验，避免 Astro dev 阶段才暴露非法 enum。


## v6.7.1-github-account-update

### Fixed

- GitHub 账号统一改为 `guyue55`。
- GitHub Profile 链接统一为 `https://github.com/guyue55`。
- GitHub Pages 地址统一为 `https://guyue55.github.io/blog`。

### Notes

邮箱仍保留为 `a1724246050@gmail.com`。


## v6.7.0-launch-cleanup

### Fixed

- 替换 `src/config/site.ts` 中的 `https://guyue55.github.io/blog`。
- 填写并启用 GitHub 社交链接。
- 首发内容从 9 条补充到 17 条，消除内容数量不足警告。
- 新增 `CONTENT_SEED_REPORT.md`。
- 新增 `LOCKFILE_LOCAL_GENERATION.md`，明确 lockfile 必须本地真实生成。

### Notes

当前环境无法可靠完成 `npm install --package-lock-only`，因此未伪造 `package-lock.json`。


## v6.6.0-code-unification

### Fixed

- 运行配置入口统一到 `src/config/*`，页面和组件不再从 `src/data/*` 读取运行配置。
- `src/data/*` 保留为兼容 re-export 层。
- 业务逻辑导入统一到 `src/lib/*`，页面和组件不再直接导入 `src/utils/*`。
- 新增 `src/lib/content/taxonomy.ts`、`src/lib/content/frontmatter.ts`、`src/lib/content/sort.ts`、`src/lib/date/format.ts`。
- 6 个栏目列表页统一使用 `toListingExplorerItem()`。
- 6 个栏目详情页统一使用 frontmatter helper，移除重复 `entry.data as any`。
- 详情页 `collection` 统一传内部 collection key，保证封面 fallback、中文 label 和关系计算一致。
- 移除核心代码中的 `any`。
- 补齐 `Map` 泛型。
- 归档、详情和仪表盘展示统一使用中文 collection label。
- 重新扫描确认：
  - data imports: 0
  - utils imports: 0
  - any: 0
  - untyped Map: 0
  - static href: 0
  - dynamic href suspect: 0


## v6.5.0-production-readiness

### Added

- 新增生产上线检查脚本 `scripts/check-production-readiness.mjs`。
- 新增命令 `npm run prod:check`。
- `npm run ci` 纳入生产上线检查。
- 新增上线配置模板 `LAUNCH_CONFIG_TEMPLATE.md`。
- 新增首发内容计划 `FIRST_CONTENT_PLAN.md`。

### Notes

此版本重点不是继续增加 UI 功能，而是固化上线前检查和真实内容准备流程。


## v6.4.0-deep-cleanup

### Fixed

- 删除确认未使用的遗留组件：
  - `src/components/common/FilterBar.astro`
  - `src/components/common/BaseLink.astro`
  - `src/components/cards/ListingCard.astro`
- 移除未使用的 `withBase` 导入。
- 标注 `src/data/site.ts` 为兼容适配层，明确 `src/config/site.ts` 是配置源。
- 重新执行深度扫描，确认旧主题 key、旧主题按钮、非 base-aware 站内链接、无用组件等问题已清理。

### Notes

仅剩上线前配置提醒：`src/config/site.ts` 需要替换真实域名。


## v6.3.0-page-comfort

### Fixed

- 修复 SiteHeader 旧版主题脚本与新主题系统并存的问题。
- 全站更多动态链接统一使用 `withBase()`。

### Changed

- About 页面增强为更自然完整的个人介绍。
- Now 页面改为可折叠状态卡片。
- Uses 页面改为可折叠工具分组。
- Timeline 页面按年份分组并可折叠。
- Garden 页灵感演化和项目关联可折叠。
- Settings 页配置地图与社交入口可折叠。
- 首页组件链接和区块密度优化。


## v6.2.0-reading-comfort

### Added

- 移动端折叠式文章目录 `MobileTableOfContents`。
- 阅读舒适度报告 `READING_COMFORT_REPORT.md`。

### Changed

- 相关内容和反链默认折叠，降低详情页信息噪音。
- 正文排版优化：72ch 行宽、段距、标题节奏、引用块、代码块。
- 文章封面高度收敛。
- 数字花园图谱小屏默认收起，并降低移动端高度。
- 归档页年份区块支持折叠。
- 列表页筛选区小屏无筛选条件时自动收起。


## v6.1.0-ux-polish

### Fixed

- 修复残留静态绝对站内链接，增强 GitHub Pages 子路径兼容。
- README 整理为单一 H1。

### Added

- 栏目筛选 URL query 同步。
- 栏目筛选排序：最新 / 最早 / 标题。
- `ListingExplorer` 使用 `useDeferredValue` 提升输入体验。
- 主题 system 模式监听系统深浅色变化。
- 阅读进度条。
- TOC 当前标题高亮。
- 代码块复制按钮。
- 数字花园图谱栏目筛选与节点关系高亮。
- 依赖锁定策略文档 `DEPENDENCY_POLICY.md`。
- UX 优化报告 `UX_OPTIMIZATION_REPORT.md`。


## v6.0.0-stable

### Added

- 新增稳定版说明 `VERSION.md`
- 新增上线清单 `LAUNCH_CHECKLIST.md`
- 新增维护手册 `MAINTENANCE.md`
- 新增目录审计脚本 `scripts/audit-project.mjs`
- 新增项目总览文档 `PROJECT_OVERVIEW.md`

### Changed

- 将 v5.x 的工程化改造沉淀为正式稳定版文档
- 强化 README 的稳定版入口说明
- `npm run ci` 作为正式发布前主检查入口

### Notes

v6.0 不以新增页面功能为主，而是完成正式交付整理。

---

## v5.9

- 新增主题配置 `src/config/theme.ts`
- 新增社交链接配置 `src/config/social.ts`
- 新增配置地图 `/settings`
- 新增配置检查 `npm run config:check`

## v5.8

- 增强 `/archive`
- 新增 `/tags`
- 新增 `/status`
- 标签详情页和状态详情页接入即时筛选
- 新增全站内容统计仪表盘

## v5.7

- 新增内容脚手架 CLI
- 新增内容质量检查
- 新增内容创建工作流文档

## v5.6

- 新增图片与封面系统
- 新增统一封面 fallback
- 新增 OG 图片规范

## v5.5

- 新增数字花园 SVG 图谱
- 新增内容统计面板
- 重构 `/garden`

## v5.4

- 栏目页新增即时筛选
- 支持关键词、标签、状态、年份筛选

## v5.3

- 新增 base-aware 路径处理
- 新增 TOC
- 新增上一篇 / 下一篇
- 新增官方检查链路配置

## v5.2

- 修复 GitHub Pages `base` 部署风险
- 新增部署配置检查

## v5.1

- 修复导入导出问题
- 新增 import 检查

## v5.0

- 模块化 / 插件化架构整理
- 新增 `config` / `lib` / `plugins` / `types`
- 新增架构文档和架构检查
