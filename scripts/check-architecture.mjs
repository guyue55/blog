import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function walk(dir, files = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (['node_modules', 'dist', '.astro', '.git'].includes(name)) continue;
      walk(full, files);
    } else {
      files.push(full);
    }
  }
  return files;
}

function rel(file) {
  return path.relative(root, file);
}

const files = walk(path.join(root, 'src'));

for (const file of files) {
  const relative = rel(file);
  const text = fs.readFileSync(file, 'utf8');

  // UI components should not directly query content collections.
  if (relative.startsWith('src/components/') && text.includes("astro:content")) {
    errors.push(`${relative}: components should not import astro:content; move data access to pages or lib.`);
  }

  // lib should not depend on UI components.
  if (relative.startsWith('src/lib/') && /from ['"].*components\//.test(text)) {
    errors.push(`${relative}: lib should not import components.`);
  }

  // config should be pure.
  if (relative.startsWith('src/config/') && /from ['"].*components\//.test(text)) {
    errors.push(`${relative}: config should not import components.`);
  }

  // pages can import components and lib; this is allowed.
}

if (errors.length) {
  console.error('Architecture check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Architecture check passed.');
