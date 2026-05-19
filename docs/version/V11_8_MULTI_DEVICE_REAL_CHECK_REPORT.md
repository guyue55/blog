# v11.8 多端真实检查报告

## 目标

继续检查所有页面和多端体验，重点回应前面截图暴露出的真实问题：大屏空旷、折叠区边界不清、列表横向拖得太长、页脚与主体宽度策略不一致。

## 人工检查维度

```txt
超宽桌面：页面是否仍缩在中间，列表是否横向过长
常规桌面：导航、Hero、栏目页和列表是否舒展
平板：网格是否自然降列，卡片是否拥挤
手机：折叠、筛选、触控、目录和内容宽度是否安全
```

## 实际修复

```txt
wide-container 144rem -> 176rem
新增 2400px 以上超宽屏容器规则
HomeFoldSection 增加 home-fold__shell 外壳
ListingExplorer 列表使用 content-list-grid，超宽屏 auto-fit 分列
SiteFooter 移除 max-w-6xl
ContentMap 超宽屏七列展示
PageHero 增加桌面导览卡，避免右侧空洞
```

## 保留原则

文章正文不铺满宽屏。正文仍保持 72ch 左右阅读宽度，这是阅读体验所需，不是空旷问题。
