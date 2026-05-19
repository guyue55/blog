# 命令使用手册

本文件整理当前项目 `package.json` 中的全部 npm scripts，便于后续开发、检查、部署和主题维护。

当前脚本数量：53

## 最常用命令

| 命令 | 用途 | 建议场景 |
| --- | --- | --- |
| `npm run dev` | 启动本地开发服务 | 日常开发 |
| `npm run build` | 构建 Astro 并生成 Pagefind 搜索索引 | 发布前 |
| `npm run preview` | 本地预览构建产物 | 发布前人工验收 |
| `npm run ci` | 执行完整检查链和构建 | 提交 / 部署前 |
| `npm run deps:install` | 自动选择 npm ci / npm install | 本地安装 / CI/CD |
| `npm run surface:adaptation:check` | 全页面 / 组件 / 主题适配审查 | 大改后 |
| `npm run repo:standards:check` | `node scripts/check-repo-standards.mjs` | GitHub 标准项目文件检查。 |
| `npm run ci:cd:check` | `node scripts/check-ci-cd.mjs` | CI/CD workflow 与文档检查。 |
| `npm run deps:strategy:check` | `node scripts/check-deps-install-strategy.mjs` | 依赖安装策略检查。 |
| `npm run theme:workflow` | 主题同步、生成、检查、漂移和质量诊断 | 主题变更后 |
| `npm run docs:commands:check` | 检查本文件是否覆盖所有 npm scripts | 修改命令后 |

## 开发与构建

| 命令 | 实际脚本 | 说明 |
| --- | --- | --- |
| `npm run dev` | `astro dev` | 启动 Astro 开发服务。 |
| `npm run start` | `astro dev` | `dev` 的别名。 |
| `npm run build` | `astro build && pagefind --site dist` | 构建站点并生成 Pagefind 搜索索引。 |
| `npm run build:astro` | `astro build` | 仅执行 Astro 构建。 |
| `npm run preview` | `astro preview` | 预览构建后的站点。 |
| `npm run astro` | `astro` | 直接调用 Astro CLI。 |
| `npm run search:index` | `pagefind --site dist` | 为 `dist` 生成 Pagefind 搜索索引。 |

## 一键总检查

| 命令 | 实际脚本 | 说明 |
| --- | --- | --- |
| `npm run ci` | `npm run audit && npm run scan && npm run validate && npm run arch && npm run imports && npm run deploy:check && npm run seo:check && npm run config:check && npm run content:check && npm run relations:check && npm run prod:check && npm run ui:check && npm run mobile:check && npm run mobile:coverage && npm run mobile:visual && npm run web:visual && npm run stability:check && npm run intro:check && npm run home:fold:check && npm run visual:oriental && npm run page:atmosphere:check && npm run coverage:all && npm run theme:workflow && npm run surface:adaptation:check && npm run docs:check && npm run thorough:check && npm run typecheck && npm run lint && npm run format:check && npm run build` | 当前最完整的检查链。包括审计、扫描、内容、SEO、移动端、Web、主题、全表面适配、文档、类型、格式和构建。 |

## 项目结构与基础质量

| 命令 | 实际脚本 | 说明 |
| --- | --- | --- |
| `npm run audit` | `node scripts/audit-project.mjs` | 项目审计。 |
| `npm run scan` | `node scripts/scan-project.mjs` | 项目扫描。 |
| `npm run validate` | `node scripts/validate-project.mjs` | 项目结构与配置验证。 |
| `npm run arch` | `node scripts/check-architecture.mjs` | 架构检查。 |
| `npm run imports` | `node scripts/check-imports.mjs` | import / export 一致性检查。 |
| `npm run config:check` | `node scripts/check-config.mjs` | 配置检查。 |
| `npm run prod:check` | `node scripts/check-production-readiness.mjs` | 生产就绪检查。当前会提示缺少 `package-lock.json`，本地执行 `npm install` 后提交即可。 |
| `npm run stability:check` | `node scripts/check-stability-guard.mjs` | 稳定性守护检查。 |
| `npm run thorough:check` | `node scripts/check-thorough.mjs` | 历史彻查脚本。 |
| `npm run rescan:check` | `node scripts/check-rescan-3.mjs` | 三轮复扫相关检查。 |
| `npm run surface:adaptation:check` | `node scripts/check-full-surface-adaptation.mjs` | v9.8 新增，全页面 / 布局 / 组件 / 主题适配审查。 |
| `npm run repo:standards:check` | `node scripts/check-repo-standards.mjs` | GitHub 标准项目文件检查。 |
| `npm run ci:cd:check` | `node scripts/check-ci-cd.mjs` | CI/CD workflow 与文档检查。 |
| `npm run deps:strategy:check` | `node scripts/check-deps-install-strategy.mjs` | 依赖安装策略检查。 |

## 内容与关系检查

| 命令 | 实际脚本 | 说明 |
| --- | --- | --- |
| `npm run new` | `node scripts/new-content.mjs` | 新建内容脚手架。 |
| `npm run content:check` | `node scripts/check-content.mjs` | 内容集合检查。 |
| `npm run relations:check` | `node scripts/check-content-relations.mjs` | 内容关系检查。 |
| `npm run seo:check` | `node scripts/check-seo-base.mjs` | SEO / base path / canonical 检查。 |
| `npm run deploy:check` | `node scripts/check-deploy-config.mjs` | 部署配置检查。 |

## UI、页面、Web 与移动端体验

| 命令 | 实际脚本 | 说明 |
| --- | --- | --- |
| `npm run ui:check` | `node scripts/check-ui-consistency.mjs` | UI 一致性检查。 |
| `npm run mobile:check` | `node scripts/check-mobile-ux.mjs` | 移动端 UX 检查。 |
| `npm run mobile:coverage` | `node scripts/check-mobile-coverage.mjs` | 移动端覆盖检查。 |
| `npm run mobile:visual` | `node scripts/check-mobile-visual-comfort.mjs` | 移动端视觉舒适度检查。 |
| `npm run real:browser:check` | `node scripts/check-real-browser-ux.mjs` | 真实浏览器体验回归检查，覆盖版心、导航 active、筛选状态和无封面列表宽度。 |
| `npm run web:visual` | `node scripts/check-web-visual-comfort.mjs` | Web 端视觉舒适度检查。 |
| `npm run intro:check` | `node scripts/check-intro-effect.mjs` | 首次进入网站特效检查。 |
| `npm run home:fold:check` | `node scripts/check-home-fold.mjs` | 首页折叠模块检查。 |
| `npm run visual:oriental` | `node scripts/check-oriental-modern-visual.mjs` | 东方现代视觉系统检查。 |
| `npm run page:atmosphere:check` | `node scripts/check-page-atmosphere.mjs` | 页面气质统一检查。 |
| `npm run coverage:all` | `node scripts/check-page-component-coverage.mjs` | 页面 / 布局 / 组件覆盖清单检查。 |

## 主题系统

| 命令 | 实际脚本 | 说明 |
| --- | --- | --- |
| `npm run theme:create -- your-theme` | `node scripts/create-theme-pack.mjs` | 从模板创建主题包。 |
| `npm run theme:sync` | `node scripts/sync-theme-registry.mjs` | 扫描主题包并同步 `src/themes/index.ts`。 |
| `npm run theme:generate` | `node scripts/generate-theme-css.mjs` | 根据主题包生成 `src/styles/themes.generated.css`。 |
| `npm run theme:check` | `node scripts/check-theme-system.mjs` | 检查主题系统结构、运行时、Settings 和主题文件。 |
| `npm run theme:drift:check` | `node scripts/check-theme-drift.mjs` | 检查注册表和生成 CSS 是否落后于主题包。 |
| `npm run theme:quality:check` | `node scripts/check-theme-quality.mjs` | 检查主题 token、selector、预览组件和 Settings 接入。 |
| `npm run theme:workflow` | `node scripts/theme-workflow.mjs` | 一键执行主题同步、生成、系统检查、漂移检查和质量检查。 |

主题新增推荐流程：

```bash
npm run theme:create -- bamboo-night
# 编辑 src/themes/packs/bamboo-night.ts
npm run theme:sync
npm run theme:generate
npm run theme:check
npm run theme:quality:check
npm run theme:workflow
```

## 文档、格式、类型与代码规范

| 命令 | 实际脚本 | 说明 |
| --- | --- | --- |
| `npm run docs:check` | `node scripts/check-docs-consistency.mjs` | 文档一致性检查。 |
| `npm run docs:commands:check` | `node scripts/check-command-reference.mjs` | 检查本命令手册是否覆盖所有 npm scripts。 |
| `npm run typecheck` | `astro check` | Astro 类型检查。 |
| `npm run lint` | `eslint .` | ESLint 检查。 |
| `npm run format` | `prettier --write .` | Prettier 格式化。 |
| `npm run format:check` | `prettier --check .` | Prettier 格式检查。 |

## 推荐使用顺序

### 日常写文章

```bash
npm run new
npm run content:check
npm run relations:check
npm run dev
```

### 修改页面或组件

```bash
npm run surface:adaptation:check
npm run mobile:visual
npm run web:visual
npm run coverage:all
npm run dev
```

### 修改主题

```bash
npm run theme:workflow
npm run surface:adaptation:check
npm run mobile:visual
npm run web:visual
```

### 发布前

```bash
npm run ci
```

## 当前已知事项

`npm run prod:check` 当前会提示：

```txt
package-lock.json is missing
```

这是因为当前交付包没有真实执行本地 `npm install` 生成锁文件。你在本地执行：

```bash
npm install
```

然后提交生成的 `package-lock.json` 即可。


## CI/CD 当前策略

当前尚未提交 `package-lock.json`，因此 workflow 使用：

```txt
npm install
不启用 npm cache
```

提交 `package-lock.json` 后，可切换为：

```txt
npm ci
cache: npm
```

CI/CD 检查：

```bash
npm run ci:cd:check
```


## 依赖安装策略命令

```bash
npm run deps:install
```

该命令会自动判断：

```txt
存在 package-lock.json -> npm ci
不存在 package-lock.json -> npm install
```

检查依赖安装策略：

```bash
npm run deps:strategy:check
```


## 阅读体验修改推荐检查

修改首页、栏目页、About 页面或文章详情页阅读节奏后，推荐执行：

```bash
npm run surface:adaptation:check
npm run mobile:visual
npm run web:visual
npm run page:atmosphere:check
npm run coverage:all
npm run docs:check
```

本节不新增 npm scripts，只说明已有命令的推荐使用顺序。


## 真实浏览器体验检查

```bash
npm run real:browser:check
```

覆盖：顶部导航 active 状态、列表筛选状态同步、无封面列表卡片宽度、Web 端版心、文章阅读节奏、主题切换状态和移动端安全宽度。


## 多维真实视角检查

```bash
npm run real:perspective:check
```

该命令从普通访客、桌面用户、手机用户、内容读者、导航使用者、主题使用者、维护者和上线者等角度做静态体验审查。
