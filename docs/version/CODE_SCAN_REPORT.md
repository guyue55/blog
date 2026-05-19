# 古月居项目代码扫描报告

## 扫描范围

- 本地 TS/TSX/Astro 相对路径导入目标存在性
- 命名导入/导出一致性
- 现有 scan / validate / arch 脚本
- MDX frontmatter 关系引用
- package.json 关键脚本和 React 版本一致性
- Astro / Pagefind / GitHub Pages 常见风险

## 自动修复

- 修复 src/utils/taxonomy.ts：CollectionName 实际未从 config/content 导出，改为 ContentCollectionKey as CollectionName。

## 阻断级问题

- 未发现阻断级问题。

## 警告

- GitHub Pages 项目页部署时可能需要设置 Astro base（例如 /blog）；当前仅使用 SITE_URL，若部署到 username.github.io/repo 可能资源路径异常。

## 脚本执行结果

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

## 结论

本轮扫描已覆盖常见语法、导入导出、内容关系和结构约束问题。真正完整验证仍建议在本地执行：

```bash
rm -rf node_modules package-lock.json .astro dist
npm install
npm run scan
npm run validate
npm run arch
npm run build
npm run preview
```
