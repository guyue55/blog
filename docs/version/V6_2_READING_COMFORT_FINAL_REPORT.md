# v6.2 页面布局与阅读舒适度最终复核

## 完成情况

- ✅ RelatedContent collapsible：相关内容使用 details
- ✅ Backlinks collapsible：反链使用 details
- ✅ Mobile TOC：详情页接入移动端目录
- ✅ Prose max width：正文行宽 72ch
- ✅ Cover reduced：封面高度收敛
- ✅ Garden collapsible：图谱可折叠，小屏默认收起
- ✅ Garden height reduced：图谱移动端高度降低
- ✅ Archive years collapsible：归档年份折叠
- ✅ Listing mobile auto collapse：筛选小屏自动收起

## 内置扫描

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

## 站内链接复核

- 静态绝对 href 残留：`0`

## 设计结论

v6.2 已完成本轮设计审查提出的主要问题：长文页更专注，辅助内容可收纳，移动端目录补齐，大型图谱和归档列表可折叠，整体更符合“自然舒适、克制、有探索感”的主题。

## 剩余建议

- 本地安装依赖后执行完整 `npm run ci`。
- 上线前补真实内容和真实域名。
- 后续可增加阅读时间估算和代码语言标签。
