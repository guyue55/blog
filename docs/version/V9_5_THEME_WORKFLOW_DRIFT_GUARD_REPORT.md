# v9.5 主题工作流闭环与漂移检测报告

## 目标

把主题创建、注册同步、CSS 生成、主题检查和过期检测串成一条稳定工作流，避免主题包变化后忘记更新生成文件。

## 已新增

```txt
scripts/check-theme-drift.mjs
scripts/theme-workflow.mjs
```

## 新增命令

```bash
npm run theme:workflow
npm run theme:drift:check
```

## theme:workflow

执行顺序：

```txt
sync-theme-registry
generate-theme-css
check-theme-system
check-theme-drift
```

## theme:drift:check

检查：

```txt
src/themes/index.ts 是否落后于 src/themes/packs/*.ts
src/styles/themes.generated.css 是否落后于 src/themes/packs/*.ts
```

如果检测到漂移，会提示：

```txt
Run npm run theme:sync
Run npm run theme:generate
```

## CI 变化

CI 现在使用：

```txt
npm run theme:workflow
```

代替分散的主题命令。

## 检查增强

`theme:check` 现在检查：

```txt
theme workflow 脚本存在
drift check 脚本存在
package.json 暴露 theme:workflow
package.json 暴露 theme:drift:check
CI 包含 theme:workflow
```

## 覆盖范围

```txt
页面：25
布局：2
组件：32
主题文件：8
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

v9.5 已完成主题工作流闭环和漂移检测，并通过三轮复扫。
