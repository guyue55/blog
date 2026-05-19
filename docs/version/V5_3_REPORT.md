# v5.3 执行与扫描报告

## 已完成

- 统一站内路径 base 处理：`withBase()`
- 新增 `BaseLink.astro`
- favicon / manifest / OG 图片路径支持 base
- Pagefind 脚本路径支持 base
- 新增官方检查链路配置：`astro check` / ESLint / Prettier
- 新增文章 TOC
- 新增上一篇 / 下一篇导航
- 新增内容模板目录 `templates/`

## 新增命令

```bash
npm run typecheck
npm run lint
npm run format
npm run format:check
npm run ci
```

## 离线扫描

### `node scripts/scan-project.mjs`

退出码：`0`

```txt
Static scan passed: no known high-risk runtime/template issues found.
```

### `node scripts/validate-project.mjs`

退出码：`0`

```txt
Validation passed: static project checks found no known high-risk issues.
```

### `node scripts/check-architecture.mjs`

退出码：`0`

```txt
Architecture check passed.
```

### `node scripts/check-imports.mjs`

退出码：`0`

```txt
Import check passed.
```

### `node scripts/check-deploy-config.mjs`

退出码：`0`

```txt
Deploy config check passed.
```

## 本地完整验证

```bash
rm -rf node_modules package-lock.json .astro dist
npm install
npm run ci
npm run preview
```