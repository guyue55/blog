import rss from '@astrojs/rss';
import { siteConfig } from '../config/site';
import { getAllContentEntries } from '../lib/content/taxonomy';

function rssLink(href: string) {
  const normalized = href.replace(/^\/+/, '').replace(/\/?$/, '/');
  return normalized;
}

export async function GET() {
  const entries = await getAllContentEntries();

  return rss({
    title: siteConfig.title,
    description: siteConfig.description,
    site: siteConfig.url,
    items: entries.map((entry) => ({
      title: entry.title,
      description: entry.description,
      pubDate: entry.date,
      link: rssLink(entry.href),
    })),
  });
}
