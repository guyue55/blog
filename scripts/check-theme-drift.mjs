/* check-theme-drift.mjs */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const errors = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function run(cmd, args) {
  const result = spawnSync(cmd, args, {
    cwd: root,
    encoding: 'utf8',
  });

  if (result.status !== 0) {
    throw new Error(`${cmd} ${args.join(' ')} failed:\n${result.stderr || result.stdout}`);
  }

  return result;
}

function withRestoredFile(file, fn) {
  const target = path.join(root, file);
  const before = fs.readFileSync(target, 'utf8');
  try {
    fn();
    return fs.readFileSync(target, 'utf8');
  } finally {
    fs.writeFileSync(target, before);
  }
}

let expectedIndex = '';
let expectedCss = '';

try {
  expectedIndex = withRestoredFile('src/themes/index.ts', () => {
    run('node', ['scripts/sync-theme-registry.mjs']);
  });

  expectedCss = withRestoredFile('src/styles/themes.generated.css', () => {
    run('node', ['scripts/generate-theme-css.mjs']);
  });
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

const currentIndex = read('src/themes/index.ts');
const currentCss = read('src/styles/themes.generated.css');

if (currentIndex !== expectedIndex) {
  errors.push('src/themes/index.ts is out of sync. Run npm run theme:sync.');
}

if (currentCss !== expectedCss) {
  errors.push('src/styles/themes.generated.css is out of date. Run npm run theme:generate.');
}

if (errors.length) {
  console.error('Theme drift check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}

console.log('Theme drift check passed.');
