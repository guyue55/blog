export type SearchProvider = 'fallback' | 'pagefind';

export type SearchPluginConfig = {
  provider: SearchProvider;
  pagefindScriptPath: string;
  excerptLength: number;
};

export const searchPluginConfig: SearchPluginConfig = {
  provider: 'pagefind',
  pagefindScriptPath: '/pagefind/pagefind.js',
  excerptLength: 18,
};
