# v11.4 人工真实交互细节修复报告

## 目标

继续按真实使用路径检查，不把脚本通过当作结论。重点处理真实浏览里会让人感觉“不顺手”的交互细节。

## 修复内容

```txt
移动菜单关闭行为
筛选控件可访问性
筛选条件单独清除
筛选无结果时的下一步操作
上一篇 / 下一篇移动端空白占位
移动端文章目录展开反馈
Now 页面默认展开第一项
Settings 页面主题设置引导
```

## 人工判断

这些问题不会一定导致构建失败，但会明显影响真实使用体验：

```txt
移动菜单打开后不知道如何快速关闭
筛选条件只能整体清空，不能单独撤销
没有结果时缺少直接操作按钮
文章只有下一篇时移动端出现空白感
移动目录展开状态反馈不足
Now 页面初始信息显得过于收缩
Settings 页面首次进入信息量过大
```

## 本轮不新增命令

npm scripts 保持 53 个，命令文档只做一致性复核。

## 仍需本地确认

建议重点打开：

```txt
移动端顶部菜单
任意栏目页 ListingExplorer
筛选无结果状态
任意文章详情页底部上一篇/下一篇
文章详情页移动目录
Now 页面
Settings 页面
```


## 最终复核

本轮继续复核并消除已发现的移动端触控 warning：

```txt
ListingExplorer 当前筛选 chip 从 py-1 提升到 py-2
real perspective audit 识别新的 setMobileMenu(false) 关闭逻辑
mobile UX / mobile coverage / stability guard 均无 warning
real perspective audit navigation warn=0
```

本轮没有新增 npm scripts，命令文档保持 53 个 scripts。
