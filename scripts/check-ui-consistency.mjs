import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

function walk(dir, predicate = () => true, files = []) {
  if (!fs.existsSync(path.join(root, dir))) return files;

  for (const item of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const rel = path.join(dir, item.name);
    const full = path.join(root, rel);

    if (item.isDirectory()) walk(rel, predicate, files);
    else if (predicate(rel, full)) files.push(rel);
  }

  return files;
}

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

const codeFiles = walk('src', (file) => /\.(astro|ts|tsx|js|mjs|css)$/.test(file));

for (const file of codeFiles) {
  const text = read(file);

  if (/href=["']\/[^"']+["']/.test(text)) {
    errors.push(`${file} contains static absolute href. Use withBase().`);
  }

  for (const match of text.matchAll(/href={([^}]+)}/g)) {
    const expr = match[1].trim();
    const safe =
      expr.includes('withBase') ||
      expr.includes('mailto') ||
      expr.includes('#') ||
      expr === 'url' ||
      expr.includes('resolvedHref');

    const suspicious =
      expr.includes('href') ||
      expr.includes('route') ||
      expr.includes('item.') ||
      expr.includes('previous.') ||
      expr.includes('next.') ||
      expr.includes('target.') ||
      expr.includes('project.');

    if (!safe && suspicious) {
      warnings.push(`${file} has dynamic href that may not be base-aware: ${expr}`);
    }
  }

  const isClientScript = file.endsWith('.tsx') || text.includes('<script');
  if (!isClientScript && /\bwindow\./.test(text)) {
    errors.push(`${file} may access window during SSR.`);
  }
  if (!isClientScript && /\bdocument\./.test(text)) {
    errors.push(`${file} may access document during SSR.`);
  }

  if (text.includes("localStorage.getItem('theme')") || text.includes('localStorage.getItem("theme")')) {
    errors.push(`${file} uses legacy theme localStorage key.`);
  }

  if (text.includes('id="theme-toggle"') || text.includes("id='theme-toggle'")) {
    errors.push(`${file} uses legacy theme-toggle id.`);
  }

  if (text.includes('import { withBase }') && !text.includes('withBase(')) {
    warnings.push(`${file} imports withBase but does not use it.`);
  }
}

const dynamicPages = walk('src/pages', (file) => /\.astro$/.test(file) && file.includes('['));
for (const file of dynamicPages) {
  const text = read(file);
  if (!text.includes('getStaticPaths')) {
    errors.push(`${file} is a dynamic Astro page without getStaticPaths.`);
  }
}

const requiredRoutes = [
  'src/pages/index.astro',
  'src/pages/docs/index.astro',
  'src/pages/docs/[...slug].astro',
  'src/pages/projects/index.astro',
  'src/pages/projects/[...slug].astro',
  'src/pages/ai-lab/index.astro',
  'src/pages/ai-lab/[...slug].astro',
  'src/pages/reviews/index.astro',
  'src/pages/reviews/[...slug].astro',
  'src/pages/life/index.astro',
  'src/pages/life/[...slug].astro',
  'src/pages/ideas/index.astro',
  'src/pages/ideas/[...slug].astro',
  'src/pages/garden.astro',
  'src/pages/archive.astro',
  'src/pages/tags/index.astro',
  'src/pages/tags/[tag].astro',
  'src/pages/status/index.astro',
  'src/pages/status/[status].astro',
  'src/pages/about.astro',
  'src/pages/now.astro',
  'src/pages/uses.astro',
  'src/pages/timeline.astro',
  'src/pages/settings.astro',
];

for (const route of requiredRoutes) {
  if (!fs.existsSync(path.join(root, route))) {
    errors.push(`Missing required page: ${route}`);
  }
}

const mdxFiles = walk('src/content', (file) => file.endsWith('.mdx'));
for (const file of mdxFiles) {
  const text = read(file);
  const fm = text.startsWith('---') ? text.split('---', 3)[1] : '';
  const cover = fm.match(/^cover:\s*(.+)$/m);
  if (cover) {
    const value = cover[1].trim().replace(/^['"]|['"]$/g, '');
    if (value.startsWith('/') && !fs.existsSync(path.join(root, 'public', value.slice(1)))) {
      errors.push(`${file} references missing cover asset: ${value}`);
    }
  }
}

const seo = read('src/lib/seo/metadata.ts');
if (seo.includes('new URL(withBase')) {
  errors.push('src/lib/seo/metadata.ts uses new URL(withBase(...)), which can drop GitHub Pages base paths.');
}

const astroConfig = read('astro.config.mjs');
if (!astroConfig.includes('process.env.SITE_URL') || !astroConfig.includes('process.env.SITE_BASE')) {
  errors.push('astro.config.mjs must read SITE_URL and SITE_BASE from environment variables.');
}

if (!astroConfig.includes('devToolbar') || !astroConfig.includes('enabled: false')) {
  warnings.push('Astro Dev Toolbar is not disabled. It can visually interfere with local UI review.');
}

if (!fs.existsSync(path.join(root, 'DEPLOY_BASE_POLICY.md'))) {
  warnings.push('DEPLOY_BASE_POLICY.md is missing.');
}

if (warnings.length) {
  console.warn('UI consistency warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('UI consistency check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('UI consistency check passed.');
