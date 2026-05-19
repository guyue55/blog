# 自适应布局策略

本项目不再通过单个固定 `max-width` 反复调参来处理大屏和小屏，而是使用渐进式自适应布局。

## 核心规则

```txt
手机：单列、100% 宽度、低密度
平板：两列优先，避免卡片过窄
常规桌面：编辑型版心，内容集中
宽屏：容器按视口渐进放大，图文并列增强
超宽屏：保留舒适留白，模块自动分列，但正文不被横向拉长
```

## 容器

```txt
.wide-container      用于首页、栏目页、列表页等需要充分利用桌面空间的区域
.editorial-container 用于更像编辑版面的页面
.reader-container    用于文章正文等需要控制行宽的区域
```

## 自适应变量

```css
--page-gutter
--layout-max
--layout-editorial-max
--layout-readable-max
```

这些变量使用 `clamp()` 和视口宽度自动变化，避免在 1440px、1920px、3000px 等宽度下表现极端。

## 首页 Hero

首页首屏使用 `container-type: inline-size`。右侧视觉区域不会无限扩大，左侧标题也不会随超宽屏继续放大。这样可以保持“舒适博客首页”，而不是变成横向拉开的展示板。

## 列表页

列表使用 `content-list-grid`，在超宽屏自动从单列变成多列；有封面的条目保持图文结构，无封面的条目不会占用无意义封面列。

## 文章页

文章页仍然控制阅读宽度。自动适应不等于让正文铺满屏幕；长文阅读必须避免单行过长。

## v12.1 页面分类补充

自适应不等于所有页面都使用最大宽度。v12.1 将页面按真实使用场景重新分类：

```txt
wide-container：适合首页和需要横向浏览的外层区域
editorial-container：适合 About、Now、Uses、Settings、Timeline、Archive、Garden、Tags、Status
reader-container：适合文章阅读正文
page-list-shell：适合放在宽屏外层里的真实列表内容，避免列表项过长
```

`PageHero` 与 `VisualStoryPanel` 默认采用 `editorial-container`，因为它们是解释型 / 图文型模块，过宽会造成右侧空洞或视觉失衡。

内容列表可以放在较宽页面里，但列表本身不应该无限横向拉伸，因此 `content-list-grid` 在大屏最多两列。

## v12.2 复查补强：消除残留固定宽度

本轮复查发现，v12.1 已经把多数页面切换到语义容器，但仍有两个残留风险：

```txt
home-fold.css 仍保留 112rem 固定宽度
page-list-shell 仍保留 112rem 固定 max-width
```

已改为变量驱动：

```txt
.home-fold -> 使用 --layout-editorial-max
.page-list-shell -> 使用 --layout-list-max
文章页外壳 -> reader-container
Footer -> 移除 max-w-6xl 残留限制
```

布局系统现在按语义分层：

```txt
wide-container：浏览型页面外壳
editorial-container：解释型页面与图文说明
reader-container：文章阅读外壳
page-list-shell：列表内容区
```
