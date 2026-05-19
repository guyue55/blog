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

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

for (const file of [...expectedPages, ...expectedLayouts, ...expectedComponents]) {
  if (!exists(file)) errors.push(`Expected file missing from coverage inventory: ${file}`);
}

function listFiles(dir, exts) {
  const out = [];
  function walk(current) {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (exts.includes(path.extname(entry.name))) out.push(path.relative(root, full).replaceAll(path.sep, '/'));
    }
  }
  walk(path.join(root, dir));
  return out.sort();
}

const actualPages = listFiles('src/pages', ['.astro', '.ts', '.tsx']);
const actualLayouts = listFiles('src/layouts', ['.astro']);
const actualComponents = listFiles('src/components', ['.astro', '.ts', '.tsx']);

for (const page of actualPages) {
  if (!expectedPages.includes(page)) errors.push(`New page not covered by inventory: ${page}`);
}
for (const layout of actualLayouts) {
  if (!expectedLayouts.includes(layout)) errors.push(`New layout not covered by inventory: ${layout}`);
}
for (const component of actualComponents) {
  if (!expectedComponents.includes(component)) errors.push(`New component not covered by inventory: ${component}`);
}

for (const file of actualPages.filter((file) => file.endsWith('.astro'))) {
  const text = read(file);
  if (!text.includes('BaseLayout') && !text.includes('ContentLayout')) {
    warnings.push(`${file} does not directly use BaseLayout or ContentLayout.`);
  }
  if (text.includes('px-8') && !text.includes('px-4') && !text.includes('sm:px') && !text.includes('md:px')) {
    warnings.push(`${file} may miss mobile-first horizontal padding.`);
  }
  if (text.includes('rounded-[2rem]') && !text.includes('rounded-[1.5rem]')) {
    warnings.push(`${file} uses large fixed radius without mobile radius.`);
  }
}

for (const file of actualComponents.filter((file) => file.endsWith('.astro') || file.endsWith('.tsx'))) {
  const text = read(file);
  if (/min-w-\[(?:[4-9]\d{2,}|1\d{3,})px\]/.test(text) && !/md:min-w-\[(?:[4-9]\d{2,}|1\d{3,})px\]/.test(text)) {
    errors.push(`${file} forces large min-width outside desktop breakpoint.`);
  }
  const textWithoutDesktopWidths = text.replace(/\b(?:sm|md|lg|xl|2xl):(?:min-)?w-\[(?:[4-9]\d{2,}|1\d{3,})px\]/g, '');
  if (/w-\[(?:[6-9]\d{2,}|1\d{3,})px\]/.test(textWithoutDesktopWidths)) {
    warnings.push(`${file} may force large fixed width outside desktop breakpoint.`);
  }
  if (text.includes('button') && !text.includes('type="button"') && !text.includes('button.type = \'button\'') && !file.includes('ThemeScript')) {
    warnings.push(`${file} contains button markup; verify button type is explicit.`);
  }
}

const base = read('src/layouts/BaseLayout.astro');
for (const token of ['bg-page', 'om-atmosphere', 'IntroEffect', 'SiteHeader', 'SiteFooter', 'main id="main-content"']) {
  if (!base.includes(token)) errors.push(`BaseLayout missing global token: ${token}`);
}

const globalCss = read('src/styles/global.css');
if (!globalCss.includes('overflow-x: clip')) errors.push('global.css should clip horizontal overflow.');
if (!globalCss.includes('@media (max-width: 640px)')) errors.push('global.css should include mobile breakpoint.');

const mobileVisual = read('scripts/check-mobile-visual-comfort.mjs');
if (!mobileVisual.includes('GardenGraph mobile graph width guard')) {
  errors.push('Mobile visual check should include GardenGraph mobile graph width guard.');
}

if (errors.length) {
  console.error('Page/component coverage check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Page/component coverage warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

console.log(`Page/component coverage passed. Pages=${actualPages.length}, layouts=${actualLayouts.length}, components=${actualComponents.length}.`);
