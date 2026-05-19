import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const rawName = process.argv[2];

function toKebab(input) {
  return String(input || '')
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();
}

function toPascal(kebab) {
  return kebab
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function toCamel(kebab) {
  const pascal = toPascal(kebab);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
}

if (!rawName) {
  console.error('Usage: npm run theme:create -- your-theme-name');
  process.exit(1);
}

const themeId = toKebab(rawName);
if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(themeId)) {
  console.error(`Invalid theme id: ${themeId}`);
  console.error('Use kebab-case, for example: bamboo-night');
  process.exit(1);
}

const exportName = `${toCamel(themeId)}Theme`;
const templateFile = path.join(root, 'src/themes/templates/theme-pack.template.ts');
const targetFile = path.join(root, 'src/themes/packs', `${themeId}.ts`);

if (!fs.existsSync(templateFile)) {
  console.error(`Missing template: ${path.relative(root, templateFile)}`);
  process.exit(1);
}

if (fs.existsSync(targetFile)) {
  console.error(`Theme pack already exists: ${path.relative(root, targetFile)}`);
  process.exit(1);
}

const label = themeId
  .split('-')
  .filter(Boolean)
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join(' ');

const template = fs.readFileSync(templateFile, 'utf8');
const output = template
  .replaceAll('__THEME_EXPORT__', exportName)
  .replaceAll('__THEME_ID__', themeId)
  .replaceAll('__THEME_LABEL__', label)
  .replaceAll('__THEME_SHORT_LABEL__', label.slice(0, 6))
  .replaceAll('__THEME_DESCRIPTION__', `${label} 自定义主题，请根据项目气质继续调整 token。`);

fs.writeFileSync(targetFile, output);

console.log(`Created ${path.relative(root, targetFile)}`);
console.log('');
console.log('Next steps:');
console.log(`1. Register ${exportName} in src/themes/index.ts`);
console.log('2. Run npm run theme:generate');
console.log('3. Run npm run theme:check');
