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

for (const file of [
  'scripts/install-deps.mjs',
  '.github/workflows/ci.yml',
  '.github/workflows/deploy-github-pages.yml',
  'docs/CI_CD.md',
  'docs/COMMAND_REFERENCE.md',
]) {
  if (!exists(file)) errors.push(`Missing dependency strategy file: ${file}`);
}

const installer = read('scripts/install-deps.mjs');
for (const token of ['package-lock.json', 'npm ci', 'npm install', 'spawnSync']) {
  if (!installer.includes(token)) errors.push(`install-deps.mjs missing token: ${token}`);
}

const ci = read('.github/workflows/ci.yml');
const deploy = read('.github/workflows/deploy-github-pages.yml');
for (const [name, text] of [['ci.yml', ci], ['deploy-github-pages.yml', deploy]]) {
  if (!text.includes('npm run deps:install')) errors.push(`${name} should use npm run deps:install.`);
  if (text.includes('run: npm install')) errors.push(`${name} should not call npm install directly.`);
  if (text.includes('run: npm ci')) errors.push(`${name} should not call npm ci directly.`);
}

const docs = read('docs/CI_CD.md') + '\n' + read('docs/COMMAND_REFERENCE.md');
for (const token of ['npm run deps:install', 'package-lock.json', 'npm ci', 'npm install']) {
  if (!docs.includes(token)) errors.push(`Dependency strategy docs missing token: ${token}`);
}

const pkg = JSON.parse(read('package.json'));
if (!pkg.scripts?.['deps:install']?.includes('install-deps')) {
  errors.push('package.json should expose npm run deps:install.');
}
if (!pkg.scripts?.['deps:strategy:check']?.includes('check-deps-install-strategy')) {
  errors.push('package.json should expose npm run deps:strategy:check.');
}
if (!pkg.scripts?.ci?.includes('npm run deps:strategy:check')) {
  errors.push('ci should include npm run deps:strategy:check.');
}

if (errors.length) {
  console.error('Dependency install strategy check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Dependency install strategy check passed.');
