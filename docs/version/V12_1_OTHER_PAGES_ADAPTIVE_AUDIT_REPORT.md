# v12.1 其他页面自适应问题校验与修复报告

## 校验目标

以 v12.0 首页自适应修复为基准，继续校验其他页面是否存在同类问题：

```txt
宽屏下页面被拉成展示板
Hero / 图文面板右侧空洞
聚合页、工具页、About 页过度使用宽版心
列表项在超宽屏横向过长
检查脚本仍把“越宽越好”当成唯一正确策略
```

## 人工结论

其他页面确实存在同类风险，主要不是构建错误，而是布局语义不够精细：

```txt
About / Now / Uses / Settings / Timeline 更适合 editorial-container
Archive / Garden / Tags / Status 更适合收束后的 editorial-container
栏目列表可以保留宽一些，但列表内容本身需要 page-list-shell 限制
PageHero 与 VisualStoryPanel 不应该默认铺到最宽
content-list-grid 不应该在超宽屏无限 auto-fit 到三列或更多
```

## 已修复

```txt
1. PageHero 从 wide-container 改为 editorial-container，避免栏目页顶部横向空洞。
2. VisualStoryPanel 从 wide-container 改为 editorial-container，避免图文面板过度拉宽。
3. About / Archive / Garden / Tags / Status / Now / Uses / Settings / Timeline 改为 editorial-container。
4. 栏目页和 Tag/Status 详情页的 ListingExplorer 外层增加 page-list-shell。
5. content-list-grid 改为最多两列，避免超宽屏生成过多列。
6. 全局布局变量从“强铺开”改成更保守的渐进自适应。
7. real browser / web visual / real perspective 检查脚本改为识别 semantic adaptive container，而不是只认 wide-container。
```

## 页面分类策略

```txt
首页：保留 wide-container，但由 home-hero-grid 控制视觉区，不无限放大
栏目列表页：外层 wide-container，列表内容使用 page-list-shell 限制
About / Now / Uses / Settings：editorial-container，避免像展示板
Archive / Garden / Timeline：editorial-container，避免图谱和时间线过度拉宽
Tags / Status 聚合页：editorial-container，保持索引页密度
文章详情页：保留阅读宽度，不参与宽屏铺开
```

## 非目标

```txt
不把所有页面铺满屏幕
不把文章正文拉宽
不为了减少留白而牺牲阅读行宽
不让检查脚本继续把 wide-container 当成唯一合格标准
```
