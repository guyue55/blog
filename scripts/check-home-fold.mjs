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

const required = [
  'src/config/home-fold.ts',
  'src/components/home/HomeFoldSection.astro',
  'src/components/home/HomeFoldController.astro',
  'src/styles/home-fold.css',
];

for (const file of required) {
  if (!exists(file)) errors.push(`Missing home fold file: ${file}`);
}

const index = read('src/pages/index.astro');
for (const token of [
  'HomeFoldSection',
  'HomeFoldController',
  'homeFoldConfig',
  'folds.contentMap',
  'folds.featured',
  'folds.projects',
  'folds.extra',
]) {
  if (!index.includes(token)) errors.push(`Homepage missing token: ${token}`);
}

const config = read('src/config/home-fold.ts');
for (const token of [
  "storagePrefix",
  "defaultOpen: true",
  "defaultOpen: false",
  "projects",
  "extra",
]) {
  if (!config.includes(token)) errors.push(`home-fold config missing token: ${token}`);
}

if (!/projects:\s*\{[\s\S]*?defaultOpen:\s*false/.test(config)) {
  errors.push('Projects fold should default to collapsed.');
}

if (!/extra:\s*\{[\s\S]*?defaultOpen:\s*false/.test(config)) {
  errors.push('Extra/system fold should default to collapsed.');
}

const section = read('src/components/home/HomeFoldSection.astro');
for (const token of [
  'data-home-fold',
  'data-storage-key',
  'data-default-open',
  'aria-expanded',
  'aria-controls',
  'data-home-fold-content',
  '<details',
  '<summary',
  'open={defaultOpen}',
]) {
  if (!section.includes(token)) errors.push(`HomeFoldSection missing token: ${token}`);
}

const controller = read('src/components/home/HomeFoldController.astro');
for (const token of [
  'localStorage',
  "setItem(storageKey",
  "getItem(storageKey",
  "data-home-fold-trigger",
  "aria-expanded",
  "closed",
  "open",
]) {
  if (!controller.includes(token)) errors.push(`HomeFoldController missing token: ${token}`);
}

const css = read('src/styles/home-fold.css');
for (const token of [
  '.home-fold',
  'min-height: 4.75rem',
  '@media (max-width: 640px)',
  '@media (prefers-reduced-motion: reduce)',
  '.home-fold:not([open]) .home-fold__content',
]) {
  if (!css.includes(token)) errors.push(`home-fold.css missing token: ${token}`);
}

for (const component of [
  'src/components/home/ContentMap.astro',
  'src/components/home/FeaturedContent.astro',
  'src/components/home/ProjectShowcase.astro',
]) {
  const text = read(component);
  if (!text.includes('showHeader') || !text.includes('embedded')) {
    errors.push(`${component} should support showHeader and embedded props.`);
  }
}

if (warnings.length) {
  console.warn('Home fold warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('Home fold check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Home fold check passed.');
