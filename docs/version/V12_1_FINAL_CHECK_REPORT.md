# v12.1 最终复核报告

## 复核重点

本轮重点校验 v12.0 自适应策略是否只修了首页，而其他页面仍有类似问题。

## 重点页面

```txt
About
Archive
Garden
Tags
Status
Now
Uses
Settings
Timeline
Docs / Projects / AI Lab / Reviews / Life / Ideas 栏目页
Tag / Status 详情页
文章详情页
```

## 关键修正

```txt
PageHero / VisualStoryPanel 采用 editorial-container
工具型页面和聚合页采用 editorial-container
内容列表页使用 page-list-shell 控制实际列表宽度
content-list-grid 最多两列
检查脚本识别 semantic adaptive container
```

## 检查结果

```txt
失败数：0
warning 数：0
npm scripts：53
```

## 说明

当前环境未安装 node_modules，因此没有声称 npm run build / astro check 已通过。
