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

const visualCriticalFiles = [
  'src/components/home/HeroSection.astro',
  'src/components/home/ContentMap.astro',
  'src/components/home/FeaturedContent.astro',
  'src/components/home/ProjectShowcase.astro',
  'src/components/home/ExtraSections.astro',
  'src/components/listing/ListingExplorer.tsx',
  'src/components/common/SiteFooter.astro',
  'src/layouts/ContentLayout.astro',
  'src/components/search/CommandPalette.tsx',
  'src/styles/global.css',
  'src/styles/prose.css',
];

for (const file of visualCriticalFiles) {
  if (!exists(file)) {
    errors.push(`Missing visual-critical file: ${file}`);
  }
}

const globalCss = exists('src/styles/global.css') ? read('src/styles/global.css') : '';
for (const token of ['mobile-soft-card', 'mobile-comfort-section', 'overflow-x: clip', 'safe-bottom']) {
  if (!globalCss.includes(token)) {
    warnings.push(`src/styles/global.css missing mobile visual comfort token: ${token}`);
  }
}

const proseCss = exists('src/styles/prose.css') ? read('src/styles/prose.css') : '';
for (const token of ['font-size: 1rem', 'line-height: 1.82', 'overflow-x: auto', 'scroll-margin-top']) {
  if (!proseCss.includes(token)) {
    warnings.push(`src/styles/prose.css missing mobile reading comfort token: ${token}`);
  }
}

const footer = exists('src/components/common/SiteFooter.astro') ? read('src/components/common/SiteFooter.astro') : '';
if (footer && !footer.includes('safe-bottom')) {
  warnings.push('SiteFooter should include safe-bottom for mobile devices.');
}
if (footer && !footer.includes('wide-container')) {
  warnings.push('SiteFooter should use wide-container so footer follows the adaptive layout system.');
}

const listing = exists('src/components/listing/ListingExplorer.tsx') ? read('src/components/listing/ListingExplorer.tsx') : '';
if (listing && !listing.includes('rounded-[1.5rem]')) {
  warnings.push('ListingExplorer should use softer mobile card radius.');
}
if (listing && !listing.includes('sm:p-5')) {
  warnings.push('ListingExplorer cards should scale padding from mobile to larger screens.');
}

const homeFiles = visualCriticalFiles.filter((file) => file.includes('/home/'));
for (const file of homeFiles) {
  const text = read(file);

  if (!text.includes('px-4')) {
    warnings.push(`${file} should use px-4 on mobile.`);
  }

  if (text.includes('rounded-[2rem]') && !text.includes('rounded-[1.5rem]')) {
    warnings.push(`${file} uses large rounded cards without mobile-specific softer radius.`);
  }

  if (text.includes('hover:-translate-y-1') && !text.includes('motion-safe:hover:-translate-y-1')) {
    warnings.push(`${file} hover lift should use motion-safe.`);
  }

  if (text.includes('shadow-2xl') && !text.includes('md:shadow-2xl')) {
    warnings.push(`${file} heavy shadow should generally be desktop-only.`);
  }
}

const commandPalette = exists('src/components/search/CommandPalette.tsx') ? read('src/components/search/CommandPalette.tsx') : '';
if (commandPalette && !commandPalette.includes('sm:rounded-[2rem]')) {
  warnings.push('CommandPalette should use smaller radius on mobile and larger radius on wider screens.');
}

if (warnings.length) {
  console.warn('Mobile visual comfort warnings:');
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
  console.error('Mobile visual comfort check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Mobile visual comfort check passed.');
