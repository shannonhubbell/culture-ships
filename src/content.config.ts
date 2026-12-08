import { defineCollection, reference } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const books = defineCollection({
  loader: file('src/data/books.json'),
  schema: z.object({
    title: z.string(),
    year: z.number().int(),
  }),
});

const ships = defineCollection({
  loader: file('src/data/ships.json'),
  schema: z.object({
    name: z.string(),
    aka: z.array(z.string()).optional(),
    books: z.array(reference('books')),
    civilisation: z.string().optional(),
    status: z.array(z.string()).optional(),
    affiliation: z.string().optional(),
    type: z.string().optional(),
    designation: z.string().optional(),
    demilitarised: z.boolean().optional(),
    class: z.string().optional(),
    parent: reference('ships').optional(),
    notes: z.string().optional(),
  }),
});

const horses = defineCollection({
  loader: file('src/data/horses.json'),
  schema: z.object({
    name: z.string(),
    country: z.string(),
    year: z.number().int().optional(),
    description: z.string(),
  }),
});

export const collections = { books, ships, horses };
