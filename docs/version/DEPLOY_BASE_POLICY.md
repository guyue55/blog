# 部署 base 策略

当前项目区分两个概念：

```txt
Astro site：部署域名 origin，例如 https://guyue55.github.io
Astro base：部署子路径，例如 /blog
Canonical root：公开站点根地址，例如 https://guyue55.github.io/blog
```

## 当前默认值

```txt
本地开发默认 SITE_BASE=/
astro.config.mjs 默认 site=https://guyue55.github.io
src/config/site.ts url=https://guyue55.github.io/blog
```

## GitHub Pages Actions 建议设置

```txt
SITE_URL=https://guyue55.github.io
SITE_BASE=/blog
```

## 本地模拟 GitHub Pages 构建

```bash
SITE_URL=https://guyue55.github.io SITE_BASE=/blog npm run build
```

## 本地开发

```bash
npm run dev
```

无需设置 `SITE_BASE`。

## 为什么不把 astro.config.mjs 的 site 默认写成完整 canonical root

Astro 的 `site` 更适合表示域名 origin，`base` 负责子路径。否则 sitemap 集成在某些部署方式下可能生成重复或不一致的 URL。


## 站点路径集中配置

当前站点路径统一由根目录配置文件控制：

```txt
site-path.config.json
```

需要修改项目短名、GitHub Pages 子路径或 canonical root 时，优先修改该文件，再运行：

```bash
npm run ci
```
