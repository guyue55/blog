# v5.6 执行与扫描报告

## 已完成

- 新增统一图片配置 `src/config/images.ts`
- 新增图片资源工具 `src/lib/images/assets.ts`
- 新增 `ResponsiveImage.astro` 和 `CoverImage.astro`
- 内容详情页统一使用封面默认值和 OG fallback
- 新增默认封面 SVG：default / reviews / ideas / garden
- 新增 OG 图片目录规范
- 新增图片系统文档 `IMAGE_SYSTEM.md`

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
