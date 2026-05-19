# UX 与稳定性优化报告

本轮根据产品级审查结果，完成了 P0 / P1 / P2 优化。

## 已修复

### P0：base 链接残留

已将残留静态站内链接统一改为 `withBase()`，增强 GitHub Pages 子路径部署兼容性。

涉及：

```txt
src/components/common/SiteHeader.astro
src/components/common/SiteFooter.astro
src/components/home/HeroSection.astro
src/components/home/ExtraSections.astro
```

### P1：栏目筛选 URL 同步

`ListingExplorer` 已支持：

- `q`
- `tag`
- `status`
- `year`
- `sort`

示例：

```txt
/docs?q=docker&tag=Docker&status=evergreen&year=2026&sort=newest
```

### P1：筛选丝滑度

已引入：

```txt
useDeferredValue(query)
```

减少输入时的同步渲染压力。

### P1：主题 system 模式监听

`ThemeScript` 现在会监听：

```ts
prefers-color-scheme
```

当用户选择“跟随系统”时，系统主题变化会自动同步。

### P1：数字花园图谱交互增强

`GardenGraph` 已支持：

- 按栏目筛选
- 悬浮节点高亮直接关系
- 节点详情提示
- 关系边高亮

### P1：阅读体验增强

详情页新增：

- 阅读进度条
- TOC 当前标题高亮
- 代码块复制按钮

### P2：README 整理

README 已整理为单一 H1，减少文档结构噪音。

### P2：依赖策略

新增：

```txt
DEPENDENCY_POLICY.md
```

说明正式生产建议提交 `package-lock.json`。
