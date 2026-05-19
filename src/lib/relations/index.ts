import type { ContentDataRecord, RelationInput } from '../../types/content';
import { getAllNormalizedContent } from '../content/query';

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function stringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
}

function optionalString(value: unknown) {
  return typeof value === 'string' ? value : '';
}

export async function getRelatedContent(current: RelationInput) {
  const all = await getAllNormalizedContent();

  const currentTags = new Set((current.tags ?? []).map(normalize));
  const manualRefs = new Set([
    ...(current.relatedProjects ?? []),
    ...(current.relatedArticles ?? []),
    ...(current.evolvedTo ?? []),
  ].map(normalize));

  const scored = all
    .filter((item) => !(item.collection === current.collection && item.entry.slug === current.slug))
    .map((item) => {
      const itemTitle = normalize(item.title);
      const itemSlug = normalize(item.entry.slug);
      const itemTags = new Set((item.tags ?? []).map(normalize));

      let score = 0;

      for (const tag of itemTags) {
        if (currentTags.has(tag)) score += 2;
      }

      if (manualRefs.has(itemTitle) || manualRefs.has(itemSlug)) score += 8;

      return {
        ...item,
        score,
        matchedTags: [...itemTags].filter((tag) => currentTags.has(tag)),
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.date.getTime() - a.date.getTime());

  return scored.slice(0, 6);
}

export async function getBacklinks(targetTitle: string, targetSlug: string) {
  const all = await getAllNormalizedContent();
  const targetKeys = new Set([normalize(targetTitle), normalize(targetSlug)]);

  return all.filter((item) => {
    const data = item.entry.data as ContentDataRecord;
    const refs = [
      ...stringArray(data.relatedProjects),
      ...stringArray(data.relatedArticles),
      ...stringArray(data.evolvedTo),
    ].map(normalize);

    return refs.some((ref) => targetKeys.has(ref));
  });
}

export async function getIdeaEvolution() {
  const all = await getAllNormalizedContent();

  return all
    .filter((item) => item.collection === 'ideas')
    .map((idea) => {
      const data = idea.entry.data as ContentDataRecord;
      const evolvedTo = stringArray(data.evolvedTo);
      const targets = all.filter((item) => {
        const keys = [item.title, item.entry.slug].map(normalize);
        return evolvedTo.map(normalize).some((target: string) => keys.includes(target));
      });

      return {
        idea,
        targets,
      };
    })
    .filter((item) => item.targets.length > 0);
}

export async function getProjectRelations() {
  const all = await getAllNormalizedContent();
  const projects = all.filter((item) => item.collection === 'projects');

  return projects
    .map((project) => {
      const keys = [project.title, project.entry.slug].map(normalize);
      const related = all.filter((item) => {
        if (item.collection === 'projects' && item.entry.slug === project.entry.slug) return false;
        const data = item.entry.data as ContentDataRecord;
        const refs = [
          ...stringArray(data.relatedProjects),
          optionalString(data.project),
          optionalString(data.relatedProject),
        ]
          .filter(Boolean)
          .map((value: string) => normalize(value));

        return refs.some((ref: string) => keys.includes(ref));
      });

      return {
        project,
        related,
      };
    })
    .filter((item) => item.related.length > 0);
}
