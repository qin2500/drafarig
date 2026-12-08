// (Test fixture: copy of the Reg M-D oracle harness.)
// calc.mjs - exact Reg M-D (Pokemon Champions, gen9championsvgc2026regmd) damage calculator on the vendored Showdown sim.
//
// README
//   Damage comes from the sim's own battle.actions.getDamage(), run inside a real Battle built in the M-D format
//   (mod "champions": SP stat formula stat+SP+20 / HP+SP+75, level 50, Champions ability/move overrides). Before getDamage
//   we run the same ModifyType / ModifyMove events useMove runs (so Pixilate, Scrappy, Weather Ball, Sheer Force, ...
//   apply), set move.spreadHit like the sim does for 2-target hits, and force the 16 damage rolls by replacing
//   battle.randomizer (85..100). A fresh Battle is built per roll so consumables (resist berries, Gems) fire every roll.
//   Nothing is reimplemented: weather, terrain, screens, Helping Hand, Friend Guard, abilities and items are the sim's.
//
//   API   import { calc } from './calc.mjs';  calc({ attacker, defender, move, field }) -> result
//     attacker/defender: { species, item, ability, nature, evs:{hp,atk,def,spa,spd,spe} (= Stat Points), mega:bool,
//        boosts:{atk,def,spa,spd,spe}, status:'brn'|'psn'|'tox'|'par'|'slp'|'frz', hpPercent:1..100 (current HP, defender),
//        itemConsumed:bool }
//        species may be a Mega name ('Gengar-Mega'): the base species + its stone are used and mega is implied.
//        mega:true with base species + stone Mega Evolves it (real formeChange). Without mega:true the stone is just held.
//     move: 'Shadow Ball'  or { name, crit, spread, hp (for HP-based moves is automatic) }
//     field: { weather:'sun|rain|sand|snow|', terrain:'grassy|electric|psychic|misty|', spread:bool (default: true for
//        two-target moves, i.e. allAdjacentFoes/allAdjacent), reflect, lightScreen, auroraVeil (on defender side),
//        helpingHand, friendGuard (defender ally), crit }
//   Result: { min, max, rolls[16], defenderHP (max HP), curHP, pctMin, pctMax (floor to 0.1 like the app),
//             koChance (% of the 16 rolls >= current HP), twoHKOChance (% of 256 roll pairs), twoHKO (note), moveType, typeMod }
//   Caveats: per hit only (multihit moves: multiply); Intimidate etc. on switch-in are NOT applied (pass boosts);
//            weather/terrain set by abilities at switch-in is cleared, only field.* is used; no ally-specific
//            abilities except Friend Guard/Helping Hand; Tera not in the format.
//   CLI   node calc.mjs '<json case or array>'     |     node calc.mjs cases.json     (case = {attacker,defender,move,field,label})
import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire(import.meta.url);
const PS = process.env.PS_DIR || new URL('../../../vendor/pokemon-showdown', import.meta.url).pathname;
const { Battle } = require(PS + '/dist/sim/battle.js');
const { Dex, toID } = require(PS + '/dist/sim/dex.js');
const FORMAT = 'gen9championsvgc2026regmd';
const dex = Dex.forFormat(FORMAT);

const WEATHER = { sun: 'sunnyday', rain: 'raindance', sand: 'sandstorm', snow: 'snowscape', hail: 'snowscape' };
const TERRAIN = { grassy: 'grassyterrain', electric: 'electricterrain', psychic: 'psychicterrain', misty: 'mistyterrain' };
const ZERO = { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 };

function normSet(s) {
  let species = dex.species.get(s.species);
  if (!species.exists) throw new Error('unknown species ' + s.species);
  let item = s.item ?? '';
  let mega = !!s.mega;
  if (species.isMega) {
    // Mega name given: use base species + its stone
    const stone = dex.items.all().find((i) => i.megaStone && Object.values(i.megaStone).includes(species.name) && Object.keys(i.megaStone).some((k) => k === species.baseSpecies || dex.species.get(k).baseSpecies === species.baseSpecies));
    if (!item && stone) item = stone.name;
    const base = Object.entries(stone?.megaStone ?? {}).find(([, v]) => v === species.name)?.[0] ?? species.baseSpecies;
    species = dex.species.get(base);
    mega = true;
  }
  return {
    name: species.name, species: species.name, item, ability: s.ability || species.abilities[0], moves: ['tackle'],
    nature: s.nature ?? 'Serious', evs: { ...ZERO, ...(s.evs ?? s.sp ?? {}) }, ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
    level: 50, gender: s.gender ?? 'M', _mega: mega,
  };
}
const filler = (ability) => ({ name: 'Slowking', species: 'Slowking', item: '', ability, moves: ['tackle'], nature: 'Serious', evs: { ...ZERO }, ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 }, level: 50, gender: 'M' });

function build(a, d, f) {
  const strip = ({ _mega, ...r }) => r;
  const b = new Battle({
    formatid: FORMAT, seed: [1, 2, 3, 4],
    p1: { name: 'att', team: [strip(a), filler('Own Tempo'), filler('Own Tempo'), filler('Own Tempo')] },
    p2: { name: 'def', team: [strip(d), filler(f.friendGuard ? 'Friend Guard' : 'Own Tempo'), filler('Own Tempo'), filler('Own Tempo')] },
  });
  b.makeChoices('team 1234', 'team 1234');
  return b;
}

function setupRoll(A, D, field, sa, sd, moveSpec, roll, hit = 1) {
  const b = build(A, D, field);
  const att = b.sides[0].active[0], def = b.sides[1].active[0];
  const attAlly = b.sides[0].active[1], defAlly = b.sides[1].active[1];
  // clear whatever switch-in abilities set
  b.field.clearWeather(); b.field.clearTerrain?.();
  for (const p of [att, def]) {
    if (p === att ? A._mega : D._mega) {
      p.canMegaEvo = b.actions.canMegaEvo(p);
      if (!p.canMegaEvo) throw new Error(`${p.name}: no Mega form with held item "${p.item}"`);
      b.actions.runMegaEvo(p);
    }
  }
  b.field.clearWeather();
  for (const k of Object.keys(b.field.pseudoWeather)) delete b.field.pseudoWeather[k];
  for (const p of [att, def]) for (const k of Object.keys(p.boosts)) p.boosts[k] = 0;
  const applyState = (p, s) => {
    for (const [k, v] of Object.entries(s.boosts ?? {})) p.boosts[k] = v;
    if (s.status) { p.status = toID(s.status); p.statusState = { id: p.status, target: p }; }
    if (s.itemConsumed) { p.item = ''; p.itemState = { id: '', target: p }; }
    if (s.hpPercent) p.hp = Math.max(1, Math.floor((p.maxhp * s.hpPercent) / 100));
  };
  applyState(att, sa); applyState(def, sd);
  if (field.weather) b.field.setWeather(WEATHER[String(field.weather).toLowerCase()] ?? field.weather, attAlly);
  if (field.terrain) b.field.setTerrain(TERRAIN[String(field.terrain).toLowerCase()] ?? field.terrain, attAlly);
  if (field.reflect) def.side.addSideCondition('reflect', defAlly);
  if (field.lightScreen) def.side.addSideCondition('lightscreen', defAlly);
  if (field.auroraVeil) def.side.addSideCondition('auroraveil', defAlly);
  if (field.helpingHand) att.addVolatile('helpinghand', attAlly);

  const move = b.dex.getActiveMove(moveSpec.name);
  if (!move.exists) throw new Error('unknown move ' + moveSpec.name);
  move.hit = hit;
  b.setActiveMove(move, att, def);
  b.singleEvent('ModifyType', move, null, att, def, move, move);
  b.singleEvent('ModifyMove', move, null, att, def, move, move);
  b.runEvent('ModifyType', att, def, move, move);
  b.runEvent('ModifyMove', att, def, move, move);
  const twoTarget = ['allAdjacentFoes', 'allAdjacent'].includes(move.target);
  const spread = moveSpec.spread ?? field.spread ?? twoTarget;
  if (spread) move.spreadHit = true;
  move.willCrit = !!(moveSpec.crit ?? field.crit);
  if (att.item === 'normalgem' && move.type === 'Normal' && move.category !== 'Status' && att.useItem()) att.addVolatile('gem');
  b.randomizer = (dmg) => b.trunc(b.trunc(dmg * roll) / 100);
  return { b, att, def, move };
}

function oneHit(A, D, attacker, defender, mv, field, hit) {
  const rolls = [];
  let maxHP, curHP, moveType, typeMod, multihit;
  for (let roll = 85; roll <= 100; roll++) {
    const { b, att, def, move: m } = setupRoll(A, D, field, attacker, defender, mv, roll, hit);
    maxHP = def.maxhp; curHP = def.hp; multihit = m.multihit;
    const dmg = b.actions.getDamage(att, def, m, true);
    moveType = m.type; typeMod = def.getMoveHitData(m).typeMod;
    rolls.push(typeof dmg === 'number' ? dmg : 0);
  }
  rolls.sort((x, y) => x - y);
  return { rolls, maxHP, curHP, moveType, typeMod, multihit };
}

// Multihit moves (Triple Axel, Bullet Seed, Rock Blast, Population Bomb...): min/max/pctMin/pctMax/koChance are the TOTAL
// over move.hits hits (default: the fixed count; 5 for 2-5 hit moves; 10 for Population Bomb). Extras: hitDetail[i]
// = per-hit {min,max,rolls} (move.hit = i+1, so Triple Axel is 20/40/60 BP), perHit {min,max}, totals{n} for every count,
// total. KO chance is an exact convolution of the 16 rolls per hit. Defender HP is not reduced between hits
// (berries/Sash/Sturdy are evaluated per hit, not tracked across hits). Parental Bond is not modelled.
export function calc({ attacker, defender, move, field = {} }) {
  const A = normSet(attacker), D = normSet(defender);
  const mv = typeof move === 'string' ? { name: move } : { ...move, name: move.name ?? move.id };
  const first = oneHit(A, D, attacker, defender, mv, field, 1);
  const { rolls, maxHP, curHP, moveType, typeMod, multihit } = first;
  const min = rolls[0], max = rolls[15];
  const pct = (x) => Math.floor((1000 * x) / maxHP) / 10;
  const koChance = (100 * rolls.filter((r) => r >= curHP).length) / 16;
  let two = 0;
  for (const x of rolls) for (const y of rolls) if (x + y >= curHP) two++;
  const twoHKOChance = (100 * two) / 256;
  const twoHKO = koChance === 100 ? 'OHKO guaranteed' : koChance > 0 ? `${koChance}% OHKO` : twoHKOChance === 100 ? 'guaranteed 2HKO' : twoHKOChance > 0 ? `${twoHKOChance.toFixed(1)}% 2HKO` : 'no 2HKO';
  const res = { min, max, rolls, defenderHP: maxHP, curHP, pctMin: pct(min), pctMax: pct(max), koChance, twoHKOChance, twoHKO, moveType, typeMod };
  if (multihit) {
    const range = Array.isArray(multihit) ? multihit : [multihit, multihit];
    const mdef = Array.isArray(multihit) ? (toID(mv.name) === 'populationbomb' ? 10 : 5) : multihit;
    const nMax = range[1];
    const per = [first];
    for (let h = 2; h <= nMax; h++) per.push(oneHit(A, D, attacker, defender, mv, field, h));
    res.hitDetail = per.map((p) => ({ min: p.rolls[0], max: p.rolls[15], rolls: p.rolls }));
    const totals = {};
    let dist = new Map([[0, 1]]);
    for (let h = 1; h <= nMax; h++) {
      const nd = new Map();
      for (const [s0, c] of dist) for (const r of per[h - 1].rolls) nd.set(s0 + r, (nd.get(s0 + r) ?? 0) + c);
      dist = nd;
      if (h >= range[0]) {
        const tot = [...dist.values()].reduce((x, y) => x + y, 0);
        const lo = per.slice(0, h).reduce((x, p) => x + p.rolls[0], 0), hi = per.slice(0, h).reduce((x, p) => x + p.rolls[15], 0);
        const ko = [...dist].filter(([k]) => k >= curHP).reduce((x, [, c]) => x + c, 0);
        totals[h] = { hits: h, min: lo, max: hi, pctMin: pct(lo), pctMax: pct(hi), koChance: Math.round((1000 * ko) / tot) / 10 };
      }
    }
    const want = Math.min(Math.max(mv.hits ?? mdef, range[0]), nMax);
    res.totals = totals;
    res.total = totals[want];
    res.perHit = { min, max };
    res.min = res.total.min; res.max = res.total.max; res.pctMin = res.total.pctMin; res.pctMax = res.total.pctMax; res.koChance = res.total.koChance;
    res.twoHKO = `${want} hits: ` + (res.koChance === 100 ? 'OHKO guaranteed' : res.koChance > 0 ? `${res.koChance}% OHKO` : 'no OHKO');
  }
  return res;
}

function fmt(c) {
  const a = c.attacker, d = c.defender;
  const desc = (s) => `${s.species}${s.mega && !/mega/i.test(s.species) ? ' (Mega)' : ''} ${s.item ? '@' + s.item : ''}`.trim();
  let r;
  try { r = calc(c); } catch (e) { return `${c.label ?? ''} ERROR ${e.message}`; }
  const mn = typeof c.move === 'string' ? c.move : c.move.name;
  return `${(c.label ? c.label + ': ' : '')}${desc(a)} ${mn} vs ${desc(d)}: ${r.min}-${r.max} of ${r.defenderHP} = ${r.pctMin}-${r.pctMax}%  [${r.twoHKO}]`;
}

if (process.argv[1] && process.argv[1].endsWith('calc.mjs') && process.argv[2]) {
  const arg = process.argv[2];
  const txt = existsSync(arg) ? readFileSync(arg, 'utf8') : arg;
  const j = JSON.parse(txt);
  for (const c of Array.isArray(j) ? j : [j]) console.log(fmt(c));
}
export { fmt };
