# v11.5 逐屏真实体验细节加固报告

## 目标

继续沿着人工真实体验审查方向推进，重点处理真实浏览时容易被忽略的细节：搜索弹层、页脚触控、标签/状态入口、移动目录和设置页引导。

## 修复内容

```txt
CommandPalette 增加 role="dialog"、aria-modal 和 aria-label
搜索输入增加 aria-label
搜索关闭按钮增加 aria-label 并提升触控高度
搜索无结果状态增加“进入数字花园 / 查看全部归档”两个下一步入口
SiteFooter 保持 max-w-6xl 的平稳收束，并提升页脚链接触控高度
Tags 首页标签入口提升触控高度
Status 首页状态卡片增加内边距
MobileTableOfContents 增加 aria-label 并优化说明
Settings 快速指南增加 aria-label
```

## 人工判断

这些修改不改变信息架构，但能改善真实使用：

```txt
搜索弹层更像一个可访问的对话框
搜索失败后不再让用户卡住
页脚链接在移动端更容易点
标签入口更适合手指点击
状态入口不再显得过紧
移动端文章目录语义更清晰
设置页的三步引导更明确
```

## 命令说明

本轮没有新增 npm scripts，命令文档保持 53 个 scripts。
