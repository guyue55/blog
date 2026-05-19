import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const errors = [];
const warnings = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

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

function checkJson(file) {
  try {
    JSON.parse(read(file));
  } catch (error) {
    errors.push(`JSON parse failed: ${file}: ${error.message}`);
  }
}

checkJson('package.json');
checkJson('tsconfig.json');
checkJson('public/site.webmanifest');

const files = walk(path.join(root, 'src'));
for (const file of files) {
  const ext = path.extname(file);
  if (!['.astro', '.tsx', '.ts', '.mdx'].includes(ext)) continue;
  const text = fs.readFileSync(file, 'utf8');

  if (ext === '.astro') {
    if (text.startsWith('---') && text.split('---', 3).length < 3) {
      errors.push(`Invalid Astro frontmatter delimiter: ${rel(file)}`);
    }

    for (const match of text.matchAll(/<pre[\s\S]*?>([\s\S]*?)<\/pre>/g)) {
      if (/\{[\s\S]*?:[\s\S]*?\}/.test(match[1]) && !match[1].includes('{codeSnippet}')) {
        errors.push(`Possible raw object literal inside <pre>: ${rel(file)}`);
      }
    }
  }

  if (text.includes("import('/pagefind/pagefind.js')") || text.includes('import("/pagefind/pagefind.js")')) {
    errors.push(`Vite will try to resolve /pagefind/pagefind.js in dev: ${rel(file)}`);
  }
}

const pkg = JSON.parse(read('package.json'));
if (pkg.dependencies?.react !== pkg.dependencies?.['react-dom']) {
  errors.push(`react/react-dom mismatch: ${pkg.dependencies?.react} vs ${pkg.dependencies?.['react-dom']}`);
}

const scan = spawnSync('node', ['scripts/scan-project.mjs'], { cwd: root, encoding: 'utf8' });
if (scan.status !== 0) {
  errors.push(`scan-project failed: ${scan.stdout}${scan.stderr}`);
}

if (warnings.length) {
  console.warn('Warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('Validation failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Validation passed: static project checks found no known high-risk issues.');
