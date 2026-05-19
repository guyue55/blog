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
  'src/styles/oriental-modern.css',
  'src/styles/home-fold.css',
  'src/components/home/HeroSection.astro',
  'src/components/home/CreationDesk.astro',
  'src/components/common/SectionHeader.astro',
  'src/components/common/Badge.astro',
];

for (const file of required) {
  if (!exists(file)) errors.push(`Missing visual file: ${file}`);
}

const base = read('src/layouts/BaseLayout.astro');
if (!base.includes("import '../styles/oriental-modern.css'")) errors.push('BaseLayout should import oriental-modern.css.');
if (!base.includes('om-atmosphere')) errors.push('BaseLayout body should include om-atmosphere.');

const oriental = read('src/styles/oriental-modern.css');
for (const token of [
  '--om-paper',
  '--om-jade',
  '--om-moon',
  '--om-tech',
  '.om-atmosphere',
  '.om-paper-card',
  '.om-title-mark',
  '.om-ink-line',
  '.om-hover-lift',
  '.om-tech-lines',
  '@media (prefers-reduced-motion: reduce)',
]) {
  if (!oriental.includes(token)) errors.push(`oriental-modern.css missing token: ${token}`);
}

const hero = read('src/components/home/HeroSection.astro');
for (const token of [
  '月下数字花园',
  'EASTERN MODERN WORKSPACE',
  'om-tech-lines',
  'om-paper-card',
  'om-hover-lift',
  'om-scroll-reveal',
]) {
  if (!hero.includes(token)) errors.push(`HeroSection missing token: ${token}`);
}

const desk = read('src/components/home/CreationDesk.astro');
for (const token of ['om-paper-card', 'moon-garden.ts', 'eastern-modern', 'AI Native Workflow']) {
  if (!desk.includes(token)) errors.push(`CreationDesk missing token: ${token}`);
}

const sectionHeader = read('src/components/common/SectionHeader.astro');
if (!sectionHeader.includes('om-title-mark') || !sectionHeader.includes('om-ink-line')) {
  errors.push('SectionHeader should use oriental-modern title marks.');
}

const foldCss = read('src/styles/home-fold.css');
for (const token of ['homeFoldUnroll', 'filter: blur', 'var(--om-paper', 'var(--om-paper-line']) {
  if (!foldCss.includes(token)) errors.push(`home-fold.css missing upgraded fold token: ${token}`);
}

for (const file of [
  'src/components/home/ContentMap.astro',
  'src/components/home/FeaturedContent.astro',
  'src/components/home/ProjectShowcase.astro',
  'src/components/home/ExtraSections.astro',
]) {
  const text = read(file);
  if (!text.includes('om-hover-lift')) warnings.push(`${file} does not use om-hover-lift.`);
}

if (errors.length) {
  console.error('Oriental modern visual check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Oriental modern visual warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

console.log('Oriental modern visual check passed.');
