/**
 * Make src/data/puzzles.json, the puzzles shown when Lichess can't be reached, from saved Lichess responses.
 * Usage: node scripts/save-puzzles.mjs tests/fixtures/lichess-next-*.json
 * Lichess's puzzles are in the public domain (https://database.lichess.org/#puzzles).
 */
import fs from 'node:fs';
import { fromLichess } from '../src/lib/chess-puzzle.mjs';

const puzzles = process.argv.slice(2).flatMap((file) => JSON.parse(fs.readFileSync(file, 'utf8'))).map(fromLichess);
fs.writeFileSync(new URL('../src/data/puzzles.json', import.meta.url), `${JSON.stringify(puzzles, null, 1)}\n`);
console.log(`saved ${puzzles.length} puzzles; ${puzzles.filter((p) => p.lastMove).length} with the opponent's last move`);
