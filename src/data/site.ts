// Compatibility adapter: runtime code should prefer src/config/site.ts for source-of-truth edits.
import { siteConfig } from '../config/site';

export const site = {
  name: siteConfig.name,
  title: siteConfig.title,
  description: siteConfig.description,
  url: siteConfig.url,
  author: siteConfig.author.name,
  email: siteConfig.author.email,
  github: siteConfig.author.github,
  locale: siteConfig.locale,
  ogImage: siteConfig.ogImage,
  keywords: [...siteConfig.keywords],
};
