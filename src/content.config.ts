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
    // Optional always-visible summary. Supports [links](https://...) and *italics*.
    summary: z.string().optional(),
    // Optional image/animation shown in the card (file in public/).
    media: z
      .object({ src: z.string(), alt: z.string(), width: z.number(), height: z.number() })
      .optional(),
    // Buttons. A `primary: true` link is highlighted and gets its own row.
    links: z
      .array(z.object({ label: z.string(), href: z.string(), primary: z.boolean().default(false) }))
      .default([]),
    // Optional BibTeX entry shown inside the expandable section.
    citation: z.string().optional(),
    // Optional custom label for the expand toggle.
    moreLabel: z.string().optional(),
  }),
});

export const collections = { projects };
