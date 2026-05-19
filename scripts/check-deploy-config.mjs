import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const pathConfig = JSON.parse(fs.readFileSync(path.join(root, 'site-path.config.json'), 'utf8'));
const errors = [];
const warnings = [];

function exists(file) {
  return fs.existsSync(path.join(root, file));
}

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

const astroConfig = read('astro.config.mjs');

if (!astroConfig.includes('process.env.SITE_URL')) {
  errors.push('astro.config.mjs should read SITE_URL from environment variables.');
}

if (!astroConfig.includes('process.env.SITE_BASE')) {
  errors.push('astro.config.mjs should read SITE_BASE from environment variables for subpath deployments.');
}

if (!astroConfig.includes('base,')) {
  errors.push('astro.config.mjs should pass base into defineConfig.');
}

const workflowPath = '.github/workflows/deploy-github-pages.yml';
if (exists(workflowPath)) {
  const workflow = read(workflowPath);
  const hasLockfile = exists('package-lock.json');

  if (!workflow.includes('SITE_URL')) {
    errors.push('GitHub Pages workflow should pass SITE_URL.');
  }

  if (!workflow.includes('SITE_BASE')) {
    errors.push('GitHub Pages workflow should pass SITE_BASE.');
  }

  if (!workflow.includes(`SITE_URL: ${pathConfig.siteOrigin}`)) {
    errors.push(`GitHub Pages workflow should use configured SITE_URL: ${pathConfig.siteOrigin}`);
  }

  if (!workflow.includes(`SITE_BASE: ${pathConfig.siteBase}`)) {
    errors.push(`GitHub Pages workflow should use configured SITE_BASE: ${pathConfig.siteBase}`);
  }

  if (workflow.includes('npm ci') && !hasLockfile) {
    errors.push('GitHub Pages workflow uses npm ci but package-lock.json is missing.');
  }

  if (workflow.includes('cache: npm') && !hasLockfile) {
    warnings.push('GitHub Pages workflow enables npm cache but package-lock.json is missing. Remove cache or commit lockfile.');
  }

  if (!workflow.includes('npm run ci')) {
    warnings.push('GitHub Pages workflow does not run npm run ci before uploading artifact.');
  }

  if (!workflow.includes('path: ./dist')) {
    errors.push('GitHub Pages workflow should upload ./dist.');
  }
} else {
  warnings.push('GitHub Pages workflow is missing. This is okay if not deploying to GitHub Pages.');
}

const deploymentDoc = exists('DEPLOYMENT.md') ? read('DEPLOYMENT.md') : '';
if (deploymentDoc) {
  if (!deploymentDoc.includes('Astro site') || !deploymentDoc.includes('Astro base') || !deploymentDoc.includes('Canonical root')) {
    warnings.push('DEPLOYMENT.md should explain Astro site, Astro base, and canonical root.');
  }
}

if (errors.length) {
  console.error('Deploy config check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Deploy config warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

console.log('Deploy config check passed.');
