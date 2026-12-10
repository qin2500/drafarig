// Reg M-D data overlay: in M-D mode the sim's `mech` knows what the app's M-C projection lacks.
import './fixtures/env-md.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MD, mech, calc, calcLoose, DEX } from '../../ai/data.mjs';
import { mechRaw as appRaw, engine } from '../../../../test/calc-helpers.mjs';
import { buildMechMD, overlayEngine } from '../../ai/mech-md.mjs';

test('M-D mode is on', () => { assert.equal(MD, true); });

test('new species are in mech: Dondozo, Heatran, Regidrago, Regieleki, Tatsugiri, a Tatsugiri Mega, Toxtricity-Low-Key', () => {
  for (const id of ['dondozo', 'heatran', 'regidrago', 'regieleki', 'tatsugiri', 'toxtricitylowkey']) {
    const s = mech.species[id];
    assert.ok(s, `${id} missing from mech.species`);
    assert.ok(s.baseStats?.hp > 0 && s.types?.length >= 1 && s.abilities?.length >= 1, `${id} row incomplete: ${JSON.stringify(s)}`);
  }
  assert.deepEqual(mech.species.dondozo.types, ['Water']);
  assert.equal(mech.species.dondozo.baseStats.hp, 150);
  assert.deepEqual([...mech.species.heatran.types].sort(), ['Fire', 'Steel']);
  const megas = Object.keys(mech.species).filter((id) => /^tatsugiri.*mega$/.test(id));
  assert.ok(megas.length >= 1, 'no Tatsugiri Mega forme');
  assert.ok(mech.items.tatsugirinite, 'Tatsugirinite stone');
  assert.ok(Object.values(mech.items.tatsugirinite.megaStone ?? {}).some((f) => /^tatsugiri.*mega$/.test(f)), 'Tatsugirinite maps to a Tatsugiri Mega');
});

test('new items are in mech: Choice Band/Specs, Assault Vest, Weakness Policy, Mirror Herb, Toxic Orb, Flame Orb', () => {
  for (const id of ['choiceband', 'choicespecs', 'assaultvest', 'weaknesspolicy', 'mirrorherb', 'toxicorb', 'flameorb']) assert.ok(mech.items[id], `${id} missing`);
  assert.equal(mech.items.assaultvest.name, 'Assault Vest');
});

test('moves new to M-D exist (Order Up) and Rock Slide has accuracy 95', () => {
  assert.ok(mech.moves.orderup, 'Order Up');
  assert.equal(mech.moves.rockslide.accuracy, 95);
});

test('the overlay is a copy: the app\'s raw mechanics object was not mutated by building it', () => {
  assert.equal(appRaw.moves.rockslide.accuracy, 90, 'app data keeps Rock Slide at 90');
  assert.ok(!appRaw.species.dondozo && !appRaw.items.choicespecs);
  const again = buildMechMD(appRaw, DEX);
  assert.ok(again.species.dondozo && again.items.assaultvest);
  assert.ok(!appRaw.species.dondozo, 'buildMechMD must not write into its input');
});

test('existing M-C rows are carried over unchanged (except the stale move accuracies)', () => {
  for (const id of ['garchomp', 'incineroar', 'charizard', 'lopunnymega']) assert.deepEqual(mech.species[id].baseStats, appRaw.species[id].baseStats, id);
  for (const id of ['lopunnite', 'lifeorb', 'sitrusberry']) assert.equal(mech.items[id]?.name, appRaw.items[id]?.name, id);
});

test('calc and calcLoose run real M-D matchups without refusing (no species/item-not-in-regulation)', () => {
  const set = (species, item, ability, nature, sp, moves) => ({ species, item, ability, nature, moves, sp: { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0, ...sp } });
  const sc = (a, d, move) => ({ attacker: { set: a, state: {} }, defender: { set: d, state: {} }, move: { id: move }, field: {} });
  const dz = set('dondozo', 'assaultvest', 'unaware', 'adamant', { hp: 32, atk: 32 }, ['wavecrash']);
  const ht = set('heatran', 'choicespecs', 'flashfire', 'modest', { spa: 32, spe: 32 }, ['earthpower']);
  for (const c of [calc, calcLoose]) {
    for (const [a, d, mv] of [[dz, ht, 'wavecrash'], [ht, dz, 'earthpower']]) {
      const r = c.run(sc(a, d, mv));
      assert.equal(r.class, 'exact', `${a.species} ${mv} -> ${d.species}: ${r.class} ${r.code ?? ''}`);
      assert.ok(r.range.max > 0 && r.maxHP > 0);
    }
  }
});

test('overlayEngine lets the Champions gen fall back to gen 9 (species, items, moves) and leaves the original engine alone', () => {
  const e = overlayEngine(engine);
  const g = e.Generations.get(0);
  assert.ok(g.species.get('dondozo'), 'Dondozo from the fallback');
  assert.ok(g.items.get('choicespecs') && g.items.get('assaultvest'));
  assert.ok(g.moves.get('orderup'));
  assert.equal(engine.Generations.get(0).species.get('dondozo'), undefined, 'the original engine is not patched');
});
