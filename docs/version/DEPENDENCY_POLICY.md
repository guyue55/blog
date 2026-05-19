# 依赖锁定策略

正式生产建议提交 `package-lock.json`，保证部署环境与本地一致。

## 推荐流程

```bash
rm -rf node_modules package-lock.json
npm install
npm run ci
git add package-lock.json
```

## 关键依赖

以下依赖建议不要随意升级：

```txt
astro
@astrojs/react
@astrojs/mdx
react
react-dom
tailwindcss
pagefind
```

升级前先运行：

```bash
npm run ci
npm run preview
```

## 为什么保留 package.json 中的 ^

模板项目保留 `^` 方便后续获取 patch/minor 修复；正式站点通过 `package-lock.json` 锁定实际安装版本。
