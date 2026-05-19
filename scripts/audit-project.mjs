import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const requiredFiles = [
  'README.md',
  'ARCHITECTURE.md',
  'CONTRIBUTING.md',
  'CHANGELOG.md',
  'VERSION.md',
  'LAUNCH_CHECKLIST.md',
  'MAINTENANCE.md',
  'PROJECT_OVERVIEW.md',
  'CONTENT_WORKFLOW.md',
  'IMAGE_SYSTEM.md',
  'THEME_AND_SETTINGS.md',
  'ARCHIVE_DASHBOARD.md',
  'GARDEN_GRAPH.md',
  'FILTERING.md',
  'astro.config.mjs',
  'package.json',
  'src/content.config.ts',
];

const requiredDirs = [
  'src/config',
  'src/lib',
  'src/plugins',
  'src/components',
  'src/layouts',
  'src/pages',
  'src/content',
  'src/styles',
  'scripts',
  'templates',
  'public/images/covers',
  'public/og',
];

const errors = [];
const warnings = [];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) {
    errors.push(`Missing required file: ${file}`);
  }
}

for (const dir of requiredDirs) {
  if (!fs.existsSync(path.join(root, dir))) {
    errors.push(`Missing required directory: ${dir}`);
  }
}

const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const requiredScripts = [
  'dev',
  'build',
  'preview',
  'scan',
  'validate',
  'arch',
  'imports',
  'deploy:check',
  'config:check',
  'content:check',
  'typecheck',
  'lint',
  'format:check',
  'new',
  'ci',
];

for (const script of requiredScripts) {
  if (!packageJson.scripts?.[script]) {
    errors.push(`Missing npm script: ${script}`);
  }
}

const contentDirs = ['docs', 'projects', 'ai-lab', 'reviews', 'life', 'ideas'];
for (const dir of contentDirs) {
  const full = path.join(root, 'src/content', dir);
  if (!fs.existsSync(full)) {
    errors.push(`Missing content collection directory: src/content/${dir}`);
  }
}

if (errors.length) {
  console.error('Project audit failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Project audit warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

console.log('Project audit passed.');
