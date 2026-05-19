# 内容创建工作流

v5.7 新增内容脚手架 CLI。

## 新建内容

命令格式：

```bash
npm run new -- <collection> "<title>" --slug <slug>
```

可用 collection：

```txt
docs
projects
ai-lab
reviews
life
ideas
```

## 示例

### 新建技术文档

```bash
npm run new -- docs "Mac Docker 空间清理" --slug mac-docker-space-cleanup
```

生成：

```txt
src/content/docs/mac-docker-space-cleanup.mdx
```

### 新建项目

```bash
npm run new -- projects "古月居" --slug blog
```

生成：

```txt
src/content/projects/blog.mdx
```

### 新建 AI 实验

```bash
npm run new -- ai-lab "飞书 MCP 接入 ADK Agent" --slug feishu-mcp-adk
```

### 新建灵感

```bash
npm run new -- ideas "博客应该是个人创作操作系统" --slug blog-as-creative-os
```

## 交互式创建

也可以直接运行：

```bash
npm run new
```

然后按提示输入 collection、标题和 slug。

## 覆盖已有内容

默认不覆盖已有文件。如需覆盖：

```bash
npm run new -- docs "标题" --slug existing-slug --force
```

## 内容检查

```bash
npm run content:check
```

检查：

- collection 是否合法
- frontmatter 是否存在
- 必填字段是否缺失
- slug 是否重复
- cover 路径是否规范

## 推荐流程

```bash
npm run new -- docs "标题" --slug your-slug
npm run content:check
npm run dev
```
