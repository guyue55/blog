# 阅读体验与图文节奏指南

本文档记录古月居当前的页面阅读体验策略，方便后续继续维护首页、栏目页、文章详情页和 About 页面。

## 目标

古月居的视觉方向不是高密度信息站，而是一个闲适自然、带有东方现代气质的个人创作空间。

核心目标：

```txt
图文结合
阅读舒展
自然留白
主题清晰
移动端安全
Web 端不过宽
文章详情不只是纯文字流
```

## 当前已完成的页面体验层级

```txt
首页：Hero + 创作台 + 氛围图文区 + 折叠内容模块
About：完整 About Me 页面，包含个人定位、Quick Facts、Principles、Timeline、FAQ
栏目页：VisualStoryPanel 图文氛围区，覆盖 docs / projects / ai-lab / reviews / life / ideas
文章详情页：图文 Hero、阅读摘要、封面视觉、正文纸感背景、移动端安全阅读
```

## 首页策略

首页需要承担三个职责：

```txt
快速说明这个网站是什么
展示自然闲适的主题氛围
引导进入内容地图、精选内容、项目与生活入口
```

关键组件：

```txt
src/components/home/HeroSection.astro
src/components/home/CreationDesk.astro
src/components/home/AtmosphereGallery.astro
src/components/home/ContentMap.astro
src/components/home/FeaturedContent.astro
src/components/home/ProjectShowcase.astro
src/components/home/ExtraSections.astro
```

维护原则：

```txt
不要让首页连续堆叠纯文字卡片
每隔一段内容要有图像、留白或视觉停顿
重要入口用图文卡片，不只用列表
移动端保持单列和足够间距
```

## 栏目页策略

栏目页不能只是列表页。每个主要栏目都应该先表达它的气质，再进入内容列表。

当前通用组件：

```txt
src/components/common/VisualStoryPanel.astro
```

已覆盖栏目：

```txt
src/pages/docs/index.astro
src/pages/projects/index.astro
src/pages/ai-lab/index.astro
src/pages/reviews/index.astro
src/pages/life/index.astro
src/pages/ideas/index.astro
```

维护原则：

```txt
技术文档也要有视觉缓冲
生活栏目要更有人味
AI 实验和项目页要像工作台，不只是文章列表
灵感栏目要像种子墙，有轻盈感
```

## About 页面策略

About 页面不是一句话简介，而是用户认识站长的主入口。

当前结构：

```txt
头图式自我介绍
身份与长期主题
Quick Facts
Principles
从不同角度认识我
Timeline
FAQ
```

维护原则：

```txt
避免像简历一样僵硬
保留真实生活感
用图像和入口帮助浏览
让新访客能快速理解“古月是谁”
```

## 文章详情页策略

文章详情页需要把栏目页的舒适感延续到正文阅读中。

关键文件：

```txt
src/layouts/ContentLayout.astro
src/styles/prose.css
```

当前结构：

```txt
文章图文 Hero
集合 / 状态 / 日期信息
文章标题与导语
标签
阅读信息摘要
封面图
阅读导语区
移动端目录
正文纸感阅读区域
桌面端目录
相邻内容 / 相关内容 / 反向链接
```

维护原则：

```txt
正文最大宽度不要过宽
长文前需要阅读导语或节奏缓冲
标题之间需要足够间距
代码块、表格、图片必须移动端安全
图片和封面图要服务主题，而不是装饰堆砌
```

## 图片使用原则

当前图片主要来自：

```txt
public/images/covers/*.svg
```

使用建议：

```txt
docs -> /images/covers/docs.svg
projects -> /images/covers/projects.svg
ai-lab -> /images/covers/ai-lab.svg
reviews -> /images/covers/reviews.svg
life -> /images/covers/life.svg
ideas -> /images/covers/ideas.svg
garden -> /images/covers/garden.svg
```

后续可替换为更真实的个人摄影、项目截图或手绘 SVG，但应保持：

```txt
统一比例
统一色调
不要过度商业化
不要破坏自然闲适的整体气质
```

## 检查命令

修改页面视觉或阅读体验后，建议执行：

```bash
npm run surface:adaptation:check
npm run mobile:visual
npm run web:visual
npm run page:atmosphere:check
npm run coverage:all
npm run docs:check
```

完整发布前仍执行：

```bash
npm run ci
```

## 当前已知事项

当前交付包仍未包含 `package-lock.json`。本地执行：

```bash
npm run deps:install
```

或：

```bash
npm install
```

然后提交生成的 `package-lock.json`。


## v10.8 全页面与全组件复核

v10.8 已重新覆盖检查：

```txt
页面：25
组件：35
布局：2
主题文件：8
```

复核重点：

```txt
首页图文节奏
About 页面完整度
栏目页 VisualStoryPanel 图文节奏
文章详情页阅读节奏
Web 端视觉舒适度
移动端视觉舒适度
页面 / 组件覆盖清单
全表面适配
主题系统与阅读体验文档
```


## 真实浏览器体验回归

新增检查命令：

```bash
npm run real:browser:check
```

它用于覆盖静态文件检查不容易发现的体验问题：

```txt
顶部导航 active 是否跟随当前 URL
列表筛选状态是否能与 URL 同步
无封面列表项是否仍能占满内容区
桌面版心是否过窄
文章详情页阅读节奏是否保留
主题切换状态是否有可见反馈
```

## 真实视角 QA

阅读体验相关的真实视角检查见：`docs/REAL_WORLD_QA.md`。

```bash
npm run real:perspective:check
```


## v11.3 工具型页面的图文补齐原则

除首页、栏目页和文章页外，Archive、Garden、Tags、Status、Now、Uses 这类工具型页面也需要视觉语境：

```txt
先说明页面用途
再给出图文引导
最后进入可操作列表或详情
```

这样可以避免用户从视觉丰富页面跳转后，突然进入纯工具列表而产生割裂感。

## v11.4 交互细节补充

阅读体验不仅是正文排版，也包括进入阅读前后的路径是否顺畅：

```txt
移动端目录需要有明确展开反馈
上一篇 / 下一篇不能在缺失一侧时制造空白
筛选列表应允许单独清除条件
无结果状态必须给出下一步操作
设置页应先解释操作顺序，再展示大量主题选项
```


## v11.5 搜索与入口体验补充

本轮继续从真实使用细节补齐：搜索弹层增加对话框语义和无结果入口，页脚链接、标签入口、状态入口提升触控舒适度，移动目录和设置页增加更清晰的辅助语义。

## v11.6 大屏与首页图文补充

大屏浏览不应让主要内容只缩在 1280px 中间；本轮主要页面扩展到 1680px 级别，同时保留文章正文阅读宽度，避免长文行宽过长。


## v11.7 多端阅读边界补充

不是所有页面都应该无限铺满屏幕：

```txt
首页、栏目页、聚合页、项目列表：适合更宽画布，提高图文展示效率
文章详情页：保持较窄正文宽度，避免超宽屏单行过长
设置页：扩大外层画布，但内部卡片仍保持分组阅读
移动端：优先单列、触控尺寸和折叠可达性
```

## v11.8 多端版面补充

非文章页面可以更充分利用宽屏，但文章正文仍保持较窄阅读宽度。列表、栏目和首页模块在超宽屏允许更宽或自适应分列；正文阅读区继续限制在舒适行宽内，避免一行过长。


## v11.9 首页视觉比例补充

真实截图反馈显示：解决 Web 端两侧空旷时不能简单把所有容器无限加宽。v11.9 将首页和通用宽版心重新收束，强调“更舒展但仍有版心”的策略。

```txt
超宽屏不等于全屏铺满
Hero 需要完整画面感，而不是左右两块漂浮
图文结合应优先表达内容主题
抽象代码窗只能作为气质元素，不能成为主视觉全部
```

## v12.0 自适应阅读与浏览

自动适应不是所有内容铺满屏幕。浏览型页面可以渐进扩展并自动分列；阅读型页面仍需控制行宽，确保长文可读。
