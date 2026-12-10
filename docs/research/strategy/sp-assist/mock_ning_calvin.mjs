// Ning's mock six vs Calvin (playoff R2, 2026-12-10): the calc matrices behind lib/mocks/2v8.mjs, in the APP engine.
//   node docs/research/strategy/sp-assist/mock_ning_calvin.mjs [matrix|scan|speed|all]   (read-only; prints tables)
//   matrix: Ning's moves into Calvin's ten.  scan: Calvin's full learnset (worst case) into Ning's ten.  speed: Speed tiers.
// Sets are shared with lib/mocks/2v8.mjs through ./ning_calvin_sets.mjs.
import { readFileSync } from 'node:fs';
const ROOT = new URL('../../../../', import.meta.url);
const { newCalc } = await import(new URL('test/calc-helpers.mjs', ROOT));
const { computeStats } = await import(new URL('lib/calc/stats.mjs', ROOT));
const { NING, CALVIN, NING_MOVES, CALVIN_MOVES, CASES, SET_KIND } = await import('./ning_calvin_sets.mjs');
const raw = JSON.parse(readFileSync(new URL('data/mechanics.json', ROOT), 'utf8'));
const calc = newCalc();
const toID = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
const learn = (id) => (raw.learnsets[id] ?? []).map((n) => raw.learnsetMoves[n]).filter((m) => raw.moves[m]);

export function side(x) {
  const mega = raw.species[x.id]?.mega;
  const species = mega ? mega.from : x.id;
  const item = mega ? mega.item : x.item ?? '';
  const ability = mega ? toID(raw.species[species].abilities[0]) : x.ability;
  return { set: { species, item, ability, nature: x.nature ?? 'serious', moves: ['protect'], sp: { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0, ...x.sp } }, state: { mega: !!mega } };
}
export function hit(a, d, move, field = {}, extra = {}) {
  const A = side(a), D = side(d);
  A.set.moves = [move];
  Object.assign(A.state, extra);
  const r = calc.run({ attacker: A, defender: D, move: { id: move }, field });
  if (r.class !== 'exact') return null;
  const lo = (100 * r.range.min) / r.maxHP, hi = (100 * r.range.max) / r.maxHP;
  const one = r.ko.one;
  const ohko = one.num === one.den ? 'OHKO' : one.num !== '0' ? `OHKO ${(100 * Number(one.num) / Number(one.den)).toFixed(0)}%` : '';
  return { lo, hi, ohko, str: `${lo.toFixed(1)}–${hi.toFixed(1)}%` };
}
const mode = process.argv[2] ?? 'all';

if (mode === 'matrix' || mode === 'all') {
  console.log('== Ning moves into Calvin (no weather; snow where noted) ==');
  for (const [nid, moves] of Object.entries(NING_MOVES)) {
    const a = NING[nid];
    for (const m of moves) {
      const row = [];
      for (const [cid, c] of Object.entries(CALVIN)) {
        for (const w of ['', 'Snow']) {
          const r = hit(a, c.target ?? c, m, w ? { weather: w } : {});
          if (!r) continue;
          if (w && r.str === hit(a, c.target ?? c, m, {})?.str) continue;
          row.push(`${cid}${w ? '(snow)' : ''} ${r.str}${r.ohko ? ' ' + r.ohko : ''}`);
        }
      }
      console.log(`${nid} ${m}: ${row.join(' | ')}`);
    }
  }
}

if (mode === 'scan' || mode === 'all') {
  console.log('== Calvin worst case (full learnset, max-offence) into each Ning mon: top 5 moves, no weather / Snow ==');
  const TYPE_ITEM = { Normal: 'silkscarf', Fire: 'charcoal', Water: 'mysticwater', Grass: 'miracleseed', Electric: 'magnet', Ice: 'nevermeltice', Fighting: 'blackbelt', Poison: 'poisonbarb', Ground: 'softsand', Flying: 'sharpbeak', Psychic: 'twistedspoon', Bug: 'silverpowder', Rock: 'hardstone', Ghost: 'spelltag', Dragon: 'dragonfang', Steel: 'metalcoat', Fairy: 'fairyfeather', Dark: 'blackglasses' };
  const SKIP = new Set(['finalgambit', 'selfdestruct', 'explosion', 'mistyexplosion', 'focuspunch']);
  for (const [tid, T] of Object.entries(NING)) {
    const lines = [];
    for (const [cid, C] of Object.entries(CALVIN)) {
      const baseId = C.id.replace(/mega$/, '');
      const forms = [{ id: C.id, mega: !!raw.species[C.id]?.mega }];
      const best = new Map();
      for (const f of forms) {
        const abilities = f.mega ? [null] : raw.species[baseId].abilities.map(toID);
        for (const ab of abilities) for (const mv of learn(baseId)) {
          const M = raw.moves[mv];
          if (M.category === 'Status' || SKIP.has(mv)) continue;
          const phys = M.category === 'Physical';
          const sp = phys ? { hp: 2, atk: 32, spe: 32 } : { hp: 2, spa: 32, spe: 32 };
          const atk = { id: f.id, ability: ab, nature: phys ? 'adamant' : 'modest', sp, item: f.mega ? undefined : 'lifeorb' };
          for (const w of ['', 'Snow']) {
            const extraItems = f.mega ? [undefined] : ['lifeorb', TYPE_ITEM[M.type]];
            for (const item of extraItems) {
              const r = hit({ ...atk, item }, T, mv, w ? { weather: w } : {});
              if (!r) continue;
              const key = `${M.name}`;
              const cur = best.get(key);
              if (!cur || r.hi > cur.hi) best.set(key, { ...r, move: M.name, ab, item, w, spread: ['allAdjacentFoes', 'allAdjacent'].includes(M.target) });
            }
          }
        }
      }
      const top = [...best.values()].sort((a, b) => b.hi - a.hi).slice(0, 2);
      lines.push(`  ${cid}: ${top.map((t) => `${t.move}${t.spread ? '*' : ''} ${t.str}${t.ohko ? ' ' + t.ohko : ''} [${t.ab ?? 'mega'}/${t.item ?? 'stone'}${t.w ? '/' + t.w : ''}]`).join(' ; ')}`);
    }
    console.log(`-- into ${tid}`);
    console.log(lines.join('\n'));
  }
}

if (mode === 'threat' || mode === 'all') {
  console.log("== Calvin's realistic moves into Ning's ten (Weather Ball / Ice moves also under Snow) ==");
  for (const [tid, T] of Object.entries(NING)) {
    console.log(`-- into ${tid}`);
    for (const [cid, moves] of Object.entries(CALVIN_MOVES)) {
      const row = [];
      for (const m of moves) {
        const r = hit(CALVIN[cid], T, m, {});
        const rs = hit(CALVIN[cid], T, m, { weather: 'Snow' });
        if (!r) continue;
        row.push(`${m} ${r.str}${r.ohko ? ' ' + r.ohko : ''}${rs && rs.str !== r.str ? ` (snow ${rs.str})` : ''}`);
      }
      console.log(`  ${cid}: ${row.join(' | ')}`);
    }
  }
}

if (mode === 'gen') {
  const constName = (k, ning) => (ning ? k.toUpperCase() : 'C_' + k.toUpperCase());
  const spec = (k) => (CALVIN[k.replace(/T$/, '')] ? (k.endsWith('T') && CALVIN[k.slice(0, -1)].target ? CALVIN[k.slice(0, -1)].target : CALVIN[k]) : NING[k]);
  const used = new Set(); const lines = [];
  for (const [a, d, mv, field, verdict, why] of CASES) {
    const A = spec(a), D = spec(d);
    const r = hit({ ...A }, { ...D }, mv, field);
    for (const k of [a, d]) used.add(k);
    const fmt = (x) => `${x.toFixed(1)}`;
    lines.push(`    { attacker: ${constName(a, !!NING[a])}, defender: ${constName(d, !!NING[d])}, move: '${mv}', field: ${(field.weather ? `{ weather: '${field.weather}' }` : '{}')}, range: '${fmt(r.lo)}–${fmt(r.hi)}%', verdict: '${verdict}', why: '${why.replace(/'/g, "\\'")}' },`);
  }
  const decl = [...used].map((k) => {
    const x = spec(k), ning = !!NING[k];
    const sp = x.sp; const kind = ning ? 'mock' : SET_KIND[k];
    const ab = raw.species[x.id]?.mega ? raw.species[x.id].abilities[0] : x.ability;
    return `const ${constName(k, ning)} = { id: '${x.id}', set: '${kind}', ability: '${raw.species[x.id]?.mega ? toID(ab) : ab}', item: '${raw.species[x.id]?.mega ? raw.species[x.id].mega.item : x.item}', nature: '${x.nature[0].toUpperCase() + x.nature.slice(1)}', sp: { hp: ${sp.hp ?? 0}, atk: ${sp.atk ?? 0}, def: ${sp.def ?? 0}, spa: ${sp.spa ?? 0}, spd: ${sp.spd ?? 0}, spe: ${sp.spe ?? 0} } };`;
  });
  console.log(decl.join('\n')); console.log('\n  calcs: ['); console.log(lines.join('\n')); console.log('  ],');
}

if (mode === 'speed' || mode === 'all') {
  console.log('== Speed ==');
  const sp = (x) => { const s = raw.species[x.id]; return computeStats(s.baseStats, { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0, ...x.sp }, raw.natures[x.nature ?? 'serious'] ?? { plus: null, minus: null }).spe; };
  const rows = [...Object.entries(NING).map(([k, v]) => ['Ning ' + k, sp(v)]), ...Object.entries(CALVIN).map(([k, v]) => ['Calvin ' + k, sp(v)])].sort((a, b) => a[1] - b[1]);
  console.log(rows.map(([k, v]) => `${k} ${v}`).join('\n'));
}
