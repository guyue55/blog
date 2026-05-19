export type ContentCollectionKey = 'docs' | 'projects' | 'ai-lab' | 'reviews' | 'life' | 'ideas';

export type ContentCollectionConfig = {
  key: ContentCollectionKey;
  label: string;
  pluralLabel: string;
  href: string;
  description: string;
  theme: 'blue' | 'purple' | 'green' | 'warm' | 'default';
};

export const contentCollections: ContentCollectionConfig[] = [
  {
    key: 'docs',
    label: '技术文档',
    pluralLabel: '技术文档',
    href: '/docs',
    description: '工程经验、排障记录、架构思考和工具实践。',
    theme: 'blue',
  },
  {
    key: 'projects',
    label: '项目',
    pluralLabel: '项目作品集',
    href: '/projects',
    description: '展示做过、正在做和正在构想的产品与项目。',
    theme: 'green',
  },
  {
    key: 'ai-lab',
    label: 'AI 实验',
    pluralLabel: 'AI 实验室',
    href: '/ai-lab',
    description: '记录 Agent、MCP、CLI、Prompt、Workflow 与 AI 产品实验。',
    theme: 'purple',
  },
  {
    key: 'reviews',
    label: '产品复盘',
    pluralLabel: '产品复盘',
    href: '/reviews',
    description: '记录想法、设计、开发、上线和迭代背后的思考路径。',
    theme: 'blue',
  },
  {
    key: 'life',
    label: '生活随笔',
    pluralLabel: '生活随笔',
    href: '/life',
    description: '代码之外，还有生活、观察、照片和温度。',
    theme: 'green',
  },
  {
    key: 'ideas',
    label: '灵感',
    pluralLabel: '灵感碎片',
    href: '/ideas',
    description: '保存还没有长大的想法，让它们慢慢发芽。',
    theme: 'warm',
  },
];

export function getCollectionConfig(key: string) {
  return contentCollections.find((item) => item.key === key);
}

export function getCollectionLabel(key: string) {
  return getCollectionConfig(key)?.label ?? key;
}

export function getCollectionHref(key: string) {
  return getCollectionConfig(key)?.href ?? `/${key}`;
}
