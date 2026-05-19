import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

const expectedPages = [
  'src/pages/about.astro',
  'src/pages/ai-lab/[...slug].astro',
  'src/pages/ai-lab/index.astro',
  'src/pages/archive.astro',
  'src/pages/docs/[...slug].astro',
  'src/pages/docs/index.astro',
  'src/pages/garden.astro',
  'src/pages/ideas/[...slug].astro',
  'src/pages/ideas/index.astro',
  'src/pages/index.astro',
  'src/pages/life/[...slug].astro',
  'src/pages/life/index.astro',
  'src/pages/now.astro',
  'src/pages/projects/[...slug].astro',
  'src/pages/projects/index.astro',
  'src/pages/reviews/[...slug].astro',
  'src/pages/reviews/index.astro',
  'src/pages/rss.xml.ts',
  'src/pages/settings.astro',
  'src/pages/status/[status].astro',
  'src/pages/status/index.astro',
  'src/pages/tags/[tag].astro',
  'src/pages/tags/index.astro',
  'src/pages/timeline.astro',
  'src/pages/uses.astro',
];

const expectedLayouts = [
  'src/layouts/BaseLayout.astro',
  'src/layouts/ContentLayout.astro',
];

const expectedComponents = [
  'src/components/archive/ContentDashboard.astro',
  'src/components/common/Badge.astro',
  'src/components/common/CoverImage.astro',
  'src/components/common/IntroEffect.astro',
  'src/components/common/PageHero.astro',
  'src/components/common/ResponsiveImage.astro',
  'src/components/common/SectionHeader.astro',
  'src/components/common/Seo.astro',
  'src/components/common/SiteFooter.astro',
  'src/components/common/SiteHeader.astro',
  'src/components/common/ThemeScript.astro',
  'src/components/common/ThemeToggle.astro',
  'src/components/common/VisualStoryPanel.astro',
  'src/components/content/AdjacentContent.astro',
  'src/components/content/Backlinks.astro',
  'src/components/content/CodeCopyScript.astro',
  'src/components/content/MobileTableOfContents.astro',
  'src/components/content/ReadingProgress.astro',
  'src/components/content/RelatedContent.astro',
  'src/components/content/TableOfContents.astro',
  'src/components/content/TocHighlighter.astro',
  'src/components/garden/ContentStatsPanel.astro',
  'src/components/garden/GardenGraph.astro',
  'src/components/home/ContentMap.astro',
  'src/components/home/AtmosphereGallery.astro',
  'src/components/home/CreationDesk.astro',
  'src/components/home/ExtraSections.astro',
  'src/components/home/FeaturedContent.astro',
  'src/components/home/HeroSection.astro',
  'src/components/home/HomeFoldController.astro',
  'src/components/home/HomeFoldSection.astro',
  'src/components/home/ProjectShowcase.astro',
  'src/components/listing/ListingExplorer.tsx',
  'src/components/search/CommandPalette.tsx',
  'src/components/settings/ThemePreviewCard.astro',
];

const expectedThemeFiles = [
  'src/themes/index.ts',
  'src/themes/schema.ts',
  'src/themes/packs/moon-garden.ts',
  'src/themes/packs/classic-paper.ts',
  'src/themes/packs/tech-mist.ts',
  'src/themes/packs/forest-calm.ts',
  'src/themes/packs/minimal-paper.ts',
  'src/themes/templates/theme-pack.template.ts',
];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function listFiles(dir, extensions) {
  const out = [];
  const base = path.join(root, dir);
  function walk(current) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (extensions.includes(path.extname(entry.name))) {
        out.push(path.relative(root, full).replaceAll(path.sep, '/'));
      }
    }
  }
  walk(base);
  return out.sort();
}

function requireInventory(expected, actual, label) {
  for (const file of expected) {
    if (!exists(file)) errors.push(`${label} inventory file missing: ${file}`);
  }
  for (const file of actual) {
    if (!expected.includes(file)) errors.push(`New ${label} not included in full surface inventory: ${file}`);
  }
}

const actualPages = listFiles('src/pages', ['.astro', '.ts', '.tsx']);
const actualLayouts = listFiles('src/layouts', ['.astro']);
const actualComponents = listFiles('src/components', ['.astro', '.ts', '.tsx']);
const actualThemeFiles = listFiles('src/themes', ['.ts']);

requireInventory(expectedPages, actualPages, 'page');
requireInventory(expectedLayouts, actualLayouts, 'layout');
requireInventory(expectedComponents, actualComponents, 'component');
requireInventory(expectedThemeFiles, actualThemeFiles, 'theme file');

for (const page of actualPages.filter((file) => file.endsWith('.astro'))) {
  const text = read(page);
  if (!text.includes('BaseLayout') && !text.includes('ContentLayout')) {
    errors.push(`${page} should use BaseLayout or ContentLayout.`);
  }
  const isComposedHomePage = page === 'src/pages/index.astro' && text.includes('HeroSection') && text.includes('HomeFoldSection');
  if (!isComposedHomePage && !text.includes('px-4') && !text.includes('sm:px') && !text.includes('md:px') && !page.includes('/[')) {
    warnings.push(`${page} may not declare responsive horizontal padding directly.`);
  }
}

for (const file of [...actualComponents, ...actualLayouts, ...actualPages].filter((file) => file.endsWith('.astro') || file.endsWith('.tsx'))) {
  const text = read(file);

  if (/min-w-\[(?:[4-9]\d{2,}|1\d{3,})px\]/.test(text) && !/(?:sm|md|lg|xl|2xl):min-w-\[(?:[4-9]\d{2,}|1\d{3,})px\]/.test(text)) {
    errors.push(`${file} may force large min-width on mobile.`);
  }

  const textWithoutDesktop = text.replace(/\b(?:sm|md|lg|xl|2xl):(?:min-)?w-\[(?:[4-9]\d{2,}|1\d{3,})px\]/g, '');
  if (/w-\[(?:[6-9]\d{2,}|1\d{3,})px\]/.test(textWithoutDesktop)) {
    warnings.push(`${file} may force large fixed width outside desktop breakpoint.`);
  }

  if (/<button\b/.test(text) && !/type="button"|type="submit"|type="reset"/.test(text) && !file.includes('ThemeScript')) {
    errors.push(`${file} contains button without explicit type.`);
  }

  const hasOverflowGuard = /overflow-x-auto|overflow-hidden|overflow-x-clip|overflow-x: clip|min-w-0|break-words|truncate/.test(text);
  const desktopOnlyArbitraryGrid = /\b(?:sm|md|lg|xl|2xl):grid-cols-\[/.test(text) && !/[^\w:-]grid-cols-\[/.test(text.replace(/\b(?:sm|md|lg|xl|2xl):grid-cols-\[[^\]]+\]/g, ''));
  const hasWideRisk = /<table|<svg|[^\w:-]grid-cols-\[|[^\w:-]min-w-/.test(text);

  if (!hasOverflowGuard && hasWideRisk && !desktopOnlyArbitraryGrid) {
    warnings.push(`${file} has potentially wide content; verify overflow handling.`);
  }
}

const globalCss = read('src/styles/global.css');
for (const token of ['overflow-x: clip', '@media (max-width: 640px)', 'touch-action', 'scroll-padding-top']) {
  if (!globalCss.includes(token)) errors.push(`global.css missing global adaptation token: ${token}`);
}

const base = read('src/layouts/BaseLayout.astro');
for (const token of ['viewport', 'bg-page', 'om-atmosphere', 'skip-link', 'main id="main-content"', 'ThemeScript', 'SiteHeader', 'SiteFooter']) {
  if (!base.includes(token)) errors.push(`BaseLayout missing global adaptation token: ${token}`);
}

const settings = read('src/pages/settings.astro');
for (const token of ['data-theme-current-summary', 'data-theme-live-status', 'aria-pressed', 'ThemePreviewCard', 'data-current-mode', 'data-current-visual', 'data-current-motion']) {
  if (!settings.includes(token)) errors.push(`Settings theme UX missing token: ${token}`);
}

const themeWorkflow = read('scripts/theme-workflow.mjs');
for (const token of ['sync-theme-registry', 'generate-theme-css', 'check-theme-system', 'check-theme-drift', 'check-theme-quality']) {
  if (!themeWorkflow.includes(token)) errors.push(`Theme workflow missing step: ${token}`);
}

const generatedThemeCss = read('src/styles/themes.generated.css');
for (const theme of ['moon-garden', 'classic-paper', 'tech-mist', 'forest-calm', 'minimal-paper']) {
  if (!generatedThemeCss.includes(`[data-theme='${theme}']`)) errors.push(`Generated theme CSS missing theme: ${theme}`);
}

const themeCss = read('src/styles/themes.css');
for (const token of ['themes.generated.css', "[data-motion='calm']", "[data-motion='standard']", "[data-motion='immersive']", 'prefers-reduced-motion', 'max-width: 640px']) {
  if (!themeCss.includes(token)) errors.push(`themes.css missing motion/adaptation token: ${token}`);
}

const introCss = read('src/styles/intro.css');
for (const token of ['100dvh', 'safe-area-inset-bottom', 'prefers-reduced-motion', 'max-width: 640px']) {
  if (!introCss.includes(token)) errors.push(`intro.css missing mobile/reduced-motion token: ${token}`);
}

const graph = read('src/components/garden/GardenGraph.astro');
if (!graph.includes('w-full md:h-[420px] md:min-w-[680px]')) {
  errors.push('GardenGraph should keep mobile w-full and desktop min width guarded by md:.');
}

if (errors.length) {
  console.error('Full surface adaptation check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Full surface adaptation warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

console.log(`Full surface adaptation check passed. Pages=${actualPages.length}, layouts=${actualLayouts.length}, components=${actualComponents.length}, themeFiles=${actualThemeFiles.length}.`);
