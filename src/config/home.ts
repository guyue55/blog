import { Code2, FolderKanban, Sparkles, RefreshCcw, Coffee, Lightbulb, Network, Compass, TerminalSquare, Archive } from 'lucide-react';

export const contentMap = [
  { title: '技术文档', desc: '把真实踩过的坑、解决过的问题和工程经验沉淀下来。', icon: Code2, tag: 'Engineering Notes', href: '/docs' },
  { title: '项目作品集', desc: '记录我做过的产品、工具、原型和那些正在成形的想法。', icon: FolderKanban, tag: 'Projects', href: '/projects' },
  { title: 'AI 实验室', desc: '探索 Agent、MCP、AI CLI、提示词和自动化工作流。', icon: Sparkles, tag: 'AI Lab', href: '/ai-lab' },
  { title: '产品复盘', desc: '不只记录做了什么，也记录为什么这样做，以及下一次如何更好。', icon: RefreshCcw, tag: 'Product Review', href: '/reviews' },
  { title: '生活随笔', desc: '保存生活里的趣事、照片、观察和那些有温度的瞬间。', icon: Coffee, tag: 'Life Notes', href: '/life' },
  { title: '灵感碎片', desc: '收集还没有长大的想法，也许有一天它们会变成作品。', icon: Lightbulb, tag: 'Ideas', href: '/ideas' },
  { title: '数字花园', desc: '让文章、项目、灵感和生活互相连接，慢慢长成知识网络。', icon: Network, tag: 'Garden', href: '/garden' },
];

export const quickEntries = [
  { title: '现在在做什么', route: '/now', desc: '记录当前正在构建、学习、试验和关注的事情。', icon: Compass, cta: '查看 Now 页面' },
  { title: '我的工具箱', route: '/uses', desc: '整理我常用的软件、设备、CLI、AI 工具和工作流。', icon: TerminalSquare, cta: '查看 Uses 页面' },
  { title: '全部归档', route: '/archive', desc: '按年份、类型、标签和状态浏览所有内容。', icon: Archive, cta: '查看归档' },
];

export const timeline = [
  { date: 'May 18', type: '博客', title: '确定古月居的整体方向' },
  { date: 'May 18', type: '设计', title: '生成首页视觉样例' },
  { date: 'May 17', type: '灵感', title: '把博客定义成个人创作操作系统' },
  { date: 'May 14', type: '产品', title: '打磨静态 AI 小说工具' },
];
