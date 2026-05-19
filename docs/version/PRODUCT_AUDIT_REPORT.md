# 古月居 v6.0 多维审查报告

## 项目规模

- 文件总数：164
- src 文件数：100
- 组件文件数：27
- 页面文件数：25
- 配置文件数：9
- lib 逻辑文件数：13
- 内容 MDX 数：9
- React islands：2

## 内置检查结果

### `node scripts/audit-project.mjs`
- exit code: `0`
```txt
Project audit passed.
```
### `node scripts/scan-project.mjs`
- exit code: `0`
```txt
Static scan passed: no known high-risk runtime/template issues found.
```
### `node scripts/validate-project.mjs`
- exit code: `0`
```txt
Validation passed: static project checks found no known high-risk issues.
```
### `node scripts/check-architecture.mjs`
- exit code: `0`
```txt
Architecture check passed.
```
### `node scripts/check-imports.mjs`
- exit code: `0`
```txt
Import check passed.
```
### `node scripts/check-deploy-config.mjs`
- exit code: `0`
```txt
Deploy config check passed.
```
### `node scripts/check-config.mjs`
- exit code: `0`
```txt
Config check passed.
```
```txt
Config warnings:
 - src/config/site.ts now uses PUBLIC_SITE_ROOT || pathConfig.canonicalRoot, and no longer hardcodes a placeholder site URL.
 - GitHub social link is empty and disabled. This is okay, but remember to fill it when needed.
```
### `node scripts/check-content.mjs`
- exit code: `0`
```txt
Content check passed. Checked 9 files.
```

## 额外静态审查发现

- 发现 11 个 Astro 静态绝对 href，GitHub Pages 子路径部署可能需确认 withBase 覆盖。示例：[('src/components/common/SiteFooter.astro', '/docs'), ('src/components/common/SiteFooter.astro', '/projects'), ('src/components/common/SiteFooter.astro', '/ai-lab'), ('src/components/common/SiteFooter.astro', '/garden'), ('src/components/common/SiteFooter.astro', '/archive')]
- ListingExplorer 未同步 URL query；刷新/分享筛选状态会丢失。
- ListingExplorer 搜索未做 debounce/useDeferredValue；当前内容量少无问题，未来内容多时可优化。
- 主题 system 模式没有监听系统主题变化；用户切换系统深浅色后需刷新页面才同步。
- 数字花园图谱目前是静态展示，缺少节点 hover 高亮相邻边/筛选/缩放，信息密度增大后可读性会下降。
- README 中有 2 个一级标题，建议稳定版整理为单一 H1，避免文档观感不统一。
- 依赖版本仍使用 ^ 范围：19 个。正式生产可提交 package-lock 或锁定关键依赖，降低未来安装漂移。
- 当前样例内容数量为 9，作为模板项目足够；作为正式博客上线会显得内容偏少，建议首发至少 12-20 篇/条。

## 大文件/复杂文件 Top 15

- `src/components/listing/ListingExplorer.tsx`：196 行
- `src/components/search/CommandPalette.tsx`：192 行
- `src/lib/garden/graph.ts`：120 行
- `src/components/garden/GardenGraph.astro`：115 行
- `src/content.config.ts`：113 行
- `src/lib/relations/index.ts`：109 行
- `src/components/archive/ContentDashboard.astro`：93 行
- `src/components/home/ExtraSections.astro`：88 行
- `src/lib/content/dashboard.ts`：83 行
- `src/pages/garden.astro`：74 行
- `src/config/content.ts`：73 行
- `src/layouts/ContentLayout.astro`：65 行
- `src/pages/settings.astro`：65 行
- `src/pages/docs/[...slug].astro`：57 行
- `src/pages/projects/[...slug].astro`：57 行

## Hydration 使用位置

- `src/pages/index.astro`
- `src/pages/docs/index.astro`
- `src/pages/projects/index.astro`
- `src/pages/ai-lab/index.astro`
- `src/pages/reviews/index.astro`
- `src/pages/life/index.astro`
- `src/pages/ideas/index.astro`
- `src/pages/tags/[tag].astro`
- `src/pages/status/[status].astro`