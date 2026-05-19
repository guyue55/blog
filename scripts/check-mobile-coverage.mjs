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

const requiredPages = [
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

const requiredComponents = [
  'src/components/common/SiteHeader.astro',
  'src/components/common/SiteFooter.astro',
  'src/components/search/CommandPalette.tsx',
  'src/components/listing/ListingExplorer.tsx',
  'src/components/content/MobileTableOfContents.astro',
  'src/components/content/TableOfContents.astro',
  'src/components/content/RelatedContent.astro',
  'src/components/content/Backlinks.astro',
  'src/components/content/AdjacentContent.astro',
  'src/components/garden/GardenGraph.astro',
  'src/components/garden/ContentStatsPanel.astro',
  'src/components/archive/ContentDashboard.astro',
];

for (const page of requiredPages) {
  if (!exists(page)) errors.push(`Missing required page: ${page}`);
}

for (const component of requiredComponents) {
  if (!exists(component)) errors.push(`Missing required mobile-critical component: ${component}`);
}

for (const page of requiredPages.filter(exists)) {
  const text = read(page);

  if (page !== 'src/pages/index.astro' && page.includes('/index.astro')) {
    if (!text.includes('px-4') && !text.includes('px-3')) {
      warnings.push(`${page} should use tighter mobile horizontal padding such as px-4.`);
    }
  }

  const wideDesktopPages = [
    'src/pages/docs/index.astro',
    'src/pages/projects/index.astro',
    'src/pages/ai-lab/index.astro',
    'src/pages/reviews/index.astro',
    'src/pages/life/index.astro',
    'src/pages/ideas/index.astro',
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
  ];
  if (/max-w-7xl/.test(text) && /ListingExplorer|SectionHeader/.test(text) && page !== 'src/pages/index.astro' && !wideDesktopPages.includes(page)) {
    warnings.push(`${page} uses max-w-7xl; confirm this is intentional for mobile and desktop.`);
  }

  if (/href=["']\/[^"']+["']/.test(text)) {
    errors.push(`${page} contains static absolute href.`);
  }
}

const globalCss = read('src/styles/global.css');
const requiredGlobalTokens = [
  'overflow-x: clip',
  '.skip-link',
  'prefers-reduced-motion',
  'safe-bottom',
  'touch-action: manipulation',
  ':focus-visible',
  'details > summary',
];

for (const token of requiredGlobalTokens) {
  if (!globalCss.includes(token)) {
    errors.push(`src/styles/global.css missing mobile/accessibility token: ${token}`);
  }
}

const header = read('src/components/common/SiteHeader.astro');
if (!/<button[^>]*data-search-trigger[^>]*class="[^"]*flex[^"]*h-11[^"]*w-11/.test(header)) {
  errors.push('SiteHeader search trigger should be visible on mobile and at least 44px.');
}
if (!header.includes("mobileNav?.querySelectorAll('a')")) {
  errors.push('SiteHeader mobile navigation should close after link click.');
}
if (!header.includes('safe-bottom')) {
  warnings.push('SiteHeader mobile navigation should include safe-bottom padding.');
}

const commandPalette = read('src/components/search/CommandPalette.tsx');
for (const token of ['100dvh', 'safe-bottom', 'pt-16', 'max-h-[calc(100dvh']) {
  if (!commandPalette.includes(token)) {
    errors.push(`CommandPalette missing mobile token: ${token}`);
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
if (graph.includes('min-w-[840px]') || graph.includes('min-w-[760px]') || graph.includes('min-w-[900px]')) {
  warnings.push('GardenGraph min-width is too large for mobile.');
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

  if (/href=["']\/[^"']+["']/.test(text)) {
    errors.push(`${file} contains static absolute href.`);
  }
}

if (warnings.length) {
  console.warn('Mobile coverage warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}


// GardenGraph mobile graph width guard.
{
  const graph = fs.readFileSync(path.join(root, 'src/components/garden/GardenGraph.astro'), 'utf8');
  if (graph.includes('min-w-[680px] md:h') || graph.includes('class="h-[280px] min-w-[680px]')) {
    errors.push('GardenGraph mobile graph width should not force min-w-[680px] on small screens.');
  }
  if (!graph.includes('w-full md:h-[420px] md:min-w-[680px]')) {
    warnings.push('GardenGraph should use w-full on mobile and md:min-w-[680px] only on desktop.');
  }
}

if (errors.length) {
  console.error('Mobile coverage check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log(`Mobile coverage check passed. Checked ${requiredPages.length} pages and ${requiredComponents.length} mobile-critical components.`);
