# v9.6 主题预览与质量诊断报告

## 目标

在 v9.5 主题工作流闭环基础上，继续提升主题切换的可视化体验，并加入主题质量诊断，保证主题包、生成 CSS、Settings 预览和移动端体验一致。

## 已新增

```txt
src/components/settings/ThemePreviewCard.astro
scripts/check-theme-quality.mjs
```

## 已调整

```txt
src/pages/settings.astro
scripts/theme-workflow.mjs
scripts/check-theme-system.mjs
scripts/check-page-component-coverage.mjs
package.json
README.md
docs/THEME_DEVELOPMENT.md
CHANGELOG.md
```

## Settings 页面变化

视觉主题区域现在使用主题预览卡片，展示：

```txt
主题名称
主题描述
推荐动效
标签
浅色 token 预览
暗色小徽记
颜色 swatches
点击切换主题
```

## 新增命令

```bash
npm run theme:quality:check
```

## 质量检查覆盖

```txt
主题包 light / dark token 完整性
明暗关键 token 差异
生成 CSS selector 是否存在
registry 是否包含主题
Settings 是否使用 ThemePreviewCard
ThemePreviewCard 是否保留 data-visual-theme-choice
```

## theme:workflow 更新

现在包含：

```txt
sync-theme-registry
generate-theme-css
check-theme-system
check-theme-drift
check-theme-quality
```

## 覆盖范围

```txt
页面：25
布局：2
组件：33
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

v9.6 已完成主题预览和主题质量诊断，并通过三轮复扫。
