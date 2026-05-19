# package-lock 本地生成说明

`package-lock.json` 必须由真实 npm 安装过程生成。

我在当前环境中尝试执行：

```bash
npm install --package-lock-only --ignore-scripts
```

但命令超过当前执行环境限制，未能可靠完成。因此没有伪造 lockfile。

请在本地执行：

```bash
rm -rf node_modules package-lock.json .astro dist
npm install
npm run ci
```

然后提交：

```bash
git add package-lock.json
git commit -m "chore: add package lock"
```

不要手写或复制一个不匹配的 `package-lock.json`，否则 `npm ci` 和部署环境可能出现不可预测错误。
