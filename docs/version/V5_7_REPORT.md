# v5.7 执行与扫描报告

## 已完成

- 新增内容脚手架 CLI `scripts/new-content.mjs`
- 新增内容质量检查 `scripts/check-content.mjs`
- 新增 npm scripts：`npm run new` / `npm run content:check`
- `npm run ci` 纳入内容质量检查
- 新增内容创建工作流文档 `CONTENT_WORKFLOW.md`
- 更新 `README.md` 和 `CONTRIBUTING.md`

## CLI 示例

```bash
npm run new -- docs "Mac Docker 空间清理" --slug mac-docker-space-cleanup
npm run content:check
```

## 离线扫描

### `node scripts/new-content.mjs ideas 测试 CLI 内容 --slug test-cli-content`

退出码：`0`

测试文件创建成功：`True`

```txt
已创建内容：
- 类型：灵感
- 标题：测试 CLI 内容
- 路径：src/content/ideas/test-cli-content.mdx
- URL：/ideas/test-cli-content
```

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

### `node scripts/check-content.mjs`

退出码：`0`

```txt
Content check passed. Checked 9 files.
```

## 本地完整验证

```bash
rm -rf node_modules package-lock.json .astro dist
npm install
npm run ci
npm run preview
```
