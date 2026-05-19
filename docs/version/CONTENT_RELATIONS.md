# 内容关联系统

第四版开始，古月居支持从内容 frontmatter 中自动生成关系。

## 支持字段

### relatedProjects

关联项目。

```yaml
relatedProjects: [古月居, 小说 AI 重构器]
```

### relatedArticles

关联文章、文档、复盘或实验。

```yaml
relatedArticles: [飞书 MCP 如何接入 Agent]
```

### evolvedTo

主要用于灵感碎片，表示这个想法后来长成了什么。

```yaml
evolvedTo: [古月居]
```

### project / relatedProject

产品复盘和 AI 实验里可以直接指向项目。

```yaml
project: 小说 AI 重构器
relatedProject: 古月居
```

## 自动生成内容

- 详情页底部的“相关内容”
- 详情页底部的“被这些内容提到”
- `/garden` 页面里的项目关系
- `/garden` 页面里的灵感演化路径

## 匹配规则

系统会同时根据以下信息计算关系：

1. 手动关系字段
2. 相同标签
3. 项目名 / slug
4. 文章标题 / slug

## 建议

- 项目名尽量稳定
- 重要项目可以手动写 relatedProjects
- 灵感变成项目后，给灵感加 evolvedTo
- 技术文档中可以关联项目或复盘
