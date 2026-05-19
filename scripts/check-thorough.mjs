import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

const pathConfig = JSON.parse(read('site-path.config.json'));

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function walk(dir, predicate = () => true, files = []) {
  const fullDir = path.join(root, dir);
  if (!fs.existsSync(fullDir)) return files;

  for (const item of fs.readdirSync(fullDir, { withFileTypes: true })) {
    const rel = path.join(dir, item.name);
    const full = path.join(root, rel);

    if (item.isDirectory()) walk(rel, predicate, files);
    else if (predicate(rel, full)) files.push(rel);
  }

  return files;
}

function parseSiteUrl() {
  const site = read('src/config/site.ts');
  return site.match(/url:\s*'([^']+)'/)?.[1] ?? '';
}

function parseFrontmatter(file) {
  const text = read(file);
  if (!text.startsWith('---')) return {};

  const fm = text.split('---', 3)[1];
  const data = {};
  let currentArrayKey = null;

  for (const rawLine of fm.split('\n')) {
    const line = rawLine.trimEnd();
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);

    if (match) {
      const key = match[1];
      const value = match[2].trim();
      currentArrayKey = null;

      if (value === '') {
        data[key] = [];
        currentArrayKey = key;
      } else if (value.startsWith('[') && value.endsWith(']')) {
        const inner = value.slice(1, -1).trim();
        data[key] = inner
          ? inner.split(',').map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
          : [];
      } else if (value === 'true' || value === 'false') {
        data[key] = value === 'true';
      } else {
        data[key] = value.replace(/^['"]|['"]$/g, '');
      }

      continue;
    }

    const arrayItem = line.match(/^\s+-\s+(.*)$/);
    if (arrayItem && currentArrayKey) {
      if (!Array.isArray(data[currentArrayKey])) data[currentArrayKey] = [];
      data[currentArrayKey].push(arrayItem[1].trim().replace(/^['"]|['"]$/g, ''));
    }
  }

  return data;
}

function scanOnce(pass) {
  const errors = [];
  const warnings = [];
  const codeFiles = walk('src', (file) => /\.(astro|ts|tsx|js|mjs|css)$/.test(file));
  const publicRoot = parseSiteUrl();
  const hasLockfile = exists('package-lock.json');

  function error(message) {
    errors.push(`[pass ${pass}] ${message}`);
  }

  function warning(message) {
    warnings.push(`[pass ${pass}] ${message}`);
  }

  for (const file of codeFiles) {
    const text = read(file);

    if (/href=["']\/[^"']+["']/.test(text)) {
      error(`${file} contains static absolute href. Use withBase().`);
    }

    const isClientScript = file.endsWith('.tsx') || text.includes('<script');
    if (!isClientScript && /\bwindow\./.test(text)) error(`${file} may access window during SSR.`);
    if (!isClientScript && /\bdocument\./.test(text)) error(`${file} may access document during SSR.`);

    if (text.includes("localStorage.getItem('theme')") || text.includes('localStorage.getItem("theme")')) {
      error(`${file} uses legacy theme localStorage key.`);
    }

    if (text.includes('id="theme-toggle"') || text.includes("id='theme-toggle'")) {
      error(`${file} uses legacy theme-toggle id.`);
    }

    if (text.includes('import { withBase }') && !text.includes('withBase(')) {
      warning(`${file} imports withBase but does not use it.`);
    }
  }

  const astroConfig = read('astro.config.mjs');
  if (!astroConfig.includes('process.env.SITE_URL') || !astroConfig.includes('process.env.SITE_BASE')) {
    error('astro.config.mjs must read SITE_URL and SITE_BASE.');
  }

  if (!astroConfig.includes('devToolbar') || !astroConfig.includes('enabled: false')) {
    warning('Astro Dev Toolbar is not disabled.');
  }

  if (publicRoot && astroConfig.includes(`'${publicRoot}'`)) {
    error('astro.config.mjs default site should not be the full canonical root with base path.');
  }

  const robots = exists('public/robots.txt') ? read('public/robots.txt') : '';
  if (robots.includes('example.com')) error('public/robots.txt still contains example.com.');
  if (publicRoot && !robots.includes(`${publicRoot}/sitemap-index.xml`)) {
    error('public/robots.txt sitemap does not point to canonical root.');
  }

  const manifest = exists('public/site.webmanifest') ? JSON.parse(read('public/site.webmanifest')) : null;
  if (!manifest) error('public/site.webmanifest is missing.');
  else if (pathConfig.siteBase && pathConfig.siteBase !== '/') {
    const expectedBase = `${pathConfig.siteBase}/`;

    if (manifest.start_url !== expectedBase) error(`manifest start_url should be ${expectedBase}.`);
    if (manifest.scope !== expectedBase) error(`manifest scope should be ${expectedBase}.`);

    for (const icon of manifest.icons ?? []) {
      if (typeof icon.src === 'string' && icon.src.startsWith('/') && !icon.src.startsWith(expectedBase)) {
        error(`manifest icon src should include ${expectedBase}: ${icon.src}`);
      }
    }
  }

  const rss = exists('src/pages/rss.xml.ts') ? read('src/pages/rss.xml.ts') : '';
  if (!rss.includes('getAllContentEntries')) warning('RSS does not include all normalized content entries.');
  if (rss.includes('link: entry.href')) error('RSS item links must not directly use entry.href.');
  if (!rss.includes('rssLink')) warning('RSS should normalize item links via rssLink().');
  if (!rss.includes('siteConfig.url')) error('RSS should use siteConfig.url as public site root.');

  const workflowPath = '.github/workflows/deploy-github-pages.yml';
  if (exists(workflowPath)) {
    const workflow = read(workflowPath);

    if (workflow.includes('npm ci') && !hasLockfile) {
      error('GitHub Actions uses npm ci but package-lock.json is missing.');
    }

    if (workflow.includes('cache: npm') && !hasLockfile) {
      warning('GitHub Actions enables npm cache without package-lock.json.');
    }

    if (!workflow.includes('npm run ci')) {
      warning('GitHub Actions should run npm run ci before upload.');
    }

    if (!workflow.includes('path: ./dist')) {
      error('GitHub Actions should upload ./dist.');
    }
  } else {
    warning('GitHub Pages workflow is missing.');
  }

  const mdxFiles = walk('src/content', (file) => file.endsWith('.mdx'));
  const titles = new Map();
  const collectionSlugs = new Set();

  for (const file of mdxFiles) {
    const relFromContent = path.relative('src/content', file);
    const collection = relFromContent.split(path.sep)[0];
    const slug = path.basename(file, '.mdx');
    const data = parseFrontmatter(file);

    const collectionSlug = `${collection}/${slug}`;
    if (collectionSlugs.has(collectionSlug)) error(`Duplicate collection slug: ${collectionSlug}`);
    collectionSlugs.add(collectionSlug);

    const title = data.title || data.name;
    if (!title) error(`${file} is missing title/name.`);
    else if (titles.has(title)) warning(`Duplicate title "${title}" in ${file} and ${titles.get(title)}.`);
    else titles.set(title, file);

    if (data.cover && typeof data.cover === 'string' && data.cover.startsWith('/')) {
      if (!exists(path.join('public', data.cover.slice(1)))) {
        error(`${file} references missing cover asset: ${data.cover}`);
      }
    }
  }

  const requiredDocs = [
    'README.md',
    'CHANGELOG.md',
    'DEPLOYMENT.md',
    'DEPLOY_BASE_POLICY.md',
    'DEV_TOOLBAR_DISABLE_REPORT.md',
    'V7_3_WORKFLOW_RSS_HARDENING_REPORT.md',
  ];

  for (const doc of requiredDocs) {
    if (!exists(doc)) warning(`Recommended doc missing: ${doc}`);
  }

  return { errors, warnings };
}

const allErrors = [];
const allWarnings = [];

for (let pass = 1; pass <= 10; pass += 1) {
  const result = scanOnce(pass);
  allErrors.push(...result.errors);
  allWarnings.push(...result.warnings);
  console.log(`Thorough pass ${pass}/10: ${result.errors.length} errors, ${result.warnings.length} warnings.`);
}

const uniqueErrors = [...new Set(allErrors.map((item) => item.replace(/^\[pass \d+\]\s*/, '')))];
const uniqueWarnings = [...new Set(allWarnings.map((item) => item.replace(/^\[pass \d+\]\s*/, '')))];

if (uniqueWarnings.length) {
  console.warn('Thorough check warnings:');
  for (const warning of uniqueWarnings) console.warn(' - ' + warning);
}

if (uniqueErrors.length) {
  console.error('Thorough check failed:');
  for (const error of uniqueErrors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Thorough check passed after 10 passes.');
