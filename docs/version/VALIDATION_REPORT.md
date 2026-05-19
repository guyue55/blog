# 古月居项目离线验证报告

## 结论

- 已执行离线静态检查。
- 未执行真正的 `astro check`、ESLint 或 `npm run build`，因为当前环境没有安装项目依赖，也不能联网安装 npm 包。
- 这份报告不能替代本地完整构建验证，但能覆盖常见模板语法、frontmatter、路由和配置风险。

## 已检查项

- JSON 配置解析：package.json / tsconfig.json / site.webmanifest
- MDX frontmatter 基础结构与必填字段
- Astro 模板高风险语法：裸 `{}`、`<pre>` 中对象字面量、Pagefind 静态 import
- TS / TSX 高风险 import
- React / ReactDOM 版本一致性
- 主要内部链接存在性
- 自定义扫描脚本 `node scripts/scan-project.mjs`

## 错误

- 未发现阻断级错误。

## 警告

- 未发现明显警告。

## 自定义扫描输出

```txt
Static scan passed: no known high-risk runtime/template issues found.
```

## 本地建议执行

```bash
rm -rf node_modules package-lock.json .astro dist
npm install
npm run scan
npm run build
npm run preview
```

## 说明

真正的语法、类型、构建验证需要在本地依赖安装完成后执行。建议再补充 `astro check` 和 ESLint。
