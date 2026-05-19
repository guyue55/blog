import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

const pathConfig = JSON.parse(read('site-path.config.json'));
const markdownFiles = fs
  .readdirSync(root)
  .filter((file) => file.endsWith('.md'));

for (const file of markdownFiles) {
  const text = read(file);

  if (text.includes('example.com')) {
    errors.push(`${file} contains example.com residue.`);
  }

  const wrongSiteUrl = `SITE_URL=${pathConfig.canonicalRoot}`;
  if (text.includes(wrongSiteUrl)) {
    warnings.push(`${file} may confuse Astro SITE_URL with canonical root. SITE_URL should be ${pathConfig.siteOrigin}.`);
  }
}

const deployment = read('DEPLOYMENT.md');
if (!deployment.includes(`SITE_URL=${pathConfig.siteOrigin}`)) {
  errors.push(`DEPLOYMENT.md should document SITE_URL=${pathConfig.siteOrigin}.`);
}
if (!deployment.includes(`SITE_BASE=${pathConfig.siteBase}`)) {
  errors.push(`DEPLOYMENT.md should document SITE_BASE=${pathConfig.siteBase}.`);
}

const siteConfig = read('src/config/site.ts');
if (!siteConfig.includes('pathConfig.canonicalRoot')) {
  errors.push('src/config/site.ts should read canonical root from site-path.config.json.');
}

if (warnings.length) {
  console.warn('Docs consistency warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('Docs consistency check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log(`Docs consistency check passed. Checked ${markdownFiles.length} markdown files.`);
