# 维护手册

## 日常新增内容

使用脚手架：

```bash
npm run new -- docs "标题" --slug your-slug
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

新增后检查：

```bash
npm run content:check
```

## 修改站点信息

编辑：

```txt
src/config/site.ts
```

## 修改导航

编辑：

```txt
src/config/navigation.ts
```

## 修改主题

编辑：

```txt
src/config/theme.ts
src/styles/tokens.css
```

## 修改封面

编辑：

```txt
src/config/images.ts
public/images/covers/
```

## 修改内容状态

编辑：

```txt
src/config/status.ts
```

## 修改内容栏目

编辑：

```txt
src/config/content.ts
src/content.config.ts
src/pages/<collection>/
```

新增 collection 时需要同步：

- content schema
- navigation
- content config
- pages
- templates
- content CLI
- content checker
- listing page

## 发布前检查

```bash
npm run scan
npm run validate
npm run arch
npm run imports
npm run deploy:check
npm run config:check
npm run content:check
npm run typecheck
npm run lint
npm run format:check
npm run build
```

或直接：

```bash
npm run ci
```

## 常见问题

### Pagefind 开发环境不可用

正常。开发环境使用 fallback 搜索。生产构建后：

```bash
npm run build
```

会生成：

```txt
dist/pagefind/
```

### GitHub Pages 路径异常

检查：

```txt
SITE_BASE=/仓库名
```

### 内容不显示

检查：

1. frontmatter 是否完整
2. collection 是否正确
3. `npm run content:check`
4. slug 是否重复

### 深色模式异常

检查：

```txt
localStorage['guyue-theme']
```

必要时清除浏览器 localStorage。
