import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const problems = [];

function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      if (['node_modules', 'dist', '.astro', '.git'].includes(name)) continue;
      walk(full);
    } else {
      scan(full);
    }
  }
}

function scan(file) {
  const rel = path.relative(root, file);
  const ext = path.extname(file);
  if (!['.astro', '.tsx', '.ts', '.mdx'].includes(ext)) return;

  const text = fs.readFileSync(file, 'utf8');

  if (ext === '.astro') {
    const body = text.split('---').length >= 3 ? text.split('---').slice(2).join('---') : text;

    // Catch common Astro error: raw JS object braces in template text.
    const rawCodeBlock = [...body.matchAll(/<pre[\s\S]*?>([\s\S]*?)<\/pre>/g)];
    for (const match of rawCodeBlock) {
      if (/\{[\s\S]*?:[\s\S]*?\}/.test(match[1]) && !match[1].includes('{codeSnippet}')) {
        problems.push(`${rel}: possible raw object literal inside <pre>. Move it to frontmatter string.`);
      }
    }

    if (body.includes('import(') && body.includes('/pagefind/')) {
      problems.push(`${rel}: static/dynamic import of /pagefind detected. Use runtime script injection.`);
    }
  }

  if (text.includes("import('/pagefind/pagefind.js')") || text.includes('import("/pagefind/pagefind.js")')) {
    problems.push(`${rel}: Vite will try to resolve /pagefind/pagefind.js in dev.`);
  }

  if (/react-dom['"]\s*:\s*["']\^?19/.test(text) || /react['"]\s*:\s*["']\^?19/.test(text)) {
    problems.push(`${rel}: React 19 detected. This starter locks React 18.3.1 for stability.`);
  }
}

walk(path.join(root, 'src'));
if (fs.existsSync(path.join(root, 'package.json'))) scan(path.join(root, 'package.json'));

if (problems.length) {
  console.error('Potential problems found:');
  for (const problem of problems) console.error(' - ' + problem);
  process.exit(1);
}

console.log('Static scan passed: no known high-risk runtime/template issues found.');
