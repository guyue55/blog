# v6.0 稳定版执行与扫描报告

## 已完成

- 新增 `VERSION.md`
- 新增 `CHANGELOG.md`
- 新增 `LAUNCH_CHECKLIST.md`
- 新增 `MAINTENANCE.md`
- 新增 `PROJECT_OVERVIEW.md`
- 新增目录审计脚本 `scripts/audit-project.mjs`
- `package.json` version 更新为 `6.0.0`
- `npm run ci` 纳入项目审计
- README 增加稳定版入口

## 离线扫描

### `node scripts/audit-project.mjs`

退出码：`0`

```txt
Project audit passed.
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

### `node scripts/check-config.mjs`

退出码：`0`

```txt
Config check passed.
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

## 生产上线

参考：

```txt
LAUNCH_CHECKLIST.md
DEPLOYMENT.md
```
