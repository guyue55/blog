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

if (!exists('src/components/common/PageHero.astro')) {
  errors.push('Missing PageHero component.');
} else {
  const hero = read('src/components/common/PageHero.astro');
  for (const token of ['om-paper-card', 'om-tech-lines', 'tone', 'SectionHeader', 'rounded-[1.5rem]', 'md:rounded-[2rem]']) {
    if (!hero.includes(token)) errors.push(`PageHero missing token: ${token}`);
  }
}

for (const [file, tone] of [
  ['src/pages/docs/index.astro', 'tech'],
  ['src/pages/ai-lab/index.astro', 'tech'],
  ['src/pages/life/index.astro', 'life'],
  ['src/pages/projects/index.astro', 'project'],
]) {
  const text = read(file);
  if (!text.includes('PageHero')) errors.push(`${file} should use PageHero.`);
  if (!text.includes(`tone="${tone}"`)) errors.push(`${file} should use PageHero tone="${tone}".`);
}

const content = read('src/layouts/ContentLayout.astro');
for (const token of ['article-hero om-paper-card', 'om-ink-line', 'md:rounded-[2rem]']) {
  if (!content.includes(token)) errors.push(`ContentLayout missing article atmosphere token: ${token}`);
}

if (content.includes('rounded-[2rem] border') && !content.includes('rounded-[1.5rem]')) {
  warnings.push('ContentLayout may use non-responsive fixed large rounded radius.');
}

if (errors.length) {
  console.error('Page atmosphere check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Page atmosphere warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

console.log('Page atmosphere check passed.');
