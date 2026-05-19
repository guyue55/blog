# GitHub 项目最佳实践清单

## 已补齐

```txt
README.md
LICENSE
CODE_OF_CONDUCT.md
CONTRIBUTING.md
SECURITY.md
SUPPORT.md
.github/PULL_REQUEST_TEMPLATE.md
.github/ISSUE_TEMPLATE/bug_report.yml
.github/ISSUE_TEMPLATE/feature_request.yml
.github/ISSUE_TEMPLATE/config.yml
.github/dependabot.yml
.editorconfig
.nvmrc
.env.example
docs/COMMAND_REFERENCE.md
.github/workflows/ci.yml
.github/workflows/deploy-github-pages.yml

```

## 推荐保留的协作规范

```txt
所有 PR 先跑 npm run ci
修改主题先跑 npm run theme:workflow
修改页面或组件先跑 npm run surface:adaptation:check
修改 scripts 后更新 docs/COMMAND_REFERENCE.md
.github/workflows/ci.yml
.github/workflows/deploy-github-pages.yml

不要提交真实密钥
不要提交本地 .env
正式部署提交 package-lock.json
```

## 发布前建议

```bash
npm install
npm run ci
npm run build
npm run preview
```

## GitHub 仓库设置建议

在 GitHub 仓库页面建议开启：

```txt
Branch protection for main
Require pull request before merging
Require status checks to pass
Require conversation resolution
Dependabot alerts
Dependabot security updates
Secret scanning
Code scanning, if available
GitHub Pages deployment from Actions
```

## 后续可选增强

```txt
添加真实项目截图
添加 Open Graph 预览图
添加 Lighthouse 报告
添加 Playwright 端到端测试
添加 visual regression testing
添加 release drafter
添加 changesets 或 semantic-release
添加 CODEOWNERS
添加 GitHub Actions 构建状态 badge
添加贡献者图标
```

## 当前判断

该项目已经具备标准 GitHub 项目的主要文档、协作、维护、安全、依赖和检查入口。后续重点应放在真实浏览器验证、真机移动端验证、上线后的持续维护和内容质量。


## lockfile 就绪策略

当前交付包尚未包含 `package-lock.json`，因此 CI/CD 使用：

```txt
npm install
不启用 npm cache
```

提交 `package-lock.json` 后，建议切换为：

```txt
npm ci
cache: npm
```

并重新执行：

```bash
npm run ci:cd:check
npm run ci
```


## 依赖安装命令统一

CI/CD 和本地推荐统一使用：

```bash
npm run deps:install
```

该命令会根据 `package-lock.json` 自动选择 `npm ci` 或 `npm install`。


## 阅读体验维护

页面视觉或阅读节奏调整后，建议同步检查：

```bash
npm run surface:adaptation:check
npm run mobile:visual
npm run web:visual
npm run page:atmosphere:check
npm run coverage:all
npm run docs:check
```

相关文档：

```txt
docs/READING_EXPERIENCE.md
```
