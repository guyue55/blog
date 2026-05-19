import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function walk(dir, predicate = () => true, files = []) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return files;

  for (const item of fs.readdirSync(full, { withFileTypes: true })) {
    const rel = path.join(dir, item.name);
    if (item.isDirectory()) walk(rel, predicate, files);
    else if (predicate(rel)) files.push(rel);
  }

  return files;
}

const sourceFiles = walk('src', (file) => /\.(astro|ts|tsx|js|mjs|css)$/.test(file));

for (const file of sourceFiles) {
  const text = read(file);

  if (/href=["']\/[^"']+["']/.test(text)) {
    errors.push(`${file} contains static absolute href. Use withBase().`);
  }

  const isClient = file.endsWith('.tsx') || text.includes('<script');
  if (!isClient && /\b(window|document|localStorage)\./.test(text)) {
    errors.push(`${file} may access browser APIs during SSR.`);
  }

  for (const match of text.matchAll(/<button(?![^>]*\btype=)[^>]*>/g)) {
    errors.push(`${file} has button without explicit type: ${match[0].slice(0, 120)}`);
  }

  if (/(?<!motion-safe:)hover:-translate/.test(text)) {
    warnings.push(`${file} uses hover translate without motion-safe.`);
  }

  if (/<(?:a|button)[^>]+class(?:Name)?=["'][^"']*py-1(?:\s|["'])/.test(text)) {
    warnings.push(`${file} has clickable py-1 target; prefer py-1.5/py-2/py-3.`);
  }

  if (/shadow-2xl/.test(text) && !/md:shadow-2xl/.test(text)) {
    warnings.push(`${file} uses fixed shadow-2xl without desktop guard.`);
  }
}

const baseLayout = read('src/layouts/BaseLayout.astro');
const contentLayout = read('src/layouts/ContentLayout.astro');
if (baseLayout.includes('data-pagefind-body') && contentLayout.includes('data-pagefind-body')) {
  errors.push('BaseLayout and ContentLayout both contain data-pagefind-body, which can duplicate Pagefind indexing.');
}

const commandPalette = read('src/components/search/CommandPalette.tsx');
if (!commandPalette.includes('Pagefind excerpt is generated from this site')) {
  warnings.push('CommandPalette should document why Pagefind excerpt HTML is safe to render.');
}
if (!commandPalette.includes('withBase(searchPluginConfig.pagefindScriptPath)')) {
  errors.push('CommandPalette should load Pagefind script through withBase().');
}

const packageJson = JSON.parse(read('package.json'));
const ci = packageJson.scripts?.ci ?? '';
for (const script of ['stability:check', 'web:visual', 'mobile:visual', 'mobile:coverage', 'seo:check', 'relations:check']) {
  if (script !== 'stability:check' && !ci.includes(`npm run ${script}`)) {
    warnings.push(`npm run ci does not include ${script}.`);
  }
}

if (warnings.length) {
  console.warn('Stability guard warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('Stability guard failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Stability guard passed.');
