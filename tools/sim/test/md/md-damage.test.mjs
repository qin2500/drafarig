// Reg M-D damage parity: the sim's M-D calc (data.mjs `calc` through the overlay) against Showdown's own battle.actions.getDamage
// (fixtures/oracle.mjs, built on the vendored sim in the gen9championsvgc2026regmd format). Tolerance 0.5 percentage points of
// the defender's max HP on both ends of the roll range, and the same max HP.
import './fixtures/env-md.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calc as sdCalc } from './fixtures/oracle.mjs';
import { calc } from '../../ai/data.mjs';
import { normalizeScenario } from '../../../../lib/calc/scenario.mjs';

const Z = { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 };
// one side: { name (Showdown name for the oracle), id (calc species id), item, ability, nature, sp, mega?, itemConsumed? }
const S = (name, id, item, ability, nature, sp, extra = {}) => ({ name, id, item, ability, nature, sp: { ...Z, ...sp }, ...extra });

const CASES = [
  { label: 'Dondozo Wave Crash -> Heatran', a: S('Dondozo', 'dondozo', 'Leftovers', 'Unaware', 'Adamant', { hp: 32, atk: 32 }), d: S('Heatran', 'heatran', '', 'Flash Fire', 'Modest', { hp: 16, spd: 16 }), move: 'Wave Crash', id: 'wavecrash' },
  { label: 'Heatran Earth Power -> Toxtricity-Low-Key', a: S('Heatran', 'heatran', '', 'Flash Fire', 'Modest', { spa: 32, spe: 32 }), d: S('Toxtricity-Low-Key', 'toxtricitylowkey', '', 'Punk Rock', 'Modest', { hp: 8, spd: 4 }), move: 'Earth Power', id: 'earthpower' },
  { label: 'Regidrago Dragon Energy (spread) -> Mega Lopunny', a: S('Regidrago', 'regidrago', '', "Dragon's Maw", 'Modest', { spa: 32, spe: 32 }), d: S('Lopunny', 'lopunny', 'Lopunnite', 'Limber', 'Jolly', { hp: 4, spd: 4 }, { mega: true }), move: 'Dragon Energy', id: 'dragonenergy', spread: true },
  { label: 'Choice Specs Toxtricity-Low-Key Overdrive (spread) -> Primarina', a: S('Toxtricity-Low-Key', 'toxtricitylowkey', 'Choice Specs', 'Punk Rock', 'Modest', { spa: 32, spe: 32 }), d: S('Primarina', 'primarina', '', 'Torrent', 'Modest', { hp: 32, spd: 16 }), move: 'Overdrive', id: 'overdrive', spread: true },
  { label: 'Choice Band Dondozo Waterfall -> Slowking', a: S('Dondozo', 'dondozo', 'Choice Band', 'Unaware', 'Adamant', { hp: 8, atk: 32 }), d: S('Slowking', 'slowking', '', 'Regenerator', 'Calm', { hp: 32, spd: 32 }), move: 'Waterfall', id: 'waterfall' },
  { label: 'Gengar Shadow Ball -> Assault Vest Dondozo', a: S('Gengar', 'gengar', '', 'Cursed Body', 'Timid', { spa: 32, spe: 32 }), d: S('Dondozo', 'dondozo', 'Assault Vest', 'Unaware', 'Adamant', { hp: 32, atk: 32 }), move: 'Shadow Ball', id: 'shadowball' },
  { label: 'Regieleki Thunderbolt -> Dondozo', a: S('Regieleki', 'regieleki', '', 'Transistor', 'Timid', { spa: 32, spe: 32 }), d: S('Dondozo', 'dondozo', 'Leftovers', 'Unaware', 'Adamant', { hp: 32, atk: 32 }), move: 'Thunderbolt', id: 'thunderbolt' },
  { label: 'Rillaboom Wood Hammer in Grassy Terrain -> Slowking-Galar', a: S('Rillaboom', 'rillaboom', '', 'Grassy Surge', 'Adamant', { hp: 32, atk: 32 }), d: S('Slowking-Galar', 'slowkinggalar', '', 'Regenerator', 'Calm', { hp: 32, spd: 32 }), move: 'Wood Hammer', id: 'woodhammer', terrain: 'Grassy' },
  { label: 'Mega Lopunny Close Combat -> Kingambit', a: S('Lopunny', 'lopunny', 'Lopunnite', 'Limber', 'Jolly', { atk: 32, spe: 32 }, { mega: true }), d: S('Kingambit', 'kingambit', '', 'Defiant', 'Adamant', { hp: 32, atk: 32 }), move: 'Close Combat', id: 'closecombat' },
  { label: 'Sneasler Dire Claw -> Rillaboom', a: S('Sneasler', 'sneasler', '', 'Unburden', 'Adamant', { atk: 32, spe: 32 }), d: S('Rillaboom', 'rillaboom', '', 'Grassy Surge', 'Adamant', { hp: 32, def: 16 }), move: 'Dire Claw', id: 'direclaw' },
];

const asSet = (x, moves) => ({ species: x.id, item: x.item.toLowerCase().replace(/[^a-z0-9]/g, ''), ability: x.ability.toLowerCase().replace(/[^a-z0-9]/g, ''), nature: x.nature.toLowerCase(), moves, sp: x.sp });

function ours(c) {
  const spread = !!c.spread;
  const sc = {
    attacker: { set: asSet(c.a, [c.id]), state: { mega: !!c.a.mega } }, defender: { set: asSet(c.d, ['protect']), state: { mega: !!c.d.mega } }, move: { id: c.id },
    field: { weather: '', terrain: c.terrain ?? '', attackerSide: { allyPresent: spread }, defenderSide: { partnerPresent: spread } },
  };
  const r = calc.run(normalizeScenario(sc));
  assert.equal(r.class, 'exact', `${c.label}: calc class ${r.class} ${r.code ?? ''} ${r.reason ?? ''}`);
  return { min: (100 * r.range.min) / r.maxHP, max: (100 * r.range.max) / r.maxHP, maxHP: r.maxHP };
}
function oracle(c) {
  const side = (x) => ({ species: x.name, item: x.item, ability: x.ability, nature: x.nature, evs: x.sp, mega: !!x.mega });
  const r = sdCalc({ attacker: side(c.a), defender: side(c.d), move: c.move, field: { ...(c.terrain ? { terrain: c.terrain } : {}), ...(c.spread ? { spread: true } : { spread: false }) } });
  return { min: (100 * r.min) / r.defenderHP, max: (100 * r.max) / r.defenderHP, maxHP: r.defenderHP };
}

for (const c of CASES) {
  test(`parity: ${c.label}`, () => {
    const o = oracle(c), m = ours(c);
    assert.equal(m.maxHP, o.maxHP, `max HP: sim ${m.maxHP}, Showdown ${o.maxHP}`);
    assert.ok(o.max > 0, 'oracle sanity: the move deals damage');
    assert.ok(Math.abs(m.min - o.min) <= 0.5 && Math.abs(m.max - o.max) <= 0.5, `${c.label}: sim ${m.min.toFixed(1)}-${m.max.toFixed(1)}%, Showdown ${o.min.toFixed(1)}-${o.max.toFixed(1)}%`);
  });
}

test('parity set has at least 10 cases', () => { assert.ok(CASES.length >= 10); });
