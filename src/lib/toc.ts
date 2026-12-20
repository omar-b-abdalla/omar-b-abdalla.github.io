/**
 * The table of contents of a note: its "##" sections with their "###" subsections.
 */

export interface Heading { depth: number; slug: string; text: string; }
export interface Section extends Heading { children: Heading[]; }

/** Nest each depth-3 heading under the depth-2 heading before it. A depth-3 heading with none before it stands alone. */
export function tocTree(headings: Heading[]): Section[] {
  const tree: Section[] = [];
  for (const h of headings) {
    if (h.depth === 3 && tree.length) tree[tree.length - 1].children.push(h);
    else tree.push({ ...h, children: [] });
  }
  return tree;
}

/** TeX names that appear in headings, and the letter each one shows. */
const SYMBOLS: Record<string, string> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π',
  sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', chi: 'χ', omega: 'ω', Sigma: 'Σ', Omega: 'Ω', Delta: 'Δ',
  le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', to: '→', infty: '∞', times: '×', cdot: '·', mid: '|', in: '∈', approx: '≈', star: '*',
};

/**
 * Heading text as plain words. Headings are read before KaTeX runs, so math in a heading arrives as TeX
 * ("$\varepsilon$-greedy" gives "\varepsilon-greedy"); this turns it back into "ε-greedy".
 */
export function texToText(text: string): string {
  return text
    .replace(/\\(?:text|mathrm|mathbf|operatorname|mathcal)\{([^{}]*)\}/g, '$1')
    .replace(/\\([A-Za-z]+)/g, (whole, name: string) => SYMBOLS[name] ?? whole.slice(1))
    .replace(/[{}$]/g, '')
    .replace(/\^(\w)/g, '$1')
    .replace(/_(\w)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}
