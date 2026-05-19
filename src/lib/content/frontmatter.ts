import type { ContentCollectionKey } from '../../config/content';
import { resolveCover } from '../images/assets';

export type FrontmatterRecord = Record<string, unknown>;

export type ContentEntryLike = {
  slug: string;
  data: FrontmatterRecord;
};

export function stringValue(value: unknown, fallback = '') {
  return typeof value === 'string' ? value : fallback;
}

export function dateValue(value: unknown) {
  return value instanceof Date ? value : undefined;
}

export function stringArrayValue(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

export function readTitle(entry: ContentEntryLike) {
  return stringValue(entry.data.title) || stringValue(entry.data.name) || entry.slug;
}

export function readDescription(entry: ContentEntryLike) {
  return (
    stringValue(entry.data.description) ||
    stringValue(entry.data.tagline) ||
    stringValue(entry.data.content)
  );
}

export function readDate(entry: ContentEntryLike) {
  return dateValue(entry.data.date) ?? dateValue(entry.data.startDate);
}

export function readTags(entry: ContentEntryLike) {
  const tags = stringArrayValue(entry.data.tags);
  return tags.length > 0 ? tags : stringArrayValue(entry.data.techStack);
}

export function readStatus(entry: ContentEntryLike) {
  return stringValue(entry.data.status);
}

export function readCover(entry: ContentEntryLike) {
  return stringValue(entry.data.cover);
}

export function readImage(entry: ContentEntryLike) {
  return stringValue(entry.data.image);
}

export function readRelatedProjects(entry: ContentEntryLike) {
  return stringArrayValue(entry.data.relatedProjects);
}

export function readRelatedArticles(entry: ContentEntryLike) {
  return stringArrayValue(entry.data.relatedArticles);
}

export function readEvolvedTo(entry: ContentEntryLike) {
  return stringArrayValue(entry.data.evolvedTo);
}

export function toListingExplorerItem(collection: ContentCollectionKey, entry: ContentEntryLike, type: string) {
  const date = readDate(entry);

  return {
    href: `/${collection}/${entry.slug}`,
    title: readTitle(entry),
    description: readDescription(entry),
    date: date ? date.toISOString() : undefined,
    year: date ? date.getFullYear() : undefined,
    tags: readTags(entry),
    status: readStatus(entry),
    type,
    cover: resolveCover(readCover(entry), collection),
  };
}

export function toRelationInput(collection: ContentCollectionKey, entry: ContentEntryLike) {
  return {
    collection,
    slug: entry.slug,
    title: readTitle(entry),
    tags: readTags(entry),
    relatedProjects: readRelatedProjects(entry),
    relatedArticles: readRelatedArticles(entry),
    evolvedTo: readEvolvedTo(entry),
  };
}
