# v7.2 部署语义与 RSS 加固报告

## 本轮继续检查重点

v7.1 修了 robots、manifest 和 SEO/base 检查，但继续深查后发现一个更细的部署语义问题：

```txt
Astro site
Astro base
canonical root
```

这三者不能混用。

## 修复前风险

如果 `astro.config.mjs` 的 `site` 默认写成：

```txt
https://guyue55.github.io/blog
```

同时生产构建又设置：

```txt
SITE_BASE=/blog
```

那么 sitemap 集成或部分 URL 生成逻辑在某些场景下可能出现：

```txt
/blog/blog
```

或 site/base 语义不一致。

## 现在的正确边界

### Astro site

```txt
https://guyue55.github.io
```

表示部署域名 origin。

### Astro base

```txt
/blog
```

表示部署子路径。

### Canonical root

```txt
https://guyue55.github.io/blog
```

保存在：

```txt
src/config/site.ts
```

用于 canonical、OG、RSS、robots 等公开 URL。

## RSS 加固

原 RSS 只输出 docs 集合。

现在已改为使用：

```ts
getAllContentEntries()
```

输出所有 normalized content entries，包括：

```txt
docs
projects
ai-lab
reviews
life
ideas
```

## Manifest 加固

`public/site.webmanifest` 中 icon src 已从：

```txt
/favicon.svg
```

改为：

```txt
/blog/favicon.svg
```

避免 GitHub Pages 子路径下 PWA icon 404。

## 检查脚本增强

`scripts/check-seo-base.mjs` 现在会检查：

```txt
robots sitemap 是否指向 canonical root
manifest start_url / scope / icon src 是否包含 base path
absoluteUrl 是否可能丢 base
astro.config.mjs site 是否误用完整 canonical root
RSS 是否使用所有 normalized content entries
RSS 是否使用 siteConfig.url
```

## 结论

v7.2 进一步补齐了部署语义层面的隐患，尤其是 sitemap / RSS / manifest 这类只在部署后容易暴露的问题。
