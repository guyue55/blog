# v11.3 更彻底人工体验审查与修复报告

## 审查方式

本轮不是单纯依赖脚本检查，而是按真实浏览路径补充人工判断：

```txt
首页 -> 栏目页 -> 聚合页 -> 详情页
首页 -> Archive / Garden / Tags / Status
首页 -> Now / Uses / Settings
移动端打开导航 -> 进入二级页面 -> 返回筛选或目录
桌面端横向浏览 -> 判断页面是否过窄、过干或割裂
```

## 发现的问题

### 1. 工具型页面视觉语境不足

Archive、Garden、Tags、Status、Now、Uses 已经有功能，但相较首页、About、栏目页，它们更像工具列表。真实用户浏览时会觉得页面突然变干。

### 2. 聚合详情页缺少上下文

`tags/[tag]` 和 `status/[status]` 之前直接展示列表，虽然能用，但缺少说明当前页面是什么、如何继续筛选、如何返回上层入口。

### 3. 图谱移动端收起逻辑维护一致性不足

`GardenGraph` 有移动端默认收起逻辑，但写法与既有检查期望不一致，本轮统一为 `matchMedia('(max-width: 767px)')`。

### 4. 新增视觉组件时要避免子路径部署风险

新增 VisualStoryPanel 时，不能让页面直接出现 `href="/xxx"` 静态绝对路径。本轮改为 Astro 表达式并由组件内部 `withBase()` 处理。

## 修复内容

```txt
src/pages/archive.astro
src/pages/garden.astro
src/pages/tags/index.astro
src/pages/status/index.astro
src/pages/tags/[tag].astro
src/pages/status/[status].astro
src/pages/now.astro
src/pages/uses.astro
src/components/garden/GardenGraph.astro
docs/MANUAL_UX_REVIEW.md
docs/READING_EXPERIENCE.md
CHANGELOG.md
package.json
```

## 修复结果

- Archive 现在有完整归档说明和图文入口。
- Garden 现在更明确表达内容关系、灵感演化和项目周边。
- Tags / Status 顶层页更像索引系统，而不是干列表。
- Tag / Status 详情页补充上下文和返回入口。
- Now / Uses 更像个人状态和工作台，而不是简单卡片集合。
- GardenGraph 移动端默认收起逻辑恢复为更明确的 `matchMedia` 写法。

## 命令文档

本轮没有新增 npm scripts，命令数量保持：

```txt
53 个 npm scripts
```

已复核命令文档一致性。

## 诚实说明

这轮修复基于源码结构、页面组合和真实使用路径的人工判断；它不是像 Playwright 那样的真实浏览器截图回归测试。更进一步的彻底验证，需要在本地运行站点后逐页截图或真机点击确认。
