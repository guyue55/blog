import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const warnings = [];

const requiredFiles = [
  'src/config/site.ts',
  'src/config/navigation.ts',
  'src/config/content.ts',
  'src/config/status.ts',
  'src/config/theme.ts',
  'src/config/images.ts',
  'src/config/social.ts',
  'src/config/settings.ts',
];

for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(root, file))) {
    errors.push(`Missing config file: ${file}`);
  }
}

const site = fs.readFileSync(path.join(root, 'src/config/site.ts'), 'utf8');
if (site.includes("url: 'https://example.com'")) {
  warnings.push('src/config/site.ts still uses https://example.com. Change it before production.');
}

const social = fs.readFileSync(path.join(root, 'src/config/social.ts'), 'utf8');
if (social.includes("href: ''") && social.includes("type: 'github'")) {
  warnings.push('GitHub social link is empty and disabled. This is okay, but remember to fill it when needed.');
}

if (errors.length) {
  console.error('Config check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

if (warnings.length) {
  console.warn('Config warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

console.log('Config check passed.');
