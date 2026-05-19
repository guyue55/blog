# v8.0 稳定性守护与彻底检查报告

## 本轮目标

继续彻底检查，不遗漏，同时保持 Web 页面、移动端和系统稳定性。

## 本轮发现并修复

### 1. Pagefind 重复索引风险

原来：

```txt
BaseLayout main: data-pagefind-body
ContentLayout article: data-pagefind-body
```

内容页可能出现嵌套索引区域。

已处理：

```txt
BaseLayout main 移除 data-pagefind-body
ContentLayout article 保留 data-pagefind-body
```

### 2. button type

以下按钮补充：

```txt
type="button"
```

覆盖：

```txt
SiteHeader 搜索按钮
SiteHeader 移动菜单按钮
Hero 搜索按钮
CommandPalette 关闭按钮
```

避免未来放入表单上下文后被浏览器默认当作 submit。

### 3. 动效舒适度

Hero 区域 hover 位移改为：

```txt
motion-safe:hover:-translate-y-0.5
```

尊重系统减少动态效果设置。

### 4. Pagefind excerpt 说明

`dangerouslySetInnerHTML` 仅用于 Pagefind 自站静态索引生成的 excerpt，已加入注释说明来源。

### 5. 检查脚本修复

移动端检查脚本原来对搜索按钮属性顺序过于严格。补 `type="button"` 后误判。

已修复为支持任意属性顺序。

## 新增稳定性检查

```bash
npm run stability:check
```

检查范围：

```txt
静态绝对 href
SSR 浏览器 API
button type
Pagefind 重复 data-pagefind-body
Pagefind 脚本 base 路径
hover 位移 motion-safe
可点击 py-1 风险
固定 shadow-2xl 风险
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


## 结论

三轮复扫全部通过。唯一仍需本地处理的是真实生成 `package-lock.json`。
