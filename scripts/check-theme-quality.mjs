/* check-theme-quality */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

const tokenKeys = [
  'bg',
  'surface',
  'surfaceMuted',
  'text',
  'textMuted',
  'accent',
  'accent2',
  'warm',
  'green',
  'paper',
  'paperLine',
  'moon',
  'tech',
  'jade',
  'gold',
  'atmosphereOpacity',
  'gridOpacity',
  'cardBlur',
  'cardShadow',
  'heroPattern',
  'introSymbol',
];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function extractBlock(text, name) {
  const start = text.indexOf(`${name}: {`);
  if (start < 0) return '';
  const bodyStart = text.indexOf('{', start);
  let depth = 0;
  for (let i = bodyStart; i < text.length; i += 1) {
    const char = text[i];
    if (char === '{') depth += 1;
    if (char === '}') depth -= 1;
    if (depth === 0) return text.slice(bodyStart + 1, i);
  }
  return '';
}

function extractTokens(block) {
  const out = {};
  for (const key of tokenKeys) {
    const match = block.match(new RegExp(`${key}:\\s*"([^"]*)"`));
    if (match) out[key] = match[1];
  }
  return out;
}

const packFiles = fs
  .readdirSync(path.join(root, 'src/themes/packs'))
  .filter((file) => file.endsWith('.ts'))
  .map((file) => `src/themes/packs/${file}`)
  .sort();

const generated = read('src/styles/themes.generated.css');
const registry = read('src/themes/index.ts');
const settings = read('src/pages/settings.astro');
const preview = read('src/components/settings/ThemePreviewCard.astro');

// v9.7 settings usability checks.
for (const token of [
  'data-theme-current-summary',
  'data-current-mode',
  'data-current-visual',
  'data-current-motion',
  'data-theme-live-status',
  'aria-pressed',
  'announce(',
]) {
  if (!settings.includes(token)) errors.push(`Settings page missing usability token: ${token}`);
}

if (!preview.includes('data-theme-active-badge')) {
  errors.push('ThemePreviewCard should expose active badge.');
}

if (!settings.includes('ThemePreviewCard')) {
  errors.push('Settings page should use ThemePreviewCard.');
}

for (const token of ['tokens.light', 'tokens.dark', 'data-visual-theme-choice', 'aria-label']) {
  if (!preview.includes(token)) errors.push(`ThemePreviewCard missing token: ${token}`);
}

for (const file of packFiles) {
  const text = read(file);
  const id = text.match(/id:\s*'([^']+)'/)?.[1];

  if (!id) {
    errors.push(`${file} missing id.`);
    continue;
  }

  const light = extractTokens(extractBlock(text, 'light'));
  const dark = extractTokens(extractBlock(text, 'dark'));

  for (const key of tokenKeys) {
    if (!light[key]) errors.push(`${file} missing light token: ${key}`);
    if (!dark[key]) errors.push(`${file} missing dark token: ${key}`);
  }

  if (light.bg === dark.bg) warnings.push(`${file} light/dark bg are identical.`);
  if (light.text === dark.text) warnings.push(`${file} light/dark text are identical.`);
  if (light.accent === dark.accent) warnings.push(`${file} light/dark accent are identical.`);

  if (!generated.includes(`[data-theme='${id}']`)) errors.push(`Generated CSS missing light selector for ${id}.`);
  if (!generated.includes(`.dark[data-theme='${id}']`) && id !== 'moon-garden') {
    errors.push(`Generated CSS missing dark selector for ${id}.`);
  }
  if (!registry.includes(id)) errors.push(`Registry missing theme id ${id}.`);
}

if (errors.length) {
  console.error('Theme quality check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Theme quality warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

console.log(`Theme quality check passed. Checked ${packFiles.length} theme packs.`);
