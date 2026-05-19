# 古月居架构说明

## 目标

项目需要满足：

- 模块化
- 插件化
- 高内聚低耦合
- 结构清晰
- 易于阅读
- 易于长期维护

## 分层结构

```txt
src/
  config/        全局配置层：站点、导航、内容集合、状态
  lib/           纯逻辑层：内容查询、归一化、SEO、搜索、关系计算
  plugins/       插件配置与扩展点
  types/         共享类型
  components/    UI 组件层
  layouts/       页面布局层
  pages/         路由层
  content/       内容数据层
  styles/        样式层
  utils/         兼容层 / 轻量工具
```

## 依赖方向

推荐依赖方向：

```txt
pages → layouts → components → config
pages → lib → config
components → lib/config
content → 不依赖代码
```

禁止或尽量避免：

```txt
components → pages
lib → components
config → components
content → lib
```

## 模块职责

### config

集中管理可变配置，避免散落在组件里。

- `site.ts`：站点基础信息
- `navigation.ts`：导航配置
- `content.ts`：内容集合配置
- `status.ts`：内容状态配置

### lib

只做纯逻辑，不关心 UI。

- `lib/content`：内容归一化、内容查询
- `lib/relations`：内容关系、反向链接、灵感演化路径
- `lib/seo`：SEO 元信息
- `lib/search`：搜索 fallback、路由类型识别

### plugins

用于存放可插拔能力的配置和适配器。

当前已有：

- `plugins/search.ts`

未来可增加：

- `plugins/analytics.ts`
- `plugins/comments.ts`
- `plugins/og.ts`
- `plugins/rss.ts`

### components

只负责展示和局部交互，不直接承担复杂业务逻辑。

建议：

- `common`：基础 UI
- `home`：首页组件
- `cards`：卡片组件
- `content`：内容详情组件
- `search`：搜索 UI

### pages

只做路由编排：

- 获取数据
- 调用 lib
- 组合 layout 和 components

页面不应该堆复杂算法。

## 内容归一化

不同 collection 的字段不同：

- docs 使用 `title`
- projects 使用 `name`
- projects 使用 `startDate`
- 其他内容使用 `date`

所以统一通过：

```ts
normalizeContentEntry()
```

归一化成：

```ts
{
  collection,
  title,
  description,
  date,
  tags,
  status,
  href
}
```

这样 UI 不需要关心原始 collection 的字段差异。

## 关系系统

关系系统独立在：

```txt
src/lib/relations
```

支持：

- 相关文章
- 关联项目
- 反向链接
- 灵感演化路径

它只依赖内容查询，不依赖 UI。

## 插件化策略

插件不是一定要写成 Astro Integration。第一阶段采用“配置 + 适配器”模式，更轻量。

示例：

```ts
export const searchPluginConfig = {
  provider: 'pagefind',
  pagefindScriptPath: '/pagefind/pagefind.js',
  excerptLength: 18,
};
```

如果以后要换 Algolia，只改 search 插件和搜索适配层，不改页面结构。

## 约束

1. UI 组件不直接读取 `astro:content`
2. 复杂内容逻辑放到 `lib`
3. 可变站点信息放到 `config`
4. 页面只做组合，不写复杂业务
5. 内容关系通过 frontmatter 声明
6. 搜索、评论、统计等增强能力走 plugins
