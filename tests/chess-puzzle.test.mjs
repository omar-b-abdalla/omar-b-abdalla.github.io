import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import fs from 'node:fs';
import { fromLichess, solutionSan, check, judge, savedPuzzle, LEVELS, SAVED_PUZZLES } from '../src/lib/chess-puzzle.mjs';

const MATE_IN_ONE = { fen: '6k1/5ppp/8/8/8/8/1r3PPP/4R1K1 w - - 0 1', solution: ['e1e8'] };
/** Twelve responses of /api/puzzle/next, fetched from lichess.org one at a time on 20 Dec 2026. */
const NEXT = JSON.parse(fs.readFileSync(new URL('./fixtures/lichess-next-2026-12-20.json', import.meta.url), 'utf8'));

test('every saved puzzle can be played and has its last move', () => {
  assert.ok(SAVED_PUZZLES.length >= 10);
  for (const p of SAVED_PUZZLES) {
    assert.ok(check(p));
    assert.equal(p.lastMove.length, 2);
  }
});

test('each difficulty level has saved puzzles in its own rating band', () => {
  for (const level of LEVELS) {
    const inBand = SAVED_PUZZLES.filter((p) => p.rating >= level.min && p.rating < level.max);
    assert.ok(inBand.length >= 2, `${level.id} has ${inBand.length} saved puzzles`);
    for (const r of [0, 0.5, 0.999]) {
      const p = savedPuzzle(level.id, () => r);
      assert.ok(p.rating >= level.min && p.rating < level.max, `${level.id}: got rating ${p.rating}`);
    }
  }
  // An unknown level falls back to the normal band.
  const p = savedPuzzle('nonsense', () => 0);
  assert.ok(p.rating >= 1350 && p.rating < 1650);
});

test('twelve real /api/puzzle/next answers: the game leads to the given position and the solution plays', () => {
  for (const json of NEXT) {
    const puzzle = fromLichess(json);
    assert.equal(puzzle.fen, json.puzzle.fen);
    assert.ok(puzzle.lastMove, `${json.puzzle.id}: the game should reach the puzzle position`);
    // The solver is the side to move, and the opponent's last move was made by the other side.
    const chess = new Chess(puzzle.fen);
    assert.equal(chess.get(puzzle.lastMove[1]).color === chess.turn(), false);
    assert.equal(solutionSan(puzzle).length, json.puzzle.solution.length);
  }
});

test('judging moves: the solution move, another mate, a wrong move and an illegal one', () => {
  const chess = new Chess(MATE_IN_ONE.fen);
  assert.equal(judge(chess, MATE_IN_ONE, 0, 'e1', 'e8'), 'right');
  assert.equal(judge(chess, MATE_IN_ONE, 0, 'e1', 'e2'), 'wrong');
  assert.equal(judge(chess, MATE_IN_ONE, 0, 'e1', 'a5'), 'illegal');
  // Two rooks, two mates: the solution says Ra8#, Rb8# mates too and counts.
  const two = { fen: '6k1/5ppp/8/8/8/8/5PPP/RR4K1 w - - 0 1', solution: ['a1a8'] };
  assert.equal(judge(new Chess(two.fen), two, 0, 'b1', 'b8'), 'mate');
});

test('a Lichess-shaped puzzle is replayed to its starting position', () => {
  // Scholar's mate: after 1.e4 e5 2.Qh5 Nc6 3.Bc4 Nf6 (6 moves, so initialPly = 5), White plays Qxf7#.
  const json = { game: { pgn: 'e4 e5 Qh5 Nc6 Bc4 Nf6' }, puzzle: { id: 'test1', rating: 800, initialPly: 5, solution: ['h5f7'], themes: ['mateIn1'] } };
  const puzzle = fromLichess(json);
  assert.equal(new Chess(puzzle.fen).turn(), 'w');
  assert.deepEqual(solutionSan(puzzle), ['Qxf7#']);
});

test('a longer game is cut at the puzzle start', () => {
  const json = { game: { pgn: 'e4 e5 Qh5 Nc6 Bc4 Nf6 Qxf7#' }, puzzle: { id: 't2', rating: 800, initialPly: 5, solution: ['h5f7'] } };
  assert.deepEqual(solutionSan(fromLichess(json)), ['Qxf7#']);
});

test('a solution that cannot be played is rejected', () => {
  assert.throws(() => check({ fen: MATE_IN_ONE.fen, solution: ['a1a2'] }));
  assert.throws(() => check({ fen: MATE_IN_ONE.fen, solution: [] }));
});

// Two real responses from lichess.org (20 Dec 2026), trimmed to the fields the site reads.
const REAL = [
  { game: { pgn: 'e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be2 e5 Nb3 Be6 O-O Be7 Be3 Nbd7 f4 b5 f5 Bxb3 axb3 b4 Nd5 Nxe4 Rxa6 Rxa6 Bxa6 O-O Nxb4 Qa5 Nc6 Qxa6 Nxe7+ Kh8 Nd5 Rc8 Qd3 Qxd3 cxd3 Nec5 Bxc5 Nxc5 Rc1 Rb8 Rc3 Rxb3 Rxb3 Nxb3 Kf2 Kg8 f6 g5 Ne7+ Kf8 Nc8 d5 Ne7 Nc5 Ke2 d4 b4 Nd7 Nd5 Ke8 Kf3 Kd8 Kg4 h6 Kh5 e4 dxe4 d3 Kxh6 d2 Ne3 Nxf6 Kxg5 Nxe4+ Kf4 Nc3 b5' },
    puzzle: { id: 'otxX7', rating: 1472, solution: ['c3d5', 'e3d5', 'd2d1q'], themes: ['promotion'], fen: '3k4/5p2/8/1P6/5K2/2n1N3/3p2PP/8 b - - 0 1', initialPly: 82 } },
  { game: { pgn: 'b3 e6 Bb2 d5 e3 Nf6 c4 c6 Nf3 Bd6 Be2 O-O h3 Re8 cxd5 exd5 Qc2 Be6 Ng5 Nbd7 h4 Be5 Nc3 h6 Nxe6 Rxe6 f4 Bd6 g4 Ne4 O-O-O Nf2 h5 Nxd1 Bxd1 Qa5 g5 Ba3 gxh6 Rxh6 Rg1 Bxb2+ Kxb2 Nf6 Qf5 b6' },
    puzzle: { id: '3XuAm', rating: 1979, solution: ['f5g5', 'h6h7', 'g5f6'], themes: ['pin'], fen: 'r5k1/p4pp1/1pp2n1r/q2p1Q1P/5P2/1PN1P3/PK1P4/3B2R1 w - - 0 1', initialPly: 45 } },
];

test('real Lichess puzzles: replaying the game reaches the position Lichess gives', () => {
  for (const json of REAL) {
    const { fen, ...withoutFen } = json.puzzle;
    const replayed = fromLichess({ game: json.game, puzzle: withoutFen });
    assert.equal(replayed.fen.split(' ').slice(0, 2).join(' '), fen.split(' ').slice(0, 2).join(' '));
    assert.deepEqual(fromLichess(json).solution, json.puzzle.solution);
  }
  assert.deepEqual(solutionSan(fromLichess(REAL[0])), ['Nd5+', 'Nxd5', 'd1=Q']);
});
