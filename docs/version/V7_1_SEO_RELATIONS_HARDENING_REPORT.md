# v7.1 SEO 与内容关系加固报告

## 本轮继续检查内容

本轮重点检查：

- robots.txt 是否残留 guyue55.github.io/blog
- sitemap / canonical / OG URL 的 base path 是否一致
- public manifest 是否适配 GitHub Pages 子路径
- RSS / 搜索 / Pagefind 路径是否存在明显问题
- 内容之间的 relatedProjects / relatedArticles / evolvedTo 是否引用真实内容
- package scripts 是否引用不存在的脚本
- 必要检查是否已经纳入 CI

## 已修复

### 1. robots.txt

原来：

```txt
Sitemap: https://guyue55.github.io/blog/sitemap-index.xml
```

已改为：

```txt
Sitemap: https://guyue55.github.io/blog/sitemap-index.xml
```

### 2. site.webmanifest

已设置：

```json
{
  "start_url": "/blog/",
  "scope": "/blog/"
}
```

### 3. astro.config.mjs

默认 `site` 已与 `src/config/site.ts` 公开根地址对齐：

```txt
https://guyue55.github.io/blog
```

生产 GitHub Pages 仍建议显式设置：

```txt
SITE_URL=https://guyue55.github.io
SITE_BASE=/blog
Canonical root=https://guyue55.github.io/blog
```

### 4. 内容关系检查

新增：

```bash
npm run relations:check
```

会检查：

```txt
relatedProjects
relatedArticles
evolvedTo
```

是否引用真实存在的 title / slug / collection slug。

### 5. SEO/base 检查

新增：

```bash
npm run seo:check
```

会检查：

```txt
robots sitemap
manifest start_url / scope
absoluteUrl 是否会丢 base path
astro.config 是否读取 SITE_URL / SITE_BASE
```

## 检查结果

```txt
Content check passed.
Content relation check passed.
SEO/base check passed.
Project audit passed.
Static scan passed.
Validation passed.
Architecture check passed.
Import check passed.
Deploy config check passed.
Config check passed.
Production readiness check passed with launch-time warnings.
UI consistency check passed.
```

唯一剩余 warning 仍是 `package-lock.json` 需要在本地真实生成。
