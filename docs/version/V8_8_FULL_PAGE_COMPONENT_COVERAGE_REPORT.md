# v8.8 Web / 移动端全页面与全组件覆盖确认报告

## 目标

继续完善项目，并确认 Web 与移动端的每个页面和组件都被纳入检查范围，避免新增页面、布局或组件后遗漏响应式、视觉、稳定性检查。

## 覆盖清单

```txt
页面：25
布局：2
组件：32
```

## 页面

```txt
src/pages/about.astro
src/pages/ai-lab/[...slug].astro
src/pages/ai-lab/index.astro
src/pages/archive.astro
src/pages/docs/[...slug].astro
src/pages/docs/index.astro
src/pages/garden.astro
src/pages/ideas/[...slug].astro
src/pages/ideas/index.astro
src/pages/index.astro
src/pages/life/[...slug].astro
src/pages/life/index.astro
src/pages/now.astro
src/pages/projects/[...slug].astro
src/pages/projects/index.astro
src/pages/reviews/[...slug].astro
src/pages/reviews/index.astro
src/pages/rss.xml.ts
src/pages/settings.astro
src/pages/status/[status].astro
src/pages/status/index.astro
src/pages/tags/[tag].astro
src/pages/tags/index.astro
src/pages/timeline.astro
src/pages/uses.astro
```

## 布局

```txt
src/layouts/BaseLayout.astro
src/layouts/ContentLayout.astro
```

## 组件

```txt
src/components/archive/ContentDashboard.astro
src/components/common/Badge.astro
src/components/common/CoverImage.astro
src/components/common/IntroEffect.astro
src/components/common/PageHero.astro
src/components/common/ResponsiveImage.astro
src/components/common/SectionHeader.astro
src/components/common/Seo.astro
src/components/common/SiteFooter.astro
src/components/common/SiteHeader.astro
src/components/common/ThemeScript.astro
src/components/common/ThemeToggle.astro
src/components/content/AdjacentContent.astro
src/components/content/Backlinks.astro
src/components/content/CodeCopyScript.astro
src/components/content/MobileTableOfContents.astro
src/components/content/ReadingProgress.astro
src/components/content/RelatedContent.astro
src/components/content/TableOfContents.astro
src/components/content/TocHighlighter.astro
src/components/garden/ContentStatsPanel.astro
src/components/garden/GardenGraph.astro
src/components/home/ContentMap.astro
src/components/home/CreationDesk.astro
src/components/home/ExtraSections.astro
src/components/home/FeaturedContent.astro
src/components/home/HeroSection.astro
src/components/home/HomeFoldController.astro
src/components/home/HomeFoldSection.astro
src/components/home/ProjectShowcase.astro
src/components/listing/ListingExplorer.tsx
src/components/search/CommandPalette.tsx
```

## 新增检查

```bash
npm run coverage:all
```

对应脚本：

```txt
scripts/check-page-component-coverage.mjs
```

## 检查内容

```txt
1. 所有页面必须在覆盖清单中
2. 所有布局必须在覆盖清单中
3. 所有组件必须在覆盖清单中
4. 新增页面 / 布局 / 组件未登记则失败
5. 页面必须接入 BaseLayout 或 ContentLayout
6. 移动端 padding / 圆角风险扫描
7. 非桌面断点大 min-width 风险扫描
8. button type 显式性扫描
9. BaseLayout 全局结构检查
10. global.css 横向溢出防护检查
11. GardenGraph 移动端宽度加固检查
```

## Web / 移动端检查组合

```txt
check-mobile-ux
check-mobile-coverage
check-mobile-visual-comfort
check-web-visual-comfort
check-page-component-coverage
check-stability-guard
```

## 残留扫描

```txt
旧项目子路径残留：0
运行配置或文档示例域名残留：0
```

## 三轮复扫

## 第 1 轮复扫
- 失败数：0
- warning 数：1
  - `node scripts/check-production-readiness.mjs`：Production readiness warnings:

## 第 2 轮复扫
- 失败数：0
- warning 数：1
  - `node scripts/check-production-readiness.mjs`：Production readiness warnings:

## 第 3 轮复扫
- 失败数：0
- warning 数：1
  - `node scripts/check-production-readiness.mjs`：Production readiness warnings:


## 结论

v8.8 已把 Web / 移动端的每个页面、布局和组件纳入覆盖确认，并通过三轮复扫。
