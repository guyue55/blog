export type NavigationItem = {
  label: string;
  href: string;
  group?: 'main' | 'secondary' | 'meta';
};

export const navigationConfig: NavigationItem[] = [
  { label: '首页', href: '/', group: 'main' },
  { label: '技术文档', href: '/docs', group: 'main' },
  { label: '项目', href: '/projects', group: 'main' },
  { label: 'AI 实验室', href: '/ai-lab', group: 'main' },
  { label: '产品复盘', href: '/reviews', group: 'main' },
  { label: '生活随笔', href: '/life', group: 'main' },
  { label: '灵感碎片', href: '/ideas', group: 'main' },
  { label: '数字花园', href: '/garden', group: 'secondary' },
  { label: '关于我', href: '/about', group: 'secondary' },
  { label: '归档', href: '/archive', group: 'meta' },
  { label: '现在', href: '/now', group: 'meta' },
  { label: '工具箱', href: '/uses', group: 'meta' },
  { label: '站点设置', href: '/settings', group: 'meta' },
];
