# 上线清单

上线前按顺序检查。

## 1. 基础配置

修改：

```txt
src/config/site.ts
```

检查：

- `url` 不再是 `https://guyue55.github.io/blog`
- `github` 已填写或明确留空
- `email` 正确
- `keywords` 符合站点定位
- `ogImage` 存在

## 2. 社交链接

修改：

```txt
src/config/social.ts
```

检查：

- GitHub 是否启用
- Email 是否正确
- RSS 是否保留
- 不需要的入口设置 `enabled: false`

## 3. 部署变量

### Vercel / Cloudflare Pages / 自定义域名

```txt
SITE_URL=https://你的域名
SITE_BASE=/
```

### GitHub Pages 项目页

```txt
SITE_URL=https://<username>.github.io
SITE_BASE=/blog
```

## 4. 内容检查

```bash
npm run content:check
```

## 5. 配置检查

```bash
npm run config:check
```

## 6. 完整 CI

```bash
npm run ci
```

## 7. 预览

```bash
npm run preview
```

检查页面：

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
/settings
```

## 8. 搜索检查

生产构建后检查：

- 搜索面板能打开
- Pagefind 是否启用
- 搜索结果是否可跳转

## 9. SEO 检查

检查：

- 页面 title
- description
- canonical
- og:image
- sitemap
- robots.txt
- RSS

## 10. 最终发布

```bash
git add .
git commit -m "release: v6.0 stable"
git push
```
