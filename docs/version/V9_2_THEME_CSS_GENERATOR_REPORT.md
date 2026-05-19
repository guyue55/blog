# v9.2 主题 CSS 自动生成报告

## 目标

把 v9.1 的主题包结构进一步闭环：主题包不再只是 metadata 和 token 存储，而是可以自动生成 CSS token 文件，减少手动维护 CSS selector 的重复工作。

## 已新增

```txt
scripts/generate-theme-css.mjs
src/styles/themes.generated.css
```

## 已调整

```txt
src/styles/themes.css
scripts/check-theme-system.mjs
package.json
```

## 生成机制

`generate-theme-css.mjs` 会读取：

```txt
src/themes/packs/*.ts
```

并生成：

```txt
src/styles/themes.generated.css
```

生成内容包括：

```txt
:root, [data-theme='moon-garden']
[data-theme='classic-paper']
[data-theme='tech-mist']
[data-theme='forest-calm']
[data-theme='minimal-paper']
.dark[data-theme='moon-garden'], .dark
.dark[data-theme='classic-paper']
.dark[data-theme='tech-mist']
.dark[data-theme='forest-calm']
.dark[data-theme='minimal-paper']
```

## themes.css 职责变化

`themes.css` 现在只负责：

```txt
导入 themes.generated.css
color-scheme
data-motion
移动端 immersive 收敛
prefers-reduced-motion
```

## 新增命令

```bash
npm run theme:generate
```

## CI 变化

CI 中已调整为：

```txt
npm run theme:generate
npm run theme:check
```

## 新增主题流程

```txt
1. 新建主题包
2. 在注册表中注册
3. 运行 theme:generate
4. 运行 theme:check
```

## 覆盖范围

```txt
页面：25
布局：2
组件：32
主题文件：7
```

## 三轮复扫

## 第 1 轮复扫
- 失败数：0
- warning 数：1
  - `node scripts/check-production-readiness.mjs`：Production readiness warnings:

## 第 2 轮复扫
- 失败数：0
- warning 数：1
  - `node scripts/check-production-readiness.mjs`：Production readiness warnings:

## 第 3 轮复扫
- 失败数：0
- warning 数：1
  - `node scripts/check-production-readiness.mjs`：Production readiness warnings:


## 残留扫描

```txt
旧项目子路径残留：0
运行配置或文档示例域名残留：0
```

## 结论

v9.2 已完成主题 CSS 自动生成闭环，并通过三轮复扫。
