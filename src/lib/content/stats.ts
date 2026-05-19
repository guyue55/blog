import type { NormalizedContentEntry } from '../../types/content';

export function getContentStats(entries: NormalizedContentEntry[]) {
  const byCollection = new Map<string, number>();
  const byYear = new Map<number, number>();
  const byStatus = new Map<string, number>();

  for (const item of entries) {
    byCollection.set(item.collection, (byCollection.get(item.collection) ?? 0) + 1);
    byYear.set(item.date.getFullYear(), (byYear.get(item.date.getFullYear()) ?? 0) + 1);
    if (item.status) byStatus.set(item.status, (byStatus.get(item.status) ?? 0) + 1);
  }

  return {
    total: entries.length,
    byCollection: [...byCollection.entries()],
    byYear: [...byYear.entries()].sort((a, b) => b[0] - a[0]),
    byStatus: [...byStatus.entries()],
  };
}
