import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

const hasLockfile = exists('package-lock.json');

const required = [
  '.github/workflows/ci.yml',
  '.github/workflows/deploy-github-pages.yml',
  'docs/CI_CD.md',
];

for (const file of required) {
  if (!exists(file)) errors.push(`Missing CI/CD file: ${file}`);
}

if (exists('.github/workflows/ci.yml')) {
  const ci = read('.github/workflows/ci.yml');

  for (const token of [
    'name: CI',
    'pull_request:',
    'push:',
    'workflow_dispatch:',
    'permissions:',
    'contents: read',
    'concurrency:',
    'node-version-file: .nvmrc',
    'npm run deps:install',
    'npm run ci',
    'npm run theme:workflow',
    'npm run surface:adaptation:check',
    'SITE_URL: https://guyue55.github.io',
    'SITE_BASE: /blog',
  ]) {
    if (!ci.includes(token)) errors.push(`ci.yml missing token: ${token}`);
  }
}

if (exists('.github/workflows/deploy-github-pages.yml')) {
  const deploy = read('.github/workflows/deploy-github-pages.yml');

  for (const token of [
    'name: Deploy to GitHub Pages',
    'permissions:',
    'pages: write',
    'id-token: write',
    'actions/configure-pages@v5',
    'actions/upload-pages-artifact@v3',
    'actions/deploy-pages@v4',
    'node-version-file: .nvmrc',
    'npm run deps:install',
    'npm run ci',
    'path: ./dist',
    'SITE_URL: https://guyue55.github.io',
    'SITE_BASE: /blog',
  ]) {
    if (!deploy.includes(token)) errors.push(`deploy-github-pages.yml missing token: ${token}`);
  }
}

if (exists('.github/workflows/ci.yml')) {
  const ci = read('.github/workflows/ci.yml');
  if (!hasLockfile && ci.includes('cache: npm')) {
    errors.push('ci.yml enables npm cache but package-lock.json is missing.');
  }
  if (!ci.includes('npm run deps:install')) {
    errors.push('ci.yml should use npm run deps:install.');
  }
}

if (exists('.github/workflows/deploy-github-pages.yml')) {
  const deploy = read('.github/workflows/deploy-github-pages.yml');
  if (!hasLockfile && deploy.includes('cache: npm')) {
    errors.push('deploy-github-pages.yml enables npm cache but package-lock.json is missing.');
  }
  if (!deploy.includes('npm run deps:install')) {
    errors.push('deploy-github-pages.yml should use npm run deps:install.');
  }
}

if (exists('docs/CI_CD.md')) {
  const docs = read('docs/CI_CD.md');
  for (const token of [
    'CI/CD 指南',
    '.github/workflows/ci.yml',
    '.github/workflows/deploy-github-pages.yml',
    'npm run ci',
    'GitHub Pages',
    'Branch protection',
    'package-lock.json',
  ]) {
    if (!docs.includes(token)) errors.push(`docs/CI_CD.md missing token: ${token}`);
  }
}

const pkg = JSON.parse(read('package.json'));
if (!pkg.scripts?.['ci:cd:check']?.includes('check-ci-cd')) {
  errors.push('package.json should expose npm run ci:cd:check.');
}

if (!pkg.scripts?.ci?.includes('npm run ci:cd:check')) {
  errors.push('ci should include npm run ci:cd:check.');
}

if (errors.length) {
  console.error('CI/CD check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('CI/CD check passed.');
