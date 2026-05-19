# v8.6.1 移动端加固确认报告

## 目标

在 v8.6 东方现代视觉升级基础上，单独确认并加固移动端体验，避免首页视觉升级、折叠模块、开场特效和图谱组件造成小屏横向溢出或触控体验问题。

## 已修复

### GardenGraph 移动端图谱宽度

原先图谱 SVG 存在移动端强制宽度风险：

```txt
h-[280px] min-w-[680px]
```

已改为：

```txt
h-[260px] w-full md:h-[420px] md:min-w-[680px]
```

容器改为：

```txt
overflow-hidden ... md:overflow-x-auto
```

含义：

```txt
移动端：自适应容器宽度，不强制 680px
桌面端：保留大图谱宽度和横向浏览能力
```

## 移动端专项确认

```txt
Hero: 响应式网格，移动端单列
Hero: 搜索框移动端 full width
CreationDesk: 响应式圆角
HomeFold: 触控区域 >= 44px
HomeFold: localStorage 状态记录正常
IntroEffect: 100dvh + safe-area + reduced motion
OrientalModern: 移动端背景收敛
Global: overflow-x: clip
GardenGraph: 移动端不再强制 min-width
```

## 检查命令

```bash
npm run mobile:check
npm run mobile:coverage
npm run mobile:visual
npm run web:visual
npm run stability:check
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

移动端已纳入 v8.6.1 最终加固。唯一 warning 仍是本地真实生成 `package-lock.json`。
