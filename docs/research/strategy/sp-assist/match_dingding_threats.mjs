// Playoff R2 vs DingDing: full-learnset worst-case scan of his ten into our ten, plus speed tiers and utility-move access, in the app engine.
//   node docs/research/strategy/sp-assist/match_dingding_threats.mjs   (writes ../match-dingding-threats.json; the .md is hand-written from it)
import { readFileSync, writeFileSync } from 'node:fs';
const ROOT = new URL('../../../../', import.meta.url);
const { newCalc, mech } = await import(new URL('test/calc-helpers.mjs', ROOT));
const { computeStats, STAT_IDS } = await import(new URL('lib/calc/stats.mjs', ROOT));
const calc = newCalc();
const SP = (hp, atk, def, spa, spd, spe) => ({ hp, atk, def, spa, spd, spe });
const raw = JSON.parse(readFileSync(new URL('data/mechanics.json', ROOT), 'utf8'));
const learn = (id) => (raw.learnsets[id] ?? []).map((n) => raw.learnsetMoves[n]);

// ours: real sets from lib/guides/5v6.mjs / match-calvin; Stunfisk-G and Simipour have no saved set: standard bulky / fast spreads
const OURS = {
  zard: { label: 'Mega Charizard Y', id: 'charizardmegay', nature: 'modest', sp: SP(32, 0, 0, 32, 2, 0), item: 'charizarditey', primary: 'Sun' },
  sinis: { label: 'Sinistcha', id: 'sinistcha', ability: 'hospitality', item: 'occaberry', nature: 'bold', sp: SP(32, 0, 14, 0, 20, 0) },
  arc: { label: 'Archaludon', id: 'archaludon', ability: 'stamina', item: 'leftovers', nature: 'modest', sp: SP(2, 0, 0, 32, 0, 32) },
  kanga: { label: 'Mega Kangaskhan', id: 'kangaskhanmega', item: 'kangaskhanite', nature: 'brave', sp: SP(32, 32, 0, 0, 2, 0) },
  toad: { label: 'Politoed', id: 'politoed', ability: 'drizzle', item: 'sitrusberry', nature: 'modest', sp: SP(32, 0, 2, 32, 0, 0), primary: 'Rain' },
  morp: { label: 'Morpeko', id: 'morpeko', ability: 'hungerswitch', item: 'focussash', nature: 'jolly', sp: SP(2, 32, 0, 0, 0, 32) },
  conk: { label: 'Conkeldurr', id: 'conkeldurr', ability: 'guts', item: 'lifeorb', nature: 'brave', sp: SP(32, 32, 0, 0, 2, 0) },
  rotom: { label: 'Rotom-Fan', id: 'rotomfan', ability: 'levitate', item: 'sitrusberry', nature: 'modest', sp: SP(32, 0, 0, 32, 2, 0) },
  stun: { label: 'Stunfisk-Galar', id: 'stunfiskgalar', ability: 'mimicry', item: 'leftovers', nature: 'bold', sp: SP(32, 0, 32, 0, 2, 0), std: true },
  simi: { label: 'Simipour', id: 'simipour', ability: 'torrent', item: 'sitrusberry', nature: 'modest', sp: SP(2, 0, 0, 32, 0, 32), std: true },
};
const megaOf = (id) => raw.species[id].mega;
const sideOf = (x, mega) => {
  const m = megaOf(x.id);
  if (m) return { set: { species: m.from, item: m.item, ability: String(raw.species[m.from].abilities[0]).toLowerCase().replace(/[^a-z]/g, ''), nature: x.nature, moves: ['protect'], sp: x.sp }, state: { mega: true } };
  return { set: { species: x.id, item: x.item ?? '', ability: x.ability, nature: x.nature, moves: ['protect'], sp: x.sp }, state: {} };
};

// his ten. [base id, mega id or null]
const HIS = [['whimsicott', null], ['glimmora', 'glimmoramega'], ['vanilluxe', null], ['audino', 'audinomega'], ['malamar', 'malamarmega'], ['zoroarkhisui', null], ['basculegion', null], ['kingambit', null], ['samurott', null], ['avalugg', null]];
const TYPE_ITEM = { Normal: 'silkscarf', Fire: 'charcoal', Water: 'mysticwater', Grass: 'miracleseed', Electric: 'magnet', Ice: 'nevermeltice', Fighting: 'blackbelt', Poison: 'poisonbarb', Ground: 'softsand', Flying: 'sharpbeak', Psychic: 'twistedspoon', Bug: 'silverpowder', Rock: 'hardstone', Ghost: 'spelltag', Dragon: 'dragonfang', Steel: 'metalcoat', Fairy: 'fairyfeather', Dark: 'blackglasses' };
const toID = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const CTX = ['', 'Rain', 'Sun', 'Snow'];

const rows = [];
let runs = 0;
function run(a, d, move, ctx, extraA = {}) {
  runs++;
  const r = calc.run({ attacker: { set: { ...a.set, moves: [move] }, state: { ...a.state, ...extraA } }, defender: { set: d.set, state: d.state }, move: { id: move }, field: { weather: ctx } });
  if (r.class !== 'exact') return null;
  const one = r.ko.one;
  return { min: r.range.min, max: r.range.max, hp: r.maxHP, lo: Math.round(1000 * r.range.min / r.maxHP) / 10, hi: Math.round(1000 * r.range.max / r.maxHP) / 10, ohko: one.num === one.den ? 'always' : one.num !== '0' ? `${(100 * Number(one.num) / Number(one.den)).toFixed(1)}%` : 'no' };
}

const best = new Map(); // key attackerForm|target|ctx -> list of rows
for (const [baseId, megaId] of HIS) {
  const forms = [{ form: baseId, mega: false }, ...(megaId ? [{ form: megaId, mega: true }] : [])];
  for (const { form, mega } of forms) {
    const sp = raw.species[mega ? megaId : baseId];
    const moveIds = learn(baseId).filter((m) => raw.moves[m] && raw.moves[m].category !== 'Status');
    const abilities = mega ? [null] : sp.abilities.map(toID);
    for (const ability of abilities) for (const mv of moveIds) {
      const M = raw.moves[mv];
      const phys = M.category === 'Physical';
      const nature = phys ? 'adamant' : 'modest';
      const items = mega ? [null] : ['lifeorb', '', TYPE_ITEM[M.type]].filter((x, i, arr) => x !== undefined && arr.indexOf(x) === i);
      for (const item of items) {
        const sp66 = phys ? SP(2, 32, 0, 0, 0, 32) : SP(2, 0, 0, 32, 0, 32);
        const A = mega
          ? { set: { species: baseId, item: raw.species[megaId].mega.item, ability: toID(raw.species[baseId].abilities[0]), nature, moves: ['protect'], sp: sp66 }, state: { mega: true } }
          : { set: { species: baseId, item, ability, nature, moves: ['protect'], sp: sp66 }, state: {} };
        const variants = baseId === 'kingambit' ? [[{ faintedAllies: 0 }, ''], [{ faintedAllies: 2 }, ' (2 allies fainted)']] : mv === 'lastrespects' ? [[{ faintedAllies: 0 }, ''], [{ faintedAllies: 2 }, ' (2 allies fainted)']] : [[{}, '']];
        for (const [extra, tag] of variants) for (const [tk, T] of Object.entries(OURS)) {
          const D = sideOf(T);
          for (const ctx of CTX) {
            const r = run(A, D, mv, ctx, extra);
            if (!r) continue;
            const row = { attacker: form, ability: mega ? toID(raw.species[megaId].abilities[0]) : ability, item: A.set.item || 'none', move: M.name + tag, moveId: mv, type: M.type, cat: M.category, spread: ['allAdjacentFoes', 'allAdjacent'].includes(M.target), priority: M.priority, target: tk, ctx, ...r };
            const key = `${form}|${tk}|${ctx}`;
            const cur = best.get(key) ?? [];
            cur.push(row);
            // keep only the best row per (move) and the best 4 moves
            best.set(key, cur);
          }
        }
      }
    }
  }
}
// reduce: best row per move name, top 4 by max, plus every always-OHKO move
const out = [];
for (const [key, list] of best) {
  const byMove = new Map();
  for (const r of list) { const c = byMove.get(r.move); if (!c || r.max > c.max || (r.max === c.max && r.min > c.min)) byMove.set(r.move, r); }
  const sorted = [...byMove.values()].sort((a, b) => b.max - a.max || b.min - a.min);
  out.push(...sorted.slice(0, 4));
}
console.log('runs', runs, 'rows', out.length);

// speed tiers
const tiers = [];
const natMod = (s) => ({ plus: s });
const spd = (baseSpe, sp, sign) => computeStats({ hp: 1, atk: 1, def: 1, spa: 1, spd: 1, spe: baseSpe }, { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: sp }, sign === '+' ? { plus: 'spe', minus: 'atk' } : sign === '-' ? { plus: 'atk', minus: 'spe' } : { plus: null, minus: null }).spe;
const add = (side, label, id, note, fixed) => {
  const b = raw.species[id].baseStats.spe;
  tiers.push({ side, label, id, base: b, min: spd(b, 0, '-'), neutral0: spd(b, 0, ''), max: spd(b, 32, '+'), maxNeutral: spd(b, 32, ''), scarf: Math.floor(spd(b, 32, '+') * 1.5), tailwind: spd(b, 32, '+') * 2, tailwindUninvested: spd(b, 0, '') * 2, set: fixed ?? null, note });
};
for (const [baseId, megaId] of HIS) {
  add('his', raw.species[baseId].name, baseId, '');
  if (megaId) add('his', `${raw.species[megaId].name}`, megaId, 'Mega');
}
for (const [k, T] of Object.entries(OURS)) {
  const st = computeStats(raw.species[T.id].baseStats, T.sp, raw.natures[T.nature] ?? { plus: null, minus: null });
  add('ours', T.label, T.id, T.std ? 'no saved set; standard spread' : '', st.spe);
}

// utility access
const UTIL = ['tailwind', 'taunt', 'encore', 'faketears', 'beatup', 'psychup', 'minimize', 'wideguard', 'quickguard', 'trickroom', 'fakeout', 'followme', 'ragepowder', 'helpinghand', 'suckerpunch', 'aquajet', 'kowtowcleave', 'partingshot', 'willowisp', 'thunderwave', 'spore', 'icywind', 'electroweb', 'snarl', 'knockoff', 'swordsdance', 'nastyplot', 'calmmind', 'bulkup', 'dragondance', 'quiverdance', 'protect', 'detect', 'auroraveil', 'snowscape', 'hail', 'stealthrock', 'toxicspikes', 'spikes', 'stickyweb', 'toxic', 'yawn', 'reflect', 'lightscreen', 'safeguard', 'healpulse', 'wish', 'trick', 'switcheroo', 'imprison', 'disable', 'torment', 'foulplay', 'nightslash', 'finalgambit', 'memento', 'destinybond', 'perishsong', 'haze', 'roar', 'whirlwind', 'dragontail', 'circlethrow', 'uturn', 'voltswitch', 'flipturn', 'teleport', 'transform', 'substitute', 'mirrorcoat', 'counter', 'endure', 'screech', 'gravity', 'skillswap', 'poltergeist', 'bodypress', 'rapidspin', 'defog', 'taunt', 'ironhead', 'icebeam', 'blizzard', 'freezedry', 'sheercold', 'glaiverush'];
const util = {};
for (const [baseId] of HIS) { const L = new Set(learn(baseId)); util[baseId] = [...new Set(UTIL)].filter((m) => L.has(m)); }
const priority = {};
for (const [baseId] of HIS) priority[baseId] = learn(baseId).filter((m) => raw.moves[m]?.priority > 0 && raw.moves[m].category !== 'Status').map((m) => raw.moves[m].name);
const abil = Object.fromEntries(HIS.flatMap(([b, m]) => [[b, raw.species[b].abilities], ...(m ? [[m, raw.species[m].abilities]] : [])]));
writeFileSync(new URL('docs/research/strategy/match-dingding-threats.json', ROOT), `${JSON.stringify({ generated: new Date().toISOString().slice(0, 10), ours: OURS, rows: out, speed: tiers, utility: util, priorityAttacks: priority, abilities: abil }, null, 0)}\n`);
console.log('wrote json');
