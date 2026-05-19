import type { ContentDataRecord, NormalizedContentEntry } from '../../types/content';
import { getCollectionLabel } from '../../config/content';

export type GardenGraphNode = {
  id: string;
  label: string;
  href: string;
  collection: string;
  collectionLabel: string;
  status?: string;
  tags: string[];
  x: number;
  y: number;
  radius: number;
};

export type GardenGraphEdge = {
  id: string;
  source: string;
  target: string;
  label: string;
  weight: number;
};

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function stringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

function optionalString(value: unknown) {
  return typeof value === 'string' ? value : '';
}

function entryKey(item: NormalizedContentEntry) {
  return `${item.collection}:${item.entry.slug}`;
}

function circularPosition(index: number, total: number, radius: number, centerX = 420, centerY = 280) {
  const angle = (Math.PI * 2 * index) / Math.max(total, 1) - Math.PI / 2;
  return {
    x: Math.round(centerX + Math.cos(angle) * radius),
    y: Math.round(centerY + Math.sin(angle) * radius),
  };
}

export function buildGardenGraph(entries: NormalizedContentEntry[]) {
  const sorted = [...entries].sort((a, b) => {
    const collectionCompare = a.collection.localeCompare(b.collection);
    if (collectionCompare !== 0) return collectionCompare;
    return b.date.getTime() - a.date.getTime();
  });

  const lookup = new Map<string, NormalizedContentEntry>();

  for (const item of sorted) {
    lookup.set(normalize(item.title), item);
    lookup.set(normalize(item.entry.slug), item);
  }

  const nodes: GardenGraphNode[] = sorted.map((item, index) => {
    const position = circularPosition(index, sorted.length, 210);
    const tagsCount = item.tags?.length ?? 0;

    return {
      id: entryKey(item),
      label: item.title,
      href: item.href,
      collection: item.collection,
      collectionLabel: getCollectionLabel(item.collection),
      status: item.status,
      tags: item.tags ?? [],
      x: position.x,
      y: position.y,
      radius: Math.min(28, 16 + tagsCount * 2),
    };
  });

  const edgeMap = new Map<string, GardenGraphEdge>();

  function addEdge(source: NormalizedContentEntry, target: NormalizedContentEntry, label: string, weight: number) {
    const sourceId = entryKey(source);
    const targetId = entryKey(target);
    if (sourceId === targetId) return;

    const id = `${sourceId}->${targetId}:${label}`;
    if (edgeMap.has(id)) return;

    edgeMap.set(id, {
      id,
      source: sourceId,
      target: targetId,
      label,
      weight,
    });
  }

  for (const item of sorted) {
    const data = item.entry.data as ContentDataRecord;
    const refs = [
      ...stringArray(data.relatedProjects).map((value) => ({ value, label: '关联项目', weight: 3 })),
      ...stringArray(data.relatedArticles).map((value) => ({ value, label: '相关文章', weight: 2 })),
      ...stringArray(data.evolvedTo).map((value) => ({ value, label: '演化为', weight: 4 })),
      ...(optionalString(data.project) ? [{ value: optionalString(data.project), label: '所属项目', weight: 3 }] : []),
      ...(optionalString(data.relatedProject) ? [{ value: optionalString(data.relatedProject), label: '关联实验', weight: 3 }] : []),
    ];

    for (const ref of refs) {
      const target = lookup.get(normalize(ref.value));
      if (target) addEdge(item, target, ref.label, ref.weight);
    }

    for (const other of sorted) {
      if (entryKey(item) === entryKey(other)) continue;
      const sharedTags = (item.tags ?? []).filter((tag) => (other.tags ?? []).includes(tag));
      if (sharedTags.length >= 2) {
        addEdge(item, other, '共享标签', 1);
      }
    }
  }

  return {
    nodes,
    edges: [...edgeMap.values()],
  };
}
