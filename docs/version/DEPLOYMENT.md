# 部署说明

## 本地开发

```bash
npm install
npm run dev
```

## 生产构建

```bash
npm run build
npm run preview
```

`npm run build` 会执行：

1. `astro build`
2. `pagefind --site dist`

因此生产环境会生成全文搜索索引。

## 三个 URL 概念

当前项目部署到 GitHub Pages 项目页时，需要区分：

```txt
Astro site：部署域名 origin，例如 https://guyue55.github.io
Astro base：部署子路径，例如 /blog
Canonical root：公开站点完整根地址，例如 https://guyue55.github.io/blog
```

## 环境变量

### SITE_URL

Astro 使用的部署 origin。

GitHub Pages 项目页：

```txt
SITE_URL=https://guyue55.github.io
```

自定义域名 / Vercel / Cloudflare Pages：

```txt
SITE_URL=https://你的域名
```

### SITE_BASE

站点部署子路径。

GitHub Pages 项目页：

```txt
SITE_BASE=/blog
```

普通域名、Vercel、Cloudflare Pages：

```txt
SITE_BASE=/
```

## Canonical root

公开站点完整根地址配置在：

```txt
src/config/site.ts
```

当前为：

```txt
https://guyue55.github.io/blog
```

用于：

```txt
canonical
Open Graph
RSS
robots sitemap
```

## Vercel

Build Command:

```bash
npm run build
```

Output Directory:

```txt
dist
```

Environment Variables:

```txt
SITE_URL=https://你的域名
SITE_BASE=/
```

同时把 `src/config/site.ts` 的 `url` 改为你的完整域名。

## Cloudflare Pages

Build Command:

```bash
npm run build
```

Build output directory:

```txt
dist
```

Environment Variables:

```txt
SITE_URL=https://你的域名
SITE_BASE=/
```

同时把 `src/config/site.ts` 的 `url` 改为你的完整域名。

## GitHub Pages

当前项目默认按下面方式部署：

```txt
SITE_URL=https://guyue55.github.io
SITE_BASE=/blog
```

Actions workflow 已内置这两个值。

## package-lock 说明

当前项目包内没有 `package-lock.json`，所以 GitHub Actions 使用：

```bash
npm install
```

而不是：

```bash
npm ci
```

如果你本地生成并提交了真实 `package-lock.json`，可以把 workflow 改回：

```bash
npm ci
```

## 上线前检查

```bash
npm run ci
```


## 站点路径集中配置

当前站点路径统一由根目录配置文件控制：

```txt
site-path.config.json
```

需要修改项目短名、GitHub Pages 子路径或 canonical root 时，优先修改该文件，再运行：

```bash
npm run ci
```
