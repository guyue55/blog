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

const requiredFiles = [
  'src/config/intro.ts',
  'src/components/common/IntroEffect.astro',
  'src/styles/intro.css',
];

for (const file of requiredFiles) {
  if (!exists(file)) {
    errors.push(`Missing intro effect file: ${file}`);
  }
}

const baseLayout = read('src/layouts/BaseLayout.astro');
if (!baseLayout.includes("import IntroEffect")) {
  errors.push('BaseLayout should import IntroEffect.');
}
if (!baseLayout.includes('<IntroEffect />')) {
  errors.push('BaseLayout should render <IntroEffect /> inside body.');
}
if (!baseLayout.includes("import '../styles/intro.css'")) {
  errors.push('BaseLayout should import intro.css.');
}

const intro = exists('src/components/common/IntroEffect.astro') ? read('src/components/common/IntroEffect.astro') : '';
for (const token of [
  'introConfig.enabled',
  'data-mode',
  'data-storage-key',
  'sessionStorage',
  'localStorage',
  'prefers-reduced-motion: reduce',
  'data-intro-skip',
  'Escape',
  'type="button"',
]) {
  if (!intro.includes(token)) {
    errors.push(`IntroEffect missing token: ${token}`);
  }
}

if (!intro.includes('document.documentElement.classList.add')) {
  errors.push('IntroEffect should mark html as intro-active while visible.');
}

if (!intro.includes('window.setTimeout(finish')) {
  errors.push('IntroEffect should auto-finish instead of blocking the page.');
}

const css = exists('src/styles/intro.css') ? read('src/styles/intro.css') : '';
for (const token of [
  '.site-intro',
  '100dvh',
  'safe-area-inset-bottom',
  '@media (max-width: 640px)',
  '@media (prefers-reduced-motion: reduce)',
  'z-index: 9999',
]) {
  if (!css.includes(token)) {
    errors.push(`intro.css missing token: ${token}`);
  }
}

if (/animation:\s*[^;]+infinite/.test(css)) {
  warnings.push('Intro effect should avoid infinite animations.');
}

if (!css.includes('pointer-events: none')) {
  warnings.push('Intro hide state should disable pointer events.');
}

if (errors.length) {
  console.error('Intro effect check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Intro effect warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

console.log('Intro effect check passed.');
