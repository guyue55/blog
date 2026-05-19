import type { ContentCollectionKey } from '../config/content';

export type ContentDataRecord = Record<string, unknown>;

export type NormalizedContentEntry = {
  collection: ContentCollectionKey;
  entry: {
    slug: string;
    data: ContentDataRecord;
  };
  title: string;
  description: string;
  date: Date;
  tags: string[];
  status: string;
  href: string;
};

export type RelationInput = {
  collection: string;
  slug: string;
  title: string;
  tags?: string[];
  relatedProjects?: string[];
  relatedArticles?: string[];
  evolvedTo?: string[];
};
