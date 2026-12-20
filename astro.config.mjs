import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import { remarkNotes, rehypeNotes } from './src/markdown/notes-plugins.mjs';

export default defineConfig({
  site: 'https://omar-b-abdalla.github.io',
  trailingSlash: 'always',
  markdown: {
    remarkPlugins: [remarkMath, remarkNotes],
    // Heading ids first, so that rehypeNotes can add a "#" link to each section.
    rehypePlugins: [rehypeHeadingIds, [rehypeKatex, { strict: false }], rehypeNotes],
    // Two colour themes are written into the page; the CSS picks one by the site theme.
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false },
    // Mermaid blocks are left as text and drawn in the browser.
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid'] },
  },
});
