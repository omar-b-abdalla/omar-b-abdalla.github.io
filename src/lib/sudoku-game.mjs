/**
 * The rules of play on top of a generated puzzle: digits, pencil notes, undo and redo, conflicts and hints.
 * No DOM here, so the behaviour is tested on its own (tests/sudoku-game.test.mjs).
 *
 * A game is a plain object, so it can be saved to localStorage as JSON:
 *   puzzle    81 numbers, the givens (0 = empty)
 *   solution  81 numbers
 *   values    81 numbers, what is on the board now (givens included)
 *   notes     81 bitmasks; bit d (1..9) set means the note d is in that cell
 *   undo, redo  stacks of earlier boards
 *   mistakes  how many wrong digits were placed
 */

export const DIFFICULTY = { easy: 38, medium: 32, hard: 27 };

/** The 20 cells that share a row, column or box with cell i. */
export function peers(i) {
  const row = Math.floor(i / 9), col = i % 9, boxRow = row - (row % 3), boxCol = col - (col % 3);
  const out = new Set();
  for (let k = 0; k < 9; k += 1) {
    out.add(row * 9 + k);
    out.add(k * 9 + col);
    out.add((boxRow + Math.floor(k / 3)) * 9 + boxCol + (k % 3));
  }
  out.delete(i);
  return [...out];
}

const PEERS = Array.from({ length: 81 }, (_, i) => peers(i));

export function newGame({ puzzle, solution, seed }, difficulty = 'medium') {
  return {
    seed, difficulty, puzzle: puzzle.slice(), solution: solution.slice(), values: puzzle.slice(),
    notes: new Array(81).fill(0), undo: [], redo: [], mistakes: 0, seconds: 0, done: false,
  };
}

const snapshot = (game) => ({ values: game.values.slice(), notes: game.notes.slice() });

function remember(game) {
  game.undo.push(snapshot(game));
  if (game.undo.length > 200) game.undo.shift();
  game.redo = [];
}

export const isGiven = (game, i) => game.puzzle[i] !== 0;

/**
 * Put digit d in cell i. Notes of d disappear from the cell's row, column and box, as in most Sudoku apps.
 * Returns 'given' (cell is fixed), 'same' (already there), 'wrong' (not the solution) or 'ok'.
 */
export function place(game, i, d) {
  if (game.done || isGiven(game, i)) return 'given';
  if (game.values[i] === d) return 'same';
  remember(game);
  game.values[i] = d;
  game.notes[i] = 0;
  for (const p of PEERS[i]) game.notes[p] &= ~(1 << d);
  const right = game.solution[i] === d;
  if (!right) game.mistakes += 1;
  game.done = game.values.every((v, k) => v === game.solution[k]);
  return right ? 'ok' : 'wrong';
}

/** Add or remove the pencil note d in an empty cell. */
export function toggleNote(game, i, d) {
  if (game.done || isGiven(game, i) || game.values[i] !== 0) return false;
  remember(game);
  game.notes[i] ^= 1 << d;
  return true;
}

/** Clear a cell you filled (its digit, or else its notes). */
export function erase(game, i) {
  if (game.done || isGiven(game, i) || (game.values[i] === 0 && game.notes[i] === 0)) return false;
  remember(game);
  if (game.values[i] !== 0) game.values[i] = 0;
  else game.notes[i] = 0;
  return true;
}

export function undo(game) {
  const last = game.undo.pop();
  if (!last || game.done) return false;
  game.redo.push(snapshot(game));
  Object.assign(game, last);
  return true;
}

export function redo(game) {
  const next = game.redo.pop();
  if (!next || game.done) return false;
  game.undo.push(snapshot(game));
  Object.assign(game, next);
  return true;
}

/** Cells whose digit repeats in their row, column or box. */
export function conflicts(values) {
  const bad = new Set();
  for (let i = 0; i < 81; i += 1) {
    if (values[i] === 0) continue;
    for (const p of PEERS[i]) if (values[p] === values[i]) { bad.add(i); bad.add(p); }
  }
  return bad;
}

/** The digits still allowed in cell i by its row, column and box. */
export function allowed(values, i) {
  const used = new Set(PEERS[i].map((p) => values[p]));
  return [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => !used.has(d));
}

/** Write every allowed digit as a note in every empty cell. */
export function fillNotes(game) {
  if (game.done) return;
  remember(game);
  for (let i = 0; i < 81; i += 1) {
    game.notes[i] = game.values[i] === 0 ? allowed(game.values, i).reduce((m, d) => m | (1 << d), 0) : 0;
  }
}

/** How many of digit d are still to place (9 minus the correct ones on the board). */
export function remaining(game, d) {
  return 9 - game.values.filter((v, i) => v === d && game.solution[i] === d).length;
}

/**
 * A hint: the cell with the fewest allowed digits (a "naked single" when there is one) gets its answer.
 * Returns the cell filled, or -1.
 */
export function hint(game) {
  if (game.done) return -1;
  let best = -1, fewest = 10;
  for (let i = 0; i < 81; i += 1) {
    if (game.values[i] === game.solution[i]) continue;
    const n = game.values[i] === 0 ? allowed(game.values, i).length : 0; // a wrong digit is fixed first
    if (n < fewest) { best = i; fewest = n; }
  }
  if (best >= 0) place(game, best, game.solution[best]);
  return best;
}

export const noteList = (mask) => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => mask & (1 << d));
