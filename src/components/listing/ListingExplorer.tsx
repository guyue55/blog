import React, { useEffect, useMemo, useRef, useState, useDeferredValue } from 'react';
import { Search, X, SlidersHorizontal, ArrowDownUp } from 'lucide-react';
import { withBase } from '../../lib/navigation/paths';

export type ListingExplorerItem = {
  href: string;
  title: string;
  description: string;
  date?: string;
  year?: number;
  tags: string[];
  status?: string;
  type: string;
  cover?: string;
};

type SortMode = 'newest' | 'oldest' | 'title';

type Props = {
  items: ListingExplorerItem[];
  title?: string;
};

function uniqueSorted(values: Array<string | number | undefined>) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b)));
}

function formatDate(value?: string) {
  if (!value) return '';
  try {
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(value));
  } catch {
    return value;
  }
}

function readInitialParams() {
  if (typeof window === 'undefined') {
    return { q: '', tag: '', status: '', year: '', sort: 'newest' as SortMode };
  }

  const params = new URLSearchParams(window.location.search);
  const sort = params.get('sort') as SortMode | null;

  return {
    q: params.get('q') ?? '',
    tag: params.get('tag') ?? '',
    status: params.get('status') ?? '',
    year: params.get('year') ?? '',
    sort: sort && ['newest', 'oldest', 'title'].includes(sort) ? sort : 'newest',
  };
}

function writeParams(state: {
  q: string;
  tag: string;
  status: string;
  year: string;
  sort: SortMode;
}) {
  if (typeof window === 'undefined') return;

  const params = new URLSearchParams();

  if (state.q.trim()) params.set('q', state.q.trim());
  if (state.tag) params.set('tag', state.tag);
  if (state.status) params.set('status', state.status);
  if (state.year) params.set('year', state.year);
  if (state.sort !== 'newest') params.set('sort', state.sort);

  const query = params.toString();
  const nextUrl = `${window.location.pathname}${query ? `?${query}` : ''}${window.location.hash}`;
  window.history.replaceState(null, '', nextUrl);
}

export default function ListingExplorer({ items, title = '内容浏览' }: Props) {
  const initial = readInitialParams();
  const initialHasFilter = Boolean(initial.q || initial.tag || initial.status || initial.year || initial.sort !== 'newest');

  const [query, setQuery] = useState(initial.q);
  const [activeTag, setActiveTag] = useState(initial.tag);
  const [activeStatus, setActiveStatus] = useState(initial.status);
  const [activeYear, setActiveYear] = useState(initial.year);
  const [sort, setSort] = useState<SortMode>(initial.sort);
  const filterRef = useRef<HTMLDetailsElement | null>(null);

  const deferredQuery = useDeferredValue(query);

  const allTags = useMemo(() => uniqueSorted(items.flatMap((item) => item.tags ?? [])) as string[], [items]);
  const allStatuses = useMemo(() => uniqueSorted(items.map((item) => item.status)) as string[], [items]);
  const allYears = useMemo(() => uniqueSorted(items.map((item) => item.year)).reverse() as number[], [items]);

  const hasFilter = query || activeTag || activeStatus || activeYear || sort !== 'newest';

  useEffect(() => {
    if (filterRef.current && window.innerWidth < 768 && !initialHasFilter) {
      filterRef.current.open = false;
    }
  }, [initialHasFilter]);

  useEffect(() => {
    writeParams({
      q: query,
      tag: activeTag,
      status: activeStatus,
      year: activeYear,
      sort,
    });
  }, [query, activeTag, activeStatus, activeYear, sort]);

  const filtered = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();

    const result = items.filter((item) => {
      const text = `${item.title} ${item.description} ${(item.tags ?? []).join(' ')} ${item.status ?? ''}`.toLowerCase();

      if (normalizedQuery && !text.includes(normalizedQuery)) return false;
      if (activeTag && !(item.tags ?? []).includes(activeTag)) return false;
      if (activeStatus && item.status !== activeStatus) return false;
      if (activeYear && String(item.year) !== String(activeYear)) return false;

      return true;
    });

    return [...result].sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title);
      const ad = a.date ? new Date(a.date).getTime() : 0;
      const bd = b.date ? new Date(b.date).getTime() : 0;
      return sort === 'oldest' ? ad - bd : bd - ad;
    });
  }, [items, deferredQuery, activeTag, activeStatus, activeYear, sort]);

  function reset() {
    setQuery('');
    setActiveTag('');
    setActiveStatus('');
    setActiveYear('');
    setSort('newest');
  }

  function syncFromUrl() {
    const next = readInitialParams();
    setQuery(next.q);
    setActiveTag(next.tag);
    setActiveStatus(next.status);
    setActiveYear(next.year);
    setSort(next.sort);
  }

  useEffect(() => {
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('guyue-listing-sync', syncFromUrl);

    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('guyue-listing-sync', syncFromUrl);
    };
  }, []);

  const activeFilters = [
    query.trim() ? { key: 'query', label: `关键词：${query.trim()}`, clear: () => setQuery('') } : null,
    activeTag ? { key: 'tag', label: `标签：#${activeTag}`, clear: () => setActiveTag('') } : null,
    activeStatus ? { key: 'status', label: `状态：${activeStatus}`, clear: () => setActiveStatus('') } : null,
    activeYear ? { key: 'year', label: `年份：${activeYear}`, clear: () => setActiveYear('') } : null,
    sort !== 'newest' ? { key: 'sort', label: `排序：${sort === 'oldest' ? '最早优先' : '标题排序'}`, clear: () => setSort('newest') } : null,
  ].filter(Boolean) as Array<{ key: string; label: string; clear: () => void }>;

  return (
    <div className="grid gap-4 sm:gap-5">
      <section className="rounded-[1.5rem] border border-black/5 bg-white/55 p-4 md:rounded-[1.75rem] shadow-sm dark:border-white/10 dark:bg-white/5">
        <details ref={filterRef} className="group" open>
          <summary className="flex cursor-pointer list-none flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-950 dark:text-white">
                <SlidersHorizontal className="h-4 w-4" />
                {title}
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {filtered.length} / {items.length} 条内容
              </p>
            </div>
            <div className="flex items-center gap-2">
              {hasFilter && (
                <button
                  type="button"
                  onClick={(event) => {
                    event.preventDefault();
                    reset();
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-3 py-2 text-xs text-slate-600 transition hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
                >
                  <X className="h-3.5 w-3.5" />
                  清除
                </button>
              )}
              <span className="rounded-full bg-slate-100 px-3 py-2 text-xs text-slate-500 group-open:hidden dark:bg-white/10 dark:text-slate-300">
                展开筛选
              </span>
            </div>
          </summary>

          <div className="mt-4 grid gap-3">
            <label className="flex items-center gap-3 rounded-2xl border border-black/5 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-white/5">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                aria-label="搜索标题、摘要、标签或状态" placeholder="搜索标题、摘要、标签或状态..."
                className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              />
            </label>

            <div className="grid gap-3 md:grid-cols-4">
              <select
                aria-label="按标签筛选内容"
                value={activeTag}
                onChange={(event) => setActiveTag(event.target.value)}
                className="rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-sm text-slate-700 outline-none dark:border-white/10 dark:bg-[#151B26] dark:text-slate-200"
              >
                <option value="">全部标签</option>
                {allTags.map((tag) => (
                  <option key={tag} value={tag}>#{tag}</option>
                ))}
              </select>

              <select
                aria-label="按状态筛选内容"
                value={activeStatus}
                onChange={(event) => setActiveStatus(event.target.value)}
                className="rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-sm text-slate-700 outline-none dark:border-white/10 dark:bg-[#151B26] dark:text-slate-200"
              >
                <option value="">全部状态</option>
                {allStatuses.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>

              <select
                aria-label="按年份筛选内容"
                value={activeYear}
                onChange={(event) => setActiveYear(event.target.value)}
                className="rounded-2xl border border-black/5 bg-white/70 px-4 py-3 text-sm text-slate-700 outline-none dark:border-white/10 dark:bg-[#151B26] dark:text-slate-200"
              >
                <option value="">全部年份</option>
                {allYears.map((year) => (
                  <option key={year} value={String(year)}>{year}</option>
                ))}
              </select>

              <label className="flex items-center gap-2 rounded-2xl border border-black/5 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-[#151B26]">
                <ArrowDownUp className="h-4 w-4 text-slate-400" />
                <select
                  aria-label="内容排序方式"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortMode)}
                  className="w-full bg-transparent text-sm text-slate-700 outline-none dark:text-slate-200"
                >
                  <option value="newest">最新优先</option>
                  <option value="oldest">最早优先</option>
                  <option value="title">标题排序</option>
                </select>
              </label>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white/45 px-4 py-3 dark:border-white/10 dark:bg-white/5" data-listing-active-summary aria-live="polite">
              {activeFilters.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-slate-400">当前筛选</span>
                  {activeFilters.map((filter) => (
                    <button
                      key={filter.key}
                      type="button"
                      onClick={filter.clear}
                      className="inline-flex items-center gap-1 rounded-full bg-slate-950 px-3 py-2 text-xs text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                      aria-label={`清除${filter.label}`}
                    >
                      {filter.label}
                      <X className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              ) : (
                <span className="text-xs text-slate-400">当前显示全部内容。</span>
              )}
            </div>
          </div>
        </details>
      </section>

      {filtered.length > 0 ? (
        <div className="content-list-grid">
          {filtered.map((item) => (
            <a
              key={item.href}
              href={withBase(item.href)}
              className={`group grid overflow-hidden rounded-[1.5rem] border border-black/5 bg-white/60 shadow-sm transition hover:bg-white motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-lg motion-safe:hover:shadow-slate-900/5 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 md:rounded-[1.75rem] ${item.cover ? 'md:grid-cols-[320px_minmax(0,1fr)] 2xl:grid-cols-[420px_minmax(0,1fr)]' : ''}`}
            >
              {item.cover && (
                <div className="relative min-h-36 overflow-hidden border-b border-black/5 bg-slate-100 dark:border-white/10 dark:bg-white/5 md:min-h-full md:border-b-0 md:border-r">
                  <img
                    src={withBase(item.cover)}
                    alt=""
                    loading="lazy"
                    className="h-full min-h-36 w-full object-cover transition duration-500 motion-safe:group-hover:scale-[1.03] sm:min-h-56"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/24 via-transparent to-white/12 dark:from-slate-950/40" />
                </div>
              )}

              <div className="flex min-w-0 flex-col gap-4 p-4 sm:p-5 md:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-200">
                        {item.type}
                      </span>
                      {item.status && (
                        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-200">
                          {item.status}
                        </span>
                      )}
                      {item.date && <span className="text-xs text-slate-400">{formatDate(item.date)}</span>}
                    </div>

                    <h2 className="text-lg font-semibold text-slate-950 dark:text-white sm:text-xl">{item.title}</h2>
                    {item.description && (
                      <p className="mt-2 line-clamp-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <span className="shrink-0 text-sm font-medium text-slate-400 transition group-hover:text-slate-900 dark:group-hover:text-white">
                    阅读 →
                  </span>
                </div>

                {item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.tags.slice(0, 5).map((tag) => (
                      <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600 dark:bg-white/10 dark:text-slate-300">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="rounded-[1.75rem] border border-black/5 bg-white/55 px-6 py-12 text-center shadow-sm dark:border-white/10 dark:bg-white/5">
          <p className="text-base font-semibold text-slate-900 dark:text-white">没有找到匹配内容</p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">可以清除筛选，或者换一个关键词。</p>
          {hasFilter && (
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
            >
              清除筛选
            </button>
          )}
        </div>
      )}
    </div>
  );
}
