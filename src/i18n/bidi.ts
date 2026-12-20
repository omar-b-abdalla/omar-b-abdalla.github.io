/**
 * Arabic text that quotes Latin names ("وكيل PQN للعبة Super Mario Bros") is laid out by the
 * Unicode bidi algorithm, which can move punctuation and split a name like "SHA-256(secret ‖ message)".
 * splitLatin cuts a string into Arabic and Latin runs so that each Latin run can be wrapped in <bdi>,
 * which isolates it: the run keeps its own left-to-right order and the Arabic around it is untouched.
 */
export interface Run { text: string; latin: boolean }

// A run starts with a Latin letter, a number glued to one (0x00, 5M), or "--" before one, and continues through more Latin words,
// numbers, symbols used inside names, and the spaces between them.
const TOKEN = String.raw`(?:\(?[A-Za-z0-9]|‖)[A-Za-z0-9_\-+.'’/()%×‖=]*`;
const RUN = new RegExp(String.raw`(?:--)?(?:[A-Za-z]|[0-9]+[A-Za-z])[A-Za-z0-9_\-+.'’/()%×‖=]*(?:[ \u00a0]+${TOKEN})*`, 'g');

export function splitLatin(text: string): Run[] {
  const runs: Run[] = [];
  let last = 0;
  for (const m of text.matchAll(RUN)) {
    let run = m[0];
    // Sentence punctuation after a name belongs to the Arabic sentence.
    const trail = /[.,:;]+$/.exec(run)?.[0] ?? '';
    run = run.slice(0, run.length - trail.length);
    // An unmatched closing bracket at the end belongs outside too.
    while (run.endsWith(')') && (run.match(/\(/g)?.length ?? 0) < (run.match(/\)/g)?.length ?? 0)) run = run.slice(0, -1);
    run = run.replace(/[\s(]+$/, '');
    const start = m.index!;
    if (start > last) runs.push({ text: text.slice(last, start), latin: false });
    runs.push({ text: run, latin: true });
    last = start + run.length;
  }
  if (last < text.length) runs.push({ text: text.slice(last), latin: false });
  return runs;
}
