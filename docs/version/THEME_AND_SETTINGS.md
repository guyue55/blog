# 主题与站点设置系统

v5.9 新增主题与配置维护系统。

## 配置文件

```txt
src/config/site.ts
src/config/navigation.ts
src/config/content.ts
src/config/status.ts
src/config/theme.ts
src/config/images.ts
src/config/social.ts
src/config/settings.ts
```

## 站点设置页

```txt
/settings
```

这个页面不是后台，而是“配置地图”，帮助长期维护项目时快速定位应该修改的文件。

## 主题系统

新增：

```txt
src/config/theme.ts
src/components/common/ThemeScript.astro
src/components/common/ThemeToggle.astro
```

支持：

- 浅色
- 深色
- 跟随系统

主题偏好存储在：

```txt
localStorage['guyue-theme']
```

## 配置检查

```bash
npm run config:check
```

检查：

- 必要配置文件是否存在
- 生产前是否仍使用 guyue55.github.io/blog
- 社交链接是否为空

## 修改品牌色

编辑：

```txt
src/config/theme.ts
```

示例：

```ts
accent: {
  primary: '#4A6FA5',
  secondary: '#8B7CF6',
}
```

## 修改站点基础信息

编辑：

```txt
src/config/site.ts
```

## 修改导航

编辑：

```txt
src/config/navigation.ts
```

## 修改社交链接

编辑：

```txt
src/config/social.ts
```
