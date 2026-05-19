# v8.4 首次进入网站特效报告

## 目标

为网站增加首次进入时的轻量视觉特效，同时不影响系统稳定性、SEO、移动端体验和减少动态效果设置。

## 已新增

```txt
src/config/intro.ts
src/components/common/IntroEffect.astro
src/styles/intro.css
scripts/check-intro-effect.mjs
```

## 默认效果

“月光数字花园”开场：

```txt
柔和月光渐显
轻微粒子漂浮
站点名出现
自动淡出
```

## 配置文件

```txt
src/config/intro.ts
```

核心配置：

```ts
enabled: true
mode: 'session'
durationMs: 2400
minVisibleMs: 900
title: '古月居'
subtitle: '一半放代码，一半放月光。'
```

## 显示模式

```txt
session: 每个浏览器会话只显示一次
once: 使用 localStorage，首次看过后长期不再显示
always: 每次进入都显示，适合调试
```

## 稳定性设计

```txt
只在浏览器端运行
不参与内容 schema
不影响路由
不影响 Pagefind 索引
不影响 SEO
支持跳过按钮
支持 Esc 跳过
支持 prefers-reduced-motion
移动端使用 100dvh
底部按钮适配 safe-area
```

## 检查命令

```bash
npm run intro:check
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

首次进入网站特效已完成并通过三轮复扫。
