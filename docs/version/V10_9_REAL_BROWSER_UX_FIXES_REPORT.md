# v10.9 真实浏览器体验问题修复报告

## 背景

用户在真实试用中发现两个此前静态检查没有充分覆盖的问题：

1. Web 页面内容没有填满页面，整体缩在中间，两侧显得空旷。
2. 点击顶部导航 / 标签切换后，页面已经切换，但导航高亮仍停留在原来的位置。

此前检查偏向文件清单、移动端溢出、组件覆盖和静态 token 校验；这类真实浏览器体验问题确实可能漏掉。

## 本轮修复

### 顶部导航 active 状态

`SiteHeader` 已从硬编码第一个导航项 active 改为根据当前 URL 判断：

```txt
Astro.url.pathname
BASE_URL 剥离
withoutTrailingSlash
isActivePath
aria-current="page"
```

现在：

- `/docs` 与 `/docs/xxx` 会高亮“技术文档”
- `/projects` 与 `/projects/xxx` 会高亮“项目”
- `/ai-lab` 与 `/ai-lab/xxx` 会高亮“AI 实验室”
- `/life` 与 `/life/xxx` 会高亮“生活随笔”
- 首页只在 `/` 高亮
- 移动端菜单也同步 active 状态

### Web 端内容过窄

已扩大主要页面与组件的桌面版心：

```txt
PageHero -> max-w-7xl
VisualStoryPanel -> max-w-7xl
主要栏目页 listing section -> max-w-7xl
archive / garden / tags / status / now / uses / about -> max-w-7xl
ListingExplorer 桌面封面列宽扩大
```

保留：

```txt
settings 页面仍保持较窄版心，避免设置表单过宽。
文章正文仍保持阅读宽度，避免长文行宽过长。
```

## 检查增强

`check-web-visual-comfort` 新增真实体验回归检查：

```txt
SiteHeader 不允许硬编码第一个导航项 active
SiteHeader 必须使用当前路径判断 active
SiteHeader 必须输出 aria-current
主要桌面页面必须使用 max-w-7xl
PageHero / VisualStoryPanel 必须使用 max-w-7xl
```

## 结论

v10.9 修复了真实试用暴露的导航高亮与桌面版心问题，并把这些问题固化进检查脚本，避免后续回归。
