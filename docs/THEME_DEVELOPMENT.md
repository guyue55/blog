# 主题开发指南

## 目标

主题系统用于把不同视觉气质拆成可维护的主题包。主题包负责元数据和 token，生成脚本负责输出 CSS，运行时负责切换 `data-theme`。

## 目录

```txt
src/themes/schema.ts
src/themes/index.ts
src/themes/packs/*.ts
src/themes/templates/theme-pack.template.ts
src/styles/themes.css
src/styles/themes.generated.css
scripts/create-theme-pack.mjs
scripts/generate-theme-css.mjs
scripts/check-theme-system.mjs
```

## 创建主题

```bash
npm run theme:create -- bamboo-night
```

生成：

```txt
src/themes/packs/bamboo-night.ts
```

## 注册主题

在 `src/themes/index.ts` 导入并注册：

```ts
import { bambooNightTheme } from './packs/bamboo-night';

export const visualThemes = [
  moonGardenTheme,
  classicPaperTheme,
  techMistTheme,
  forestCalmTheme,
  minimalPaperTheme,
  bambooNightTheme,
] as const;
```

## 生成 CSS

```bash
npm run theme:generate
```

生成文件：

```txt
src/styles/themes.generated.css
```

## 检查主题

```bash
npm run theme:check
```

检查内容包括：

```txt
schema 文件
主题模板
主题创建脚本
主题包字段
light / dark token
CSS selector
生成文件
Settings 切换
移动端收敛
减少动态效果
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

## 完整流程

```bash
npm run theme:create -- bamboo-night
# 编辑 src/themes/packs/bamboo-night.ts
# 在 src/themes/index.ts 注册
npm run theme:generate
npm run theme:check
npm run ci
```

## 设计建议

新增主题时尽量只改变 token，不要修改业务组件。主题差异应优先通过颜色、纸感、网格、阴影、光效和动效强度表达。


## 同步主题注册表

新增或删除主题包后，运行：

```bash
npm run theme:sync
```

该命令会扫描：

```txt
src/themes/packs/*.ts
```

并重写：

```txt
src/themes/index.ts
```

推荐完整流程：

```bash
npm run theme:create -- bamboo-night
npm run theme:sync
npm run theme:generate
npm run theme:check
npm run ci
```


## 一键主题工作流

```bash
npm run theme:workflow
```

该命令会依次执行：

```txt
theme:sync
theme:generate
theme:check
theme:drift:check
```

## 主题漂移检查

```bash
npm run theme:drift:check
```

用于检测：

```txt
src/themes/index.ts 是否已经根据 packs 同步
src/styles/themes.generated.css 是否已经根据 packs 生成
```


## 主题质量检查

```bash
npm run theme:quality:check
```

该命令会检查：

```txt
主题包 light / dark token 是否完整
生成 CSS selector 是否存在
Settings 是否接入主题预览卡片
主题预览组件是否可切换主题
```


## 主题可用性要求

主题预览和设置页必须保留：

```txt
data-visual-theme-choice
aria-pressed
aria-live
data-theme-current-summary
data-theme-active-badge
```

这些标记用于保证主题切换有状态反馈、键盘可用，并能被检查脚本覆盖。
