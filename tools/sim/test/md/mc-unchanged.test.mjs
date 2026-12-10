// M-C mode must be untouched by the Reg M-D work: no new species/items in `mech`, the app's data/mechanics.json is byte-identical
// to the committed one, and two seeded games play out exactly as they did before the M-D code (fixtures/mc-baseline.json).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { MD, mech, calc } from '../../ai/data.mjs';
import { playGame } from '../../game.mjs';
import { team } from '../helpers.mjs';

const ROOT = new URL('../../../../', import.meta.url).pathname;
const sha = (buf) => createHash('sha256').update(buf).digest('hex');

test('M-C mode: MD flag is off and none of the M-D-only species / items / moves are in mech', () => {
  assert.equal(process.env.SIM_MECH, undefined, 'run this file without SIM_MECH');
  assert.equal(MD, false);
  for (const id of ['dondozo', 'heatran', 'regidrago', 'regieleki', 'tatsugiri', 'toxtricitylowkey']) assert.equal(mech.species[id], undefined, `${id} must not appear in M-C`);
  assert.ok(!Object.keys(mech.species).some((id) => /^tatsugiri/.test(id)));
  for (const id of ['choiceband', 'choicespecs', 'assaultvest', 'weaknesspolicy', 'mirrorherb', 'toxicorb', 'flameorb']) assert.equal(mech.items[id], undefined, `${id} must not appear in M-C`);
  assert.equal(mech.moves.rockslide.accuracy, 90, 'M-C Rock Slide keeps the app\'s 90');
});

test('M-C mode: a Dondozo calc is still refused (the app\'s regulation is unchanged)', () => {
  const sp = { hp: 0, atk: 32, def: 0, spa: 0, spd: 0, spe: 0 };
  const r = calc.run({ attacker: { set: { species: 'dondozo', item: '', ability: 'unaware', nature: 'adamant', moves: ['wavecrash'], sp }, state: {} }, defender: { set: { species: 'garchomp', item: '', ability: 'roughskin', nature: 'jolly', moves: ['earthquake'], sp }, state: {} }, move: { id: 'wavecrash' }, field: {} });
  assert.equal(r.class, 'refused');
});

test('the app\'s data/mechanics.json and its calc pin are untouched (identical to HEAD)', () => {
  const now = readFileSync(`${ROOT}data/mechanics.json`);
  const head = execFileSync('git', ['-C', ROOT, 'show', 'HEAD:data/mechanics.json'], { maxBuffer: 1 << 28 });
  assert.equal(sha(now), sha(head), 'data/mechanics.json differs from HEAD');
  const pin = JSON.parse(readFileSync(`${ROOT}test/fixtures/calc-source-pin.json`, 'utf8'));
  assert.ok(pin, 'pin readable');
  const diff = execFileSync('git', ['-C', ROOT, 'status', '--porcelain', '--', 'data', 'lib', 'public/vendor', 'test/fixtures'], { encoding: 'utf8' });
  assert.equal(diff.trim(), '', `app data / lib / vendored calc / fixtures changed:\n${diff}`);
});

test('two seeded M-C games (a01 vs z04, heuristic) are identical to the recorded pre-M-D baseline: winner, length, errors, full log hash', async () => {
  const base = JSON.parse(readFileSync(new URL('./fixtures/mc-baseline.json', import.meta.url), 'utf8'));
  const strip = (log) => log.replace(/\|t:\|\d+/g, '');
  const A = { text: team('a01'), ai: 'heuristic', name: 'Ours' }, Z = { text: team('z04'), ai: 'heuristic', name: 'Theirs' };
  for (const g of base.games) {
    const r = await playGame(A, Z, g.seed, { keepLog: true });
    assert.deepEqual({ winner: r.winner, turns: r.turns, errors: r.errors, logSha256: sha(strip(r.log)) }, { winner: g.winner, turns: g.turns, errors: g.errors, logSha256: g.logSha256 }, `seed ${g.seed}`);
  }
});
