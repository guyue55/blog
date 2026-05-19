# v12.0 自适应布局系统修复报告

## 背景

用户反馈“不能自动适应吗？”。前几版在固定版心和强行铺满之间调参，导致宽屏下要么两侧空旷，要么首页被横向拉得奇怪。

## 本轮原则

```txt
不再依赖单个固定 max-width
不把所有页面强行铺满
浏览页面自动扩展
阅读页面控制行宽
组件自己决定在不同宽度下的密度
```

## 主要修改

```txt
src/styles/global.css
src/components/home/HeroSection.astro
src/components/home/CreationDesk.astro
src/components/home/ContentMap.astro
docs/ADAPTIVE_LAYOUT.md
README.md
docs/MANUAL_UX_REVIEW.md
docs/READING_EXPERIENCE.md
CHANGELOG.md
package.json
```

## 体验变化

```txt
手机：保持单列和安全边距
平板：自然两列
常规桌面：保持编辑型版面
宽屏：容器渐进变宽
超宽屏：减少空旷但不把正文拉爆
首页：右侧视觉不无限放大
列表页：大屏自动分列
文章页：继续保持阅读宽度
```
