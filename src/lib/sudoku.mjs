/**
 * A Sudoku generator that runs in the page, so the puzzle needs no outside service.
 *
 * A grid is an array of 81 numbers, row by row, with 0 for an empty cell.
 * makePuzzle() fills a grid at random, then empties cells one at a time and keeps
 * each removal only if the puzzle still has exactly one solution.
 */

/** A small seeded random number generator (mulberry32), so a puzzle can be reproduced from its seed. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(values, random) {
  const out = values.slice();
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The digits that can go in cell i without repeating in its row, column or box. */
export function candidates(grid, i) {
  const row = Math.floor(i / 9), col = i % 9, boxRow = row - (row % 3), boxCol = col - (col % 3);
  const used = new Set();
  for (let k = 0; k < 9; k += 1) {
    used.add(grid[row * 9 + k]);
    used.add(grid[k * 9 + col]);
    used.add(grid[(boxRow + Math.floor(k / 3)) * 9 + boxCol + (k % 3)]);
  }
  const free = [];
  for (let d = 1; d <= 9; d += 1) if (!used.has(d)) free.push(d);
  return free;
}

/** The empty cell with the fewest candidates (searching there first keeps the search small), or -1 if full. */
function bestEmptyCell(grid) {
  let best = -1, fewest = 10;
  for (let i = 0; i < 81; i += 1) {
    if (grid[i] !== 0) continue;
    const n = candidates(grid, i).length;
    if (n < fewest) { best = i; fewest = n; if (n <= 1) break; }
  }
  return best;
}

/** Count solutions of `grid`, stopping once `limit` are found. The grid is left unchanged. */
export function countSolutions(grid, limit = 2) {
  const work = grid.slice();
  let found = 0;
  (function search() {
    if (found >= limit) return;
    const i = bestEmptyCell(work);
    if (i < 0) { found += 1; return; }
    for (const d of candidates(work, i)) {
      work[i] = d;
      search();
      if (found >= limit) break;
    }
    work[i] = 0;
  })();
  return found;
}

/** A full, valid grid chosen at random. */
export function solvedGrid(random) {
  const grid = new Array(81).fill(0);
  (function fill() {
    const i = bestEmptyCell(grid);
    if (i < 0) return true;
    for (const d of shuffled(candidates(grid, i), random)) {
      grid[i] = d;
      if (fill()) return true;
    }
    grid[i] = 0;
    return false;
  })();
  return grid;
}

/**
 * A puzzle with a unique solution and about `givens` filled cells.
 * Around 30 to 34 givens is a medium puzzle; fewer is harder.
 */
export function makePuzzle(seed = Date.now(), givens = 32) {
  const random = rng(seed);
  const solution = solvedGrid(random);
  const puzzle = solution.slice();
  let filled = 81;
  for (const i of shuffled([...Array(81).keys()], random)) {
    if (filled <= givens) break;
    const keep = puzzle[i];
    puzzle[i] = 0;
    if (countSolutions(puzzle, 2) === 1) filled -= 1;
    else puzzle[i] = keep;
  }
  return { puzzle, solution, seed };
}

/** True if the grid is full and every row, column and box holds 1 to 9 once. */
export function isSolved(grid) {
  return grid.every((v, i) => v !== 0 && candidates(Object.assign(grid.slice(), { [i]: 0 }), i).includes(v));
}
