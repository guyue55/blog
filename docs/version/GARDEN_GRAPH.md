# 数字花园图谱

v5.5 新增静态 SVG 图谱。

## 数据来源

图谱由内容 frontmatter 自动生成，读取字段：

- `relatedProjects`
- `relatedArticles`
- `evolvedTo`
- `project`
- `relatedProject`
- 共享标签

## 文件位置

```txt
src/lib/garden/graph.ts
src/components/garden/GardenGraph.astro
src/components/garden/ContentStatsPanel.astro
src/pages/garden.astro
```

## 设计原则

- 图谱是静态生成，不依赖浏览器复杂图形库
- 页面仍然保持 Astro 静态输出
- 节点可点击跳转
- 边表示内容关系
- 后续可以升级为交互式 React/SVG 图谱

## 后续可扩展

- 拖拽节点
- 按栏目筛选
- 按标签筛选
- 节点搜索
- hover 高亮相关边
- 引入 force graph 布局
