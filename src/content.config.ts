import { defineCollection, z } from 'astro:content';

const commonStatus = z.enum(['seed', 'sprout', 'growing', 'evergreen', 'archived']);

const docs = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    updated: z.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.string(),
    status: commonStatus.default('growing'),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).default('intermediate'),
    cover: z.string().optional(),
    relatedProjects: z.array(z.string()).optional(),
    relatedArticles: z.array(z.string()).optional(),
    aiAssistLevel: z.enum(['none', 'light', 'co-created', 'ai-first']).default('light'),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    description: z.string(),
    status: z.enum(['idea', 'prototype', 'building', 'launched', 'paused', 'archived']),
    type: z.enum(['tool', 'product', 'website', 'app', 'experiment', 'library']),
    startDate: z.date(),
    endDate: z.date().optional(),
    techStack: z.array(z.string()).default([]),
    cover: z.string().optional(),
    screenshots: z.array(z.string()).optional(),
    repoUrl: z.string().url().optional(),
    demoUrl: z.string().url().optional(),
    relatedProjects: z.array(z.string()).optional(),
    relatedArticles: z.array(z.string()).optional(),
    lessons: z.array(z.string()).optional(),
  }),
});

const aiLab = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    tools: z.array(z.string()).default([]),
    model: z.string().optional(),
    status: z.enum(['want-to-try', 'verified', 'reusable', 'productized', 'abandoned']),
    result: z.string().optional(),
    reusable: z.boolean().default(false),
    relatedProject: z.string().optional(),
    relatedProjects: z.array(z.string()).optional(),
    relatedArticles: z.array(z.string()).optional(),
    cover: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

const reviews = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    project: z.string().optional(),
    phase: z.enum(['idea', 'design', 'development', 'launch', 'iteration', 'failure', 'summary']),
    tags: z.array(z.string()).default([]),
    lessons: z.array(z.string()).optional(),
    cover: z.string().optional(),
    relatedProjects: z.array(z.string()).optional(),
    relatedArticles: z.array(z.string()).optional(),
    status: z.enum(['draft', 'published', 'updated']).default('published'),
  }),
});

const life = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    date: z.date(),
    location: z.string().optional(),
    mood: z.string().optional(),
    photos: z.array(z.string()).optional(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    relatedProjects: z.array(z.string()).optional(),
    relatedArticles: z.array(z.string()).optional(),
    status: z.enum(['private-note', 'published', 'archived']).default('published'),
  }),
});

const ideas = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    content: z.string(),
    date: z.date(),
    tags: z.array(z.string()).default([]),
    status: z.enum(['seed', 'sprout', 'growing', 'grown', 'archived']).default('seed'),
    source: z.string().optional(),
    cover: z.string().optional(),
    evolvedTo: z.array(z.string()).optional(),
    relatedArticles: z.array(z.string()).optional(),
    relatedProjects: z.array(z.string()).optional(),
  }),
});

export const collections = { docs, projects, 'ai-lab': aiLab, reviews, life, ideas };
