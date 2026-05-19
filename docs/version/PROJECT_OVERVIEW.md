# 项目总览

## 一句话

古月居是一个面向软件开发者的 AI 时代个人创作系统，融合技术文档、项目作品集、AI 实验室、产品复盘、生活随笔、灵感碎片和数字花园。

## 技术栈

- Astro
- TypeScript
- MDX
- Tailwind CSS
- React islands
- Pagefind
- RSS
- Sitemap

## 目录结构

```txt
src/
  config/        站点、导航、主题、内容、状态、图片、社交配置
  lib/           内容查询、关系计算、搜索、SEO、图片、导航路径等纯逻辑
  plugins/       插件配置与扩展点
  components/    UI 组件
  layouts/       页面布局
  pages/         Astro 路由
  content/       MDX 内容
  styles/        全局样式
  types/         共享类型
  utils/         兼容工具
scripts/         检查、审计、内容脚手架
templates/       内容模板
public/          静态资源
```

## 核心页面

```txt
/
/docs
/projects
/ai-lab
/reviews
/life
/ideas
/garden
/archive
/tags
/status
/about
/now
/uses
/settings
```

## 核心命令

```bash
npm run dev
npm run build
npm run preview
npm run new
npm run content:check
npm run config:check
npm run ci
```

## 设计原则

- 内容优先
- 静态优先
- 配置集中
- 逻辑内聚
- UI 解耦
- 可长期维护
- 可逐步增强
