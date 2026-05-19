# 在线预览部署指南

这个项目是纯静态 Astro 站点，可以部署到：

- GitHub Pages
- Vercel
- Cloudflare Pages
- Netlify

## 方式一：GitHub Pages

### 1. 创建 GitHub 仓库

例如仓库名：

```txt
blog
```

### 2. 推送代码

```bash
git init
git add .
git commit -m "init guyue blog"
git branch -M main
git remote add origin https://github.com/<你的 GitHub 用户名>/blog.git
git push -u origin main
```

### 3. 开启 GitHub Pages

进入仓库：

```txt
Settings → Pages
```

Source 选择：

```txt
GitHub Actions
```

### 4. 配置 Actions Variables

进入：

```txt
Settings → Secrets and variables → Actions → Variables
```

如果部署到 GitHub 项目页，例如：

```txt
https://<你的 GitHub 用户名>.github.io/blog
```

配置：

```txt
SITE_URL=https://<你的 GitHub 用户名>.github.io
SITE_BASE=/blog
```

如果部署到自定义域名，例如：

```txt
https://blog.guyue55.github.io/blog
```

配置：

```txt
SITE_URL=https://blog.guyue55.github.io/blog
SITE_BASE=/
```

### 5. 重新运行 Action

进入：

```txt
Actions → Deploy to GitHub Pages → Run workflow
```

---

## 方式二：Vercel

Framework Preset:

```txt
Astro
```

Build Command:

```bash
npm run build
```

Output Directory:

```txt
dist
```

环境变量：

```txt
SITE_URL=https://你的域名或 Vercel 分配域名
SITE_BASE=/
```

---

## 方式三：Cloudflare Pages

Framework preset:

```txt
Astro
```

Build command:

```bash
npm run build
```

Build output directory:

```txt
dist
```

Environment variables:

```txt
SITE_URL=https://你的域名
SITE_BASE=/
```

---

## 本地生产预览

```bash
npm run build
npm run preview
```

注意：`npm run dev` 使用备用搜索；`npm run build` 后会生成 Pagefind 全文搜索索引。
