/**
 * Where the notes live and how a file in the devnotes repository maps to a page on the site.
 *
 * The site never copies notes into its own repository. At build time the devnotes
 * repository is checked out into DEVNOTES_DIR and read from there.
 *
 * Rules:
 *  - A subject is a folder whose README.md has a `subject:` line in its front matter.
 *  - A note is any other Markdown file inside a subject folder.
 *  - A note is shown only when its front matter says `status: published`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

export const DEVNOTES_DIR = path.resolve(process.env.DEVNOTES_DIR ?? '.devnotes');

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---/;
const headCache = new Map();

/** Read the `key: value` lines of a file's front matter. Enough for routing; the pages use Astro's validated data. */
export function readHead(file) {
  if (headCache.has(file)) return headCache.get(file);
  const head = {};
  if (fs.existsSync(file)) {
    const match = FRONT_MATTER.exec(fs.readFileSync(file, 'utf8'));
    for (const line of match ? match[1].split(/\r?\n/) : []) {
      const pair = /^([A-Za-z_]+):\s*(.*)$/.exec(line);
      if (pair) head[pair[1]] = pair[2].replace(/^["']|["']$/g, '');
    }
  }
  headCache.set(file, head);
  return head;
}

/** Lower-case words joined by hyphens: "Lecture Notes/lecture-01" -> "lecture-01" is done by the caller; this cleans one name. */
export function slugify(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

/** The nearest folder above `file` that is a subject, or null. */
export function findSubjectDir(file) {
  let dir = path.dirname(path.resolve(file));
  while (dir.startsWith(DEVNOTES_DIR) && dir !== DEVNOTES_DIR) {
    if (readHead(path.join(dir, 'README.md')).subject) return dir;
    dir = path.dirname(dir);
  }
  return null;
}

/** Collection id of a Markdown file: "<subject>/<note>", "<subject>/readme" for a subject's README, or "_/<name>" outside any subject. */
export function noteId(file) {
  const subjectDir = findSubjectDir(file);
  const name = slugify(path.basename(file, '.md'));
  return subjectDir ? `${slugify(path.basename(subjectDir))}/${name}` : `_/${slugify(path.relative(DEVNOTES_DIR, file))}`;
}

/** Site path of a Markdown file, or null when the file has no page (outside a subject, or not published). */
export function noteRoute(file) {
  const subjectDir = findSubjectDir(file);
  if (!subjectDir) return null;
  const subject = slugify(path.basename(subjectDir));
  if (path.basename(file).toLowerCase() === 'readme.md') return `/notes/${subject}/`;
  if (readHead(file).status !== 'published') return null;
  return `/notes/${subject}/${slugify(path.basename(file, '.md'))}/`;
}

/** Site path of an image or other file that a note refers to. */
export function assetRoute(file) {
  const subjectDir = findSubjectDir(file);
  if (!subjectDir) return null;
  const inside = path.relative(subjectDir, file).split(path.sep).map(encodeURIComponent).join('/');
  return `/notes-assets/${slugify(path.basename(subjectDir))}/${inside}`;
}

/** True for a link such as "chapter-2.md" or "figures/x.svg"; false for "https://...", "/x", "#x", "mailto:...". */
export function isRelative(url) {
  return Boolean(url) && !/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(url);
}

/** Every Markdown file under DEVNOTES_DIR. */
export function allMarkdownFiles(dir = DEVNOTES_DIR) {
  const files = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...allMarkdownFiles(full));
    else if (entry.name.endsWith('.md')) files.push(full);
  }
  return files;
}

/**
 * The date a note last changed, as YYYY-MM-DD, from the devnotes git history.
 * Null when DEVNOTES_DIR is not a git checkout with history (the workflow fetches it in full).
 */
const dateCache = new Map();
export function lastUpdated(file) {
  if (dateCache.has(file)) return dateCache.get(file);
  let date = null;
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', path.relative(DEVNOTES_DIR, file)], { cwd: DEVNOTES_DIR, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    date = out.trim() || null;
  } catch {
    date = null;
  }
  dateCache.set(file, date);
  return date;
}

/** Minutes to read a note: words of prose at 200 a minute, with code, math and markup left out. At least 1. */
export function readingMinutes(body = '') {
  const prose = body
    .replace(/^---[\s\S]*?---/, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' x ')
    .replace(/!\[[^\]]*\]\([^)]*\)|<[^>]+>|[#*_`>|-]/g, ' ');
  const words = prose.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
  return Math.max(1, Math.round(words / 200));
}
