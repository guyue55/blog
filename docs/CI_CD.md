# CI/CD 指南

本项目使用 GitHub Actions 作为 CI/CD，分为两条流水线：

```txt
CI：质量检查
CD：GitHub Pages 部署
```

## Workflows

```txt
.github/workflows/ci.yml
.github/workflows/deploy-github-pages.yml
```

## CI

CI 触发条件：

```txt
pull_request -> main
push -> main
workflow_dispatch
```

CI 工作内容：

```txt
安装依赖
命令手册检查
仓库标准文件检查
全表面适配检查
主题 workflow
完整 npm run ci
```

核心命令：

```bash
npm run ci
```

CI 环境变量：

```txt
SITE_URL=https://guyue55.github.io
SITE_BASE=/blog
PUBLIC_SITE_ROOT=https://guyue55.github.io/blog
PUBLIC_PROJECT_SLUG=blog
```

## CD

CD 触发条件：

```txt
push -> main
workflow_dispatch
```

CD 工作内容：

```txt
配置 GitHub Pages
安装依赖
运行 npm run ci
构建 dist
上传 Pages artifact
部署到 GitHub Pages
```

部署目标：

```txt
https://guyue55.github.io/blog
```

## 权限策略

CI 使用最小权限：

```yaml
permissions:
  contents: read
```

CD 使用 GitHub Pages 必需权限：

```yaml
permissions:
  contents: read
  pages: write
  id-token: write
```

## 并发策略

CI：

```txt
同一 ref 只保留最新一次
```

CD：

```txt
pages 部署同一时间只保留最新一次
```

## 依赖安装策略

当前 workflow 使用统一安装命令：

```bash
npm run deps:install
```

并且暂时不启用 npm cache。

原因：交付包中尚未包含 `package-lock.json`。在没有 lockfile 的情况下启用 npm cache 或使用 `npm ci` 都不够稳定。

本地执行：

```bash
npm install
```

并提交 `package-lock.json` 后，可以把 workflow 升级为：

```bash
npm ci
```

同时在 `actions/setup-node` 中启用：

```yaml
cache: npm
```

这是更标准的生产构建方式。

## 推荐 GitHub 仓库设置

建议在 GitHub 仓库 Settings 中开启：

```txt
Branch protection for main
Require pull request before merging
Require status checks to pass
Require conversation resolution
Dependabot alerts
Dependabot security updates
Secret scanning
GitHub Pages deployment from Actions
```

## 发布流程

推荐流程：

```bash
npm install
npm run ci
git add .
git commit -m "chore: prepare release"
git push origin main
```

GitHub Actions 会自动执行：

```txt
CI quality gate
GitHub Pages deploy
```

## 故障排查

### package-lock.json missing

如果 `prod:check` 提示：

```txt
package-lock.json is missing
```

本地执行：

```bash
npm install
```

然后提交 lockfile。

### GitHub Pages 404

检查：

```txt
SITE_URL
SITE_BASE
site-path.config.json
astro.config.mjs
public/robots.txt
public/site.webmanifest
```

### 搜索不可用

确认生产构建执行过：

```bash
npm run build
```

并生成 Pagefind 索引。


## v10.2 无警告策略

当前仓库尚未提交 `package-lock.json`，因此 workflow 使用：

```txt
npm run deps:install
内部自动选择 npm install
不启用 npm cache
```

这样可以避免 GitHub Actions 中出现 lockfile 与 cache 策略不一致的警告。

提交 `package-lock.json` 后，推荐再切换为：

```txt
npm ci
cache: npm
```


## v10.3 统一依赖安装命令

CI/CD 不再直接写死 `npm install` 或 `npm ci`，统一使用：

```bash
npm run deps:install
```

该命令会自动判断：

```txt
存在 package-lock.json -> npm ci
不存在 package-lock.json -> npm install
```

这样后续提交 `package-lock.json` 后，无需再修改 workflow 的安装命令。
