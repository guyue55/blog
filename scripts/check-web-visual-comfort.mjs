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

const pages = [
  'src/pages/index.astro',
  'src/pages/docs/index.astro',
  'src/pages/docs/[...slug].astro',
  'src/pages/projects/index.astro',
  'src/pages/projects/[...slug].astro',
  'src/pages/ai-lab/index.astro',
  'src/pages/ai-lab/[...slug].astro',
  'src/pages/reviews/index.astro',
  'src/pages/reviews/[...slug].astro',
  'src/pages/life/index.astro',
  'src/pages/life/[...slug].astro',
  'src/pages/ideas/index.astro',
  'src/pages/ideas/[...slug].astro',
  'src/pages/garden.astro',
  'src/pages/archive.astro',
  'src/pages/tags/index.astro',
  'src/pages/tags/[tag].astro',
  'src/pages/status/index.astro',
  'src/pages/status/[status].astro',
  'src/pages/about.astro',
  'src/pages/now.astro',
  'src/pages/uses.astro',
  'src/pages/timeline.astro',
  'src/pages/settings.astro',
];

const components = walk('src/components', (file) => /\.(astro|tsx)$/.test(file));

for (const page of pages) {
  if (!exists(page)) errors.push(`Missing page: ${page}`);
}

if (components.length < 20) {
  warnings.push(`Expected broad component coverage, found only ${components.length} components.`);
}

for (const page of pages.filter(exists)) {
  const text = read(page);

  if (/grid gap-8/.test(text) && /md:grid-cols/.test(text)) {
    warnings.push(`${page} has wide grid gap-8 with desktop columns; confirm visual rhythm.`);
  }

  if (/href=["']\/[^"']+["']/.test(text)) {
    errors.push(`${page} contains static absolute href.`);
  }
}

const contentLayout = read('src/layouts/ContentLayout.astro');
if (!contentLayout.includes('lg:grid-cols-[minmax(0,72ch)_230px]')) {
  warnings.push('ContentLayout desktop reading grid should use 72ch content plus 230px TOC.');
}

const proseCss = read('src/styles/prose.css');
if (!proseCss.includes('grid-template-columns: minmax(0, 72ch) 230px;')) {
  warnings.push('prose.css article-reading-grid desktop columns should match ContentLayout.');
}

const search = read('src/components/search/CommandPalette.tsx');
if (!search.includes('sm:rounded-[2rem]')) {
  warnings.push('CommandPalette should use smaller mobile radius and larger desktop radius.');
}


const header = read('src/components/common/SiteHeader.astro');
for (const token of ['Astro.url.pathname', 'isActivePath', 'aria-current={active ? \'page\' : undefined}', 'withoutTrailingSlash']) {
  if (!header.includes(token)) errors.push(`SiteHeader missing active navigation token: ${token}`);
}
if (header.includes('index === 0 ?')) {
  errors.push('SiteHeader must not hard-code the first navigation item as active.');
}

const widePages = [
  'src/pages/docs/index.astro',
  'src/pages/projects/index.astro',
  'src/pages/ai-lab/index.astro',
  'src/pages/reviews/index.astro',
  'src/pages/life/index.astro',
  'src/pages/ideas/index.astro',
  'src/pages/archive.astro',
  'src/pages/garden.astro',
  'src/pages/tags/index.astro',
  'src/pages/status/index.astro',
  'src/pages/about.astro',
];
for (const page of widePages) {
  if (exists(page) && !/(max-w-7xl|wide-container|editorial-container|adaptive-container)/.test(read(page))) {
    errors.push(`${page} should use semantic adaptive container to avoid a cramped desktop layout.`);
  }
}

const pageHero = read('src/components/common/PageHero.astro');
if (!/(max-w-7xl|wide-container|editorial-container|adaptive-container)/.test(pageHero)) errors.push('PageHero should use semantic adaptive container on desktop.');
const visualStoryPanel = read('src/components/common/VisualStoryPanel.astro');
if (!/(max-w-7xl|wide-container|editorial-container|adaptive-container)/.test(visualStoryPanel)) errors.push('VisualStoryPanel should use semantic adaptive container on desktop.');

const footer = read('src/components/common/SiteFooter.astro');
if (!/(max-w-6xl|wide-container|editorial-container|adaptive-container)/.test(footer)) {
  errors.push('SiteFooter should have an explicit desktop container width.');
}

const settings = read('src/pages/settings.astro');
if (settings.includes('grid gap-8')) {
  warnings.push('Settings page should avoid grid gap-8 for calmer desktop density.');
}
if (settings.includes('max-w-7xl')) {
  warnings.push('Settings page should stay narrower than semantic adaptive container.');
}

const creationDesk = exists('src/components/home/CreationDesk.astro') ? read('src/components/home/CreationDesk.astro') : '';
if (creationDesk && !creationDesk.includes('md:rounded-[2rem]')) {
  warnings.push('CreationDesk should keep desktop large radius while using softer mobile radius.');
}

const extra = read('src/components/home/ExtraSections.astro');
const heavyShadowCount = (extra.match(/shadow-xl|shadow-2xl/g) ?? []).length;
if (heavyShadowCount > 2) {
  warnings.push(`ExtraSections has ${heavyShadowCount} heavy shadows; desktop visual hierarchy may be too heavy.`);
}

for (const component of components) {
  const text = read(component);

  if (/rounded-\[2rem\]/.test(text) && !/md:rounded-\[2rem\]|sm:rounded-\[2rem\]/.test(text)) {
    warnings.push(`${component} uses fixed rounded-[2rem] without responsive radius.`);
  }

  if (/shadow-2xl/.test(text) && !/md:shadow-2xl/.test(text)) {
    warnings.push(`${component} uses fixed shadow-2xl without desktop-only guard.`);
  }
}

if (warnings.length) {
  console.warn('Web visual comfort warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('Web visual comfort check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log(`Web visual comfort check passed. Checked ${pages.length} pages and ${components.length} components.`);
