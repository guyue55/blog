# 插件目录

这个目录用于放置“可插拔增强能力”，避免把非核心逻辑塞进页面组件。

建议原则：

- 插件只暴露清晰的 `setup` / `config` / `adapter` 接口
- 插件不直接依赖 UI 组件
- 插件不直接写页面路由
- 插件通过配置、工具函数或 Astro integration 接入

当前建议插件：

- `search`：Pagefind / Fuse.js / Algolia 适配
- `analytics`：Umami / Plausible / Google Analytics
- `comments`：Giscus / Twikoo / 自定义评论
- `og`：动态 OG 图片生成
