# v6.3 逐页面布局与设计优化报告

## 本轮目标

不只优化文章详情页，而是逐页检查首页、栏目页、功能页、索引页和设置页，让每个页面都符合“自然舒适、克制、有探索感、移动端不压迫”的主题。

## 已完成

- 修复 SiteHeader 旧主题脚本，统一使用新的 ThemeToggle / ThemeScript。
- SiteHeader 导航统一使用 `withBase()`。
- 首页 ContentMap / FeaturedContent / ProjectShowcase / ExtraSections 链接统一 base-aware。
- 搜索结果链接统一 `withBase()`。
- ListingCard / FilterBar / AdjacentContent 统一 `withBase()`。
- About 页面增强为更完整但克制的个人介绍。
- Now 页面改为可折叠卡片。
- Uses 页面改为可折叠工具分组。
- Timeline 页面按年份分组并可折叠。
- Garden 页的灵感演化和项目关联改为可折叠。
- Settings 页的社交入口和配置地图改为可折叠。

## 逐页状态

| 路由 | 文件 | 行数 | 页面特征 |
|---|---|---:|---|
| `/about` | `src/pages/about.astro` | 36 | 统一标题区, 响应式网格, SEO 布局 |
| `/ai-lab/[...slug]` | `src/pages/ai-lab/[...slug].astro` | 57 | 基础页面 |
| `/ai-lab` | `src/pages/ai-lab/index.astro` | 30 | 统一标题区, 即时筛选, SEO 布局 |
| `/archive` | `src/pages/archive.astro` | 67 | 统一标题区, 可收纳, 响应式网格, base 路径, SEO 布局 |
| `/docs/[...slug]` | `src/pages/docs/[...slug].astro` | 57 | 基础页面 |
| `/docs` | `src/pages/docs/index.astro` | 30 | 统一标题区, 即时筛选, SEO 布局 |
| `/garden` | `src/pages/garden.astro` | 87 | 统一标题区, 可收纳, 响应式网格, base 路径, SEO 布局 |
| `/ideas/[...slug]` | `src/pages/ideas/[...slug].astro` | 57 | 基础页面 |
| `/ideas` | `src/pages/ideas/index.astro` | 30 | 统一标题区, 即时筛选, SEO 布局 |
| `/` | `src/pages/index.astro` | 20 | SEO 布局 |
| `/life/[...slug]` | `src/pages/life/[...slug].astro` | 57 | 基础页面 |
| `/life` | `src/pages/life/index.astro` | 30 | 统一标题区, 即时筛选, SEO 布局 |
| `/now` | `src/pages/now.astro` | 57 | 统一标题区, 可收纳, 响应式网格, SEO 布局 |
| `/projects/[...slug]` | `src/pages/projects/[...slug].astro` | 57 | 基础页面 |
| `/projects` | `src/pages/projects/index.astro` | 30 | 统一标题区, 即时筛选, SEO 布局 |
| `/reviews/[...slug]` | `src/pages/reviews/[...slug].astro` | 57 | 基础页面 |
| `/reviews` | `src/pages/reviews/index.astro` | 30 | 统一标题区, 即时筛选, SEO 布局 |
| `/settings` | `src/pages/settings.astro` | 76 | 统一标题区, 可收纳, 响应式网格, SEO 布局 |
| `/status/[status]` | `src/pages/status/[status].astro` | 39 | 统一标题区, 即时筛选, base 路径, SEO 布局 |
| `/status` | `src/pages/status/index.astro` | 25 | 统一标题区, 响应式网格, base 路径, SEO 布局 |
| `/tags/[tag]` | `src/pages/tags/[tag].astro` | 35 | 统一标题区, 即时筛选, base 路径, SEO 布局 |
| `/tags` | `src/pages/tags/index.astro` | 24 | 统一标题区, base 路径, SEO 布局 |
| `/timeline` | `src/pages/timeline.astro` | 59 | 统一标题区, 可收纳, 响应式网格, base 路径, SEO 布局 |
| `/uses` | `src/pages/uses.astro` | 36 | 统一标题区, 可收纳, 响应式网格, SEO 布局 |

## 链接复核

- 静态绝对 href 残留：`0`
- 需要人工确认的动态 href：`0`

## 设计复核

- ✅ SiteHeader uses ThemeToggle
- ✅ SiteHeader no legacy theme localStorage
- ✅ Home ContentMap withBase
- ✅ FeaturedContent withBase
- ✅ ProjectShowcase withBase
- ✅ About page richer layout
- ✅ Now page collapsible
- ✅ Uses page collapsible
- ✅ Timeline grouped collapsible
- ✅ Garden relations collapsible
- ✅ Settings collapsible

## 结论

v6.3 后，全站页面从首页到功能页都完成了收纳与舒适度补强。当前页面更适合长期阅读、低压浏览和逐步探索。
