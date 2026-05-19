import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];
const notes = [];

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function countFiles(dir, ext) {
  const full = path.join(root, dir);
  if (!fs.existsSync(full)) return 0;

  let total = 0;
  for (const item of fs.readdirSync(full, { withFileTypes: true })) {
    const itemPath = path.join(dir, item.name);
    if (item.isDirectory()) total += countFiles(itemPath, ext);
    else if (!ext || item.name.endsWith(ext)) total += 1;
  }
  return total;
}

const requiredPublicFiles = [
  'public/favicon.svg',
  'public/site.webmanifest',
  'public/robots.txt',
  'public/og/default.svg',
  'public/images/covers/default.svg',
];

for (const file of requiredPublicFiles) {
  if (!exists(file)) errors.push(`Missing public asset: ${file}`);
}

const siteConfig = read('src/config/site.ts');

if (siteConfig.includes("url: 'https://example.com'")) {
  warnings.push('src/config/site.ts still uses https://example.com. Replace it with the production domain before launch.');
}

if (siteConfig.includes("github: ''")) {
  warnings.push('GitHub profile is empty. This is okay only if you do not want to show GitHub.');
}

const packageJson = JSON.parse(read('package.json'));

if (!packageJson.version) {
  errors.push('package.json is missing version.');
}

if (!exists('package-lock.json')) {
  warnings.push('package-lock.json is missing. Run npm install locally and commit the lockfile for reproducible production builds.');
}

const mdxCount = countFiles('src/content', '.mdx');
if (mdxCount < 12) {
  warnings.push(`Only ${mdxCount} MDX content files found. For a real launch, consider publishing at least 12-20 entries.`);
}

const contentCollections = ['docs', 'projects', 'ai-lab', 'reviews', 'life', 'ideas'];
for (const collection of contentCollections) {
  const count = countFiles(`src/content/${collection}`, '.mdx');
  if (count === 0) {
    warnings.push(`Collection src/content/${collection} has no MDX entries.`);
  }
}

const srcCodeFiles = [];
function walk(dir) {
  for (const item of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const itemPath = path.join(dir, item.name);
    if (item.isDirectory()) walk(itemPath);
    else if (/\.(astro|ts|tsx|mjs|css)$/.test(item.name)) srcCodeFiles.push(itemPath);
  }
}
walk('src');

for (const file of srcCodeFiles) {
  const text = read(file);

  if (/href=["']\/[^"']+["']/.test(text)) {
    warnings.push(`Static absolute href found in ${file}. Prefer withBase().`);
  }

  if (text.includes("localStorage.getItem('theme')") || text.includes('localStorage.getItem("theme")')) {
    errors.push(`Legacy theme localStorage key found in ${file}.`);
  }

  if (text.includes('id="theme-toggle"') || text.includes("id='theme-toggle'")) {
    errors.push(`Legacy theme button id found in ${file}.`);
  }

  if (text.includes('import { withBase }') && !text.includes('withBase(')) {
    warnings.push(`Unused withBase import in ${file}.`);
  }
}

const docs = [
  'README.md',
  'PROJECT_OVERVIEW.md',
  'VERSION.md',
  'CHANGELOG.md',
  'LAUNCH_CHECKLIST.md',
  'MAINTENANCE.md',
  'DEPLOYMENT.md',
  'CONTENT_WORKFLOW.md',
  'THEME_AND_SETTINGS.md',
  'READING_COMFORT_REPORT.md',
  'PAGE_BY_PAGE_DESIGN_OPTIMIZATION_REPORT.md',
  'DEEP_CLEANUP_REPORT.md',
];

for (const doc of docs) {
  if (!exists(doc)) warnings.push(`Recommended documentation missing: ${doc}`);
}

if (errors.length) {
  console.error('Production readiness check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Production readiness warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (!warnings.length) {
  console.log('Production readiness check passed without warnings.');
} else {
  console.log('Production readiness check passed with launch-time warnings.');
}

if (notes.length) {
  console.log('Notes:');
  for (const note of notes) console.log(' - ' + note);
}
