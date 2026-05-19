import pathConfig from '../../site-path.config.json';

export const siteConfig = {
  name: '古月居',
  title: '古月居｜生活、代码、产品与奇思妙想',
  description: '一个软件开发者在 AI 时代的生活、代码、产品与奇思妙想。',
  url: import.meta.env.PUBLIC_SITE_ROOT || pathConfig.canonicalRoot,
  author: {
    name: '古月',
    email: 'a1724246050@gmail.com',
    github: 'https://github.com/guyue55',
  },
  locale: 'zh-CN',
  ogImage: '/og/default.svg',
  keywords: [
    '古月居',
    '软件开发者',
    'AI 实验室',
    '技术文档',
    '项目作品集',
    '数字花园',
    '生活随笔',
    '灵感碎片',
  ],
} as const;

export type SiteConfig = typeof siteConfig;
