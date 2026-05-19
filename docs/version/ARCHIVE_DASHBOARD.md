# 归档与统计仪表盘

v5.8 增强了归档、标签和状态浏览体验。

## 新增文件

```txt
src/lib/content/dashboard.ts
src/components/archive/ContentDashboard.astro
src/pages/archive.astro
src/pages/tags/index.astro
src/pages/status/index.astro
```

## 能力

- 全站内容统计
- 栏目分布
- 年份回溯
- 状态分布
- 热门标签
- 最新更新
- 标签详情页即时筛选
- 状态详情页即时筛选

## 数据来源

统一从：

```txt
getAllContentEntries()
```

获取归一化内容，再用：

```txt
buildDashboardSummary()
```

生成仪表盘数据。

## 设计原则

- 归档页负责宏观概览
- 标签页负责主题索引
- 状态页负责内容生命周期
- 详情筛选复用 `ListingExplorer`
