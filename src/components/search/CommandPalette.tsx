import React, { useEffect, useMemo, useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { searchPluginConfig } from '../../plugins/search';
import { withBase } from '../../lib/navigation/paths';
import { filterFallbackSearch } from '../../lib/search/fallback';
import { iconForRoute, typeForRoute } from '../../lib/search/routeMeta';

type PagefindApi = {
  options: (options: Record<string, unknown>) => Promise<void> | void;
  search: (query: string) => Promise<{
    results: Array<{
      id: string;
      data: () => Promise<{
        url: string;
        meta: { title?: string; image?: string };
        excerpt: string;
        sub_results?: Array<{ title: string; url: string; excerpt: string }>;
      }>;
    }>;
  }>;
};

declare global {
  interface Window {
    pagefind?: PagefindApi;
    __guyuePagefindLoading?: Promise<boolean>;
  }
}

function loadPagefindScript() {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (window.pagefind) return Promise.resolve(true);
  if (window.__guyuePagefindLoading) return window.__guyuePagefindLoading;

  window.__guyuePagefindLoading = new Promise<boolean>((resolve) => {
    const script = document.createElement('script');
    script.src = withBase(searchPluginConfig.pagefindScriptPath);
    script.type = 'text/javascript';
    script.async = true;
    script.onload = async () => {
      try {
        if (window.pagefind?.options) {
          await window.pagefind.options({ excerptLength: searchPluginConfig.excerptLength });
        }
        resolve(Boolean(window.pagefind));
      } catch {
        resolve(false);
      }
    };
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });

  return window.__guyuePagefindLoading;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [pagefindReady, setPagefindReady] = useState(false);
  const [pagefindResults, setPagefindResults] = useState<Array<{ title: string; route: string; excerpt: string }>>([]);

  useEffect(() => {
    const openPalette = () => setOpen(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === 'Escape') setOpen(false);
    };

    document.querySelectorAll('[data-search-trigger]').forEach((el) => el.addEventListener('click', openPalette));
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.querySelectorAll('[data-search-trigger]').forEach((el) => el.removeEventListener('click', openPalette));
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    let mounted = true;

    loadPagefindScript().then((ready) => {
      if (mounted) setPagefindReady(ready);
    });

    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function runSearch() {
      const normalized = query.trim();
      if (!normalized || !window.pagefind) {
        setPagefindResults([]);
        return;
      }

      try {
        const search = await window.pagefind.search(normalized);
        const loaded = await Promise.all(
          search.results.slice(0, 8).map(async (result) => {
            const data = await result.data();
            return {
              title: data.meta.title || data.sub_results?.[0]?.title || data.url,
              route: data.url,
              excerpt: data.excerpt,
            };
          })
        );

        if (!cancelled) setPagefindResults(loaded);
      } catch {
        if (!cancelled) setPagefindResults([]);
      }
    }

    runSearch();

    return () => {
      cancelled = true;
    };
  }, [query, pagefindReady]);

  const fallbackResults = useMemo(() => filterFallbackSearch(query), [query]);

  const usingPagefind = pagefindReady && query.trim().length > 0;
  const displayResults = usingPagefind
    ? pagefindResults.map((item) => ({ ...item, type: typeForRoute(item.route), icon: iconForRoute(item.route) }))
    : fallbackResults.map((item) => ({ ...item, excerpt: '' }));

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-slate-950/40 px-3 pt-16 backdrop-blur-sm sm:px-4 sm:pt-24" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="站内搜索"
        onClick={(event) => event.stopPropagation()}
        className="max-h-[calc(100dvh-5rem)] w-full max-w-2xl overflow-hidden rounded-[1.5rem] border border-black/5 bg-[#FFFDF8] shadow-xl shadow-slate-950/25 dark:border-white/10 dark:bg-[#151B26] sm:rounded-[2rem] md:shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-black/5 px-4 py-3 sm:px-5 sm:py-4 dark:border-white/10">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            autoFocus
            aria-label="搜索内容、页面、标签或项目"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索内容、页面、标签或项目..."
            className="flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
          <button type="button" onClick={() => setOpen(false)} aria-label="关闭搜索" className="rounded-full border border-black/5 bg-white px-3 py-2 text-xs text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">ESC</button>
        </div>

        <div className="max-h-[calc(100dvh-13rem)] overflow-y-auto p-2 sm:max-h-[420px] sm:p-3">
          {displayResults.length > 0 ? (
            <div className="grid gap-2">
              {displayResults.map((item) => {
                const Icon = item.icon;
                return (
                  <a key={item.route} href={withBase(item.route)} className="group flex items-center gap-3 rounded-2xl p-3 sm:gap-4 sm:rounded-3xl transition hover:bg-slate-100 dark:hover:bg-white/10">
                    <div className="hidden h-11 w-11 shrink-0 items-center justify-center sm:flex rounded-2xl bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-2">
                        <span className="rounded-full border border-black/5 bg-white/70 px-2.5 py-1 text-xs text-slate-500 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">{item.type}</span>
                        <span className="truncate text-xs text-slate-400">{item.route}</span>
                      </div>
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{item.title}</p>
                      {item.excerpt && (
                        // Pagefind excerpt is generated from this site's own static index.
                        <p className="mt-1 line-clamp-1 text-xs text-slate-400" dangerouslySetInnerHTML={{ __html: item.excerpt }} />
                      )}
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-1" />
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="px-5 py-12 text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">没有找到匹配内容</p>
              <p className="mt-2 text-xs text-slate-400">换个关键词试试，或者从数字花园进入内容网络。</p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <a href={withBase('/garden')} className="rounded-full bg-slate-950 px-4 py-2.5 text-xs font-medium text-white dark:bg-white dark:text-slate-950">进入数字花园</a>
                <a href={withBase('/archive')} className="rounded-full border border-black/5 bg-white px-4 py-2.5 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">查看全部归档</a>
              </div>
            </div>
          )}
        </div>

        <div className="safe-bottom flex flex-wrap items-center justify-between gap-3 border-t border-black/5 px-4 py-3 sm:px-5 text-xs text-slate-400 dark:border-white/10">
          <span>⌘ K 打开 · ESC 关闭</span>
          <span>{pagefindReady ? 'Pagefind 全文搜索已启用' : '开发环境使用备用搜索'}</span>
        </div>
      </div>
    </div>
  );
}
