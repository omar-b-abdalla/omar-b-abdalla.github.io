/**
 * Read the notes collection and shape it for the pages: subjects grouped by topic,
 * notes in reading order, titles taken from each note's first heading.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import path from 'node:path';
import { lastUpdated, readingMinutes } from './devnotes.mjs';

export type Entry = CollectionEntry<'notes'>;

/** A published note. `number` is its place among the chapters (the story has none). */
export interface Note { entry: Entry; slug: string; title: string; minutes: number; updated: string | null; number: number | null; }
export interface Subject { slug: string; readme: Entry; title: string; topic: string; course: string; summary: string; order: number; notes: Note[]; }

/** The topics in the order the site lists them. A subject with another topic goes last. */
export const TOPIC_ORDER = ['Mathematics and statistics', 'Machine learning', 'Systems and data', 'Software engineering'];

/** The text of the first "# " heading, without Markdown emphasis. */
export function firstHeading(body: string | undefined, fallback: string): string {
  const line = (body ?? '').split('\n').find((l) => l.startsWith('# '));
  return line ? line.slice(2).replace(/[*_`]/g, '').trim() : fallback;
}

/** Reading order: the story first, then by the first number in the name, then by name. */
export function compareNotes(a: string, b: string): number {
  if (a === 'story' || b === 'story') return a === 'story' ? (b === 'story' ? 0 : -1) : 1;
  const na = Number(/\d+/.exec(a)?.[0] ?? Infinity);
  const nb = Number(/\d+/.exec(b)?.[0] ?? Infinity);
  return na !== nb ? na - nb : a.localeCompare(b);
}

export async function getSubjects(): Promise<Subject[]> {
  const entries = await getCollection('notes');
  const subjects = new Map<string, Subject>();
  for (const entry of entries) {
    const [subject, name] = entry.id.split('/');
    if (subject === '_' || name !== 'readme' || !entry.data.subject) continue;
    subjects.set(subject, {
      slug: subject, readme: entry, title: entry.data.subject, topic: entry.data.topic ?? 'Other',
      course: entry.data.course ?? '', summary: entry.data.summary ?? '', order: entry.data.order ?? 99, notes: [],
    });
  }
  for (const entry of entries) {
    const [subject, name] = entry.id.split('/');
    if (name === 'readme' || entry.data.status !== 'published') continue;
    const file = entry.filePath ? path.resolve(entry.filePath) : '';
    subjects.get(subject)?.notes.push({
      entry, slug: name, title: firstHeading(entry.body, name),
      minutes: readingMinutes(entry.body), updated: file ? lastUpdated(file) : null, number: null,
    });
  }
  const list = [...subjects.values()].filter((s) => s.notes.length > 0);
  for (const s of list) {
    s.notes.sort((a, b) => compareNotes(a.slug, b.slug));
    s.notes.filter((n) => n.slug !== 'story').forEach((n, i) => { n.number = i + 1; });
  }
  return list;
}

export function byTopic(subjects: Subject[]): { topic: string; subjects: Subject[] }[] {
  const rank = (t: string) => (TOPIC_ORDER.includes(t) ? TOPIC_ORDER.indexOf(t) : TOPIC_ORDER.length);
  const topics = [...new Set(subjects.map((s) => s.topic))].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  return topics.map((topic) => ({
    topic,
    subjects: subjects.filter((s) => s.topic === topic).sort((a, b) => a.order - b.order || a.title.localeCompare(b.title)),
  }));
}
