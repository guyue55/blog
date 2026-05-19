import type { NormalizedContentEntry } from '../../types/content';

export function getAdjacentEntries(entries: NormalizedContentEntry[], currentSlug: string) {
  const index = entries.findIndex((item) => item.entry.slug === currentSlug);

  return {
    previous: index > 0 ? entries[index - 1] : null,
    next: index >= 0 && index < entries.length - 1 ? entries[index + 1] : null,
  };
}
