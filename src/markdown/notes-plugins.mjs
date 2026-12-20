/**
 * Markdown plugins that make a note written for GitHub work on the site.
 * The notes stay plain Markdown; nothing in them is specific to this site.
 */
import path from 'node:path';
import { visit, SKIP } from 'unist-util-visit';
import { assetRoute, isRelative, noteRoute } from '../lib/devnotes.mjs';

const textOf = (node) => (node.value ?? (node.children ?? []).map(textOf).join(''));

/** Split "chapter-2.md#bayes" into the file part and the "#bayes" part. */
function splitHash(url) {
  const at = url.indexOf('#');
  return at < 0 ? [url, ''] : [url.slice(0, at), url.slice(at)];
}

/** GitHub's alert labels (`> [!NOTE]` as the first line of a quote) and the title each one shows. */
const ALERTS = { NOTE: 'Note', TIP: 'Tip', IMPORTANT: 'Important', WARNING: 'Warning', CAUTION: 'Caution' };

/** Sections that sum a note up. They are drawn as a box so that a reader can find them while scrolling. */
const SUMMARY_SECTION = /^(objectives|key takeaways|key ideas|summary)$/i;

/**
 * - Links to other notes ("chapter-2.md") become links to their pages. A link to a note that is not published keeps its text and loses the link.
 * - Relative images point at the copied files under /notes-assets/.
 * - The first "# " heading is dropped, because the page prints the title itself, with the reading time under it.
 * - The hand-written "Table of Contents" section is dropped, because the page shows its own.
 * - "$$ ... $$" written on one line is display math, as on GitHub.
 * - GitHub alerts (`> [!NOTE]`, `> [!TIP]`, ...) become callout boxes.
 * - "Objectives" and "Key takeaways" sections are wrapped in a box.
 */
export function remarkNotes() {
  return (tree, file) => {
    const folder = path.dirname(file.path);

    visit(tree, 'link', (node, index, parent) => {
      if (!isRelative(node.url)) return;
      const [target, hash] = splitHash(decodeURIComponent(node.url));
      const full = path.resolve(folder, target);
      if (target.endsWith('.md')) {
        const route = noteRoute(full);
        if (route) node.url = route + hash;
        else parent.children.splice(index, 1, ...node.children);
      } else {
        node.url = assetRoute(full) ?? node.url;
      }
    });

    visit(tree, 'image', (node) => {
      if (isRelative(node.url)) node.url = assetRoute(path.resolve(folder, decodeURIComponent(node.url))) ?? node.url;
    });

    // A paragraph that is only "$$ ... $$" on one line is display math, as GitHub shows it.
    // remark-math reads it as inline math, which squeezes fractions into the line, so make it a math block.
    visit(tree, 'paragraph', (node, index, parent) => {
      const [only] = node.children;
      if (node.children.length !== 1 || only.type !== 'inlineMath') return;
      if (!String(file.value).slice(only.position.start.offset).startsWith('$$')) return;
      parent.children[index] = {
        type: 'math',
        value: only.value,
        data: {
          hName: 'pre',
          hChildren: [{ type: 'element', tagName: 'code', properties: { className: ['language-math', 'math-display'] }, children: [{ type: 'text', value: only.value }] }],
        },
      };
    });

    visit(tree, 'blockquote', (node) => {
      const first = node.children[0];
      const lead = first?.type === 'paragraph' ? first.children[0] : undefined;
      const match = lead?.type === 'text' ? /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*\n?/.exec(lead.value) : null;
      if (!match) return;
      const kind = match[1];
      lead.value = lead.value.slice(match[0].length);
      if (!lead.value) first.children.shift();
      if (!first.children.length) node.children.shift();
      node.data = { hName: 'aside', hProperties: { className: ['callout', `callout-${kind.toLowerCase()}`] } };
      node.children.unshift({ type: 'paragraph', data: { hProperties: { className: ['callout-title'] } }, children: [{ type: 'text', value: ALERTS[kind] }] });
    });

    const title = tree.children.findIndex((node) => node.type === 'heading' && node.depth === 1);
    if (title >= 0 && tree.children.slice(0, title).every((node) => node.type === 'html' || node.type === 'yaml')) tree.children.splice(title, 1);

    const start = tree.children.findIndex((node) => node.type === 'heading' && /^table of contents?$/i.test(textOf(node).trim()));
    if (start >= 0) {
      let end = start + 1;
      while (end < tree.children.length && tree.children[end].type === 'list') end += 1;
      if (tree.children[end]?.type === 'thematicBreak') end += 1;
      tree.children.splice(start, end - start);
    }

    for (let i = 0; i < tree.children.length; i += 1) {
      const node = tree.children[i];
      if (node.type !== 'heading' || node.depth !== 2 || !SUMMARY_SECTION.test(textOf(node).trim())) continue;
      let end = i + 1;
      while (end < tree.children.length && !(tree.children[end].type === 'heading' && tree.children[end].depth <= 2) && tree.children[end].type !== 'thematicBreak') end += 1;
      const box = { type: 'summaryBox', data: { hName: 'section', hProperties: { className: ['summary-box'] } }, children: tree.children.slice(i, end) };
      tree.children.splice(i, end - i, box);
    }
  };
}

/**
 * - Images written as HTML (<img src="images/x.png">) get the same treatment as Markdown images.
 * - Images load lazily.
 * - Tables are wrapped so that a wide table scrolls sideways instead of stretching the page.
 * - Section headings get a "#" link, so a reader can link to one section. Needs heading ids, so it runs after rehypeHeadingIds.
 */
export function rehypeNotes() {
  return (tree, file) => {
    const folder = path.dirname(file.path);
    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName === 'img') {
        const src = String(node.properties.src ?? '');
        if (isRelative(src)) node.properties.src = assetRoute(path.resolve(folder, decodeURIComponent(src))) ?? src;
        node.properties.loading = 'lazy';
        node.properties.decoding = 'async';
      }
      if (node.tagName === 'table' && parent && parent.properties?.className?.[0] !== 'table-scroll') {
        parent.children[index] = { type: 'element', tagName: 'div', properties: { className: ['table-scroll'] }, children: [node] };
        return SKIP;
      }
      if (/^h[2-4]$/.test(node.tagName) && node.properties.id) {
        node.children.push({
          type: 'element',
          tagName: 'a',
          properties: { className: ['anchor'], href: `#${node.properties.id}`, ariaLabel: 'Link to this section' },
          children: [{ type: 'text', value: '#' }],
        });
        return SKIP;
      }
    });
  };
}
