# 图片与封面系统

v5.6 新增统一图片系统。

## 配置

```txt
src/config/images.ts
```

集中管理：

- 默认 OG 图
- 默认封面
- 各栏目默认封面
- 图片 sizes

## 工具函数

```txt
src/lib/images/assets.ts
```

提供：

```ts
getDefaultCover(collection)
resolveCover(cover, collection)
resolveOgImage(image, cover, collection)
```

## 组件

```txt
src/components/common/ResponsiveImage.astro
src/components/common/CoverImage.astro
```

## 内容 frontmatter 建议

```yaml
cover: /images/covers/docs.svg
image: /og/custom-og.svg
```

规则：

1. `image` 优先用于 OG。
2. 没有 `image` 时使用 `cover`。
3. 没有 `cover` 时使用栏目默认封面。
4. 没有栏目匹配时使用 `default.svg`。

## 图片目录建议

```txt
public/images/covers/
public/images/projects/
public/images/life/
public/images/og/
public/og/
```

## 推荐规格

封面图：

```txt
1200 × 630
```

项目截图：

```txt
1440 × 900
```

生活照片：

```txt
1600px 宽以内
```

## 后续可扩展

- 自动生成 OG 图片
- 图片压缩脚本
- blur placeholder
- Astro Image 集成
- 响应式 srcset
