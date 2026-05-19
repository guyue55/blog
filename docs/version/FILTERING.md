# 栏目筛选系统

v5.4 新增前端即时筛选组件：

```txt
src/components/listing/ListingExplorer.tsx
```

## 支持能力

- 关键词搜索
- 标签筛选
- 状态筛选
- 年份筛选
- 清除筛选
- 空结果提示

## 数据流

```txt
pages/<collection>/index.astro
  → 读取 Content Collection
  → 归一化成 ListingExplorerItem[]
  → 传给 ListingExplorer client island
```

## 为什么做成 React island

列表页本身仍然是 Astro 静态页面，只把筛选交互局部交给 React。

这样可以保持：

- 首屏静态渲染
- 较好的性能
- 交互逻辑内聚
- 页面代码更简洁

## 后续可扩展

- URL query 同步
- 多标签组合筛选
- 排序：最新 / 最早 / 标题
- 分页或虚拟列表
- 与 Pagefind 搜索结果融合
