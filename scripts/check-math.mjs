/**
 * Lint the math in the published notes.
 *
 * It reads every note marked `status: "published"` and prints lines that are likely to render badly:
 * KaTeX errors and warnings, display math written on one line, plain-text math outside `$...$`,
 * and habits inside math that KaTeX accepts but that typeset poorly (`|` for "given", words in italics,
 * `*` for times, `<=` for ≤, `...` for dots).
 *
 * Usage: node scripts/check-math.mjs [--all]   (DEVNOTES_DIR sets where the notes are; --all also checks drafts)
 * Exit code 1 when a KaTeX error is found, so the build can stop on broken math.
 */
import fs from 'node:fs';
import path from 'node:path';
import katex from 'katex';
import { fromMarkdown } from 'mdast-util-from-markdown';
import { math } from 'micromark-extension-math';
import { mathFromMarkdown } from 'mdast-util-math';
import { gfm } from 'micromark-extension-gfm';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { visit } from 'unist-util-visit';
import { allMarkdownFiles, DEVNOTES_DIR, readHead } from '../src/lib/devnotes.mjs';

const checkDrafts = process.argv.includes('--all');

/** Commands that set words upright; a word inside one of them is fine. */
const UPRIGHT = /\\(text|mathrm|operatorname|textbf|textit|mathbf|mathsf|mathtt|texttt|mbox)\{[^{}]*\}/g;
/** Function names that KaTeX knows as commands (\log, \max, ...), written here without the backslash. */
const FUNCTIONS = ['log', 'ln', 'exp', 'max', 'min', 'sin', 'cos', 'tan', 'lim', 'sup', 'inf', 'det', 'gcd', 'arg', 'mod', 'Pr'];

/**
 * True when a "|" means "given": inside the brackets of P(...), E[...], p(...) and similar,
 * an odd number of bare bars is left once the pairs of an absolute value are taken out.
 */
function givenBar(tex) {
  const clean = tex.replace(/\\(left|right|big|Big|bigg|Bigg|middle)\|/g, '').replace(/\\\|/g, '');
  const opener = /(?:\\Pr|\\mathbb\{E\}|\b(?:P|p|E|Var|q|f))\s*(\(|\[)/g;
  for (const match of clean.matchAll(opener)) {
    const open = match[1];
    const close = open === '(' ? ')' : ']';
    let depth = 0;
    let bars = 0;
    for (let i = match.index + match[0].length - 1; i < clean.length; i += 1) {
      if (clean[i] === open) depth += 1;
      else if (clean[i] === close && (depth -= 1) === 0) break;
      else if (clean[i] === '|' && depth === 1) bars += 1;
    }
    if (bars % 2 === 1) return true;
  }
  return false;
}

/** Problems inside one math expression. */
function mathProblems(tex) {
  const found = [];
  try {
    katex.renderToString(tex, { throwOnError: true, strict: (code, msg) => { found.push(`KaTeX warning: ${msg}`); return 'ignore'; } });
  } catch (error) {
    found.push(`KaTeX ERROR: ${error.message.split('\n')[0]}`);
  }
  const bare = tex.replace(/\\(begin|end)\{[a-z*]+\}/g, ' ').replace(UPRIGHT, ' ').replace(/\\[A-Za-z]+/g, ' ');
  if (givenBar(tex)) found.push('"|" used for "given": write \\mid');
  for (const word of bare.match(/(?<![A-Za-z])[A-Za-z]{3,}(?![A-Za-z])/g) ?? []) {
    if (FUNCTIONS.includes(word)) found.push(`"${word}" without a backslash: write \\${word}`);
    else found.push(`word "${word}" set in italics: wrap it in \\text{} (or \\operatorname{} for a function)`);
  }
  if (/(?<![\^_{])\*(?!\s*[}^_])/.test(tex.replace(/[\^_]\{?\*\}?/g, ''))) found.push('"*" for multiplication: write \\times or \\cdot');
  if (/<=|>=|!=|=>|->/.test(tex)) found.push('"<=", ">=", "!=", "->" or "=>": write \\le, \\ge, \\ne, \\to, \\Rightarrow');
  if (/\.\.\./.test(tex)) found.push('"...": write \\dots');
  // A brace that follows no command, ^, _ or another group only groups, so it disappears: a set needs \{ \}.
  if (/(?:^|[\s=(,:]|\\[,;:! ])\{(?![^{}]*\}\s*\\(?:choose|over|atop|brace|brack))/.test(tex.replace(/\\[A-Za-z]+\*?\s*(\[[^\]]*\])?\{/g, '\\cmd ')))
    found.push('"{" that groups but is not shown: write \\{ and \\} (or \\lbrace, \\rbrace) for a set');
  return found;
}

/** Signs that a sentence holds math written as plain text. */
const PLAIN_MATH = [
  // Arrows, ×, ± and ⇒ read fine in a sentence (the page font falls back to KaTeX's for them), so only symbols that mean math are flagged.
  [/[≤≥≠÷√∑∏∫∞∈∉⊆⊂∪∩∀∃∧∨⊕≈≡∝²³₀₁₂]/, 'math symbol typed as text'],
  [/[αβγδεθλμνπρστφχψωΣΔΩΦΛΘΓ]/, 'Greek letter typed as text'],
  [/(?<![\w`])[A-Za-z]\^[\w({]/, '"x^2" written as text'],
  [/(?<![\w`/.:-])[A-Za-z]_[A-Za-z0-9{]\b/, '"x_i" written as text'],
  [/\bP\([^)]*\|[^)]*\)/, '"P(A|B)" written as text'],
  [/\bsqrt\(/, '"sqrt(" written as text'],
];

const report = [];
let errors = 0;
for (const file of allMarkdownFiles()) {
  const head = readHead(file);
  if (!checkDrafts && head.status !== 'published') continue;
  const source = fs.readFileSync(file, 'utf8');
  const lines = source.split('\n');
  const tree = fromMarkdown(source, { extensions: [gfm(), math()], mdastExtensions: [gfmFromMarkdown(), mathFromMarkdown()] });
  const add = (node, message, snippet) => {
    if (message.startsWith('KaTeX ERROR')) errors += 1;
    report.push(`${path.relative(DEVNOTES_DIR, file)}:${node.position.start.line}: ${message}\n    ${snippet.trim().slice(0, 160)}`);
  };

  visit(tree, (node, index, parent) => {
    if (node.type === 'inlineMath' || node.type === 'math') {
      for (const message of mathProblems(node.value)) add(node, message, node.value);
      const raw = source.slice(node.position.start.offset, node.position.end.offset);
      if (node.type === 'inlineMath' && raw.startsWith('$$') && parent?.type === 'paragraph' && parent.children.length === 1)
        add(node, 'display math on one line ($$...$$ inside a paragraph): put $$ on their own lines', raw);
    }
    if (node.type === 'text' && parent?.type !== 'link') {
      for (const [pattern, message] of PLAIN_MATH) if (pattern.test(node.value)) add(node, message, lines[node.position.start.line - 1]);
    }
  });
}
console.log(report.join('\n'));
console.log(`\n${report.length} findings, ${errors} KaTeX errors.`);
process.exit(errors ? 1 : 0);
