import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // Lower numbers appear first.
    order: z.number(),
    // Short facts shown under the title, joined with " · ".
    meta: z.array(z.string()).default([]),
    // Always-visible one- or two-sentence summary.
    summary: z.string(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    // Optional BibTeX entry shown inside the expandable section.
    citation: z.string().optional(),
    // Optional custom label for the expand toggle.
    moreLabel: z.string().optional(),
  }),
});

export const collections = { projects };
