# 古月居｜Guyue Blog

> 一个软件开发者在 AI 时代的个人创作系统：写代码，也写文档；做项目，也做产品；研究 AI，也认真生活。

[![Astro](https://img.shields.io/badge/Astro-5.x-ff5d01?logo=astro&logoColor=white)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61dafb?logo=react&logoColor=111)](https://react.dev/)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222?logo=github)](https://pages.github.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 项目概览

古月居是一个基于 Astro 的静态个人博客 / 数字花园 / 创作操作系统，面向技术文章、项目作品、AI 实验、产品复盘、生活随笔、灵感碎片和长期知识沉淀。

当前项目已完成：

```txt
全站页面体系
内容集合体系
静态搜索
RSS / Sitemap / SEO
GitHub Pages 部署
移动端 / Web 端体验检查
主题系统
主题包工作流
全表面适配审查
命令手册
GitHub 项目标准文件
```

## 在线部署目标

当前默认部署配置：

```txt
SITE_URL=https://guyue55.github.io
SITE_BASE=/blog
canonicalRoot=https://guyue55.github.io/blog
```

核心配置文件：

```txt
site-path.config.json
astro.config.mjs
src/config/site.ts
src/config/runtime.ts
public/robots.txt
public/site.webmanifest
.github/workflows/deploy-github-pages.yml
```

## 技术栈

```txt
Astro
TypeScript
Tailwind CSS v4
MDX
Astro Content Collections
React Islands
Pagefind
RSS
Sitemap
GitHub Pages
```

## 快速开始

```bash
npm run deps:install
npm run dev
```

浏览器访问本地开发服务即可。

## 构建与预览

```bash
npm run build
npm run preview
```

构建流程会执行：

```txt
astro build
pagefind --site dist
```

生产环境下会启用 Pagefind 静态全文搜索；开发环境使用备用搜索数据。

## 发布前检查

推荐发布前执行：

```bash
npm run ci
```

`npm run ci` 会执行项目审计、结构扫描、内容检查、SEO 检查、Web / 移动端视觉检查、主题工作流、全表面适配检查、文档检查、类型检查、格式检查和构建。

当前唯一已知本地事项：

```txt
package-lock.json is missing
```

解决方式：

```bash
npm install
```

然后提交生成的 `package-lock.json`。

## 页面结构

| 路径 | 说明 |
| --- | --- |
| `/` | 首页 |
| `/docs` | 技术文档 |
| `/projects` | 项目作品集 |
| `/ai-lab` | AI 实验室 |
| `/reviews` | 产品复盘 |
| `/life` | 生活随笔 |
| `/ideas` | 灵感碎片 |
| `/garden` | 数字花园 |
| `/archive` | 全部归档 |
| `/timeline` | 生长轨迹 |
| `/tags` | 标签索引 |
| `/tags/[tag]` | 标签聚合 |
| `/status` | 状态索引 |
| `/status/[status]` | 状态聚合 |
| `/about` | 关于 |
| `/now` | 当前状态 |
| `/uses` | 工具箱 |
| `/settings` | 站点设置和主题控制台 |
| `/rss.xml` | RSS 输出 |

## 内容目录

```txt
src/content/docs       技术文档
src/content/projects   项目作品集
src/content/ai-lab     AI 实验室
src/content/reviews    产品复盘
src/content/life       生活随笔
src/content/ideas      灵感碎片
```

内容创建：

```bash
npm run new -- docs "标题" --slug your-slug
npm run content:check
npm run relations:check
```

内容模板目录：

```txt
templates/
```

## 目录结构

```txt
.
├── .github/                  GitHub workflow、issue 模板、PR 模板、Dependabot
├── docs/                     使用文档和命令手册
├── public/                   静态资源、manifest、robots
├── scripts/                  检查脚本、内容脚手架、主题工作流
├── src/
│   ├── components/           UI 组件
│   ├── config/               站点、主题、导航、运行时配置
│   ├── content/              Astro Content Collections
│   ├── layouts/              页面布局
│   ├── lib/                  业务逻辑、内容关系、路径、搜索
│   ├── pages/                Astro 路由
│   ├── styles/               全局样式、主题样式、生成样式
│   └── themes/               主题 schema、主题包、主题模板
├── astro.config.mjs
├── package.json
├── site-path.config.json
└── tsconfig.json
```

## 阅读体验体系

当前项目已经把舒适阅读体验扩展到：

```txt
首页
About 页面
主要栏目页
文章详情页
Web 端
移动端
```

相关说明：

```txt
docs/READING_EXPERIENCE.md
docs/MANUAL_UX_REVIEW.md
```

修改页面视觉、图文节奏或文章阅读体验后，建议执行：

```bash
npm run surface:adaptation:check
npm run mobile:visual
npm run web:visual
npm run real:browser:check
npm run page:atmosphere:check
npm run coverage:all
```

## 主题系统

项目包含完整主题工作流：

```txt
主题包
主题注册表自动同步
主题 CSS 自动生成
主题漂移检测
主题质量检查
Settings 主题预览
主题可用性状态反馈
```

当前内置主题：

```txt
moon-garden      月下数字花园
classic-paper    古卷书房
tech-mist        雾感科技
forest-calm      林间闲适
minimal-paper    极简纸白
```

主题相关命令：

```bash
npm run theme:create -- bamboo-night
npm run theme:sync
npm run theme:generate
npm run theme:check
npm run theme:drift:check
npm run theme:quality:check
npm run theme:workflow
```

推荐新增主题流程：

```bash
npm run theme:create -- bamboo-night
# 编辑 src/themes/packs/bamboo-night.ts
npm run theme:workflow
npm run surface:adaptation:check
```

主题开发说明：

```txt
docs/THEME_DEVELOPMENT.md
```

## 命令手册

完整命令文档：

```txt
docs/COMMAND_REFERENCE.md
```

检查命令手册是否覆盖全部 npm scripts：

```bash
npm run docs:commands:check
```

## 真实视角 QA

多维真实体验检查文档：

```txt
docs/REAL_WORLD_QA.md
```

核心命令：

```bash
npm run real:browser:check
npm run real:perspective:check
```

覆盖普通访客、桌面用户、手机用户、内容读者、导航使用者、主题使用者、维护者和上线者等视角。

## 质量检查体系

常用检查：

```bash
npm run surface:adaptation:check
npm run mobile:visual
npm run web:visual
npm run real:browser:check
npm run coverage:all
npm run theme:workflow
npm run docs:check
npm run docs:commands:check
npm run ci
```

检查覆盖：

```txt
页面清单
布局清单
组件清单
主题文件清单
移动端固定宽度风险
横向溢出风险
按钮 type 显式性
全局滚动偏移
Settings 主题体验
主题 workflow
主题生成 CSS
内容集合
内容关系
SEO / canonical / base path
部署配置
稳定性守护
文档一致性
命令手册覆盖
```

## CI/CD

项目包含两条 GitHub Actions 流水线：

```txt
.github/workflows/ci.yml
.github/workflows/deploy-github-pages.yml
```

CI 负责 Pull Request / main push 的质量检查。

CD 负责 main push / 手动触发后的 GitHub Pages 构建和部署。

文档：

```txt
docs/CI_CD.md
```

检查：

```bash
npm run ci:cd:check
```

CI/CD 当前安装策略：

```txt
npm run deps:install
自动根据 package-lock.json 选择 npm ci 或 npm install
暂不启用 npm cache
```

提交 `package-lock.json` 后，可升级为：

```txt
npm ci
cache: npm
```

## GitHub Pages 部署

已内置 workflow：

```txt
.github/workflows/deploy-github-pages.yml
```

GitHub Pages 推荐环境：

```txt
SITE_URL=https://guyue55.github.io
SITE_BASE=/blog
```

本地模拟 GitHub Pages 构建：

```bash
SITE_URL=https://guyue55.github.io SITE_BASE=/blog npm run build
```

## GitHub 项目标准文件

本项目包含：

```txt
LICENSE
CODE_OF_CONDUCT.md
CONTRIBUTING.md
SECURITY.md
SUPPORT.md
.github/PULL_REQUEST_TEMPLATE.md
.github/ISSUE_TEMPLATE/bug_report.yml
.github/ISSUE_TEMPLATE/feature_request.yml
.github/ISSUE_TEMPLATE/config.yml
.github/dependabot.yml
.editorconfig
.nvmrc
.env.example
```

仓库标准检查：

```bash
npm run repo:standards:check
```

## 文档索引

| 文档 | 说明 |
| --- | --- |
| `docs/COMMAND_REFERENCE.md` | 全部 npm scripts 分类说明 |
| `docs/THEME_DEVELOPMENT.md` | 主题开发指南 |
| `ARCHITECTURE.md` | 架构说明 |
| `CONTENT_WORKFLOW.md` | 内容创建工作流 |
| `CONTENT_RELATIONS.md` | 内容关系系统 |
| `DEPLOYMENT.md` | 部署说明 |
| `DEPLOY_BASE_POLICY.md` | Astro site / base / canonical 策略 |
| `DEPENDENCY_POLICY.md` | 依赖锁定策略 |
| `MAINTENANCE.md` | 维护说明 |
| `LAUNCH_CHECKLIST.md` | 上线检查清单 |
| `CHANGELOG.md` | 变更记录 |

## 维护建议

日常开发：

```bash
npm run dev
```

修改内容：

```bash
npm run content:check
npm run relations:check
```

修改页面或组件：

```bash
npm run surface:adaptation:check
npm run mobile:visual
npm run web:visual
npm run real:browser:check
npm run coverage:all
```

修改主题：

```bash
npm run theme:workflow
npm run surface:adaptation:check
```

发布前：

```bash
npm run ci
```

## 当前状态

当前项目已经达到：

```txt
可本地开发
可静态构建
可 GitHub Pages 部署
可持续检查
可扩展主题
可维护命令文档
可标准化 GitHub 协作
```

后续主要工作是：

```txt
本地执行 npm install 并提交 package-lock.json
真实浏览器预览
真机移动端复核
上线后持续观察体验数据
继续补充真实内容、封面图和项目截图
```

## License

MIT. See [LICENSE](LICENSE).


## 真实浏览器体验回归

```bash
npm run real:browser:check
```

用于检查顶部导航 active 状态、列表筛选状态同步、桌面版心、无封面列表卡片宽度、文章阅读节奏和主题状态反馈。


## v11.4 继续补齐真实交互细节

本轮重点不是新增页面，而是修复真实使用时容易感觉“不顺手”的细节：移动菜单关闭行为、筛选条件单独清除、筛选空状态、上一篇/下一篇移动端空白、移动目录反馈和 Settings 页面操作顺序说明。


## v11.5 逐屏真实体验细节加固

本轮继续修复真实浏览时容易忽略的细节：搜索弹层可访问语义、搜索无结果下一步入口、页脚链接触控高度、标签 / 状态入口触控舒适度、移动端文章目录语义和 Settings 快速指南。


## v11.6 真实截图反馈修复

基于真实浏览截图反馈，修复首页折叠按钮无反应、大屏版心过窄、首页图文感不足和项目封面重复等问题。


## v11.7 全页面多端体验复核

本轮继续根据真实截图反馈修复：超宽桌面版心偏窄、首页图文仍偏抽象、折叠区依赖脚本导致点击风险、项目封面重复、列表图文比例不足等问题。

关键变化：

```txt
主浏览容器提升到约 2304px
首页折叠改为原生 details / summary
首页和 Featured 区使用更有内容语义的配图
项目展示卡片使用项目专属封面
Settings / Footer 进入宽屏适配体系
文章正文仍保留窄阅读宽度
```

## v11.8 多端真实检查补强

本轮根据“检查所有页面，以及多端”的要求继续做人工复核：超宽 Web 版心从 144rem 扩到 176rem，首页折叠区恢复真实卡片外壳，内容列表在超宽屏使用自适应双列，Footer 不再被 `max-w-6xl` 限制，PageHero 增加桌面导览卡以减少大屏空旷感。


## v11.9 首页视觉重新收束

根据真实超宽截图反馈，首页从“过度铺满”重新收束为更稳定的编辑版面：版心从 176rem 回调到 112rem，Hero 改为完整纸感大卡片，CreationDesk 改为生活场景 + 小代码窗 + 图文入口，避免页面看起来像被横向拉开的抽象 UI。

## v12.0 自适应布局系统

布局系统已从固定版心调参升级为基于 `clamp()`、CSS 变量、容器查询和组件响应策略的自适应布局。首页、列表页、栏目页会随视口渐进调整；文章正文仍保持可读行宽。

## v12.1 其他页面自适应校验

v12.1 继续校验首页之外的页面，重点修复宽屏下容易出现的同类问题：Hero 过宽、图文面板被拉开、工具页像展示板、列表横向过长，以及检查脚本只认 `wide-container` 的误判。

当前布局策略：

```txt
首页：宽屏但由组件自身控制视觉比例
栏目列表页：外层宽屏，列表内容受 page-list-shell 限制
About / Now / Uses / Settings：编辑型容器
Archive / Garden / Timeline：编辑型容器
文章详情页：阅读型容器，不拉宽正文
```

## v12.2 其他页面自适应复查

本轮继续校验首页之外的页面是否存在同类宽屏问题。复查发现主要风险不是某个页面明显变形，而是部分样式还残留固定宽度：`home-fold`、`page-list-shell`、文章外壳和 Footer 宽度语义不够统一。v12.2 已把这些收回到 `--layout-*` 自适应变量体系中。
