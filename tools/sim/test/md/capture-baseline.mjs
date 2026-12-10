// Re-captures fixtures/mc-baseline.json: two M-C games (heuristic vs heuristic, seeds 1 and 2) as they play with NO Reg M-D code.
// Run it only from a checkout of the base commit (before the M-D AI changes), never to "fix" a failing regression test:
//   node tools/sim/test/md/capture-baseline.mjs      (writes tools/sim/test/md/fixtures/mc-baseline.json)
import { writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { playGame } from '../../game.mjs';
import { team } from '../helpers.mjs';

const strip = (log) => log.replace(/\|t:\|\d+/g, '');
const A = { text: team('a01'), ai: 'heuristic', name: 'Ours' }, Z = { text: team('z04'), ai: 'heuristic', name: 'Theirs' };
const out = { note: 'M-C baseline: a01 vs z04, heuristic AIs, seeds 1 and 2, captured before the Reg M-D AI changes', games: [] };
for (const seed of [1, 2]) {
  const r = await playGame(A, Z, seed, { keepLog: true });
  out.games.push({ seed, winner: r.winner, turns: r.turns, errors: r.errors, logSha256: createHash('sha256').update(strip(r.log)).digest('hex') });
}
mkdirSync(new URL('./fixtures/', import.meta.url), { recursive: true });
writeFileSync(new URL('./fixtures/mc-baseline.json', import.meta.url), JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out, null, 1));
