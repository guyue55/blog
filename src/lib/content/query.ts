import { getCollection } from 'astro:content';
import { contentCollections, type ContentCollectionKey } from '../../config/content';
import { normalizeContentEntry, sortContentByDate } from './normalize';

export async function getNormalizedCollection(collection: ContentCollectionKey) {
  const entries = await getCollection(collection);
  return sortContentByDate(entries.map((entry) => normalizeContentEntry(collection, entry)));
}

export async function getAllNormalizedContent() {
  const groups = await Promise.all(
    contentCollections.map(async (collection) => getNormalizedCollection(collection.key))
  );

  return sortContentByDate(groups.flat());
}

export async function getAllTags() {
  const entries = await getAllNormalizedContent();
  const map = new Map<string, number>();

  for (const item of entries) {
    for (const tag of item.tags ?? []) {
      map.set(tag, (map.get(tag) ?? 0) + 1);
    }
  }

  return [...map.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export async function getAllStatuses() {
  const entries = await getAllNormalizedContent();
  const map = new Map<string, number>();

  for (const item of entries) {
    if (!item.status) continue;
    map.set(item.status, (map.get(item.status) ?? 0) + 1);
  }

  return [...map.entries()]
    .map(([status, count]) => ({ status, count }))
    .sort((a, b) => b.count - a.count || a.status.localeCompare(b.status));
}
