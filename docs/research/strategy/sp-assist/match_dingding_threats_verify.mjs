// Independent hand check of the ten headline numbers in ../match-dingding-threats.md: the textbook damage formula (level 50,
// random 85..100, STAB, type chart, Life Orb 5324/4096, no weather, single target) with stats from lib/calc/stats.mjs,
// compared with the usable-scan JSON (app engine). Exits 1 on a mismatch over 0.2%.
//   node docs/research/strategy/sp-assist/match_dingding_threats_verify.mjs
import { readFileSync } from 'node:fs';
const ROOT = new URL('../../../../', import.meta.url);
const raw = JSON.parse(readFileSync(new URL('data/mechanics.json', ROOT), 'utf8'));
const usable = JSON.parse(readFileSync(new URL('docs/research/strategy/match-dingding-threats-usable.json', ROOT), 'utf8'));
const { computeStats } = await import(new URL('lib/calc/stats.mjs', ROOT));
const SPA = { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 }, SPP = { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 };
const pokeRound = (x) => (x % 1 > 0.5 ? Math.ceil(x) : Math.floor(x));
const CHART = { // attacker type -> defender type -> multiplier (only what is needed)
  Rock: { Fire: 2, Flying: 2, Steel: 0.5, Fighting: 0.5, Ground: 0.5 }, Water: { Fire: 2, Ground: 2, Rock: 2, Grass: 0.5, Water: 0.5, Dragon: 0.5 },
  Fairy: { Fighting: 2, Dragon: 2, Dark: 2, Fire: 0.5, Poison: 0.5, Steel: 0.5 }, Ghost: { Ghost: 2, Psychic: 2, Normal: 0 }, Fighting: { Normal: 2, Ice: 2, Rock: 2, Dark: 2, Steel: 2, Ghost: 0 },
  Ground: { Fire: 2, Electric: 2, Poison: 2, Rock: 2, Steel: 2, Flying: 0, Grass: 0.5 }, Dark: { Ghost: 2, Psychic: 2, Fighting: 0.5, Dark: 0.5, Fairy: 0.5 }, Ice: { Grass: 2, Ground: 2, Flying: 2, Dragon: 2, Fire: 0.5, Water: 0.5, Ice: 0.5, Steel: 0.5 },
};
const eff = (mt, types, freezeDry) => types.reduce((m, t) => m * (freezeDry && t === 'Water' ? 2 : (CHART[mt]?.[t] ?? 1)), 1);
function hand(atkId, atkNature, ability, moveId, defId, defNature, defSP, { lifeorb = true } = {}) {
  const M = raw.moves[moveId], A = raw.species[atkId], D = raw.species[defId];
  const phys = M.category === 'Physical';
  const as = computeStats(A.baseStats, phys ? SPP : SPA, raw.natures[atkNature]);
  const ds = computeStats(D.baseStats, defSP, raw.natures[defNature]);
  const a = phys ? as.atk : as.spa, d = phys ? ds.def : ds.spd;
  const base = Math.floor(Math.floor((Math.floor((2 * 50) / 5) + 2) * M.basePower * a / d) / 50) + 2;
  const stab = A.types.includes(M.type) ? (ability === 'adaptability' ? 2 : 1.5) : 1;
  const e = eff(M.type, D.types, moveId === 'freezedry');
  const rolls = [];
  for (let r = 85; r <= 100; r++) {
    let x = Math.floor(base * r / 100);
    if (stab !== 1) x = pokeRound(x * (stab * 4096) / 4096);
    x = Math.floor(x * e);
    if (lifeorb) x = pokeRound(x * 5324 / 4096);
    rolls.push(x);
  }
  const hp = ds.hp;
  return [Math.round(1000 * rolls[0] / hp) / 10, Math.round(1000 * rolls[15] / hp) / 10];
}
const S = (hp, atk, def, spa, spd, spe) => ({ hp, atk, def, spa, spd, spe });
const cases = [
  ['kingambit', 'adamant', 'defiant', 'stoneedge', 'charizardmegay', 'modest', S(32, 0, 0, 32, 2, 0), 'zard'],
  ['basculegion', 'adamant', 'adaptability', 'headsmash', 'charizardmegay', 'modest', S(32, 0, 0, 32, 2, 0), 'zard'],
  ['samurott', 'adamant', 'shellarmor', 'aquatail', 'charizardmegay', 'modest', S(32, 0, 0, 32, 2, 0), 'zard'],
  ['avalugg', 'adamant', 'icebody', 'stoneedge', 'charizardmegay', 'modest', S(32, 0, 0, 32, 2, 0), 'zard'],
  ['whimsicott', 'modest', 'chlorophyll', 'moonblast', 'conkeldurr', 'brave', S(32, 32, 0, 0, 2, 0), 'conk'],
  ['zoroarkhisui', 'modest', 'illusion', 'shadowball', 'sinistcha', 'bold', S(32, 0, 14, 0, 20, 0), 'sinis'],
  ['zoroarkhisui', 'modest', 'illusion', 'focusblast', 'archaludon', 'modest', S(2, 0, 0, 32, 0, 32), 'arc'],
  ['glimmora', 'modest', 'corrosion', 'earthpower', 'archaludon', 'modest', S(2, 0, 0, 32, 0, 32), 'arc'],
  ['kingambit', 'adamant', 'defiant', 'suckerpunch', 'sinistcha', 'bold', S(32, 0, 14, 0, 20, 0), 'sinis'],
  ['vanilluxe', 'modest', 'icebody', 'freezedry', 'simipour', 'modest', S(2, 0, 0, 32, 0, 32), 'simi'],
];
let bad = 0;
for (const [a, an, ab, mv, d, dn, dsp, tk] of cases) {
  const [lo, hi] = hand(a, an, ab, mv, d, dn, dsp);
  const key = a;
  const cell = usable.cells[key][tk];
  const row = [cell.best, cell.bestNoW, cell.late, cell.prio, cell.bestSingle].find((c) => c && c.moveId === mv && c.ctx === '' && !c.fainted && c.ability === ab && c.item === 'lifeorb');
  const eng = row ? [row.lo, row.hi] : null;
  const ok = eng && Math.abs(eng[0] - lo) <= 0.2 && Math.abs(eng[1] - hi) <= 0.2;
  if (!ok) bad++;
  console.log(`${ok ? 'OK ' : 'BAD'} ${a} ${mv} -> ${tk}: hand ${lo}-${hi}%  engine ${eng ? eng.join('-') : 'n/a'}%`);
}
process.exit(bad ? 1 : 0);
