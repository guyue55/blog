# v10.3 依赖安装策略统一与 lockfile 平滑迁移报告

## 目标

继续完善 CI/CD：把依赖安装从 workflow 里写死的 `npm install` 升级为统一命令，让本地和 GitHub Actions 都走同一策略，并为后续提交 `package-lock.json` 后自动切换 `npm ci` 做准备。

## 新增文件

```txt
scripts/install-deps.mjs
scripts/check-deps-install-strategy.mjs
```

## 新增命令

```bash
npm run deps:install
npm run deps:strategy:check
```

## deps:install 行为

```txt
存在 package-lock.json -> npm ci
不存在 package-lock.json -> npm install
```

当前交付包尚未包含 `package-lock.json`，因此当前会执行：

```txt
npm install
```

提交 lockfile 后将自动执行：

```txt
npm ci
```

无需再修改 GitHub Actions workflow 的安装命令。

## 已调整

```txt
.github/workflows/ci.yml
.github/workflows/deploy-github-pages.yml
scripts/check-ci-cd.mjs
docs/CI_CD.md
README.md
docs/COMMAND_REFERENCE.md
docs/GITHUB_PROJECT_BEST_PRACTICES.md
package.json
CHANGELOG.md
```

## 检查增强

`deps:strategy:check` 会检查：

```txt
install-deps.mjs 存在
CI workflow 使用 npm run deps:install
Deploy workflow 使用 npm run deps:install
workflow 不直接调用 npm install
workflow 不直接调用 npm ci
文档说明 npm run deps:install
package.json 暴露 deps:install
package.json 暴露 deps:strategy:check
npm run ci 纳入 deps:strategy:check
```

## 命令数量

```txt
npm scripts：51
```

## 三轮复扫

## 第 1 轮复扫
- 失败数：0
- warning 数：1
  - `node scripts/check-production-readiness.mjs`：Production readiness warnings:

## 第 2 轮复扫
- 失败数：0
- warning 数：1
  - `node scripts/check-production-readiness.mjs`：Production readiness warnings:

## 第 3 轮复扫
- 失败数：0
- warning 数：1
  - `node scripts/check-production-readiness.mjs`：Production readiness warnings:


## 残留扫描

```txt
旧项目子路径残留：0
运行配置或文档示例域名残留：0
```

## 结论

v10.3 已完成依赖安装策略统一和 lockfile 平滑迁移。当前唯一 warning 仍是生产就绪检查提示需要本地生成 `package-lock.json`。
