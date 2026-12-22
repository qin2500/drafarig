// DingDing's mock six vs Calvin (playoff, 2026-12-22): the key calcs behind lib/mocks/9v8.mjs, in the APP engine.
//   node docs/research/strategy/sp-assist/mock_dingding_calvin.mjs [calcs|speed|gen]   (read-only)
//   calcs (default): the CASES with their ranges.  speed: Speed tiers.  gen: the const + calcs block for lib/mocks/9v8.mjs.
// Sets are shared with lib/mocks/9v8.mjs through ./dingding_calvin_sets.mjs.
import { readFileSync } from 'node:fs';
const ROOT = new URL('../../../../', import.meta.url);
const { newCalc } = await import(new URL('test/calc-helpers.mjs', ROOT));
const { computeStats } = await import(new URL('lib/calc/stats.mjs', ROOT));
const { DINGDING, CALVIN, CASES, SET_KIND } = await import('./dingding_calvin_sets.mjs');
const raw = JSON.parse(readFileSync(new URL('data/mechanics.json', ROOT), 'utf8'));
const calc = newCalc();
const toID = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

function side(x) {
  const mega = raw.species[x.id]?.mega;
  const species = mega ? mega.from : x.id;
  const item = mega ? mega.item : x.item ?? '';
  const ability = mega ? toID(raw.species[species].abilities[0]) : x.ability;
  return { set: { species, item, ability, nature: x.nature ?? 'serious', moves: ['protect'], sp: { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0, ...x.sp } }, state: { mega: !!mega } };
}
function hit(a, d, move, field = {}) {
  const A = side(a), D = side(d);
  A.set.moves = [move];
  if (field.intimidate) A.state.intimidated = field.intimidate;
  const r = calc.run({ attacker: A, defender: D, move: { id: move }, field: { weather: field.weather ?? '' } });
  if (r.class !== 'exact') throw new Error(`${a.id} ${move} -> ${d.id}: ${r.class} ${r.code ?? ''}`);
  return `${((100 * r.range.min) / r.maxHP).toFixed(1)}–${((100 * r.range.max) / r.maxHP).toFixed(1)}%`;
}
const spec = (k) => DINGDING[k] ?? CALVIN[k];
const mode = process.argv[2] ?? 'calcs';

if (mode === 'calcs') {
  for (const [a, d, mv, field] of CASES) console.log(`${a} ${mv} -> ${d}${field.intimidate ? ' (after Intimidate)' : ''}: ${hit(spec(a), spec(d), mv, field)}`);
}

if (mode === 'speed') {
  const speed = (x) => { const id = x.id; return computeStats(raw.species[id].baseStats, { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0, ...x.sp }, raw.natures[x.nature] ?? { plus: null, minus: null }).spe; };
  const rows = [...Object.entries(DINGDING).map(([k, v]) => ['DingDing ' + k, speed(v)]), ...Object.entries(CALVIN).map(([k, v]) => ['Calvin ' + k, speed(v)])].sort((a, b) => a[1] - b[1]);
  console.log(rows.map(([k, v]) => `${k} ${v}`).join('\n'));
}

if (mode === 'gen') { // the compact m(...) / c(...) lines of lib/mocks/9v8.mjs
  const name = (k) => (DINGDING[k] ? '' : 'C_') + k.replace(/([a-z])([A-Z])$/, '$1_$2').toUpperCase();
  const q = (v) => `'${v.replace(/'/g, "\\'")}'`;
  const used = new Set(CASES.flatMap(([a, d]) => [a, d]));
  for (const k of used) {
    const x = spec(k), m = raw.species[x.id]?.mega, s = x.sp;
    console.log(`const ${name(k)} = m(${[x.id, DINGDING[k] ? 'mock' : SET_KIND[k], m ? toID(raw.species[x.id].abilities[0]) : x.ability, m ? m.item : x.item, x.nature[0].toUpperCase() + x.nature.slice(1)].map(q).join(', ')}, ${[s.hp, s.atk, s.def, s.spa, s.spd, s.spe].join(', ')});`);
  }
  for (const [a, d, mv, field, verdict, why] of CASES) console.log(`    c(${name(a)}, ${name(d)}, ${q(mv)}, ${q(hit(spec(a), spec(d), mv, field))}, ${q(verdict)}, ${q(why)}${field.intimidate ? ', I' : ''}),`);
}
