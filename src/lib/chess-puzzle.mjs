/**
 * Turn a Lichess puzzle into something a board can play.
 *
 * Lichess sends the game that the puzzle comes from (SAN moves, space-separated) and the puzzle:
 * `fen` is the position the solver faces, reached by the opponent's last move of `game.pgn`;
 * `solution` lists the moves in UCI form ("e2e4", "e7e8q"): the solver's first, the reply next, and so on.
 * Older responses have no `fen`; then the position comes from playing the first `initialPly + 1` moves.
 */
import { Chess } from 'chess.js';
import SAVED from '../data/puzzles.json' with { type: 'json' };

/** Puzzles from the Lichess database (public domain), for when Lichess can't be reached. */
export const SAVED_PUZZLES = SAVED;

/**
 * The difficulty levels Lichess's `/api/puzzle/next?difficulty=` accepts, with the rating band
 * used to pick a saved puzzle for each. For a visitor who isn't signed in, Lichess starts from a
 * rating of 1500 and moves about 300 points per level, so the bands are centred there.
 */
export const LEVELS = [
  { id: 'easiest', min: 0, max: 1000 },
  { id: 'easier', min: 1000, max: 1350 },
  { id: 'normal', min: 1350, max: 1650 },
  { id: 'harder', min: 1650, max: 2000 },
  { id: 'hardest', min: 2000, max: Infinity },
];

/**
 * A saved puzzle picked at random, from the given level's band when it has any.
 * `random` is injectable so that tests are repeatable.
 */
export function savedPuzzle(level = 'normal', random = Math.random) {
  const band = LEVELS.find((l) => l.id === level) ?? LEVELS[2];
  const pool = SAVED_PUZZLES.filter((p) => p.rating >= band.min && p.rating < band.max);
  const from = pool.length ? pool : SAVED_PUZZLES;
  return from[Math.floor(random() * from.length)];
}

/** The moves of a PGN without move numbers or a result. */
function pgnMoves(pgn) {
  return String(pgn ?? '').split(/\s+/).filter((t) => t && !/^\d+\.+$/.test(t) && !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(t));
}

/** The board part of a FEN, which is all that two positions need to agree on here. */
const board = (fen) => fen.split(' ')[0];

export function fromLichess(json) {
  const moves = pgnMoves(json.game?.pgn);
  const upTo = Math.min(moves.length, (json.puzzle.initialPly ?? moves.length - 1) + 1);
  const game = new Chess();
  let last = null;
  try {
    for (let i = 0; i < upTo; i += 1) last = game.move(moves[i]);
  } catch {
    last = null;
  }
  const fen = json.puzzle.fen ?? game.fen();
  // The opponent's last move is shown on the board, as on Lichess, but only if the game really leads to the puzzle.
  const lastMove = last && board(game.fen()) === board(fen) ? [last.from, last.to] : null;
  const puzzle = {
    id: json.puzzle.id, rating: json.puzzle.rating, themes: json.puzzle.themes ?? [],
    fen, solution: json.puzzle.solution, lastMove,
  };
  check(puzzle);
  return puzzle;
}

/** Throws if the solution can't be played from the position, so a broken puzzle falls back cleanly. */
export function check(puzzle) {
  if (!Array.isArray(puzzle.solution) || puzzle.solution.length === 0) throw new Error('no solution');
  const chess = new Chess(puzzle.fen);
  for (const uci of puzzle.solution) {
    if (!chess.move(parseUci(uci))) throw new Error(`illegal solution move ${uci}`);
  }
  return true;
}

export function parseUci(uci) {
  return { from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] };
}

/**
 * Judge the solver's move at `step`. Lichess's rule: the move must be the one in the solution,
 * except that any move giving checkmate is also right.
 * Returns 'right', 'mate' (a different move that mates), 'wrong' (legal but not it) or 'illegal'.
 */
export function judge(chess, puzzle, step, from, to) {
  const want = parseUci(puzzle.solution[step]);
  if (from === want.from && to === want.to) return 'right';
  const move = chess.moves({ square: from, verbose: true }).find((m) => m.to === to);
  if (!move) return 'illegal';
  const trial = new Chess(chess.fen());
  trial.move({ from, to, promotion: move.promotion ? 'q' : undefined });
  return trial.isCheckmate() ? 'mate' : 'wrong';
}

/** The solution written as moves people read ("Re8#"). */
export function solutionSan(puzzle) {
  const chess = new Chess(puzzle.fen);
  return puzzle.solution.map((uci) => chess.move(parseUci(uci)).san);
}
