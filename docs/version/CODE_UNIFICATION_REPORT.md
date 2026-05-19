# v6.6 代码层统一化报告

## 审查维度

本轮重点检查：

- 配置源是否统一
- data/config 边界是否清晰
- utils/lib 边界是否清晰
- frontmatter 读取是否重复
- collection 展示是否统一
- 路径处理是否统一
- 类型是否存在 `any`
- Map 是否有泛型
- 页面模板是否重复且难维护

## 已完成

### 1. 配置源统一

运行配置统一到：

```txt
src/config/*
```

`src/data/*` 只保留兼容 re-export，不再作为页面和组件的主要导入入口。

新增：

```txt
src/config/home.ts
```

并迁移首页数据到配置层。

### 2. 逻辑层统一

页面和组件不再直接消费 `src/utils/*`。

新增正式入口：

```txt
src/lib/content/taxonomy.ts
src/lib/content/frontmatter.ts
src/lib/content/sort.ts
src/lib/date/format.ts
```

`src/utils/*` 仅作为兼容 re-export。

### 3. Frontmatter 读取统一

6 个栏目列表页统一使用：

```ts
toListingExplorerItem()
```

6 个栏目详情页统一使用：

```ts
readTitle()
readDescription()
readDate()
readTags()
readStatus()
readCover()
readImage()
toRelationInput()
```

避免每个页面重复写：

```ts
const data = entry.data as any
```

### 4. Collection 传参统一

详情页 `collection` 统一传内部 key：

```txt
docs
projects
ai-lab
reviews
life
ideas
```

展示层再用中文 label。

这可以保证：

- 封面 fallback 正确
- 中文栏目标签正确
- 关系计算一致
- URL 生成一致

### 5. 类型统一

核心代码中已清理：

```txt
any: 0
new Map() 未泛型: 0
```

改用：

```ts
ContentDataRecord = Record<string, unknown>
```

并通过类型守卫读取字段。

### 6. 路径策略统一

复核结果：

```txt
静态绝对 href: 0
疑似未 base-aware 动态 href: 0
未使用 withBase: 0
```

## 最终扫描结果

```txt
data imports: 0
site imports from data/site: 0
utils imports: 0
any files: 0
untyped Map: 0
unused withBase: 0
static href: 0
dynamic href suspect: 0
```

## 结论

v6.6 后，项目代码层的主要边界已经清晰：

```txt
config = 配置源
lib = 业务逻辑
components = UI
layouts = 页面结构
pages = 路由编排
utils = 兼容 re-export
data = 兼容 re-export / 非核心数据过渡层
```

后续新增代码时，应优先使用 `config/*` 和 `lib/*`，避免重新引入双入口。
