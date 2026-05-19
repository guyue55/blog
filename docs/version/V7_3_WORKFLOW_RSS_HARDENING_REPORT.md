# v7.3 Workflow 与 RSS 加固报告

## 本轮继续检查重点

本轮重点检查真实部署流程和 RSS 输出中容易隐藏的问题。

## 发现并修复的问题

### 1. GitHub Actions 无 lockfile 却使用 npm ci

当前项目仍未包含真实 `package-lock.json`。

原 workflow 使用：

```bash
npm ci
```

这会在 GitHub Actions 中直接失败，因为 `npm ci` 必须依赖 lockfile。

已改为：

```bash
npm install
```

并移除无 lockfile 场景下不稳定的：

```yaml
cache: npm
```

如果后续本地生成并提交 `package-lock.json`，可以再把 workflow 改回 `npm ci`。

### 2. GitHub Actions 未跑完整项目检查

原 workflow 只执行 build。

现在增加：

```bash
npm run ci
```

上传 Pages artifact 前会先跑完整检查。

### 3. RSS item link 可能丢 base

原 RSS 直接使用：

```ts
link: entry.href
```

而 `entry.href` 以 `/` 开头。在 `siteConfig.url` 包含 `/blog` 时，这类链接在 URL 归一化时有丢失子路径风险。

现在改为：

```ts
link: rssLink(entry.href)
```

输出相对链接，例如：

```txt
docs/example/
```

由 RSS site root 负责拼接完整 URL。

### 4. 检查脚本加固

`check-deploy-config.mjs` 新增：

```txt
无 lockfile 时禁止 npm ci
无 lockfile 时提醒 npm cache 风险
检查 workflow 是否运行 npm run ci
检查是否上传 ./dist
```

`check-seo-base.mjs` 新增：

```txt
禁止 RSS 直接 link: entry.href
要求 RSS 使用 rssLink()
```

## 当前部署策略

```txt
无 package-lock：workflow 使用 npm install
有 package-lock：可改为 npm ci
```

## 结论

v7.3 继续补齐了真实 GitHub Actions 部署和 RSS 链接在子路径部署下的隐患。
