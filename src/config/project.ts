import pathConfig from '../../site-path.config.json';

export const projectConfig = {
  slug: import.meta.env.PUBLIC_PROJECT_SLUG || pathConfig.projectSlug,
  get href() {
    return `/projects/${this.slug}`;
  },
} as const;
