import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const contentRoot = path.join(root, 'src/content');
const errors = [];
const warnings = [];

const allowedCollections = new Set(['docs', 'projects', 'ai-lab', 'reviews', 'life', 'ideas']);
const required = {
  docs: ['title', 'description', 'date', 'tags', 'category', 'status', 'difficulty'],
  projects: ['name', 'tagline', 'description', 'status', 'type', 'startDate', 'techStack'],
  'ai-lab': ['title', 'description', 'date', 'tools', 'status', 'reusable', 'tags'],
  reviews: ['title', 'description', 'date', 'phase', 'tags', 'status'],
  life: ['title', 'date', 'tags', 'status'],
  ideas: ['title', 'content', 'date', 'tags', 'status'],
};

const enums = {
  docs: {
    status: ['seed', 'sprout', 'growing', 'evergreen', 'archived'],
    difficulty: ['beginner', 'intermediate', 'advanced'],
    aiAssistLevel: ['none', 'light', 'co-created', 'ai-first'],
  },
  projects: {
    status: ['idea', 'prototype', 'building', 'launched', 'paused', 'archived'],
    type: ['tool', 'product', 'website', 'app', 'experiment', 'library'],
  },
  'ai-lab': {
    status: ['want-to-try', 'verified', 'reusable', 'productized', 'abandoned'],
  },
  reviews: {
    phase: ['idea', 'design', 'development', 'launch', 'iteration', 'failure', 'summary'],
    status: ['draft', 'published', 'updated'],
  },
  life: {
    status: ['private-note', 'published', 'archived'],
  },
  ideas: {
    status: ['seed', 'sprout', 'growing', 'grown', 'archived'],
  },
};

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;

  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walk(full, files);
    else if (name.endsWith('.mdx')) files.push(full);
  }

  return files;
}

function parseFrontmatter(file) {
  const text = fs.readFileSync(file, 'utf8');
  if (!text.startsWith('---')) {
    errors.push(`${path.relative(root, file)} missing frontmatter.`);
    return {};
  }

  const parts = text.split('---', 3);
  if (parts.length < 3) {
    errors.push(`${path.relative(root, file)} has invalid frontmatter.`);
    return {};
  }

  const data = {};
  let currentArrayKey = null;

  for (const rawLine of parts[1].split('\n')) {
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

function isEmptyValue(value) {
  if (value === undefined) return true;
  if (value === "''" || value === '""') return true;
  if (value === '') return true;
  if (Array.isArray(value) && value.length === 0) return true;
  return false;
}

const files = walk(contentRoot);
const slugs = new Set();

for (const file of files) {
  const rel = path.relative(contentRoot, file);
  const projectRel = path.relative(root, file);
  const collection = rel.split(path.sep)[0];
  const slug = path.basename(file, '.mdx');

  if (!allowedCollections.has(collection)) {
    errors.push(`${projectRel} is in unknown collection: ${collection}`);
    continue;
  }

  if (slugs.has(`${collection}/${slug}`)) {
    errors.push(`Duplicate slug in ${collection}: ${slug}`);
  }
  slugs.add(`${collection}/${slug}`);

  if (!/^[a-z0-9\u4e00-\u9fa5][a-z0-9\u4e00-\u9fa5-]*$/i.test(slug)) {
    warnings.push(`${projectRel} slug contains unusual characters.`);
  }

  const data = parseFrontmatter(file);

  for (const key of required[collection] ?? []) {
    if (isEmptyValue(data[key])) {
      errors.push(`${projectRel} missing required field: ${key}`);
    }
  }

  for (const [key, allowedValues] of Object.entries(enums[collection] ?? {})) {
    if (data[key] !== undefined && !allowedValues.includes(data[key])) {
      errors.push(`${projectRel} invalid enum field ${key}: ${data[key]}. Expected one of: ${allowedValues.join(', ')}`);
    }
  }

  if (data.cover && typeof data.cover === 'string' && !data.cover.startsWith('/')) {
    warnings.push(`${projectRel} cover should usually start with "/": ${data.cover}`);
  }
}

if (warnings.length) {
  console.warn('Content warnings:');
  for (const warning of warnings) console.warn(' - ' + warning);
}

if (errors.length) {
  console.error('Content check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log(`Content check passed. Checked ${files.length} files.`);
