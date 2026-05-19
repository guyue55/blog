function trimTrailingSlash(value: string) {
  return value.length > 1 ? value.replace(/\/$/, '') : value;
}

export function withBase(path: string) {
  if (!path) return path;

  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('tel:') ||
    path.startsWith('#')
  ) {
    return path;
  }

  const base = trimTrailingSlash(import.meta.env.BASE_URL || '/');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (base === '' || base === '/') return normalizedPath;
  if (normalizedPath === '/') return `${base}/`;

  return `${base}${normalizedPath}`;
}

export function withoutTrailingSlash(path: string) {
  if (path === '/') return path;
  return path.replace(/\/$/, '');
}

export function joinUrl(...parts: string[]) {
  return parts
    .filter(Boolean)
    .map((part, index) => {
      if (index === 0) return part.replace(/\/$/, '');
      return part.replace(/^\//, '').replace(/\/$/, '');
    })
    .join('/');
}
