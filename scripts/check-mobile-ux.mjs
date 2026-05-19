import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.join(root, file));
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

const globalCss = read('src/styles/global.css');
const requiredGlobalTokens = [
  'overflow-x: clip',
  '.skip-link',
  'prefers-reduced-motion',
  'safe-bottom',
  'touch-action: manipulation',
  ':focus-visible',
];

for (const token of requiredGlobalTokens) {
  if (!globalCss.includes(token)) {
    errors.push(`src/styles/global.css missing mobile/accessibility token: ${token}`);
  }
}

const baseLayout = read('src/layouts/BaseLayout.astro');
if (!baseLayout.includes('href="#main-content"')) {
  errors.push('BaseLayout missing skip link to #main-content.');
}
if (!baseLayout.includes('id="main-content"')) {
  errors.push('BaseLayout main element missing id="main-content".');
}

const header = read('src/components/common/SiteHeader.astro');
if (!header.includes('data-search-trigger')) {
  errors.push('SiteHeader missing search trigger.');
}
if (!/<button[^>]*data-search-trigger[^>]*class="[^"]*flex[^"]*h-11[^"]*w-11/.test(header)) {
  errors.push('SiteHeader search trigger should be visible on mobile and at least 44px.');
}
if (!header.includes("mobileNav?.querySelectorAll('a')")) {
  errors.push('Mobile navigation links should close the menu after click.');
}
if (!header.includes('safe-bottom')) {
  warnings.push('Mobile navigation should include safe-bottom padding.');
}

const search = read('src/components/search/CommandPalette.tsx');
for (const token of ['100dvh', 'safe-bottom', 'pt-16', 'max-h-[calc(100dvh']) {
  if (!search.includes(token)) {
    errors.push(`CommandPalette missing mobile layout token: ${token}`);
  }
}

const contentLayout = read('src/layouts/ContentLayout.astro');
for (const token of ['px-4', 'sm:text-3xl', 'MobileTableOfContents']) {
  if (!contentLayout.includes(token)) {
    errors.push(`ContentLayout missing mobile reading token: ${token}`);
  }
}

const mobileToc = read('src/components/content/MobileTableOfContents.astro');
if (!mobileToc.includes('py-3')) {
  warnings.push('MobileTableOfContents links should use py-3 for comfortable touch targets.');
}

const graph = read('src/components/garden/GardenGraph.astro');
if (!graph.includes("matchMedia('(max-width: 767px)'")) {
  errors.push('GardenGraph should collapse by default on small screens.');
}
if (graph.includes('min-w-[840px]') || graph.includes('min-w-[760px]')) {
  warnings.push('GardenGraph min-width is still large for mobile.');
}

const codeFiles = walk('src', (file) => /\.(astro|tsx|ts|css)$/.test(file));
for (const file of codeFiles) {
  const text = read(file);

  if (/<(?:a|button)[^>]+class(?:Name)?=["'][^"']*py-1(?:\s|["'])/.test(text)) {
    warnings.push(`${file} has clickable py-1 target; prefer py-1.5/py-2/py-3.`);
  }

  if (text.includes('min-w-[900px]') || text.includes('min-w-[840px]')) {
    warnings.push(`${file} contains very large min-width that may hurt mobile.`);
  }
}

if (!exists('src/components/search/CommandPalette.tsx')) {
  errors.push('CommandPalette is missing.');
}

if (warnings.length) {
  console.warn('Mobile UX warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('Mobile UX check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Mobile UX check passed.');
