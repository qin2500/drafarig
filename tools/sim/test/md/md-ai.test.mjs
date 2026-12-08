// Reg M-D AI behaviour, as unit tests on the smallest functions: speed(), optionsFor(), resolve() and the tracker.
// Written from the spec (Unburden, Assault Vest, Weakness Policy, Shadow Tag, Perish Song, Commander), not the implementation.
import './fixtures/env-md.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pos, feed } from './fixtures/ai-position.mjs';
import { speed, optionsFor, resolve } from '../../ai/engine.mjs';

const moves = (opts) => opts.filter((o) => o.kind === 'move').map((o) => o.move);
const switches = (opts) => opts.filter((o) => o.kind === 'switch');

test('Unburden: speed doubles once the item is gone, and not before', () => {
  const held = pos({ us: ['sneasler', 'gengar'], them: ['dondozo', 'sableye'] });
  const base = speed(held.snap(), held.snap().mons[held.mon('p1', 'sneasler').key]);
  const lost = pos({ us: ['sneasler', 'gengar'], them: ['dondozo', 'sableye'], gone: ['p1:sneasler'] });
  const after = speed(lost.snap(), lost.snap().mons[lost.mon('p1', 'sneasler').key]);
  assert.equal(after, base * 2, `speed with the item ${base}, after losing it ${after}`);
  // a different ability does not get the doubling
  const rill = pos({ us: ['rillaboom', 'gengar'], them: ['dondozo', 'sableye'], gone: ['p1:rillaboom'] });
  const rillHeld = pos({ us: ['rillaboom', 'gengar'], them: ['dondozo', 'sableye'] });
  assert.equal(speed(rill.snap(), rill.snap().mons[rill.mon('p1', 'rillaboom').key]), speed(rillHeld.snap(), rillHeld.snap().mons[rillHeld.mon('p1', 'rillaboom').key]));
});

test('Unburden: the tracker marks the item gone from a protocol line, and speed follows', () => {
  const P = pos({ us: ['sneasler', 'gengar'], them: ['dondozo', 'sableye'] });
  const key = P.mon('p1', 'sneasler').key;
  const before = speed(P.snap(), P.snap().mons[key]);
  feed(P.T, ['|-enditem|p1a: Sneasler|Weakness Policy']);
  assert.equal(speed(P.snap(), P.snap().mons[key]), before * 2);
});

test('Assault Vest holder (opponent model) gets no status moves; without the vest it does', () => {
  const av = pos({ us: ['sneasler', 'gengar'], them: ['dondozo', 'sableye'] });
  const opts = moves(optionsFor(av.snap(), 'p2', 0));
  assert.ok(opts.includes('wavecrash') && opts.includes('orderup'), `attacks stay: ${opts}`);
  assert.ok(!opts.includes('protect') && !opts.includes('yawn'), `no status moves for an Assault Vest holder: ${opts}`);
  // item knocked off / consumed: back to normal
  const gone = pos({ us: ['sneasler', 'gengar'], them: ['dondozo', 'sableye'], gone: ['p2:dondozo'] });
  const free = moves(optionsFor(gone.snap(), 'p2', 0));
  assert.ok(free.includes('protect') && free.includes('yawn'), `without the vest: ${free}`);
  // a holder of another item keeps Protect (Sableye holds nothing)
  assert.ok(moves(optionsFor(av.snap(), 'p2', 1)).includes('protect'));
});

test('Shadow Tag: adjacent non-Ghost foes have no switch options; Ghosts and an absent Shadow Tag leave them', () => {
  const trapped = pos({ us: ['sneasler', 'rillaboom'], them: ['sableye', 'dondozo'], bench: { p1: ['gengar', 'regieleki'] } });
  const o = optionsFor(trapped.snap(), 'p1', 0);
  assert.equal(switches(o).length, 0, `Sneasler is trapped by Sableye's Shadow Tag: ${JSON.stringify(switches(o))}`);
  assert.ok(moves(o).length > 0);
  assert.equal(switches(optionsFor(trapped.snap(), 'p1', 1)).length, 0, 'the other slot too');
  // control: no Shadow Tag on their side (Dondozo + Slowking) -> switches exist
  const free = pos({ us: ['sneasler', 'rillaboom'], them: ['dondozo', 'slowking'], bench: { p1: ['gengar', 'regieleki'] } });
  assert.ok(switches(optionsFor(free.snap(), 'p1', 0)).length >= 2, 'with no trapper the bench is available');
  // Ghost types are never trapped by Shadow Tag
  const ghost = pos({ us: ['gengar', 'rillaboom'], them: ['sableye', 'dondozo'], bench: { p1: ['sneasler', 'regieleki'] } });
  assert.ok(switches(optionsFor(ghost.snap(), 'p1', 0)).length >= 1, 'Gengar (Ghost) can still switch');
  assert.equal(switches(optionsFor(ghost.snap(), 'p1', 1)).length, 0, 'Rillaboom (not Ghost) cannot');
  // and the trapper itself is free to switch
  const self = pos({ us: ['sneasler', 'rillaboom'], them: ['sableye', 'dondozo'], bench: { p1: ['gengar'], p2: ['tatsugiri'] } });
  assert.ok(switches(optionsFor(self.snap(), 'p2', 0)).length >= 1);
});

test('Weakness Policy: a super-effective hit gives the holder +2 Atk and +2 SpA and uses the item; a neutral hit does not', () => {
  const se = pos({ us: ['regieleki', 'rillaboom'], them: ['slowking', 'dondozo'] });
  const S0 = se.snap();
  const k = se.mon('p2', 'slowking').key;
  const acts = [
    { kind: 'move', side: 'p1', pos: 0, move: 'thunderbolt', target: 0 },
    { kind: 'pass', side: 'p1', pos: 1 }, { kind: 'pass', side: 'p2', pos: 0 }, { kind: 'pass', side: 'p2', pos: 1 },
  ];
  const S = resolve(S0, acts);
  assert.ok(S.mons[k].alive > 0.99, `Slowking must survive the hit for the policy to trigger (alive ${S.mons[k].alive}, hp ${S.mons[k].hp})`);
  assert.ok((S.mons[k].boosts.atk ?? 0) >= 1.9 && (S.mons[k].boosts.spa ?? 0) >= 1.9, `boosts after Thunderbolt: ${JSON.stringify(S.mons[k].boosts)}`);
  assert.ok(S.mons[k].itemGone, 'the policy is used up');
  // a neutral hit (Poison into Water/Psychic) does not trigger it
  const nu = pos({ us: ['regieleki', 'sneasler'], them: ['slowking', 'dondozo'] });
  const neutral = resolve(nu.snap(), [
    { kind: 'move', side: 'p1', pos: 1, move: 'direclaw', target: 0 },
    { kind: 'pass', side: 'p1', pos: 0 }, { kind: 'pass', side: 'p2', pos: 0 }, { kind: 'pass', side: 'p2', pos: 1 },
  ]);
  assert.ok((neutral.mons[k].boosts.atk ?? 0) < 0.5, `Dire Claw is neutral on Water/Psychic: no policy boost, got ${JSON.stringify(neutral.mons[k].boosts)}`);
  // already used (item gone): nothing happens
  const spent = pos({ us: ['regieleki', 'rillaboom'], them: ['slowking', 'dondozo'], gone: ['p2:slowking'] });
  const S2 = resolve(spent.snap(), acts);
  assert.ok((S2.mons[spent.mon('p2', 'slowking').key].boosts.atk ?? 0) < 0.5);
});

test('Weakness Policy: the tracker takes the real boosts from protocol lines (+2 Atk / +2 SpA, item gone)', () => {
  const P = pos({ us: ['regieleki', 'rillaboom'], them: ['slowking', 'dondozo'] });
  feed(P.T, ['|-supereffective|p2a: Slowking', '|-enditem|p2a: Slowking|Weakness Policy', '|-boost|p2a: Slowking|atk|2', '|-boost|p2a: Slowking|spa|2']);
  const m = P.mon('p2', 'slowking');
  assert.equal(m.boosts.atk, 2); assert.equal(m.boosts.spa, 2); assert.ok(m.itemGone);
});

test('Perish Song: the count is tracked from -start perishN lines and goes away on switch-out', () => {
  const P = pos({ us: ['gengar', 'rillaboom'], them: ['sableye', 'dondozo'], bench: { p1: ['sneasler'] } });
  const m = P.mon('p2', 'sableye');
  const counts = (x) => Object.entries(x).filter(([k]) => /perish/i.test(k)).map(([, v]) => v);
  feed(P.T, ['|-start|p2a: Sableye|perish3']);
  assert.ok(counts(m).includes(3), `a perish field holds 3 after the first line: ${JSON.stringify(counts(m))}`);
  feed(P.T, ['|-start|p2a: Sableye|perish2']);
  assert.ok(counts(m).includes(2) && !counts(m).includes(3), `then 2: ${JSON.stringify(counts(m))}`);
  const key = m.key;
  assert.ok(Object.entries(P.snap().mons[key]).some(([k, v]) => /perish/i.test(k) && v === 2), 'snapshot() carries the count to the resolver');
  feed(P.T, ['|-start|p2a: Sableye|perish1']);
  assert.ok(counts(m).includes(1));
  // switching out clears it
  feed(P.T, ['|switch|p2a: Dondozo|Dondozo, L50|100/100']);
  assert.ok(!counts(m).some((v) => v > 0), `cleared on switch-out: ${JSON.stringify(counts(m))}`);
});

test('Commander: Tatsugiri in Dondozo is untargetable and Dondozo carries +2 in all five stats (no double counting)', () => {
  const P = pos({ us: ['sneasler', 'rillaboom'], them: ['tatsugiri', 'dondozo'] });
  const targets = (S) => [...new Set(optionsFor(S, 'p1', 0).filter((o) => o.kind === 'move' && typeof o.target === 'number').map((o) => o.target))].sort();
  // control: Tatsugiri beside something that is not Dondozo is an ordinary target
  const plain = pos({ us: ['sneasler', 'rillaboom'], them: ['tatsugiri', 'slowking'] });
  assert.deepEqual(targets(plain.snap()), [0, 1], 'Tatsugiri with no Dondozo is targetable');
  // Showdown's real sequence: -activate from Tatsugiri, then five -boost lines on Dondozo
  feed(P.T, ['|-activate|p2a: Tatsugiri|ability: Commander|[of] p2b: Dondozo', ...['atk', 'def', 'spa', 'spd', 'spe'].map((s) => `|-boost|p2b: Dondozo|${s}|2`)]);
  const S = P.snap();
  assert.deepEqual(targets(S), [1], `only Dondozo is targetable: ${targets(S)}`);
  const b = S.mons[P.mon('p2', 'dondozo').key].boosts;
  for (const s of ['atk', 'def', 'spa', 'spd', 'spe']) assert.equal(b[s], 2, `Dondozo ${s}: ${JSON.stringify(b)}`);
});

test('Commander: the commanding Tatsugiri is not modelled as using moves (it has only a pass)', () => {
  const P = pos({ us: ['sneasler', 'rillaboom'], them: ['tatsugiri', 'dondozo'] });
  feed(P.T, ['|-activate|p2a: Tatsugiri|ability: Commander|[of] p2b: Dondozo']);
  const o = optionsFor(P.snap(), 'p2', 0);
  assert.ok(o.every((x) => x.kind === 'pass' || x.kind === 'switch' ? x.kind === 'pass' : false), `Tatsugiri only passes while commanding: ${JSON.stringify(o)}`);
});
