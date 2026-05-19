# v8.3 站点路径配置化报告

## 目标

用户希望项目短名不要再硬编码，后续可以配置。

## 已实现

新增根配置文件：

```txt
site-path.config.json
```

当前配置：

```json
{
  "packageName": "blog",
  "siteOrigin": "https://guyue55.github.io",
  "siteBase": "/blog",
  "canonicalRoot": "https://guyue55.github.io/blog",
  "projectSlug": "blog"
}
```

## 已接入位置

```txt
astro.config.mjs
src/config/site.ts
src/config/project.ts
src/lib/search/fallback.ts
src/components/home/ProjectShowcase.astro
scripts/check-seo-base.mjs
scripts/check-docs-consistency.mjs
scripts/check-deploy-config.mjs
scripts/check-thorough.mjs
```

## 可配置项说明

### packageName

控制 `package.json` 的项目名。

### siteOrigin

部署域名 origin，例如：

```txt
https://guyue55.github.io
```

### siteBase

GitHub Pages 子路径，例如：

```txt
/blog
```

### canonicalRoot

公开站点完整根地址，例如：

```txt
https://guyue55.github.io/blog
```

### projectSlug

站内项目详情页 slug，例如：

```txt
/projects/blog
```

## 修改方式

以后要改短名或部署子路径，优先修改：

```txt
site-path.config.json
```

然后运行：

```bash
npm run ci
```

## 最终确认

```txt
旧项目名残留：0
旧子路径残留：0
旧 canonical root 残留：0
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

站点路径和项目短名已配置化，当前配置为 `blog`，后续不需要再全项目搜索替换。
