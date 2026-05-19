# 人工真实体验审查指南

本文件记录不依赖脚本时，如何从真实用户视角检查古月居。

## 桌面端优先检查

```txt
首页是否有足够视觉焦点
主要栏目页是否使用宽版心
列表页是否图文结合
Tag / Status 页面是否不显得干
Timeline 是否不是窄窄一列
顶部导航 active 是否跟随当前页面
搜索弹窗是否居中且可关闭
文章正文是否保持适合阅读的行宽
```

## 移动端优先检查

```txt
顶部栏是否拥挤
站点名是否会挤压右侧按钮
搜索、主题、菜单按钮是否易点
移动端菜单是否完整展示主要入口
菜单点击后是否关闭
列表卡片是否单列舒适
文章目录是否可展开
代码块是否横向滚动而不是撑破页面
```

## 导航检查

```txt
/ -> 首页 active
/docs 和 /docs/xxx -> 技术文档 active
/projects 和 /projects/xxx -> 项目 active
/ai-lab 和 /ai-lab/xxx -> AI 实验室 active
/reviews 和 /reviews/xxx -> 产品复盘 active
/life 和 /life/xxx -> 生活随笔 active
/ideas 和 /ideas/xxx -> 灵感碎片 active
/garden -> 数字花园 active
/about -> 关于我 active
/archive、/tags、/status -> 归档 active
```

## 文章阅读检查

```txt
文章头部是否有封面图
标题、摘要、标签是否清楚
阅读导语是否不会喧宾夺主
正文行宽是否舒适
移动端正文是否不贴边
目录是否能跳转并高亮
相关阅读、反链、上一篇下一篇是否不拥挤
```

## 主题检查

```txt
浅色 / 深色切换是否即时生效
Settings 中当前主题状态是否同步
主题按钮 active 状态是否正确
刷新页面后主题是否保持
```

## 发布前人工清单

```txt
桌面 Chrome 检查首页、栏目页、文章页
桌面 Safari 检查首页、栏目页、文章页
移动端 Chrome 检查首页、菜单、文章页
移动端 Safari 检查首页、菜单、文章页
检查 /blog 子路径部署后资源是否正常
检查 RSS、robots、manifest 是否使用正确路径
```


## v11.3 更彻底人工审查记录

本轮继续从真实访问路径审查，而不是只看检查脚本。重点关注：

```txt
首页之外的功能页是否仍然偏干
Archive / Garden / Tags / Status / Now / Uses 是否有足够图文引导
Tag / Status 聚合详情页是否像完整页面，而不是直接进入列表
移动端图谱是否仍保持默认收起
VisualStoryPanel 的跳转是否兼容 /blog 子路径
桌面端是否继续保持 max-w-7xl 的空间利用
```

### 本轮发现的问题

1. `archive / garden / tags / status / now / uses` 仍然比首页、About 和栏目页更“工具化”，缺少视觉引导。
2. `tags/[tag]` 与 `status/[status]` 直接进入列表，真实浏览时缺少上下文说明和返回入口。
3. `GardenGraph` 的移动端默认收起逻辑虽然存在，但写法和既有检查不一致，容易造成维护误判。
4. 新增视觉组件时如果直接写 `href="/xxx"`，会触发子路径部署风险；本轮已改为属性表达式并由组件内部 `withBase()` 处理。

### 本轮修复

```txt
archive：新增 PageHero + VisualStoryPanel
 garden：新增 PageHero + VisualStoryPanel
 tags/index：新增 PageHero + VisualStoryPanel，并扩展桌面标签网格
 status/index：新增 PageHero + VisualStoryPanel
 tags/[tag]：新增 PageHero + VisualStoryPanel
 status/[status]：新增 PageHero + VisualStoryPanel
 now：新增 PageHero + VisualStoryPanel
 uses：新增 PageHero + VisualStoryPanel
 GardenGraph：恢复 matchMedia 移动端默认收起判断
```

### 人工判断

这一轮把前面容易漏掉的“工具型页面”也补上了视觉语境。现在从首页进入 Archive、Garden、Tags、Status、Now、Uses 时，页面不会突然变成干列表，而是保持图文引导、上下文说明和可继续探索的入口。

## v11.4 人工继续修复记录

本轮继续按真实使用路径检查，而不是只看脚本结论。主要修复：

```txt
移动菜单支持 Escape 关闭、外部点击关闭、桌面宽度自动关闭，并同步 aria-hidden
ListingExplorer 的搜索框和下拉筛选补充 aria-label
当前筛选条件改为可单独清除的按钮
筛选无结果时提供直接清除筛选按钮
上一篇 / 下一篇在移动端不再产生空白占位
移动端文章目录的展开箭头增加 open 状态反馈
Now 页面默认展开第一项，降低进入页面后的空白感
Settings 页面增加三步主题设置说明，减少首次使用困惑
```

人工判断：这些问题都属于真实浏览时会感觉“不顺手”的细节，而不是文件结构层面的错误。


## v11.5 逐屏真实体验补充

本轮继续从真实使用细节补齐：搜索弹层增加对话框语义和无结果入口，页脚链接、标签入口、状态入口提升触控舒适度，移动目录和设置页增加更清晰的辅助语义。

## v11.6 真实截图反馈修复

根据真实截图反馈，修复首页折叠按钮初始化顺序、扩大 Web 大屏版心、为首页 Hero 增加图文卡片，并为项目内容补充差异化封面。


## v11.7 全页面多端复核记录

本轮按手机、平板、常规桌面、超宽桌面四类视口继续人工复核。重点结论：

```txt
超宽屏下 1680px 容器仍偏窄，主浏览容器扩到 144rem
首页折叠改为原生 details，避免 JS 失效时无法点击
首页图像从抽象装饰改为更贴合内容的工作台、窗边、图谱、Docker、MCP、小说编辑器插图
项目展示组件改用项目专属封面
Settings 与 Footer 也纳入宽屏布局体系
文章正文不铺满全屏，继续保持阅读行宽
```

## v11.8 多端人工检查记录

本轮重点检查桌面超宽、常规桌面、平板、手机四类视口下的真实观感。继续修复：

```txt
wide-container 从 144rem 提升到 176rem，减少超宽屏两侧空旷
HomeFoldSection 补回 home-fold__shell 卡片外壳，让折叠区有明确边界
ListingExplorer 列表在超宽屏使用 auto-fit 内容网格，避免单条横向拖得过长
SiteFooter 移除 max-w-6xl，避免页脚在大屏突然变窄
ContentMap 超宽屏改为七列，七个内容入口一屏横向铺开
PageHero 增加桌面导览卡，减少大屏 Hero 右侧空洞
```


## v11.9 真实截图反馈补充

真实截图反馈显示：解决 Web 端两侧空旷时不能简单把所有容器无限加宽。v11.9 将首页和通用宽版心重新收束，强调“更舒展但仍有版心”的策略。

```txt
超宽屏不等于全屏铺满
Hero 需要完整画面感，而不是左右两块漂浮
图文结合应优先表达内容主题
抽象代码窗只能作为气质元素，不能成为主视觉全部
```

## v12.0 自适应布局人工修正

本轮确认：单纯扩大或收窄版心都不是稳定方案。已改为自适应布局系统：容器按视口渐进变化，首页右侧视觉不无限放大，列表在大屏自动分列，文章正文保持阅读宽度。

## v12.1 其他页面自适应校验

本轮人工校验确认：v12.0 虽然修复了首页，但其他页面也可能因为过度使用宽屏容器而出现类似问题。

修复原则：

```txt
解释型页面不要过宽
聚合页不要像展示板
列表页可以宽，但列表内容必须有限制
文章正文保持阅读宽度
检查脚本必须识别语义容器，而不是只认 wide-container
```

## v12.2 复查记录

针对“其他页面是否还有类似问题”继续复查后，发现 v12.1 仍有少量固定宽度残留，不属于严重视觉错误，但会让后续维护再次回到手调宽度的老路。已修复：

```txt
home-fold 不再写死 112rem
page-list-shell 不再写死 112rem
文章详情页外壳改用 reader-container 语义容器
Footer 移除 max-w-6xl 与 wide-container 的混合约束
```

人工判断：这次不是扩大或缩小页面，而是把残留固定宽度收回到自适应变量系统里，避免同类问题反复出现。
