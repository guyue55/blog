import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function walk(dir, exts) {
  const out = [];
  const base = path.join(root, dir);
  function visit(current) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) visit(full);
      else if (exts.includes(path.extname(entry.name))) out.push(path.relative(root, full).replaceAll(path.sep, '/'));
    }
  }
  visit(base);
  return out.sort();
}

const pages = walk('src/pages', ['.astro', '.ts', '.tsx']);
const components = walk('src/components', ['.astro', '.ts', '.tsx']);
const layouts = walk('src/layouts', ['.astro']);
const themeFiles = walk('src/themes', ['.ts']);

if (pages.length < 25) errors.push(`Expected at least 25 pages, found ${pages.length}.`);
if (components.length < 35) errors.push(`Expected at least 35 components, found ${components.length}.`);
if (layouts.length < 2) errors.push(`Expected at least 2 layouts, found ${layouts.length}.`);
if (themeFiles.length < 8) errors.push(`Expected at least 8 theme files, found ${themeFiles.length}.`);

const header = read('src/components/common/SiteHeader.astro');
for (const token of ['Astro.url.pathname', 'basePath', 'currentPath', 'isActivePath', 'aria-current', 'withoutTrailingSlash']) {
  if (!header.includes(token)) errors.push(`SiteHeader missing URL-aware active nav token: ${token}`);
}
for (const bad of ['index === 0', 'navigation[0]', 'activeIndex']) {
  if (header.includes(bad)) errors.push(`SiteHeader contains hard-coded active navigation pattern: ${bad}`);
}

const listing = read('src/components/listing/ListingExplorer.tsx');
for (const token of [
  'data-listing-active-summary',
  'aria-live="polite"',
  'activeFilters',
  'popstate',
  'syncFromUrl',
  'item.cover ? ',
  "md:grid-cols-[320px_minmax(0,1fr)]",
  "2xl:grid-cols-[420px_minmax(0,1fr)]",
  'content-list-grid',
]) {
  if (!listing.includes(token)) errors.push(`ListingExplorer missing real-browser UX token: ${token}`);
}
if (/className="[^"]*md:grid-cols-\[320px_minmax\(0,1fr\)\][^"]*"/.test(listing)) {
  errors.push('ListingExplorer should not force cover grid columns when an item has no cover.');
}

const wideSurfacePages = [
  'src/pages/index.astro',
  'src/pages/about.astro',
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
  'src/pages/now.astro',
  'src/pages/uses.astro',
];
for (const page of wideSurfacePages) {
  if (!exists(page)) {
    errors.push(`Missing wide surface page: ${page}`);
    continue;
  }
  const text = read(page);
  const composedHome = page === 'src/pages/index.astro' && text.includes('HeroSection') && text.includes('AtmosphereGallery') && text.includes('HomeFoldSection');
  if (!composedHome && !/(max-w-7xl|wide-container|editorial-container|adaptive-container)/.test(text)) errors.push(`${page} should use semantic adaptive container for desktop space utilization.`);
  if (!composedHome && !/(px-4|sm:px-5|md:px-8)/.test(text)) errors.push(`${page} should keep mobile-first horizontal padding.`);
}

const articleLayout = read('src/layouts/ContentLayout.astro');
for (const token of ['reader-container', 'max-w-5xl', 'article-reading-brief', 'lg:grid-cols-[minmax(0,72ch)_230px]']) {
  if (!articleLayout.includes(token)) errors.push(`ContentLayout missing article reading rhythm token: ${token}`);
}

const pageHero = read('src/components/common/PageHero.astro');
if (!/(max-w-7xl|wide-container|editorial-container|adaptive-container)/.test(pageHero)) errors.push('PageHero should use semantic adaptive container.');
const visualStory = read('src/components/common/VisualStoryPanel.astro');
for (const token of ['editorial-container', 'data-visual-story-panel', '<img', 'lg:grid-cols']) {
  if (!visualStory.includes(token)) errors.push(`VisualStoryPanel missing layout token: ${token}`);
}

const themeScript = read('src/components/common/ThemeScript.astro');
for (const token of ['guyue-theme-change', 'root.dataset.theme', 'root.dataset.themeMode', 'root.dataset.motion']) {
  if (!themeScript.includes(token)) errors.push(`ThemeScript missing runtime state token: ${token}`);
}

const settings = read('src/pages/settings.astro');
for (const token of ['data-theme-current-summary', 'data-theme-live-status', 'aria-pressed', 'markActive']) {
  if (!settings.includes(token)) errors.push(`Settings missing active theme UI token: ${token}`);
}

for (const file of [...pages, ...components, ...layouts].filter((file) => file.endsWith('.astro') || file.endsWith('.tsx'))) {
  const text = read(file);
  if (/href=["']\/[A-Za-z0-9]/.test(text) && !text.includes('withBase(') && !file.includes('ThemeScript')) {
    warnings.push(`${file} may contain unbased absolute href.`);
  }
  if (/<button\b/.test(text) && !/type="button"|type="submit"|type="reset"/.test(text) && !file.includes('ThemeScript')) {
    errors.push(`${file} contains button without explicit type.`);
  }
  if (/min-w-\[(?:[4-9]\d{2,}|1\d{3,})px\]/.test(text) && !/\b(?:sm|md|lg|xl|2xl):min-w-\[(?:[4-9]\d{2,}|1\d{3,})px\]/.test(text)) {
    errors.push(`${file} has large min-width outside a responsive breakpoint.`);
  }
}

if (warnings.length) {
  console.warn('Real browser UX warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('Real browser UX check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log(`Real browser UX check passed. Pages=${pages.length}, layouts=${layouts.length}, components=${components.length}, themeFiles=${themeFiles.length}.`);
