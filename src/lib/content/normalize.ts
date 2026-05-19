import type { ContentCollectionKey } from '../../config/content';
import type { ContentDataRecord, NormalizedContentEntry } from '../../types/content';

type ContentEntryLike = {
  slug: string;
  data: ContentDataRecord;
};

function stringValue(value: unknown, fallback = '') {
  return typeof value === 'string' ? value : fallback;
}

function dateValue(value: unknown, fallback = new Date(0)) {
  return value instanceof Date ? value : fallback;
}

function stringArrayValue(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

export function normalizeContentEntry(collection: ContentCollectionKey, entry: ContentEntryLike): NormalizedContentEntry {
  const data = entry.data;

  return {
    collection,
    entry,
    title: stringValue(data.title) || stringValue(data.name) || entry.slug,
    description: stringValue(data.description) || stringValue(data.tagline) || stringValue(data.content),
    date: dateValue(data.date, dateValue(data.startDate)),
    tags: stringArrayValue(data.tags).length > 0 ? stringArrayValue(data.tags) : stringArrayValue(data.techStack),
    status: stringValue(data.status),
    href: `/${collection}/${entry.slug}`,
  };
}

export function sortContentByDate<T extends { date?: Date; data?: { date?: Date; startDate?: Date } }>(items: T[]) {
  return [...items].sort((a, b) => {
    const ad = a.date ?? a.data?.date ?? a.data?.startDate ?? new Date(0);
    const bd = b.date ?? b.data?.date ?? b.data?.startDate ?? new Date(0);
    return bd.getTime() - ad.getTime();
  });
}
