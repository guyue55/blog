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

function stripComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*/g, '');
}

function resolveImport(fromFile, spec) {
  if (!spec.startsWith('.') && !spec.startsWith('@/')) return null;

  const base = spec.startsWith('@/')
    ? path.join(root, 'src', spec.slice(2))
    : path.resolve(path.dirname(fromFile), spec);

  const candidates = path.extname(base)
    ? [base]
    : [
        `${base}.ts`,
        `${base}.tsx`,
        `${base}.astro`,
        `${base}.mjs`,
        `${base}.js`,
        path.join(base, 'index.ts'),
        path.join(base, 'index.tsx'),
        path.join(base, 'index.astro'),
        path.join(base, 'index.mjs'),
        path.join(base, 'index.js'),
      ];

  return candidates.find((candidate) => fs.existsSync(candidate));
}

const exportCache = new Map();
function getExports(file) {
  if (exportCache.has(file)) return exportCache.get(file);

  const text = fs.readFileSync(file, 'utf8');
  const names = new Set();

  for (const match of text.matchAll(/export\s+(?:async\s+)?(?:const|let|var|function|class|type|interface)\s+([A-Za-z_$][\w$]*)/g)) {
    names.add(match[1]);
  }

  for (const match of text.matchAll(/export\s*\{([^}]+)\}/g)) {
    for (const raw of match[1].split(',')) {
      let part = raw.trim().replace(/^type\s+/, '').trim();
      if (!part) continue;
      if (part.includes(' as ')) names.add(part.split(' as ')[1].trim());
      else names.add(part.split(/\s+/)[0].trim());
    }
  }

  if (/export\s+default\s+/.test(text)) names.add('default');

  exportCache.set(file, names);
  return names;
}

const files = walk(path.join(root, 'src')).filter((file) => ['.ts', '.tsx', '.astro', '.mjs', '.js'].includes(path.extname(file)));
const importRe = /import\s+(?:type\s+)?(?:(?<default>[A-Za-z_$][\w$]*)\s*,\s*)?(?:\{(?<named>[^}]+)\}\s*)?from\s+['"](?<spec>[^'"]+)['"]/gm;

for (const file of files) {
  const text = stripComments(fs.readFileSync(file, 'utf8'));

  for (const match of text.matchAll(importRe)) {
    const spec = match.groups.spec;
    if (!spec.startsWith('.') && !spec.startsWith('@/')) continue;

    const resolved = resolveImport(file, spec);
    if (!resolved) {
      errors.push(`${path.relative(root, file)} imports missing target ${spec}`);
      continue;
    }

    const exports = getExports(resolved);

    if (match.groups.default && !exports.has('default') && path.extname(resolved) !== '.astro') {
      errors.push(`${path.relative(root, file)} imports default from ${spec}, but ${path.relative(root, resolved)} has no default export`);
    }

    if (match.groups.named) {
      for (const raw of match.groups.named.split(',')) {
        let imported = raw.trim().replace(/^type\s+/, '').trim();
        if (!imported) continue;
        imported = imported.split(' as ')[0].trim();
        if (!exports.has(imported)) {
          errors.push(`${path.relative(root, file)} imports {${imported}} from ${spec}, but ${path.relative(root, resolved)} does not export it`);
        }
      }
    }
  }
}

if (errors.length) {
  console.error('Import check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Import check passed.');
