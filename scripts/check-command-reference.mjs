import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const docPath = path.join(root, 'docs/COMMAND_REFERENCE.md');

if (!fs.existsSync(docPath)) {
  errors.push('Missing docs/COMMAND_REFERENCE.md.');
} else {
  const doc = fs.readFileSync(docPath, 'utf8');

  for (const name of Object.keys(pkg.scripts).sort()) {
    const command = `npm run ${name}`;
    if (!doc.includes(command)) {
      errors.push(`Command reference missing script: ${command}`);
    }
  }

  for (const token of [
    '最常用命令',
    '开发与构建',
    '一键总检查',
    '项目结构与基础质量',
    '内容与关系检查',
    'UI、页面、Web 与移动端体验',
    '主题系统',
    '文档、格式、类型与代码规范',
    '推荐使用顺序',
    'package-lock.json is missing',
  ]) {
    if (!doc.includes(token)) errors.push(`Command reference missing section/token: ${token}`);
  }
}

if (!pkg.scripts?.['docs:commands:check']?.includes('check-command-reference')) {
  errors.push('package.json should expose npm run docs:commands:check.');
}

if (!pkg.scripts?.ci?.includes('npm run docs:commands:check')) {
  errors.push('ci should include npm run docs:commands:check.');
}

if (errors.length) {
  console.error('Command reference check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log(`Command reference check passed. Documented ${Object.keys(pkg.scripts).length} scripts.`);
