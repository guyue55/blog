# v9.1 主题插件化底座报告

## 目标

把 v9.0 已有主题系统进一步拆成主题包结构，让后续开发新主题更接近“新增一个主题包，再注册使用”。

## 已新增

```txt
src/themes/schema.ts
src/themes/packs/moon-garden.ts
src/themes/packs/classic-paper.ts
src/themes/packs/tech-mist.ts
src/themes/packs/forest-calm.ts
src/themes/packs/minimal-paper.ts
```

## 已调整

```txt
src/themes/index.ts
scripts/check-theme-system.mjs
```

## 主题包结构

每个主题包包含：

```txt
id
label
shortLabel
description
recommendedMotion
tags
cssSelector
darkCssSelector
tokens.light
tokens.dark
```

## 必需 token

```txt
bg
surface
surfaceMuted
text
textMuted
accent
accent2
warm
green
paper
paperLine
moon
tech
jade
gold
atmosphereOpacity
gridOpacity
cardBlur
cardShadow
heroPattern
introSymbol
```

## 新增主题流程

```txt
1. 新建 src/themes/packs/your-theme.ts
2. 使用 defineThemePack 定义主题包
3. 在 src/themes/index.ts 注册
4. 在 src/styles/themes.css 补齐 CSS selector
5. 运行 npm run theme:check
```

## 检查增强

`theme:check` 现在检查：

```txt
schema 文件存在
pack 文件存在
pack id 与文件一致
cssSelector / darkCssSelector 一致
metadata 字段完整
light / dark token 字段完整
主题注册表导入 pack
主题 CSS selector 存在
v9.0 主题效果层仍存在
Settings 切换仍存在
```

## 覆盖范围

```txt
页面：25
布局：2
组件：32
主题文件：7
```

## 主题文件

```txt
src/themes/index.ts
src/themes/packs/classic-paper.ts
src/themes/packs/forest-calm.ts
src/themes/packs/minimal-paper.ts
src/themes/packs/moon-garden.ts
src/themes/packs/tech-mist.ts
src/themes/schema.ts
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

v9.1 已完成主题包结构化和主题检查增强，并通过三轮复扫。
