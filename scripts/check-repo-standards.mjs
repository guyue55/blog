import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

const requiredFiles = [
  'README.md',
  'LICENSE',
  'CODE_OF_CONDUCT.md',
  'CONTRIBUTING.md',
  'SECURITY.md',
  'SUPPORT.md',
  '.editorconfig',
  '.nvmrc',
  '.env.example',
  '.github/PULL_REQUEST_TEMPLATE.md',
  '.github/ISSUE_TEMPLATE/bug_report.yml',
  '.github/ISSUE_TEMPLATE/feature_request.yml',
  '.github/ISSUE_TEMPLATE/config.yml',
  '.github/dependabot.yml',
  '.github/workflows/deploy-github-pages.yml',
  'docs/COMMAND_REFERENCE.md',
  'docs/GITHUB_PROJECT_BEST_PRACTICES.md',
  '.github/workflows/ci.yml',
  'docs/CI_CD.md',
];

for (const file of requiredFiles) {
  if (!exists(file)) errors.push(`Missing standard project file: ${file}`);
}

if (exists('README.md')) {
  const readme = read('README.md');
  for (const token of [
    '项目概览',
    '技术栈',
    '快速开始',
    '发布前检查',
    '页面结构',
    '内容目录',
    '目录结构',
    '主题系统',
    '命令手册',
    'GitHub Pages 部署',
    'GitHub 项目标准文件',
    '维护建议',
    'License',
  ]) {
    if (!readme.includes(token)) errors.push(`README missing section: ${token}`);
  }
}

if (exists('.github/dependabot.yml')) {
  const dependabot = read('.github/dependabot.yml');
  for (const token of ['package-ecosystem: "npm"', 'package-ecosystem: "github-actions"', 'weekly']) {
    if (!dependabot.includes(token)) errors.push(`dependabot.yml missing token: ${token}`);
  }
}

if (exists('.env.example')) {
  const envExample = read('.env.example');
  if (!envExample.includes('SITE_URL=') || !envExample.includes('SITE_BASE=')) {
    errors.push('.env.example should document SITE_URL and SITE_BASE.');
  }
  if (/API_KEY|TOKEN|SECRET|PASSWORD/.test(envExample) && !envExample.includes('template')) {
    errors.push('.env.example appears to contain secret-like keys; keep it as a template only.');
  }
}

if (exists('.nvmrc') && read('.nvmrc').trim() !== '20') {
  errors.push('.nvmrc should pin Node.js 20 for GitHub Actions parity.');
}

const pkg = JSON.parse(read('package.json'));
if (!pkg.scripts?.['repo:standards:check']?.includes('check-repo-standards')) {
  errors.push('package.json should expose npm run repo:standards:check.');
}

if (!pkg.scripts?.ci?.includes('npm run repo:standards:check')) {
  errors.push('ci should include npm run repo:standards:check.');
}

if (errors.length) {
  console.error('Repository standards check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log(`Repository standards check passed. Checked ${requiredFiles.length} standard files.`);
