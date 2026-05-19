import type { NormalizedContentEntry } from '../../types/content';
import { getCollectionLabel } from '../../config/content';
import { statusConfig } from '../../config/status';

export type DashboardSummary = {
  total: number;
  collections: Array<{
    collection: string;
    label: string;
    count: number;
    percent: number;
  }>;
  years: Array<{
    year: number;
    count: number;
  }>;
  statuses: Array<{
    status: string;
    label: string;
    count: number;
    percent: number;
  }>;
  tags: Array<{
    tag: string;
    count: number;
  }>;
  latest: NormalizedContentEntry[];
};

function percent(count: number, total: number) {
  if (!total) return 0;
  return Math.round((count / total) * 100);
}

export function buildDashboardSummary(entries: NormalizedContentEntry[]): DashboardSummary {
  const collectionMap = new Map<string, number>();
  const yearMap = new Map<number, number>();
  const statusMap = new Map<string, number>();
  const tagMap = new Map<string, number>();

  for (const entry of entries) {
    collectionMap.set(entry.collection, (collectionMap.get(entry.collection) ?? 0) + 1);
    yearMap.set(entry.date.getFullYear(), (yearMap.get(entry.date.getFullYear()) ?? 0) + 1);

    if (entry.status) {
      statusMap.set(entry.status, (statusMap.get(entry.status) ?? 0) + 1);
    }

    for (const tag of entry.tags ?? []) {
      tagMap.set(tag, (tagMap.get(tag) ?? 0) + 1);
    }
  }

  const total = entries.length;

  return {
    total,
    collections: [...collectionMap.entries()]
      .map(([collection, count]) => ({
        collection,
        label: getCollectionLabel(collection),
        count,
        percent: percent(count, total),
      }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
    years: [...yearMap.entries()]
      .map(([year, count]) => ({ year, count }))
      .sort((a, b) => b.year - a.year),
    statuses: [...statusMap.entries()]
      .map(([status, count]) => ({
        status,
        label: statusConfig[status]?.label ?? status,
        count,
        percent: percent(count, total),
      }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
    tags: [...tagMap.entries()]
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
      .slice(0, 30),
    latest: [...entries].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 8),
  };
}
