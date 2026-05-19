import { siteConfig } from '../../config/site';

function trimTrailingSlash(value: string) {
  return value.length > 1 ? value.replace(/\/$/, '') : value;
}

function trimLeadingSlash(value: string) {
  return value.replace(/^\//, '');
}

function currentBasePath() {
  const base = import.meta.env.BASE_URL || '/';
  if (!base || base === '/') return '';
  return trimTrailingSlash(base.startsWith('/') ? base : `/${base}`);
}

export function absoluteUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) return pathOrUrl;

  const siteRoot = trimTrailingSlash(siteConfig.url);
  const basePath = currentBasePath();
  let path = pathOrUrl || '/';

  if (!path.startsWith('/')) path = `/${path}`;

  // siteConfig.url is treated as the canonical public root.
  // If Astro BASE_URL is already present in the path, strip it to avoid duplicate /blog/blog.
  if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) {
    path = path.slice(basePath.length) || '/';
  }

  if (path === '/') return siteRoot;
  return `${siteRoot}/${trimLeadingSlash(path)}`;
}

export function pageTitle(title?: string) {
  if (!title || title === siteConfig.title) return siteConfig.title;
  return title.includes(siteConfig.name) ? title : `${title}｜${siteConfig.name}`;
}

export function jsonLdWebsite() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    author: {
      '@type': 'Person',
      name: siteConfig.author.name,
      email: siteConfig.author.email,
    },
  };
}
