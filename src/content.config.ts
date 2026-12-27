import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ base: './src/data/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.date(),
      image: image().optional(),
      previewImage: z.string().optional(),
      previewAlt: z.string().optional(),
      repoUrl: z.string().url().optional(),
      demoUrl: z.string().url().optional(),
      cratesUrl: z.string().url().optional(),
      tags: z.array(z.string()),
      category: z
        .enum(['Systems & Infra', 'Rust', 'AI', 'Web', '3D & Tooling', 'Hardware'])
        .optional(),
      metaNote: z.string().optional(),
      order: z.number().optional(),
      featured: z.boolean().default(false),
    }),
});

export const collections = { projects };
