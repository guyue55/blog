# v10.5 栏目列表页图文化与阅读节奏升级报告

## 背景

v10.4 已经改善首页和 About 页面，但主要栏目页仍然依赖偏功能型的列表浏览。进入栏目后，图文节奏会明显变弱。

## 本轮升级

- `ListingExplorer` 支持内容封面图。
- `toListingExplorerItem` 自动注入 cover。
- 主栏目列表项从纯文本卡片升级为图文卡片。
- `reviews` 与 `ideas` 栏目页统一接入 `PageHero`。

## 影响范围

受益页面包括：

```txt
/docs
/projects
/ai-lab
/reviews
/life
/ideas
/tags/[tag]
/status/[status]
/archive 中如复用列表数据也可继续扩展
```

## 视觉收益

- 栏目页不再只是筛选器 + 纯文本列表。
- 每条内容都有集合默认封面或显式封面。
- 移动端保持单列图文卡片。
- 桌面端使用左图右文，信息层级更松弛。

## 检查

- Page atmosphere：通过
- Web visual comfort：通过
- Mobile visual comfort：通过
- Page/component coverage：通过
- Full surface adaptation：通过
- Docs consistency：通过
- Command reference：通过，命令数量未变，仍为 51 scripts
- Theme quality / drift：通过
