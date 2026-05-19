import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const contentRoot = path.join(root, 'src/content');
const errors = [];
const warnings = [];

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;

  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) walk(full, files);
    else if (item.name.endsWith('.mdx')) files.push(full);
  }

  return files;
}

function parseFrontmatter(file) {
  const text = fs.readFileSync(file, 'utf8');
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

function slugifyTitle(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
}

const files = walk(contentRoot);
const byTitle = new Map();
const bySlug = new Map();
const byCollectionSlug = new Map();

for (const file of files) {
  const rel = path.relative(root, file);
  const collection = path.relative(contentRoot, file).split(path.sep)[0];
  const slug = path.basename(file, '.mdx');
  const data = parseFrontmatter(file);
  const title = data.title || data.name;

  bySlug.set(slug, rel);
  byCollectionSlug.set(`${collection}/${slug}`, rel);

  if (title) {
    if (byTitle.has(title)) {
      warnings.push(`Duplicate content title "${title}" in ${rel} and ${byTitle.get(title)}.`);
    }
    byTitle.set(title, rel);
    bySlug.set(slugifyTitle(title), rel);
  }
}

const relationKeys = ['relatedProjects', 'relatedArticles', 'evolvedTo'];

for (const file of files) {
  const rel = path.relative(root, file);
  const data = parseFrontmatter(file);

  for (const key of relationKeys) {
    const values = data[key] ?? [];
    if (!Array.isArray(values)) {
      errors.push(`${rel} relation field ${key} should be an array.`);
      continue;
    }

    for (const value of values) {
      const normalized = slugifyTitle(value);
      const exists =
        byTitle.has(value) ||
        bySlug.has(value) ||
        bySlug.has(normalized) ||
        byCollectionSlug.has(value);

      if (!exists) {
        errors.push(`${rel} relation ${key} references missing content: ${value}`);
      }
    }
  }
}

if (warnings.length) {
  console.warn('Content relation warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('Content relation check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log(`Content relation check passed. Checked ${files.length} files.`);
