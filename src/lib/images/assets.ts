import { imageConfig } from '../../config/images';

export function getDefaultCover(collection?: string) {
  switch (collection) {
    case 'docs':
    case '技术文档':
      return imageConfig.covers.docs;
    case 'projects':
    case '项目':
      return imageConfig.covers.projects;
    case 'ai-lab':
    case 'AI 实验':
      return imageConfig.covers.aiLab;
    case 'reviews':
    case '产品复盘':
      return imageConfig.covers.reviews;
    case 'life':
    case '生活随笔':
      return imageConfig.covers.life;
    case 'ideas':
    case '灵感':
      return imageConfig.covers.ideas;
    case 'garden':
    case '数字花园':
      return imageConfig.covers.garden;
    default:
      return imageConfig.defaultCover;
  }
}

export function resolveCover(cover?: string, collection?: string) {
  return cover || getDefaultCover(collection);
}

export function resolveOgImage(image?: string, cover?: string, collection?: string) {
  return image || cover || getDefaultCover(collection) || imageConfig.defaultOgImage;
}
