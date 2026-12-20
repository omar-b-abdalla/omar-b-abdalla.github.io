/**
 * The arithmetic behind the interactive figures in the notes, kept apart from the drawing
 * so that it can be tested. Each figure is placed in a note's Markdown with an empty
 * <div data-figure="name"></div>, which GitHub shows as nothing.
 */

/** Probability that at least two of n people share a birthday, with 365 equally likely days. */
export function birthdayShared(n) {
  let none = 1;
  for (let i = 0; i < n; i++) none *= (365 - i) / 365;
  return 1 - none;
}

/** b(k; n, p) for k = 0..n, computed in log space so that large n does not overflow. */
export function binomialPmf(n, p) {
  const out = new Array(n + 1).fill(0);
  if (p <= 0) { out[0] = 1; return out; }
  if (p >= 1) { out[n] = 1; return out; }
  let logChoose = 0; // log C(n, k), updated as k grows
  for (let k = 0; k <= n; k++) {
    if (k > 0) logChoose += Math.log(n - k + 1) - Math.log(k);
    out[k] = Math.exp(logChoose + k * Math.log(p) + (n - k) * Math.log(1 - p));
  }
  return out;
}

/** A small seeded random number generator (mulberry32), so a figure can be redrawn exactly. */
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

/** The base distributions of the central limit theorem figure: a sampler, the mean and the standard deviation. */
export const BASES = {
  uniform: { draw: (u) => u(), mean: 0.5, sd: Math.sqrt(1 / 12) },
  exponential: { draw: (u) => -Math.log(1 - u()), mean: 1, sd: 1 },
  bernoulli: { draw: (u) => (u() < 0.1 ? 1 : 0), mean: 0.1, sd: Math.sqrt(0.1 * 0.9) },
};

/** `count` standardized sample means Z_n = (mean of n draws - mu) / (sigma / sqrt n). */
export function standardizedMeans(base, n, count, seed) {
  const { draw, mean, sd } = BASES[base];
  const u = rng(seed);
  const z = new Array(count);
  for (let i = 0; i < count; i++) {
    let s = 0;
    for (let j = 0; j < n; j++) s += draw(u);
    z[i] = (s / n - mean) / (sd / Math.sqrt(n));
  }
  return z;
}

/**
 * The 4 x 3 grid world of Russell and Norvig: a wall at (1, 1), +1 at (3, 2), -1 at (3, 1),
 * a reward of -0.04 for every other step, and moves that go the intended way with probability
 * 0.8 and to either side with probability 0.1 each. Cells are [x, y] with y up.
 */
export const GRID = { width: 4, height: 3, wall: [1, 1], exits: { '3,2': 1, '3,1': -1 }, step: -0.04 };
export const MOVES = { up: [0, 1], right: [1, 0], down: [0, -1], left: [-1, 0] };
const SIDES = { up: ['left', 'right'], down: ['left', 'right'], left: ['up', 'down'], right: ['up', 'down'] };

const key = (x, y) => `${x},${y}`;
const isWall = (x, y) => x === GRID.wall[0] && y === GRID.wall[1];

/** Where a move from (x, y) ends: off the grid or into the wall means staying put. */
function land(x, y, move) {
  const [dx, dy] = MOVES[move];
  const nx = x + dx, ny = y + dy;
  if (nx < 0 || ny < 0 || nx >= GRID.width || ny >= GRID.height || isWall(nx, ny)) return [x, y];
  return [nx, ny];
}

/** Expected value of taking `move` in (x, y) under the current values v and discount gamma. */
function actionValue(v, x, y, move, gamma) {
  let q = 0;
  for (const [m, prob] of [[move, 0.8], [SIDES[move][0], 0.1], [SIDES[move][1], 0.1]]) {
    const [nx, ny] = land(x, y, m);
    q += prob * (GRID.step + gamma * v[key(nx, ny)]);
  }
  return q;
}

/** All cells that hold a value: every cell except the wall. */
export function cells() {
  const out = [];
  for (let y = 0; y < GRID.height; y++) for (let x = 0; x < GRID.width; x++) if (!isWall(x, y)) out.push([x, y]);
  return out;
}

export function zeroValues() {
  return Object.fromEntries(cells().map(([x, y]) => [key(x, y), 0]));
}

/**
 * One application of the Bellman optimality operator: v_{t+1} = T v_t.
 * Exits are absorbing: their value is their reward. Returns the new values, the greedy move
 * in every ordinary cell, and the largest change |v_{t+1} - v_t|.
 */
export function bellmanStep(v, gamma) {
  const next = {};
  const policy = {};
  let change = 0;
  for (const [x, y] of cells()) {
    const k = key(x, y);
    if (k in GRID.exits) {
      next[k] = GRID.exits[k];
    } else {
      let best = -Infinity, bestMove = 'up';
      for (const move of Object.keys(MOVES)) {
        const q = actionValue(v, x, y, move, gamma);
        if (q > best) { best = q; bestMove = move; }
      }
      next[k] = best;
      policy[k] = bestMove;
    }
    change = Math.max(change, Math.abs(next[k] - v[k]));
  }
  return { values: next, policy, change };
}
