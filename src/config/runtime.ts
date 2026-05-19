import pathConfig from '../../site-path.config.json';

export const runtimeConfig = {
  siteUrl: import.meta.env.SITE_URL || pathConfig.siteOrigin,
  base: import.meta.env.BASE_URL || '/',
} as const;
