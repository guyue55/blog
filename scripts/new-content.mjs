#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

const root = process.cwd();

const collectionConfig = {
  docs: {
    label: '技术文档',
    dir: 'src/content/docs',
    template: 'templates/docs-template.mdx',
    titleField: 'title',
    defaultCover: '/images/covers/docs.svg',
  },
  projects: {
    label: '项目',
    dir: 'src/content/projects',
    template: 'templates/project-template.mdx',
    titleField: 'name',
    defaultCover: '/images/covers/projects.svg',
  },
  'ai-lab': {
    label: 'AI 实验',
    dir: 'src/content/ai-lab',
    template: 'templates/ai-lab-template.mdx',
    titleField: 'title',
    defaultCover: '/images/covers/ai-lab.svg',
  },
  reviews: {
    label: '产品复盘',
    dir: 'src/content/reviews',
    template: 'templates/review-template.mdx',
    titleField: 'title',
    defaultCover: '/images/covers/reviews.svg',
  },
  life: {
    label: '生活随笔',
    dir: 'src/content/life',
    template: 'templates/life-template.mdx',
    titleField: 'title',
    defaultCover: '/images/covers/life.svg',
  },
  ideas: {
    label: '灵感',
    dir: 'src/content/ideas',
    template: 'templates/idea-template.mdx',
    titleField: 'title',
    defaultCover: '/images/covers/ideas.svg',
  },
};

function parseArgs(argv) {
  const args = {
    collection: undefined,
    title: undefined,
    slug: undefined,
    date: new Date().toISOString().slice(0, 10),
    force: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const value = argv[index];

    if (value === '--collection' || value === '-c') args.collection = argv[++index];
    else if (value === '--title' || value === '-t') args.title = argv[++index];
    else if (value === '--slug' || value === '-s') args.slug = argv[++index];
    else if (value === '--date' || value === '-d') args.date = argv[++index];
    else if (value === '--force') args.force = true;
    else if (!args.collection) args.collection = value;
    else if (!args.title) args.title = value;
  }

  return args;
}

function slugify(input) {
  return String(input)
    .trim()
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);
}

function frontmatterReplace(content, key, value) {
  const escaped = String(value).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  const pattern = new RegExp(`^${key}:.*$`, 'm');

  if (!pattern.test(content)) return content;
  return content.replace(pattern, `${key}: ${escaped}`);
}

function updateTemplate(content, { collection, title, slug, date }) {
  const config = collectionConfig[collection];

  content = frontmatterReplace(content, config.titleField, title);

  if (collection === 'docs') {
    content = frontmatterReplace(content, 'description', `记录 ${title} 的背景、排查过程、解决方案和复盘。`);
  }

  if (collection === 'projects') {
    content = frontmatterReplace(content, 'tagline', '一句话说明项目价值。');
    content = frontmatterReplace(content, 'description', `记录 ${title} 的背景、功能、技术方案和复盘。`);
    content = frontmatterReplace(content, 'startDate', date);
  } else {
    content = frontmatterReplace(content, 'date', date);
  }

  if (collection === 'ideas') {
    content = frontmatterReplace(content, 'content', title);
  }

  content = content.replace(/cover:\s*.*$/m, `cover: ${config.defaultCover}`);

  return content
    .replaceAll('标题', title)
    .replaceAll('项目名称', title)
    .replaceAll('实验名称', title)
    .replaceAll('复盘标题', title)
    .replaceAll('生活随笔标题', title)
    .replaceAll('灵感标题', title)
    .replaceAll('2026-05-18', date)
    .replaceAll('slug-placeholder', slug);
}

async function askMissing(args) {
  const rl = readline.createInterface({ input, output });

  if (!args.collection) {
    console.log('可用 collection:');
    for (const [key, value] of Object.entries(collectionConfig)) {
      console.log(`- ${key}: ${value.label}`);
    }
    args.collection = await rl.question('请选择 collection: ');
  }

  if (!collectionConfig[args.collection]) {
    rl.close();
    throw new Error(`未知 collection: ${args.collection}`);
  }

  if (!args.title) {
    args.title = await rl.question('请输入标题: ');
  }

  if (!args.slug) {
    const suggestedSlug = slugify(args.title);
    const answer = await rl.question(`请输入 slug [${suggestedSlug}]: `);
    args.slug = answer.trim() || suggestedSlug;
  }

  rl.close();
  return args;
}

async function main() {
  const args = await askMissing(parseArgs(process.argv.slice(2)));
  const config = collectionConfig[args.collection];

  if (!args.title?.trim()) throw new Error('标题不能为空。');
  if (!args.slug?.trim()) throw new Error('slug 不能为空。');

  const templatePath = path.join(root, config.template);
  if (!fs.existsSync(templatePath)) {
    throw new Error(`模板不存在: ${config.template}`);
  }

  const targetDir = path.join(root, config.dir);
  fs.mkdirSync(targetDir, { recursive: true });

  const targetPath = path.join(targetDir, `${args.slug}.mdx`);

  if (fs.existsSync(targetPath) && !args.force) {
    throw new Error(`文件已存在: ${path.relative(root, targetPath)}。如需覆盖，请添加 --force。`);
  }

  const template = fs.readFileSync(templatePath, 'utf8');
  const content = updateTemplate(template, args);

  fs.writeFileSync(targetPath, content, 'utf8');

  console.log('已创建内容：');
  console.log(`- 类型：${config.label}`);
  console.log(`- 标题：${args.title}`);
  console.log(`- 路径：${path.relative(root, targetPath)}`);
  console.log(`- URL：/${args.collection}/${args.slug}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
