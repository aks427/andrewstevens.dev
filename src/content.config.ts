import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const postSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
});

/** Preserve original filename casing so URLs like /posts/useApi-react-hook/ stay stable. */
const preserveId = ({ entry }: { entry: string }) => entry.replace(/\.md$/, '');

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
    generateId: preserveId,
  }),
  schema: postSchema,
});

const pages = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/pages',
    generateId: preserveId,
  }),
  schema: postSchema,
});

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/projects',
    generateId: preserveId,
  }),
  schema: postSchema,
});

const sample = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/sample',
    generateId: preserveId,
  }),
  schema: postSchema,
});

export const collections = { posts, pages, projects, sample };
