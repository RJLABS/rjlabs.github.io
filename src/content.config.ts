import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const docs = defineCollection({
  loader: docsLoader(),
  schema: docsSchema(),
});

const products = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/products' }),
  schema: z.object({
    title: z.string(),
    locale: z.enum(['id', 'en']),
    summary: z.string(),
    overview: z.array(z.string()).default([]),
    features: z.array(z.string()).default([]),
    useCases: z
      .array(z.object({ title: z.string(), desc: z.string() }))
      .default([]),
    howItWorks: z.array(z.string()).default([]),
    specs: z
      .array(z.object({ label: z.string(), value: z.string() }))
      .default([]),
    faq: z
      .array(z.object({ question: z.string(), answer: z.string() }))
      .default([]),
    images: z.array(z.string()).default([]),
    datasheet: z.string().optional(),
    order: z.number(),
  }),
});

const solutions = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/solutions' }),
  schema: z.object({
    title: z.string(),
    locale: z.enum(['id', 'en']),
    summary: z.string(),
    overview: z.array(z.string()).default([]),
    features: z.array(z.string()).default([]),
    useCases: z
      .array(z.object({ title: z.string(), desc: z.string() }))
      .default([]),
    relatedProducts: z.array(z.string()).default([]),
    order: z.number(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string().optional(),
    location: z.string(),
    year: z.number(),
    category: z.string(),
    challenge: z.string(),
    solution: z.string(),
    result: z.string(),
    images: z.array(z.string()),
    products: z.array(z.string()),
    locale: z.enum(['id', 'en']).optional(),
    draft: z.boolean().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.string().optional(),
    draft: z.boolean().optional(),
  }),
});

export const collections = { docs, products, solutions, projects, blog };
