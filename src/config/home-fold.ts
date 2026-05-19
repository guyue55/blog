export const homeFoldConfig = {
  storagePrefix: 'guyue:home-fold:v1:',
  sections: {
    contentMap: {
      key: 'content-map',
      defaultOpen: true,
      eyebrow: 'CONTENT MAP',
      title: '内容地图',
      desc: '快速了解这座数字花园的主要区域。',
    },
    featured: {
      key: 'featured',
      defaultOpen: false,
      eyebrow: 'FEATURED',
      title: '最近沉淀',
      desc: '保留最近最值得看的内容，默认展开。',
    },
    projects: {
      key: 'projects',
      defaultOpen: false,
      eyebrow: 'PROJECTS',
      title: '项目作品',
      desc: '项目详情默认收起，想看时再展开。',
    },
    extra: {
      key: 'extra',
      defaultOpen: false,
      eyebrow: 'SYSTEM',
      title: '更多入口与内容系统',
      desc: 'AI 实验、灵感墙、内容状态和快捷入口默认收起，降低首页信息密度。',
    },
  },
} as const;
