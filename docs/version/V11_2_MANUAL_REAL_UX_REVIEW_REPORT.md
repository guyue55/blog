# v11.2 人工真实体验逐页逐组件审查报告

## 审查方式

本轮不把脚本检查作为结论，而是从真实用户使用路径逐项看源码结构、页面组合和交互状态，并针对发现的问题做修复。

审查维度：

```txt
普通访客：进入首页、识别主题、寻找内容
桌面用户：版心、空间利用、导航可见性
手机用户：顶部栏是否拥挤、菜单是否可触控、页面是否横向溢出
内容读者：文章头图、目录、正文宽度、标签、相关阅读
导航使用者：顶部导航 active 是否跟随当前 URL
标签 / 状态页用户：列表卡片是否有视觉信息，筛选状态是否清楚
主题用户：主题切换状态是否可见
维护者：文档、命令、CI/CD 是否仍一致
```

## 人工审查覆盖

页面：25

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

布局：2

```txt
src/layouts/BaseLayout.astro
src/layouts/ContentLayout.astro
```

组件：35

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
src/components/common/VisualStoryPanel.astro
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
src/components/home/AtmosphereGallery.astro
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
src/components/settings/ThemePreviewCard.astro
```

主题文件：8

```txt
src/themes/index.ts
src/themes/packs/classic-paper.ts
src/themes/packs/forest-calm.ts
src/themes/packs/minimal-paper.ts
src/themes/packs/moon-garden.ts
src/themes/packs/tech-mist.ts
src/themes/schema.ts
src/themes/templates/theme-pack.template.ts
```

## 本轮人工发现并修复的问题

### 1. 小屏顶部栏存在潜在拥挤

现象：移动端顶部包含 Logo、站点名、副标题、搜索、主题、菜单按钮。320px 宽度下，副标题和按钮组合存在挤压风险。

修复：

```txt
移动端隐藏副标题
Logo 固定 shrink-0
站点名 truncate
右侧按钮缩为 40px，sm 以上恢复 44px
右侧按钮组 shrink-0
```

影响文件：

```txt
src/components/common/SiteHeader.astro
src/components/common/ThemeToggle.astro
```

### 2. 桌面导航没有覆盖 About / Garden / Archive 等真实路径

现象：之前桌面顶部只展示主导航，About / Garden / Archive 不在桌面导航中。用户进入这些页面时，顶部没有足够明确的 active 状态。

修复：

```txt
桌面导航改为 main + secondary + archive
桌面导航从 lg 改为 xl 展示，避免 1024 宽度拥挤
移动端菜单展示完整 navigationConfig
/tags 和 /status 归入 /archive 的 active 语义
```

影响文件：

```txt
src/components/common/SiteHeader.astro
```

### 3. Tag / Status 聚合页列表缺少封面，视觉弱于普通栏目页

现象：普通栏目页 ListingExplorer 有封面图，但 tag/status 动态聚合页的列表项没有 cover，导致页面视觉弱、卡片显得更干。

修复：

```txt
/tag/[tag] 列表项按 collection 注入默认 cover
/status/[status] 列表项按 collection 注入默认 cover
```

影响文件：

```txt
src/pages/tags/[tag].astro
src/pages/status/[status].astro
```

### 4. Timeline 页面桌面端版心过窄

现象：Timeline 页面仍是 max-w-4xl，在桌面端看起来像内容缩在中间，两边空旷。

修复：

```txt
Timeline 改为 max-w-7xl
桌面端增加侧边年份导航 / 说明面板
年份内容区保留阅读节奏
```

影响文件：

```txt
src/pages/timeline.astro
```

### 5. viewport 可更标准

现象：viewport 只有 width=device-width。

修复：

```txt
width=device-width, initial-scale=1
```

影响文件：

```txt
src/layouts/BaseLayout.astro
```

## 按页面类型的人工结论

### 首页

已具备 Hero、搜索入口、图文氛围、内容地图、精选内容、项目展示和生活入口。桌面端空间利用较充分，移动端以单列为主，没有明显强制宽度风险。

### About

已具备主流 About 页需要的个人定位、Quick Facts、原则、入口导航、Timeline 和 FAQ。内容较完整，适合作为个人站身份页面。

### 栏目页

Docs / Projects / AI Lab / Reviews / Life / Ideas 均有 PageHero + VisualStoryPanel + ListingExplorer，图文节奏基本一致。

### Tag / Status

本轮补齐默认封面后，聚合页不再是纯文字列表，视觉上与普通栏目页更接近。

### Archive / Garden / Timeline / Now / Uses / Settings

这些页面已使用较宽版心。Timeline 本轮从窄版心改成左右结构；Settings 保持略窄是合理的，因为它是表单/控制台型页面。

### 文章详情页

文章页保持 max-w-5xl / 72ch 的阅读宽度是有意设计，不能像列表页一样铺满屏幕。头图、阅读导语、目录、正文纸感背景、相关内容区域保持完整。

### 顶部导航

本轮修复了桌面导航覆盖不足与移动端拥挤风险。active 状态基于当前 URL，不再硬编码第一个导航项。

### 移动端

人工重点看了 Header、移动菜单、ListingExplorer、文章目录、图谱、搜索弹窗。主要风险点是顶部栏拥挤，本轮已修复。

## 仍建议真实浏览器人工确认

虽然本轮已做人工源码审查和针对性修复，但仍建议在真实浏览器里打开以下页面确认视觉观感：

```txt
/
/about
/docs
/projects
/ai-lab
/reviews
/life
/ideas
/tags
/status
/timeline
/archive
/garden
/now
/uses
/settings
任意一篇文章详情页
```

重点看：

```txt
顶部导航 active 状态
移动端顶部是否拥挤
桌面端是否仍有页面过窄
Tag / Status 页面卡片是否有封面
Timeline 页面左右结构是否舒适
文章详情页正文宽度是否适合阅读
```
