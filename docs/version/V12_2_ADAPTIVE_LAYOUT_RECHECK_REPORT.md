# v12.2 自适应布局复查报告

## 复查目标

继续校验首页之外是否还有类似问题：宽屏怪异、固定版心残留、列表外壳过宽、文章阅读被误拉宽、Footer 与主体宽度不一致。

## 发现的问题

```txt
home-fold.css 仍写死 112rem
page-list-shell 仍写死 112rem
文章详情页外壳仍使用 max-w-6xl，而不是 reader-container
Footer 同时混用 wide-container 与 max-w-6xl / md:max-w-none
README / CHANGELOG 中仍有 v11.8 / v11.9 的旧宽度描述，容易误导维护
```

## 已修复

```txt
home-fold 改用 --layout-editorial-max
page-list-shell 改用 --layout-list-max
新增 --layout-list-max
文章详情页外壳改用 reader-container
Footer 移除 max-w-6xl / md:max-w-none
文档补充 v12.2 复查结论
```

## 人工结论

其他页面没有出现 v11.8 那种“整体被横向拉爆”的问题，但仍有固定宽度残留。v12.2 的目标不是继续改视觉风格，而是把这些残留收回自适应布局系统，降低后续再次失衡的概率。
