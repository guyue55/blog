# Content Schema 修复报告

## 问题

本地运行：

```bash
npm run dev
```

时报错：

```txt
InvalidContentEntryDataError
ideas → documentation-compound-interest
status: Invalid enum value. Expected 'seed' | 'sprout' | 'growing' | 'grown' | 'archived', received 'evergreen'
```

## 原因

`evergreen` 是 `docs` 集合合法状态，但不是 `ideas` 集合合法状态。

`ideas` 合法状态为：

```txt
seed
sprout
growing
grown
archived
```

## 修复

已将：

```yaml
status: evergreen
```

改为：

```yaml
status: grown
```

文件：

```txt
src/content/ideas/documentation-compound-interest.mdx
```

## 额外加固

已增强：

```txt
scripts/check-content.mjs
```

新增 enum 校验，以后类似错误会在：

```bash
npm run content:check
```

阶段直接暴露，而不是等到 `astro dev` 才报错。
