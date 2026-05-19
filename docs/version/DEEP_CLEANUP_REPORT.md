# 深度清理报告

本轮执行的是“类似问题彻查”。

## 自动修复

- 删除未使用组件：
  - `src/components/common/FilterBar.astro`
  - `src/components/common/BaseLink.astro`
  - `src/components/cards/ListingCard.astro`

- 移除未使用导入：
  - `src/pages/tags/[tag].astro`
  - `src/pages/status/[status].astro`
  - `src/components/content/TableOfContents.astro`

- 标注兼容配置入口：
  - `src/data/site.ts`

`src/data/site.ts` 仍保留，因为现有组件通过 `data/site` 获取兼容数据；但真实配置源是：

```txt
src/config/site.ts
```

## 保留提醒

- `src/config/site.ts` 仍使用 `https://guyue55.github.io/blog`，这是上线前必须手动修改的配置。
- GitHub 社交链接为空且 disabled，这是可接受状态；需要展示时再填写。

## 原则

- 删除没有实际引用的组件，减少维护噪音。
- 保留兼容层，但明确 source of truth。
- 不为“未来可能用到”保留无引用 UI 组件。
