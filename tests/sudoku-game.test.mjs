import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makePuzzle } from '../src/lib/sudoku.mjs';
import { newGame, place, toggleNote, erase, undo, redo, conflicts, fillNotes, remaining, hint, peers, allowed, noteList } from '../src/lib/sudoku-game.mjs';

const fresh = () => newGame(makePuzzle(7, 32), 'medium');
const firstEmpty = (g) => g.values.findIndex((v) => v === 0);

test('each cell has 20 peers', () => {
  assert.equal(peers(0).length, 20);
  assert.ok(peers(40).includes(36) && peers(40).includes(4) && peers(40).includes(30));
});

test('placing the right digit, a wrong one, and a given', () => {
  const g = fresh();
  const i = firstEmpty(g);
  const given = g.puzzle.findIndex((v) => v !== 0);
  assert.equal(place(g, given, 1), 'given');
  const wrongDigit = allowed(g.values, i).find((d) => d !== g.solution[i]) ?? ((g.solution[i] % 9) + 1);
  assert.equal(place(g, i, wrongDigit), 'wrong');
  assert.equal(g.mistakes, 1);
  assert.equal(place(g, i, g.solution[i]), 'ok');
});

test('a placed digit removes that note from its row, column and box', () => {
  const g = fresh();
  const i = firstEmpty(g);
  const d = g.solution[i];
  const p = peers(i).find((k) => g.values[k] === 0);
  toggleNote(g, p, d);
  assert.deepEqual(noteList(g.notes[p]), [d]);
  place(g, i, d);
  assert.deepEqual(noteList(g.notes[p]), []);
});

test('undo and redo walk back and forth, and erase clears', () => {
  const g = fresh();
  const i = firstEmpty(g);
  place(g, i, g.solution[i]);
  assert.ok(undo(g));
  assert.equal(g.values[i], 0);
  assert.ok(redo(g));
  assert.equal(g.values[i], g.solution[i]);
  assert.ok(erase(g, i));
  assert.equal(g.values[i], 0);
});

test('conflicts find repeated digits', () => {
  const v = new Array(81).fill(0);
  v[0] = 5; v[8] = 5; v[40] = 5;
  assert.deepEqual([...conflicts(v)].sort((a, b) => a - b), [0, 8]);
});

test('fill notes writes exactly the allowed digits', () => {
  const g = fresh();
  fillNotes(g);
  const i = firstEmpty(g);
  assert.deepEqual(noteList(g.notes[i]), allowed(g.values, i));
  assert.ok(noteList(g.notes[i]).includes(g.solution[i]));
});

test('hints finish the puzzle, and remaining counts reach zero', () => {
  const g = fresh();
  let guard = 0;
  while (!g.done && guard++ < 81) assert.ok(hint(g) >= 0);
  assert.ok(g.done);
  for (let d = 1; d <= 9; d += 1) assert.equal(remaining(g, d), 0);
  assert.equal(hint(g), -1);
});
