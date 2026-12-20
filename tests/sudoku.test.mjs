import test from 'node:test';
import assert from 'node:assert/strict';
import { makePuzzle, countSolutions, isSolved, solvedGrid, rng } from '../src/lib/sudoku.mjs';

test('a generated full grid is a valid solution', () => {
  assert.ok(isSolved(solvedGrid(rng(1))));
});

test('puzzles have exactly one solution, agree with it, and have the asked number of givens', () => {
  for (const seed of [1, 2, 3, 42, 2026]) {
    const { puzzle, solution } = makePuzzle(seed, 32);
    assert.equal(countSolutions(puzzle, 2), 1);
    assert.ok(isSolved(solution));
    puzzle.forEach((v, i) => { if (v) assert.equal(v, solution[i]); });
    const givens = puzzle.filter(Boolean).length;
    assert.ok(givens >= 32 && givens <= 36, `givens ${givens}`);
  }
});

test('the same seed gives the same puzzle', () => {
  assert.deepEqual(makePuzzle(7).puzzle, makePuzzle(7).puzzle);
});

test('a grid with a repeated digit is not solved', () => {
  const grid = solvedGrid(rng(5));
  grid[0] = grid[1];
  assert.equal(isSolved(grid), false);
});
