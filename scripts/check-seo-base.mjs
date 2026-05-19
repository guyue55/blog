import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const pathConfig = JSON.parse(fs.readFileSync(path.join(root, 'site-path.config.json'), 'utf8'));
const errors = [];
const warnings = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function parseUrl(value) {
  try {
    return new URL(value);
  } catch {
    return null;
  }
}

function expectedBaseWithSlash() {
  if (!pathConfig.siteBase || pathConfig.siteBase === '/') return '/';
  return pathConfig.siteBase.endsWith('/') ? pathConfig.siteBase : `${pathConfig.siteBase}/`;
}

const siteConfig = read('src/config/site.ts');
const astroConfig = read('astro.config.mjs');
const robots = read('public/robots.txt');
const manifest = JSON.parse(read('public/site.webmanifest'));
const seo = read('src/lib/seo/metadata.ts');
const rss = read('src/pages/rss.xml.ts');

const publicRoot = pathConfig.canonicalRoot;
const publicUrl = parseUrl(publicRoot);
const expectedBase = expectedBaseWithSlash();

if (!publicRoot || !publicUrl) {
  errors.push('site-path.config.json must define a valid canonicalRoot.');
}

if (!siteConfig.includes('pathConfig.canonicalRoot')) {
  errors.push('src/config/site.ts should read canonicalRoot from site-path.config.json.');
}

if (publicRoot && !robots.includes(`${publicRoot}/sitemap-index.xml`)) {
  errors.push(`public/robots.txt must point to ${publicRoot}/sitemap-index.xml.`);
}

if (manifest.start_url !== expectedBase) {
  errors.push(`public/site.webmanifest start_url should be ${expectedBase}.`);
}

if (manifest.scope !== expectedBase) {
  errors.push(`public/site.webmanifest scope should be ${expectedBase}.`);
}

for (const icon of manifest.icons ?? []) {
  if (typeof icon.src === 'string' && icon.src.startsWith('/') && expectedBase !== '/' && !icon.src.startsWith(expectedBase)) {
    errors.push(`public/site.webmanifest icon src should include the deployment base path: ${icon.src}`);
  }
}

if (seo.includes('new URL(withBase')) {
  errors.push('absoluteUrl must not use new URL(withBase(...)) because it can drop subpath deployments.');
}

if (!astroConfig.includes('process.env.SITE_URL') || !astroConfig.includes('process.env.SITE_BASE')) {
  errors.push('astro.config.mjs must read SITE_URL and SITE_BASE from environment variables.');
}

if (!astroConfig.includes('site-path.config.json')) {
  errors.push('astro.config.mjs should read site-path.config.json as the default deployment path config.');
}

if (publicUrl && astroConfig.includes(`'${publicRoot}'`)) {
  errors.push('astro.config.mjs default site should be the deployment origin, not the full canonical root with base path. Use SITE_BASE for subpath.');
}

if (publicUrl && !astroConfig.includes('pathConfig.siteOrigin')) {
  warnings.push('astro.config.mjs should use pathConfig.siteOrigin as default SITE_URL.');
}

if (!rss.includes('getAllContentEntries')) {
  warnings.push('RSS currently does not include all normalized content entries.');
}

if (!rss.includes('siteConfig.url')) {
  errors.push('RSS should use siteConfig.url as the public site root.');
}

if (rss.includes('link: entry.href')) {
  errors.push('RSS item links must not directly use entry.href because leading slash links can drop canonical subpaths.');
}

if (!rss.includes('function rssLink')) {
  warnings.push('RSS should normalize item links through rssLink().');
}

if (errors.length) {
  console.error('SEO/base check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('SEO/base warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

console.log('SEO/base check passed.');
