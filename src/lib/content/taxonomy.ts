import type { ContentCollectionKey as CollectionName } from '../../config/content';
import { getAllNormalizedContent, getAllStatuses, getAllTags } from './query';
import { getCollectionLabel } from '../../config/content';

export type { CollectionName };

export async function getAllContentEntries() {
  return getAllNormalizedContent();
}

export { getAllTags, getAllStatuses };

export function collectionLabel(collection: string) {
  return getCollectionLabel(collection);
}
