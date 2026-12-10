// Playoff R2 vs DingDing: the "usable worst hit" pass on top of match_dingding_threats.mjs, in the app engine.
// The raw scan ranks by max damage, so it is topped by charge / recharge / delayed moves (Hyper Beam, Giga Impact, Meteor Beam,
// Solar Beam, Future Sight, Focus Punch, ...) and has no Stunfisk-Galar rows (Mimicry is refused by the engine). This script drops
// those moves, adds Stunfisk-Galar (inert Pressure stand-in, as in match_dingding_offense.mjs) and non-Mega Scrappy Kangaskhan,
// and writes ../match-dingding-threats-usable.json (read by the hand-written ../match-dingding-threats.md; prints the tables).
//   node docs/research/strategy/sp-assist/match_dingding_threats_report.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const ROOT = new URL('../../../../', import.meta.url);
const { newCalc } = await import(new URL('test/calc-helpers.mjs', ROOT));
const { loadMechanics } = await import(new URL('lib/calc/mech.mjs', ROOT));
const { createCalc } = await import(new URL('lib/calc/wrapper.mjs', ROOT));
const engine = await import(new URL('public/vendor/smogon-calc-0.12.0.mjs', ROOT));
const raw = JSON.parse(readFileSync(new URL('data/mechanics.json', ROOT), 'utf8'));
const rawStun = JSON.parse(readFileSync(new URL('data/mechanics.json', ROOT), 'utf8'));
rawStun.species.stunfiskgalar.abilities = ['Pressure']; // inert stand-in (NOT Levitate: that would wrongly make Stunfisk-Galar immune to Ground)
const calcMain = newCalc();
const calcStun = createCalc(engine, loadMechanics(rawStun));
const threats = JSON.parse(readFileSync(new URL('docs/research/strategy/match-dingding-threats.json', ROOT), 'utf8'));
const OURS = threats.ours;
OURS.kangab = { label: 'Kangaskhan (Scrappy, no Mega)', id: 'kangaskhan', ability: 'scrappy', item: '', nature: 'brave', sp: OURS.kanga.sp, noMega: true };
const SP = (hp, atk, def, spa, spd, spe) => ({ hp, atk, def, spa, spd, spe });
const toID = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const learn = (id) => (raw.learnsets[id] ?? []).map((n) => raw.learnsetMoves[n]);
const megaOf = (id) => raw.species[id]?.mega;
const sideOf = (x) => {
  const m = megaOf(x.id);
  if (m && !x.noMega) return { set: { species: m.from, item: m.item, ability: toID(raw.species[m.from].abilities[0]), nature: x.nature, moves: ['protect'], sp: x.sp }, state: { mega: true } };
  return { set: { species: x.id, item: x.item ?? '', ability: x.id === 'stunfiskgalar' ? 'pressure' : x.ability, nature: x.nature, moves: ['protect'], sp: x.sp }, state: {} };
};
// charge, recharge, delayed, semi-invulnerable, self-KO, and Power-Herb-only moves: not a clean "worst hit"
const NOT_USABLE = new Set(['hyperbeam', 'gigaimpact', 'hydrocannon', 'blastburn', 'frenzyplant', 'roaroftime', 'prismaticlaser', 'eternabeam', 'meteorbeam', 'solarbeam', 'solarblade', 'futuresight', 'focuspunch', 'dig', 'fly', 'bounce', 'dive', 'phantomforce', 'shadowforce', 'skullbash', 'skyattack', 'razorwind', 'electroshot', 'explosion', 'selfdestruct', 'mistyexplosion', 'finalgambit', 'steelbeam', 'mindblown', 'lastresort', 'beakblast', 'dreameater', 'doomdesire', 'geargrind']);
const TYPE_ITEM = { Normal: 'silkscarf', Fire: 'charcoal', Water: 'mysticwater', Grass: 'miracleseed', Electric: 'magnet', Ice: 'nevermeltice', Fighting: 'blackbelt', Poison: 'poisonbarb', Ground: 'softsand', Flying: 'sharpbeak', Psychic: 'twistedspoon', Bug: 'silverpowder', Rock: 'hardstone', Ghost: 'spelltag', Dragon: 'dragonfang', Steel: 'metalcoat', Fairy: 'fairyfeather', Dark: 'blackglasses' };
const HIS = [['whimsicott', null], ['glimmora', 'glimmoramega'], ['vanilluxe', null], ['audino', 'audinomega'], ['malamar', 'malamarmega'], ['zoroarkhisui', null], ['basculegion', null], ['kingambit', null], ['samurott', null], ['avalugg', null]];
const CTX = ['', 'Rain', 'Sun', 'Snow'];

function run(a, d, move, ctx, extraA = {}, partner = true, stun = false) {
  const r = (stun ? calcStun : calcMain).run({ attacker: { set: { ...a.set, moves: [move] }, state: { ...a.state, ...extraA } }, defender: { set: d.set, state: d.state }, move: { id: move }, field: { weather: ctx, defenderSide: { partnerPresent: partner } } });
  if (r.class !== 'exact') return null;
  const one = r.ko.one;
  return { lo: Math.round(1000 * r.range.min / r.maxHP) / 10, hi: Math.round(1000 * r.range.max / r.maxHP) / 10, ohko: one.num === one.den ? 'always' : one.num !== '0' ? `${(100 * Number(one.num) / Number(one.den)).toFixed(1)}%` : 'no', ohkoP: one.num === one.den ? 1 : Number(one.num) / Number(one.den) };
}
// his ability sets by form (Mega keeps its own)
const out = {};
let runs = 0;
for (const [baseId, megaId] of HIS) for (const mega of [false, ...(megaId ? [true] : [])]) {
  const form = mega ? megaId : baseId;
  const moveIds = learn(baseId).filter((m) => raw.moves[m] && raw.moves[m].category !== 'Status' && !NOT_USABLE.has(m));
  const abilities = mega ? [null] : raw.species[baseId].abilities.map(toID);
  const cells = {};
  for (const [tk, T] of Object.entries(OURS)) {
    const D = sideOf(T), stun = tk === 'stun';
    const cand = [];
    for (const ability of abilities) for (const mv of moveIds) {
      const M = raw.moves[mv];
      const phys = M.category === 'Physical';
      const sp66 = phys ? SP(2, 32, 0, 0, 0, 32) : SP(2, 0, 0, 32, 0, 32);
      const nature = phys ? 'adamant' : 'modest';
      const items = mega ? [null] : [...new Set(['lifeorb', '', TYPE_ITEM[M.type]])];
      for (const item of items) {
        const A = mega
          ? { set: { species: baseId, item: raw.species[megaId].mega.item, ability: toID(raw.species[baseId].abilities[0]), nature, moves: ['protect'], sp: sp66 }, state: { mega: true } }
          : { set: { species: baseId, item, ability, nature, moves: ['protect'], sp: sp66 }, state: {} };
        const late = baseId === 'kingambit' || mv === 'lastrespects';
        for (const fa of late ? [0, 2] : [0]) for (const ctx of CTX) {
          if ((tk === 'zard' && ctx === 'Rain') || (tk === 'toad' && ctx === 'Sun')) continue; // Drought / Drizzle: that weather is not up while that mon is the setter
          runs++;
          const r = run(A, D, mv, ctx, fa ? { faintedAllies: fa } : {}, true, stun);
          if (!r) continue;
          cand.push({ move: M.name, moveId: mv, type: M.type, spread: ['allAdjacentFoes', 'allAdjacent'].includes(M.target), prio: M.priority, acc: M.accuracy, ability: mega ? toID(raw.species[megaId].abilities[0]) : ability, item: A.set.item || 'none', ctx, fainted: fa, ...r });
        }
      }
    }
    const pick = (list) => list.sort((x, y) => y.hi - x.hi || y.lo - x.lo)[0] ?? null;
    const base0 = cand.filter((c) => !c.fainted);
    const noW = base0.filter((c) => c.ctx === '');
    const best = pick([...base0]);
    const bestNoW = pick([...noW]);
    const late = pick(cand.filter((c) => c.fainted));
    const prio = pick(cand.filter((c) => c.prio > 0 && !c.fainted));
    // lone-target figure for a spread best
    let lone = null;
    if (best?.spread) {
      const A2 = mega ? { set: { species: baseId, item: raw.species[megaId].mega.item, ability: toID(raw.species[baseId].abilities[0]), nature: raw.moves[best.moveId].category === 'Physical' ? 'adamant' : 'modest', moves: ['protect'], sp: raw.moves[best.moveId].category === 'Physical' ? SP(2, 32, 0, 0, 0, 32) : SP(2, 0, 0, 32, 0, 32) }, state: { mega: true } }
        : { set: { species: baseId, item: best.item === 'none' ? '' : best.item, ability: best.ability, nature: raw.moves[best.moveId].category === 'Physical' ? 'adamant' : 'modest', moves: ['protect'], sp: raw.moves[best.moveId].category === 'Physical' ? SP(2, 32, 0, 0, 0, 32) : SP(2, 0, 0, 32, 0, 32) }, state: {} };
      lone = run(A2, D, best.moveId, best.ctx, {}, false, stun);
    }
    // best non-spread single-target
    const bestSingle = pick(base0.filter((c) => !c.spread));
    cells[tk] = { best, bestNoW: bestNoW && bestNoW !== best ? bestNoW : null, late: late && late.hi > (best?.hi ?? 0) ? late : null, prio, lone, bestSingle: bestSingle && bestSingle !== best ? bestSingle : null };
  }
  out[form] = cells;
}
console.log('runs', runs);
writeFileSync(new URL('docs/research/strategy/match-dingding-threats-usable.json', ROOT), `${JSON.stringify({ generated: new Date().toISOString().slice(0, 10), notExcluded: 'see NOT_USABLE in script', ours: OURS, cells: out })}\n`);
console.log('wrote usable json');
