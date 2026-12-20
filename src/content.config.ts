import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import path from 'node:path';
import { DEVNOTES_DIR, noteId } from './lib/devnotes.mjs';

/**
 * One collection holds every Markdown file of the devnotes repository.
 * A subject's README carries `subject`, `topic`, `course`, `order` and `summary`.
 * A note carries `status`. A file without a status is a draft, so nothing is shown by accident.
 */
const notes = defineCollection({
  loader: glob({
    base: DEVNOTES_DIR,
    pattern: '**/*.md',
    generateId: ({ entry }) => noteId(path.join(DEVNOTES_DIR, entry)),
    deferRender: true,
  }),
  schema: z.object({
    status: z.enum(['published', 'draft']).default('draft'),
    subject: z.string().optional(),
    topic: z.string().optional(),
    course: z.string().optional(),
    order: z.number().optional(),
    summary: z.string().optional(),
  }),
});

export const collections = { notes };
