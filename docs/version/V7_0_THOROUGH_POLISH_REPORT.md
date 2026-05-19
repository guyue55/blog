# v7.0 彻底检查与优化报告

## 本轮目标

继续从页面、组件、运行时和部署一致性维度彻底检查。

## 已新增自动化检查

新增：

```bash
npm run ui:check
```

检查范围：

```txt
静态绝对 href
疑似未 base-aware 动态 href
SSR 中直接访问 window/document
旧主题 key / 旧 theme-toggle 残留
动态 Astro 页面 getStaticPaths
必要页面覆盖
MDX cover 资源存在性
SEO absoluteUrl 是否可能丢 GitHub Pages base path
astro.config.mjs 是否读取 SITE_URL / SITE_BASE
```

## 已修复

### 1. ListingExplorer hooks 依赖隐患

原来移动端自动收起筛选区的 effect 使用 `hasFilter`，但依赖数组为空，严格 lint 可能提示 hooks 依赖问题。

已改为使用初始化阶段的：

```ts
initialHasFilter
```

并加入依赖数组。

### 2. prose.css 维护隐患

原来 `.prose-guyue` 多处重复定义，虽然运行有效，但后续维护容易误判覆盖顺序。

已合并为单一主定义，移动端只保留必要覆盖。

### 3. base 策略文档化

新增：

```txt
DEPLOY_BASE_POLICY.md
```

明确：

```txt
本地开发默认 SITE_BASE=/
GitHub Pages 生产 SITE_BASE=/blog
```

## 结论

v7.0 后，页面布局继续保持 v6.9 的轻量化方向，同时把“彻底检查”固化成脚本，避免后续靠人工肉眼检查遗漏。
