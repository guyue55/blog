# v8.2 项目路径重命名报告

## 目标

将项目中使用的 `旧项目名` 统一改为更短的 `blog`。

## 已完成

### 1. 包名

```txt
package.name = blog
```

### 2. GitHub Pages 子路径

```txt
SITE_BASE=/blog
```

### 3. Canonical root

```txt
https://guyue55.github.io/blog
```

### 4. PWA manifest

```txt
start_url=/blog/
scope=/blog/
icon=/blog/favicon.svg
```

### 5. robots sitemap

```txt
https://guyue55.github.io/blog/sitemap-index.xml
```

### 6. 项目详情 slug

```txt
/projects旧子路径 -> /projects/blog
```

内容文件：

```txt
src/content/projects旧子路径.mdx -> src/content/projects/blog.mdx
```

### 7. 搜索与首页入口

已同步更新：

```txt
src/lib/search/fallback.ts
src/components/home/ProjectShowcase.astro
```

### 8. 检查脚本

已同步更新硬编码路径：

```txt
scripts/check-thorough.mjs
scripts/check-docs-consistency.mjs
```

## 最终确认

全项目文本扫描：

```txt
旧项目名 残留：0
旧子路径 残留：0
旧 canonical root 残留：0
```
