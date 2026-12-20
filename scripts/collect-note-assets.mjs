/**
 * Copy the images that published notes refer to into public/notes-assets/.
 * Runs before `astro dev` and `astro build`. Files of draft notes are never copied, so they cannot be deployed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { DEVNOTES_DIR, allMarkdownFiles, assetRoute, isRelative, noteRoute } from '../src/lib/devnotes.mjs';

const OUTPUT = path.resolve('public/notes-assets');
const IMAGE = /!\[[^\]]*\]\(([^)\s]+)[^)]*\)|<img[^>]*\ssrc=["']([^"']+)["']/g;

if (!fs.existsSync(DEVNOTES_DIR)) {
  console.error(`No notes found at ${DEVNOTES_DIR}. Check out the devnotes repository there, or set DEVNOTES_DIR.`);
  process.exit(1);
}
fs.rmSync(OUTPUT, { recursive: true, force: true });

let copied = 0;
const missing = [];
for (const note of allMarkdownFiles()) {
  if (path.basename(note).toLowerCase() === 'readme.md' || !noteRoute(note)) continue;
  for (const match of fs.readFileSync(note, 'utf8').matchAll(IMAGE)) {
    const url = match[1] ?? match[2];
    if (!isRelative(url)) continue;
    const source = path.resolve(path.dirname(note), decodeURIComponent(url));
    if (!fs.existsSync(source)) { missing.push(`${path.relative(DEVNOTES_DIR, note)} -> ${url}`); continue; }
    const target = path.join('public', decodeURIComponent(assetRoute(source)));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(source, target);
    copied += 1;
  }
}
console.log(`notes assets: ${copied} copied`);
if (missing.length) {
  console.error(`Missing images:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}
