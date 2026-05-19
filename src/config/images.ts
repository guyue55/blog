export const imageConfig = {
  defaultOgImage: '/og/default.svg',
  defaultCover: '/images/covers/default.svg',
  covers: {
    docs: '/images/covers/docs.svg',
    projects: '/images/covers/projects.svg',
    aiLab: '/images/covers/ai-lab.svg',
    reviews: '/images/covers/reviews.svg',
    life: '/images/covers/life.svg',
    ideas: '/images/covers/ideas.svg',
    garden: '/images/covers/garden.svg',
  },
  sizes: {
    cover: '(min-width: 768px) 960px, 100vw',
    card: '(min-width: 768px) 420px, 100vw',
  },
} as const;
