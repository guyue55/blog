import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const pathConfig = JSON.parse(fs.readFileSync(new URL('./site-path.config.json', import.meta.url), 'utf8'));

const site = process.env.SITE_URL || pathConfig.siteOrigin || 'https://guyue55.github.io';
const base = process.env.SITE_BASE || pathConfig.siteBase || '/';

export default defineConfig({
  site,
  base,
  devToolbar: {
    enabled: false,
  },
  integrations: [mdx(), sitemap(), react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
