# v7.7 移动端视觉舒适度优化报告

## 本轮目标

重点提高移动端视觉体验和舒适度，同时不影响系统稳定性和 Web 页面功能。

本轮只做低风险视觉微调：

```txt
Tailwind class
CSS 移动端 token
卡片圆角
阴影强度
移动端 padding
列表密度
页脚触控
```

没有改动：

```txt
内容 schema
路由
数据查询
关系计算
SEO/base 策略
构建流程
```

## 优化项

### 首页区块

- 移动端 padding 从偏宽收敛到 `px-4`。
- 大圆角卡片在移动端收敛为 `rounded-[1.5rem]`。
- 桌面端保留原有 `rounded-[2rem]` 的视觉。
- 部分大阴影改为移动端轻阴影、桌面端保持层次。
- hover 位移统一使用 `motion-safe`，减少动态敏感用户的不适。

### 列表页

- 列表卡片移动端 padding 更紧凑。
- 卡片圆角移动端更柔和。
- 标题和标签间距继续收敛。

### 页脚

- 页脚最大宽度收敛为 `max-w-6xl`。
- 移动端 padding 更自然。
- 底部适配安全区。
- 页脚链接增加触控 padding。

### 全局视觉 token

新增移动端视觉舒适度 token：

```txt
mobile-soft-card
mobile-comfort-section
```

并保留：

```txt
overflow-x: clip
safe-bottom
focus-visible
prefers-reduced-motion
```

## 20 轮移动端视觉复扫

## 第 1 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 2 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 3 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 4 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 5 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 6 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 7 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 8 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 9 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 10 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 11 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 12 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 13 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 14 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 15 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 16 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 17 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 18 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 19 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false

## 第 20 轮
- `scripts/check-mobile-ux.mjs`: 0
- `scripts/check-mobile-coverage.mjs`: 0
- `scripts/check-mobile-visual-comfort.mjs`: 0
- warnings: false


## 结论

20 轮复扫全部通过：

```txt
Errors: 0
Warnings: 0
```
