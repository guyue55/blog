# v11.0 真实浏览器体验全范围覆盖报告

## 背景

这版继续覆盖此前静态检查遗漏的真实体验问题：Web 版心过窄、导航 active 不随 URL 更新、筛选状态不清晰、无封面列表项内容挤窄等。

## 本轮新增

```txt
scripts/check-real-browser-ux.mjs
npm run real:browser:check
```

## 本轮修复

```txt
ListingExplorer 增加当前筛选摘要
ListingExplorer 增加 popstate / 自定义同步事件监听
ListingExplorer 修复无封面列表项仍强制封面列宽的问题
CI 纳入真实浏览器体验回归检查
README / COMMAND_REFERENCE / READING_EXPERIENCE 文档同步
```

## 覆盖范围

```txt
页面：25
布局：2
组件：35
主题文件：8
npm scripts：52
```

## 真实体验检查覆盖

```txt
顶部导航 active 跟随当前 URL
移动端导航 active 跟随当前 URL
不允许硬编码第一个导航项 active
列表筛选状态摘要
浏览器前进 / 后退时筛选控件同步
无封面列表项不强制占用封面列宽
主要 Web 页面使用更宽版心
首页组合页通过子组件承载宽版心
文章详情页保留阅读宽度和图文节奏
主题切换状态有运行时 dataset 和事件
按钮类型显式
移动端大宽度安全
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

v11.0 已将此前用户反馈的真实体验问题纳入可回归检查。静态脚本仍不能完全替代人工浏览器验收，但当前已覆盖导航状态、列表筛选状态、版心宽度、移动端宽度和主题状态等已知高风险点。
