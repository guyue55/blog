# v8.5 首页布局与折叠体验优化报告

## 目标

优化首页布局和视觉体验。对于不需要首次显示太详细的内容，默认收缩，用户点击展开；展开/收起状态记录在浏览器。

## 已新增

```txt
src/config/home-fold.ts
src/components/home/HomeFoldSection.astro
src/components/home/HomeFoldController.astro
src/styles/home-fold.css
scripts/check-home-fold.mjs
```

## 首页默认策略

```txt
内容地图：默认展开
最近沉淀：默认展开
项目作品：默认收起
更多系统入口：默认收起
```

## 浏览器记录

展开/收起状态写入：

```txt
localStorage
```

键前缀：

```txt
guyue:home-fold:v1:
```

如果浏览器隐私模式禁用 localStorage，页面仍可正常展开/收起，只是不持久化。

## 布局优化

### 1. 首页信息密度降低

原来首页所有模块连续铺开，信息量偏大。

现在：

```txt
核心内容默认展开
详细内容默认收起
用户可自主展开
```

### 2. 避免重复标题

以下组件支持嵌入模式：

```txt
ContentMap
FeaturedContent
ProjectShowcase
```

新增参数：

```txt
showHeader
embedded
```

折叠模块外层负责标题，内部组件只展示内容。

### 3. 移动端触控

折叠触发区：

```txt
min-height: 4.75rem
```

移动端按钮满足舒适触控。

### 4. 可访问性

```txt
button type="button"
aria-expanded
aria-controls
hidden
```

## 检查命令

```bash
npm run home:fold:check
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


## 结论

首页布局和折叠体验优化完成，并通过三轮复扫。
