// Anthony vs DingDing (playoff round 2): our ten attackers into his ten, 2 effective defensive variants each, app engine.
// Writes ../match-dingding-offense.json (raw) and prints the markdown tables used by ../match-dingding-offense.md.
//   node docs/research/strategy/sp-assist/match_dingding_offense.mjs [--verify-file <path>]
// Our sets: lib/guides/5v6.mjs / mocks 6v5 / mock-taro-playoff.md (Charizard, Sinistcha, Kanga, Politoed, Conk, Archaludon),
// match_calvin2.mjs (Morpeko, Rotom-Fan), benchmarks-league.md (Stunfisk-G, Simipour). No sims.
import { readFileSync, writeFileSync } from 'node:fs';
import * as engine from '../../../../public/vendor/smogon-calc-0.12.0.mjs';
import { loadMechanics } from '../../../../lib/calc/mech.mjs';
import { createCalc } from '../../../../lib/calc/wrapper.mjs';
import { normalizeScenario } from '../../../../lib/calc/scenario.mjs';
import * as B from '../../../../lib/prep-build.mjs';

const ROOT = new URL('../../../../', import.meta.url), HERE = new URL('../', import.meta.url);
const mech = loadMechanics(JSON.parse(readFileSync(new URL('data/mechanics.json', ROOT), 'utf8')));
const calc = createCalc(engine, mech);
// Stunfisk-Galar's only ability, Mimicry, is refused by the engine (type change). It does nothing without terrain, so a second
// engine instance swaps in an inert stand-in (Levitate) for that one species. No other data changes.
const rawM = JSON.parse(readFileSync(new URL('data/mechanics.json', ROOT), 'utf8'));
rawM.species.stunfiskgalar.abilities = ['Levitate'];
const calcStun = createCalc(engine, loadMechanics(rawM));
const SP = (hp, atk, def, spa, spd, spe) => ({ hp, atk, def, spa, spd, spe });
const toID = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');

// ---------- our ten (id may be a Mega forme id) ----------
const ours = {
  zard: { label: 'Mega Charizard Y', id: 'charizardmegay', item: 'charizarditey', nature: 'modest', sp: SP(32, 0, 0, 32, 2, 0), envs: ['', 'Sun'], pool: ['heatwave', 'weatherball', 'solarbeam'], setMoves: 'Heat Wave / Weather Ball / Solar Beam / Protect (Modest 32 HP / 32 SpA / 2 SpD)' },
  sini: { label: 'Sinistcha', id: 'sinistcha', ability: 'hospitality', item: 'occaberry', nature: 'bold', sp: SP(32, 0, 14, 0, 20, 0), envs: ['', 'Rain'], pool: ['matchagotcha'], setMoves: 'Trick Room / Rage Powder / Matcha Gotcha / Protect (Bold 32 HP / 14 Def / 20 SpD, Occa)' },
  arch: { label: 'Archaludon', id: 'archaludon', ability: 'stamina', item: 'leftovers', nature: 'modest', sp: SP(2, 0, 0, 32, 0, 32), envs: ['', 'Rain'], pool: ['electroshot', 'flashcannon', 'dracometeor'], setMoves: 'Electro Shot / Flash Cannon / Draco Meteor / Protect (Modest 2 HP / 32 SpA / 32 Spe, Leftovers)' },
  kanga: { label: 'Mega Kangaskhan', id: 'kangaskhanmega', item: 'kangaskhanite', nature: 'brave', sp: SP(32, 32, 0, 0, 2, 0), envs: [''], pool: ['doubleedge', 'fakeout', 'suckerpunch', 'bodyslam', 'lowkick'], setMoves: 'Fake Out / Double-Edge / Sucker Punch / Protect (Brave 32 HP / 32 Atk / 2 SpD; Parental Bond)' },
  toad: { label: 'Politoed', id: 'politoed', ability: 'drizzle', item: 'sitrusberry', nature: 'modest', sp: SP(32, 0, 2, 32, 0, 0), envs: ['Rain'], pool: ['weatherball', 'icebeam', 'muddywater'], setMoves: 'Weather Ball / Ice Beam / Haze (or Muddy Water) / Protect (Modest 32 HP / 2 Def / 32 SpA, Sitrus; Drizzle)' },
  conk: { label: 'Conkeldurr (Iron Fist)', id: 'conkeldurr', ability: 'ironfist', item: 'lifeorb', nature: 'brave', sp: SP(32, 32, 0, 0, 2, 0), envs: ['', 'Rain'], pool: ['drainpunch', 'machpunch', 'icepunch', 'thunderpunch', 'knockoff'], setMoves: 'Drain Punch / Mach Punch / Ice Punch / Protect (Brave 32 HP / 32 Atk / 2 SpD, Life Orb; Guts in the base mock, Iron Fist is the damage line)' },
  conkG: { label: 'Conkeldurr (Guts, no status)', id: 'conkeldurr', ability: 'guts', item: 'lifeorb', nature: 'brave', sp: SP(32, 32, 0, 0, 2, 0), envs: [''], pool: ['drainpunch', 'machpunch', 'icepunch', 'knockoff'], variantOnly: true, setMoves: 'as above, Guts' },
  mpf: { label: 'Morpeko (Full Belly)', id: 'morpeko', ability: 'hungerswitch', item: 'focussash', nature: 'jolly', sp: SP(2, 32, 0, 0, 0, 32), envs: ['', 'Rain'], pool: ['aurawheel', 'fakeout'], form: '', setMoves: 'Fake Out / Aura Wheel / Taunt / Protect (Jolly 2 HP / 32 Atk / 32 Spe, Focus Sash)' },
  mph: { label: 'Morpeko (Hangry)', id: 'morpeko', ability: 'hungerswitch', item: 'focussash', nature: 'jolly', sp: SP(2, 32, 0, 0, 0, 32), envs: ['', 'Rain'], pool: ['aurawheel'], form: 'hangry', poolOnly: true, setMoves: 'Hangry form (Aura Wheel is Dark)' },
  rot: { label: 'Rotom-Fan (Expert Belt)', id: 'rotomfan', ability: 'levitate', item: 'expertbelt', nature: 'modest', sp: SP(32, 0, 0, 32, 2, 0), envs: ['', 'Rain'], pool: ['thunderbolt', 'airslash'], setMoves: 'Thunderbolt / Air Slash / Will-O-Wisp / Protect (Modest 32 HP / 32 SpA / 2 SpD; Expert Belt per lib/guides/5v1.mjs)' },
  rotLO: { label: 'Rotom-Fan (Life Orb)', id: 'rotomfan', ability: 'levitate', item: 'lifeorb', nature: 'modest', sp: SP(32, 0, 0, 32, 2, 0), envs: [''], pool: ['thunderbolt', 'airslash', 'shadowball'], variantOnly: true, setMoves: 'O2 build from benchmarks-league.md' },
  stun: { label: 'Stunfisk-Galar', id: 'stunfiskgalar', ability: 'levitate', item: 'sitrusberry', nature: 'brave', sp: SP(32, 32, 2, 0, 0, 0), envs: ['', 'Rain'], pool: ['earthquake', 'stompingtantrum'], setMoves: 'Brave 32 HP / 32 Atk / 2 Def, Sitrus (guessed set, benchmarks-league.md); Mimicry is refused by the engine and does nothing without terrain, so an inert Levitate stands in' },
  simi: { label: 'Simipour', id: 'simipour', ability: 'gluttony', item: 'mysticwater', nature: 'modest', sp: SP(2, 0, 0, 32, 0, 32), envs: ['', 'Rain'], pool: ['hydropump', 'icebeam', 'muddywater'], setMoves: 'Modest 2 HP / 32 SpA / 32 Spe, Mystic Water (guessed set)' },
};
// Mega weather: Charizard Y brings Sun; Politoed brings Rain; the other eight are shown with no weather and with Politoed's rain.
// ---------- his ten: [label, id, ability, bulk item, fast item, fast kind, bulk natures, fast nature, options] ----------
const phys = SP(2, 32, 0, 0, 0, 32), spec = SP(2, 0, 0, 32, 0, 32);
const bulkSP = (kind) => (kind === 'def' ? SP(32, 0, 32, 0, 2, 0) : SP(32, 0, 2, 0, 32, 0));
const T = (label, id, ability, bulkItem, fastItem, fastSP, fastNature, bulkNat = { def: 'impish', spd: 'careful' }, extra = {}) => ({ label, id, ability, bulkItem, fastItem, fastSP, fastNature, bulkNat, ...extra });
const theirs = [
  T('Whimsicott', 'whimsicott', 'prankster', 'leftovers', 'focussash', spec, 'timid', { def: 'bold', spd: 'calm' }),
  T('Glimmora', 'glimmora', 'toxicdebris', 'leftovers', 'focussash', spec, 'timid', { def: 'bold', spd: 'calm' }),
  T('Glimmora-Mega', 'glimmoramega', '', 'glimmoranite', 'glimmoranite', spec, 'timid', { def: 'bold', spd: 'calm' }, { mega: true }),
  T('Vanilluxe', 'vanilluxe', 'snowwarning', 'sitrusberry', 'focussash', spec, 'timid', { def: 'bold', spd: 'calm' }, { snow: true }),
  T('Audino', 'audino', 'regenerator', 'sitrusberry', 'focussash', spec, 'timid', { def: 'bold', spd: 'calm' }),
  T('Audino-Mega', 'audinomega', '', 'audinite', 'audinite', spec, 'timid', { def: 'bold', spd: 'calm' }, { mega: true }),
  T('Malamar', 'malamar', 'contrary', 'leftovers', 'focussash', phys, 'jolly'),
  T('Malamar-Mega', 'malamarmega', '', 'malamarite', 'malamarite', phys, 'jolly', undefined, { mega: true }),
  T('Zoroark-Hisui', 'zoroarkhisui', 'illusion', 'leftovers', 'focussash', spec, 'timid', { def: 'bold', spd: 'calm' }),
  T('Basculegion (M)', 'basculegion', 'swiftswim', 'sitrusberry', 'focussash', phys, 'adamant', undefined, { gender: 'M' }),
  T('Kingambit', 'kingambit', 'defiant', 'leftovers', 'blackglasses', phys, 'adamant', undefined, { extraItems: [['Chople Berry', 'chopleberry']] }),
  T('Samurott (Kanto)', 'samurott', 'torrent', 'sitrusberry', 'focussash', spec, 'modest', { def: 'bold', spd: 'calm' }),
  T('Avalugg (Kanto)', 'avalugg', 'sturdy', 'leftovers', 'sitrusberry', phys, 'adamant', undefined, { snow: true }),
];

// ---------- engine plumbing (same semantics as verify_curated.mjs side()) ----------
const megaOf = Object.fromEntries(Object.entries(mech.species).filter(([, v]) => v.mega).map(([k, v]) => [k, v.mega]));
function side(x) {
  const m = megaOf[x.id];
  const species = m ? m.from : x.id;
  const item = m ? m.item : x.item ?? '';
  const ability = m ? toID(mech.species[species].abilities[0]) : x.ability ?? '';
  return { set: { species, item, ability, nature: x.nature ?? 'serious', moves: [], sp: { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0, ...(x.sp ?? {}) }, ...(x.gender ? { gender: x.gender } : {}) }, state: { form: x.form ?? '', mega: !!m } };
}
const bad = new Set(['explosion', 'selfdestruct', 'mistyexplosion', 'finalgambit', 'steelbeam', 'mindblown', 'memento', 'focuspunch', 'lastresort', 'belch', 'dreameater', 'steelroller', 'snore', 'synchronoise', 'naturalgift', 'fling', 'spitup', 'endeavor', 'superfang', 'naturesmadness', 'ruination', 'counter', 'mirrorcoat', 'metalburst', 'bide', 'hyperbeam', 'gigaimpact', 'frenzyplant', 'blastburn', 'hydrocannon', 'roaroftime', 'eternabeam', 'dreameater', 'upperhand', 'firstimpression', 'thunderclap', 'dig', 'fly', 'bounce', 'meteorbeam', 'skullbash', 'razorwind', 'skyattack', 'phantomforce', 'shadowforce', 'iceburn', 'freezeshock', 'geomancy', 'dive', 'sky drop', 'skydrop', 'solarblade', 'solarbeam']);
const learn = (id) => [...(mech.ix.learn.get(mech.species[id]?.outOfBattle ?? id) ?? [])];
const toPct = (n, hp) => Math.round((1000 * n) / hp) / 10;
function run(a, d, move, o = {}) {
  const A = side(a), D = side(d);
  A.set.moves = [move]; D.set.moves = ['protect'];
  if (o.intim) A.state.intimidated = o.intim;
  // Electro Shot: the engine already includes the charge turn's +1 SpA (note 'use-charges'); only Rain makes it a one-turn hit, so it is scanned in Rain only
  if (o.spaDrop) A.state.boosts = { ...(A.state.boosts ?? {}), spa: (A.state.boosts?.spa ?? 0) - o.spaDrop };
  const sc = normalizeScenario({ attacker: A, defender: D, move: { id: move }, field: { weather: o.weather ?? '', defenderSide: { partnerPresent: o.lone ? false : true } } });
  const eng = A.set.species === 'stunfiskgalar' ? calcStun : calc;
  const r = eng.run(sc);
  if (r.class === 'no-damage') return { immune: true };
  if (r.class !== 'exact') return { refused: r.code ?? r.class };
  const num = (f) => (f && f.num !== undefined ? Number(f.num) / Number(f.den) : undefined);
  let two = num(r.ko.two), twoNote = '';
  const DROP = { overheat: 2, dracometeor: 2, leafstorm: 2, fleurcannon: 2, psychoboost: 2, makeitrain: 1 };
  if (two === undefined && !o.spaDrop) { // engine refuses repeat-use (self stat drop): redo the second hit at the lowered stage, then convolve the 16x16 rolls
    const r2 = DROP[move] ? eng.run(normalizeScenario({ attacker: { set: A.set, state: { ...A.state, boosts: { ...A.state.boosts, spa: (A.state.boosts?.spa ?? 0) - DROP[move] } } }, defender: { set: D.set, state: D.state }, move: { id: move }, field: sc.field })) : r;
    if (r2.class === 'exact') {
      const a1 = r.hitRows[0], a2 = r2.hitRows[0], hp = r.maxHP, firstKO = r.range.max >= hp;
      const sturdy = D.set.item === 'focussash' || D.set.ability === 'sturdy';
      let c = 0;
      for (const x of a1) for (const y of a2) c += (sturdy && x >= hp ? y >= 1 : x + y >= hp) ? 1 : 0;
      two = c / 256; twoNote = 'manual';
    }
  }
  return { two2: two, twoNote, min: r.range.min, max: r.range.max, hp: r.maxHP, lo: toPct(r.range.min, r.maxHP), hi: toPct(r.range.max, r.maxHP), one: num(r.ko.one), two, spe: r.defender.speed, aspe: r.attacker.speed, spread: r.move.spread, pb: r.move.pb, dstats: r.defender.stats };
}

// defender variants
function variants(t) {
  const mk = (extra) => ({ id: t.id, ability: t.ability, gender: t.gender, ...extra });
  const out = {
    bulkDef: mk({ nature: t.bulkNat.def, sp: bulkSP('def'), item: t.bulkItem }),
    bulkSpD: mk({ nature: t.bulkNat.spd, sp: bulkSP('spd'), item: t.bulkItem }),
    fast: mk({ nature: t.fastNature, sp: t.fastSP, item: t.fastItem }),
  };
  return out;
}
const envsFor = (a, t) => {
  const e = [...a.envs];
  if (t.snow && !e.includes('Snow') && !a.variantOnly && !a.poolOnly) e.push('Snow'); // his Snow Warning / Ice Body weather if still up
  return e;
};
const mvInfo = (m) => mech.moves[m];
const isPhys = (m) => B.moveStats(mech, m)?.def === 'def';
const results = {}; // theirLabel -> attackerKey -> [{move, env, bulk, fast, spread, lone, curated}]
const speeds = { ours: {}, theirs: {} };
const t0 = Date.now();
for (const t of theirs) {
  const V = variants(t);
  results[t.label] = {};
  for (const [ak, a] of Object.entries(ours)) {
    const atkId = a.id;
    const pool = new Set(a.pool.filter((m) => learn(atkId).includes(m) && mvInfo(m) && !bad.has(m)));
    const all = learn(atkId).filter((m) => mvInfo(m) && mvInfo(m).category !== 'Status' && mvInfo(m).basePower > 0 && !bad.has(m));
    // full-learnset scan is only done for the main (non-variant) attackers
    const moves = a.variantOnly || a.poolOnly ? [...pool] : [...new Set([...all, ...pool])];
    const rows = [];
    for (const env of envsFor(a, t)) {
      for (const m of [...moves, ...(env === 'Sun' && atkId === 'charizardmegay' ? ['solarbeam'] : []), ...(learn(atkId).includes('electroshot') && env === 'Rain' ? ['electroshot'] : [])]) {
        if (m === 'electroshot' && env !== 'Rain') continue;
        const ph = isPhys(m);
        const bulkV = ph ? V.bulkDef : V.bulkSpD;
        const mkA = { ...a, ...(a.form ? { form: a.form } : {}) };
        const bulk = run(mkA, bulkV, m, { weather: env });
        if (bulk.refused) { rows.push({ move: m, env, refused: bulk.refused }); continue; }
        const fast = bulk.immune ? bulk : run(mkA, V.fast, m, { weather: env });
        const spreadMove = !bulk.immune && bulk.spread;
        const lone = spreadMove ? { bulk: run(mkA, bulkV, m, { weather: env, lone: true }), fast: run(mkA, V.fast, m, { weather: env, lone: true }) } : null;
        rows.push({ move: m, env, curated: pool.has(m), cat: ph ? 'phys' : 'spec', bulk, fast, lone, target: mvInfo(m).target });
        if (!speeds.theirs[t.label] && bulk.spe) speeds.theirs[t.label] = { bulk: bulk.spe, fast: fast.spe };
        if (!speeds.ours[ak] && bulk.aspe) speeds.ours[ak] = bulk.aspe;
      }
    }
    results[t.label][ak] = rows;
  }
}
console.error(`scan done in ${((Date.now() - t0) / 1000).toFixed(0)} s`);

// extra: Kingambit Chople, Defiant, etc. computed below in the doc builder via run()
const f = (h) => (h.immune ? 'immune' : h.refused ? `n/a` : `${h.lo}–${h.hi}%`);
const ko = (h) => {
  if (h.immune) return '';
  const o = h.one ?? 0, tw = h.two;
  const p = (x) => (x >= 1 ? 'always' : x <= 0 ? 'never' : `${Math.round(x * 100 * 10) / 10}%`);
  if (o >= 1) return 'OHKO';
  return `${o > 0 ? `OHKO ${p(o)}; ` : ''}2HKO ${tw === undefined ? 'n/a' : p(tw)}`;
};
const best = (rows, pred) => rows.filter((r) => !r.refused && !r.bulk.immune && pred(r)).sort((x, y) => y.bulk.min / y.bulk.hp - x.bulk.min / x.bulk.hp)[0];
const nm = (m) => mvInfo(m)?.name ?? m;
const cell = (r) => {
  if (!r) return 'no damage';
  const sp = r.lone ? ` (lone: ${f(r.lone.bulk)}/${f(r.lone.fast)})` : '';
  return `${nm(r.move)}${r.env ? ` [${r.env}]` : ''}${r.target === 'allAdjacent' ? ' *hits ally*' : ''}${r.bulk.pb ? ' (2 hits)' : ''}: bulk ${f(r.bulk)} ${ko(r.bulk)} | fast ${f(r.fast)} ${ko(r.fast)}${sp}`;
};
const main = Object.keys(ours).filter((k) => !ours[k].variantOnly);
const L = [];
const summary = [];
const date = new Date().toISOString().slice(0, 10);
for (const t of Object.keys(results)) for (const ak of Object.keys(results[t])) {
  const rows = results[t][ak].filter((r) => !r.refused);
  const keep = new Set(rows.filter((r) => r.curated).map((r) => r));
  for (const env of new Set(rows.map((r) => r.env))) rows.filter((r) => r.env === env && !r.curated && !r.bulk.immune).sort((x, y) => y.bulk.min / y.bulk.hp - x.bulk.min / x.bulk.hp).slice(0, 3).forEach((r) => keep.add(r));
  results[t][ak] = rows.filter((r) => keep.has(r)).map((r) => { delete r.bulk.dstats; delete r.fast.dstats; return r; });
}
const out = { generated: date, engine: '@smogon/calc 0.12.0 (app engine, lib/calc)', ours, theirs: theirs.map((t) => ({ ...t, variants: variants(t) })), speeds, results };
// per-defender tables
for (const t of theirs) {
  L.push(`### ${t.label}`, '');
  const V = variants(t);
  const vs = (k) => `${V[k].nature} ${Object.entries(V[k].sp).filter(([, v]) => v).map(([s, v]) => `${v} ${s}`).join(' / ')} @ ${V[k].item}`;
  L.push(`Bulk: ${V.bulkDef.nature} ${vs('bulkDef').split(' ').slice(1).join(' ')} (physical hits) or ${vs('bulkSpD')} (special hits). Fast: ${vs('fast')}.${t.snow ? ' Snow rows: his Snow Warning / Ice Body weather up (Ice Def x1.5).' : ''}`, '');
  L.push('| Our mon | Best hit(s) into it: bulk | fast | KO |', '|---|---|---|---|');
  const top = [];
  for (const ak of main) {
    const rows = results[t.label][ak];
    const envSet = [...new Set(rows.map((r) => r.env))];
    const pick = (pred) => best(rows, pred);
    const cur = (env) => pick((r) => r.curated && r.env === env);
    const anyBest = (env) => pick((r) => r.env === env);
    const lines = [];
    const envs = envSet.filter((e) => e !== 'Snow');
    const bestCur = envs.map((e) => cur(e)).filter(Boolean).sort((x, y) => y.bulk.min / y.bulk.hp - x.bulk.min / x.bulk.hp)[0];
    const noW = cur('');
    if (noW) lines.push(noW);
    if (bestCur && bestCur !== noW && (!noW || (bestCur.bulk.min - noW.bulk.min) / bestCur.bulk.hp >= 0.03)) lines.push(bestCur);
    if (envSet.includes('Snow')) { const s = cur('Snow'); if (s) lines.push(s); }
    const ab = [...envSet].map((e) => anyBest(e)).filter(Boolean).sort((x, y) => y.bulk.min / y.bulk.hp - x.bulk.min / x.bulk.hp)[0];
    const top1 = lines[0];
    let extra = null;
    if (ab && !ab.curated && (!top1 || (ab.bulk.min - Math.max(...lines.map((l) => l.bulk.min))) / ab.bulk.hp >= 0.06 || (ab.bulk.one ?? 0) > Math.max(0, ...lines.map((l) => l.bulk.one ?? 0)) + 0.2)) extra = ab;
    if (!lines.length && !extra) { L.push(`| ${ours[ak].label} | no damaging move in pool connects (immune) | | |`); continue; }
    for (const [i, l] of lines.entries()) L.push(`| ${i === 0 ? ours[ak].label : ''} | ${nm(l.move)}${l.env ? ` [${l.env}]` : ''}${l.target === 'allAdjacent' ? ' *hits ally*' : ''}${l.bulk.pb ? ' (2 hits)' : ''} | ${f(l.bulk)} / ${f(l.fast)}${l.lone ? ` (lone ${f(l.lone.bulk)} / ${f(l.lone.fast)})` : ''}${l.bulk.spread ? ' spread' : ''} | bulk: ${ko(l.bulk)}; fast: ${ko(l.fast)} |`);
    if (extra) L.push(`| ${lines.length ? '' : ours[ak].label} | **off-set** ${nm(extra.move)}${extra.env ? ` [${extra.env}]` : ''} | ${f(extra.bulk)} / ${f(extra.fast)} | bulk: ${ko(extra.bulk)}; fast: ${ko(extra.fast)} |`);
    const primary = lines.sort((x, y) => y.bulk.min / y.bulk.hp - x.bulk.min / x.bulk.hp)[0];
    if (primary) top.push({ ak, r: primary, off: extra });
  }
  L.push('');
  summary.push({ t, top });
}
writeFileSync(new URL('match-dingding-offense.json', HERE), `${JSON.stringify(out)}\n`);
writeFileSync(new URL('match-dingding-offense.tables.md', HERE), `${L.join('\n')}\n`);
// summary: best answer + can anything 2HKO bulk?
writeFileSync(new URL('match-dingding-offense.speeds.json', HERE), `${JSON.stringify(speeds, null, 1)}\n`);
const sum = summary.map(({ t, top }) => {
  const ranked = top.sort((x, y) => y.r.bulk.min / y.r.bulk.hp - x.r.bulk.min / x.r.bulk.hp);
  const two = ranked.filter((x) => (x.r.bulk.two ?? 0) >= 1);
  return { t: t.label, off: ranked.filter((x) => x.off).map((x) => `${ours[x.ak].label} ${nm(x.off.move)}${x.off.env ? ` [${x.off.env}]` : ''} ${f(x.off.bulk)} ${ko(x.off.bulk)}`), best3: ranked.slice(0, 3).map((x) => `${ours[x.ak].label} ${nm(x.r.move)}${x.r.env ? ` [${x.r.env}]` : ''} ${f(x.r.bulk)} ${ko(x.r.bulk)}`), twoHKO: two.map((x) => ours[x.ak].label) };
});
writeFileSync(new URL('match-dingding-offense.summary.json', HERE), `${JSON.stringify(sum, null, 1)}\n`);
console.error('wrote tables + summary');
