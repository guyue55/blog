# 上线配置模板

复制下面内容，根据你的部署方式填写。

## Vercel / Cloudflare Pages / 自定义域名

```bash
SITE_URL=https://你的域名
SITE_BASE=/
```

`src/config/site.ts`：

```ts
url: 'https://你的域名',
author: {
  github: 'https://github.com/你的用户名',
}
```

## GitHub Pages 项目页

假设仓库名为：

```txt
blog
```

配置：

```bash
SITE_URL=https://你的用户名.github.io
SITE_BASE=/blog
```

`src/config/site.ts`：

```ts
url: 'https://你的用户名.github.io/blog',
author: {
  github: 'https://github.com/你的用户名',
}
```

## 上线前命令

```bash
rm -rf node_modules package-lock.json .astro dist
npm install
npm run ci
npm run preview
```

## 必查页面

```txt
/
/docs
/projects
/ai-lab
/reviews
/life
/ideas
/garden
/archive
/tags
/status
/about
/now
/uses
/timeline
/settings
/rss.xml
/sitemap-index.xml
```
