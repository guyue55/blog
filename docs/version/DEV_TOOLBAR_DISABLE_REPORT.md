# Astro Dev Toolbar 关闭说明

## 现象

本地运行：

```bash
npm run dev
```

页面底部出现 Astro 的悬浮开发工具栏。

它不是古月居项目里的组件，也不是页面布局的一部分，而是 Astro 在开发模式下自动注入的 Dev Toolbar。

## 作用

主要用于：

```txt
查看 Astro 版本
查看集成信息
调试项目
复制 debug info
跳转文档 / 社区 / 反馈入口
```

## 为什么关闭

当前项目正在重点打磨页面设计、布局和阅读体验。Dev Toolbar 会遮挡页面底部，影响视觉判断，而且界面是英文，不适合当前站点体验预览。

## 已处理

已在：

```txt
astro.config.mjs
```

加入：

```ts
devToolbar: {
  enabled: false,
}
```

## 结果

重新运行：

```bash
npm run dev
```

底部 Astro 悬浮工具栏不会再出现。

生产构建本来也不会包含这个工具栏。
