import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];
const notes = [];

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

const dimensions = {
  visitor: [],
  desktop: [],
  mobile: [],
  reader: [],
  navigation: [],
  listing: [],
  theme: [],
  maintainability: [],
  deployment: [],
};

function pass(dim, message) {
  dimensions[dim].push(`PASS ${message}`);
}
function fail(dim, message) {
  dimensions[dim].push(`FAIL ${message}`);
  errors.push(`[${dim}] ${message}`);
}
function warn(dim, message) {
  dimensions[dim].push(`WARN ${message}`);
  warnings.push(`[${dim}] ${message}`);
}

// Inventory perspective.
if (pages.length >= 25) pass('maintainability', `page inventory covers ${pages.length} files`);
else fail('maintainability', `expected at least 25 pages, found ${pages.length}`);
if (components.length >= 35) pass('maintainability', `component inventory covers ${components.length} files`);
else fail('maintainability', `expected at least 35 components, found ${components.length}`);
if (layouts.length >= 2) pass('maintainability', `layout inventory covers ${layouts.length} files`);
else fail('maintainability', `expected at least 2 layouts, found ${layouts.length}`);
if (themeFiles.length >= 8) pass('theme', `theme inventory covers ${themeFiles.length} files`);
else fail('theme', `expected at least 8 theme files, found ${themeFiles.length}`);

// Visitor perspective: first impression routes.
const firstImpressionFiles = [
  'src/pages/index.astro',
  'src/pages/about.astro',
  'src/components/home/HeroSection.astro',
  'src/components/home/AtmosphereGallery.astro',
  'src/components/common/PageHero.astro',
  'src/components/common/VisualStoryPanel.astro',
];
for (const file of firstImpressionFiles) {
  if (exists(file)) pass('visitor', `${file} exists`);
  else fail('visitor', `${file} is missing`);
}

const home = read('src/pages/index.astro');
for (const token of ['HeroSection', 'AtmosphereGallery', 'HomeFoldSection', 'CommandPalette']) {
  if (home.includes(token)) pass('visitor', `home includes ${token}`);
  else fail('visitor', `home missing ${token}`);
}
const about = read('src/pages/about.astro');
for (const token of ['QUICK FACTS', 'PRINCIPLES', 'FAQ', 'withBase']) {
  if (about.includes(token)) pass('visitor', `about includes ${token}`);
  else warn('visitor', `about may be missing ${token}`);
}

// Desktop perspective.
const widePages = [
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
for (const page of widePages) {
  const text = read(page);
  const composedHome = page === 'src/pages/index.astro' && text.includes('HeroSection') && text.includes('AtmosphereGallery');
  if (composedHome || (/(max-w-7xl|wide-container|editorial-container|adaptive-container|page-list-shell)/.test(text))) pass('desktop', `${page} uses semantic adaptive desktop surface`);
  else fail('desktop', `${page} may still be missing semantic adaptive desktop surface`);
}

const intentionalWidthRules = {
  'src/pages/settings.astro': ['max-w-5xl', '主题控制台'],
  'src/layouts/ContentLayout.astro': ['72ch', 'article-reading-grid'],
};
for (const [file, tokens] of Object.entries(intentionalWidthRules)) {
  const text = read(file);
  if (tokens.some((token) => text.includes(token))) pass('desktop', `${file} keeps intentional reading/form width`);
  else warn('desktop', `${file} should document intentional narrow width`);
}

// Mobile perspective.
const surfaceText = [...pages, ...components, ...layouts]
  .filter((file) => file.endsWith('.astro') || file.endsWith('.tsx'))
  .map((file) => [file, read(file)]);
for (const [file, text] of surfaceText) {
  if (/min-w-\[(?:[4-9]\d{2,}|1\d{3,})px\]/.test(text) && !/\b(?:sm|md|lg|xl|2xl):min-w-\[(?:[4-9]\d{2,}|1\d{3,})px\]/.test(text)) {
    fail('mobile', `${file} has large min-width outside responsive breakpoint`);
  }
  if (/<button\b/.test(text) && !/type="button"|type="submit"|type="reset"/.test(text) && !file.includes('ThemeScript')) {
    fail('mobile', `${file} has button without explicit type`);
  }
}
const globalCss = read('src/styles/global.css');
for (const token of ['overflow-x: clip', '@media (max-width: 640px)', 'touch-action', 'scroll-padding-top']) {
  if (globalCss.includes(token)) pass('mobile', `global.css includes ${token}`);
  else fail('mobile', `global.css missing ${token}`);
}

// Navigation perspective.
const header = read('src/components/common/SiteHeader.astro');
for (const token of ['Astro.url.pathname', 'basePath', 'currentPath', 'isActivePath', 'aria-current', 'withoutTrailingSlash']) {
  if (header.includes(token)) pass('navigation', `SiteHeader has ${token}`);
  else fail('navigation', `SiteHeader missing ${token}`);
}
for (const bad of ['index === 0', 'navigation[0]', 'activeIndex']) {
  if (header.includes(bad)) fail('navigation', `SiteHeader contains hard-coded active navigation pattern ${bad}`);
}
if (
  header.includes('mobile-nav') &&
  header.includes('aria-expanded') &&
  (header.includes("mobileNav.classList.add('hidden')") || header.includes('setMobileMenu(false)')) &&
  header.includes('aria-hidden')
) pass('navigation', 'mobile navigation closes after clicking links and keeps aria state in sync');
else warn('navigation', 'mobile navigation close behavior needs manual verification');

// Listing/filter perspective.
const listing = read('src/components/listing/ListingExplorer.tsx');
for (const token of ['data-listing-active-summary', 'activeFilters', 'aria-live="polite"', 'popstate', 'syncFromUrl', 'writeParams', 'item.cover ?']) {
  if (listing.includes(token)) pass('listing', `ListingExplorer has ${token}`);
  else fail('listing', `ListingExplorer missing ${token}`);
}
if (/className="[^"]*sm:grid-cols-\[220px_minmax\(0,1fr\)\][^"]*"/.test(listing)) fail('listing', 'ListingExplorer still forces cover grid columns globally');
else pass('listing', 'ListingExplorer does not force cover grid columns for no-cover items');

// Reader perspective.
const contentLayout = read('src/layouts/ContentLayout.astro');
for (const token of ['CoverImage', 'article-reading-brief', 'MobileTableOfContents', 'TableOfContents', 'ReadingProgress', 'RelatedContent', 'Backlinks']) {
  if (contentLayout.includes(token)) pass('reader', `ContentLayout has ${token}`);
  else fail('reader', `ContentLayout missing ${token}`);
}
const prose = read('src/styles/prose.css');
for (const token of ['prose-guyue', 'pre', 'img', 'overflow-x', '@media (max-width: 640px)']) {
  if (prose.includes(token)) pass('reader', `prose.css includes ${token}`);
  else warn('reader', `prose.css may miss ${token}`);
}

// Theme perspective.
const themeScript = read('src/components/common/ThemeScript.astro');
const settings = read('src/pages/settings.astro');
for (const token of ['guyue-theme-change', 'root.dataset.theme', 'root.dataset.themeMode', 'root.dataset.motion']) {
  if (themeScript.includes(token)) pass('theme', `ThemeScript has ${token}`);
  else fail('theme', `ThemeScript missing ${token}`);
}
for (const token of ['data-theme-current-summary', 'data-theme-live-status', 'aria-pressed', 'ThemePreviewCard']) {
  if (settings.includes(token)) pass('theme', `settings has ${token}`);
  else fail('theme', `settings missing ${token}`);
}

// Deployment/SEO perspective.
for (const [file, tokens] of Object.entries({
  'astro.config.mjs': ['SITE_URL', 'SITE_BASE', 'base,', 'devToolbar'],
  'src/config/site.ts': ['pathConfig.canonicalRoot', 'PUBLIC_SITE_ROOT'],
  'public/robots.txt': ['Sitemap:', '/blog/sitemap-index.xml'],
  'public/site.webmanifest': ['/blog/', 'scope'],
  '.github/workflows/ci.yml': ['npm run deps:install', 'npm run ci'],
  '.github/workflows/deploy-github-pages.yml': ['actions/deploy-pages@v4', 'path: ./dist'],
})) {
  const text = read(file);
  for (const token of tokens) {
    if (text.includes(token)) pass('deployment', `${file} has ${token}`);
    else fail('deployment', `${file} missing ${token}`);
  }
}

// Maintainability docs.
const pkg = JSON.parse(read('package.json'));
for (const script of ['real:browser:check', 'docs:commands:check', 'surface:adaptation:check', 'deps:strategy:check']) {
  if (pkg.scripts?.[script]) pass('maintainability', `package.json exposes ${script}`);
  else fail('maintainability', `package.json missing ${script}`);
}
for (const file of ['README.md', 'docs/COMMAND_REFERENCE.md', 'docs/READING_EXPERIENCE.md']) {
  if (exists(file)) pass('maintainability', `${file} exists`);
  else fail('maintainability', `${file} missing`);
}

const summary = Object.entries(dimensions).map(([dimension, results]) => {
  const fails = results.filter((item) => item.startsWith('FAIL')).length;
  const warns = results.filter((item) => item.startsWith('WARN')).length;
  const passes = results.filter((item) => item.startsWith('PASS')).length;
  return `${dimension}: pass=${passes}, warn=${warns}, fail=${fails}`;
});

if (warnings.length) {
  console.warn('Real perspective audit warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('Real perspective audit failed:');
  for (const line of summary) console.error(' - ' + line);
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Real perspective audit passed.');
for (const line of summary) console.log(line);
