# 开发约束

## 新增页面

页面文件只做三件事：

1. 读取数据
2. 调用 lib 处理数据
3. 组合布局和组件

不要在页面里写复杂业务逻辑。

## 新增组件

组件应该满足：

- 输入明确
- 无隐藏副作用
- 不直接读取内容集合
- 不依赖具体路由实现
- 样式和结构集中在组件内部

## 新增业务逻辑

放到 `src/lib`。

例如：

- 内容筛选
- 关系计算
- 搜索适配
- SEO 元信息
- 标签聚合

## 新增配置

放到 `src/config`。

例如：

- 导航
- 站点信息
- 内容集合
- 状态系统
- 外部链接

## 新增插件

放到 `src/plugins`。

例如：

- 评论系统
- 统计系统
- 搜索提供商
- 图片处理
- RSS 增强

## 命名建议

- 组件：PascalCase
- 工具函数：camelCase
- 配置文件：语义名，如 `site.ts`
- 页面：使用 Astro 路由约定

## 验证

提交前运行：

```bash
npm run scan
npm run validate
npm run build
```


## 内容创建 CLI

新增内容时优先使用：

```bash
npm run new -- docs "标题" --slug your-slug
```

不要手动复制旧文章再改，避免 frontmatter 缺失或字段不一致。

提交前运行：

```bash
npm run content:check
```
