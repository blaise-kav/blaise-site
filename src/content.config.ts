import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Career history: one markdown file per role.
const log = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/log' }),
  schema: z.object({ version: z.string(), year: z.string(), title: z.string() }),
});

export const collections = { log };
