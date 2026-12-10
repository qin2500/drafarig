// Sim-only Reg M-D data overlay. The app's data/mechanics.json is pinned to the M-C projection; full M-D
// (gen9championsvgc2026regmd) also has species, items and moves it lacks. This file extends a COPY of the raw mech from the
// pinned Showdown dex, and lets the vendored calc engine fall back from the Champions gen (0) to gen 9 for what gen 0 lacks.
// Nothing here touches the app's data or calc sources.
const toID = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
// Moves whose accuracy/effects in mechanics.json are stale against the pinned dex.
const STALE_MOVES = ['rockslide', 'frostbreath', 'metalsound', 'screech', 'steelwing'];
// Species the calc engine (gen 9) lacks: alias to its nearest entry for damage purposes.
const SPECIES_ALIAS = { tatsugirimega: 'tatsugiricurlymega', tatsugiridroopymega: 'tatsugiricurlymega', tatsugiristretchymega: 'tatsugiricurlymega' };

export function buildMechMD(mechRaw, DEX) {
  const ext = structuredClone(mechRaw);
  const stoneMap = (i) => {
    if (!i.megaStone) return null;
    if (typeof i.megaStone === 'string') return { [toID(i.megaEvolves)]: toID(i.megaStone) };
    return Object.fromEntries(Object.entries(i.megaStone).map(([a, b]) => [toID(a), toID(b)]));
  };
  const moveRow = (m) => ({
    accuracy: m.accuracy, basePP: m.pp, basePower: m.basePower, battlePP: Math.min(20, (m.pp * 1.6) | 0), calc: 'ok', category: m.category,
    flags: Object.keys(m.flags), hasSecondary: !!(m.secondary || m.secondaries), hash: 'sim', multihit: m.multihit ?? null, name: m.name,
    priority: m.priority, target: m.target, type: m.type,
  });
  for (const s of DEX.species.all()) {
    if (s.isNonstandard || ext.species[s.id]) continue;
    const mega = s.isMega ? { from: toID(s.baseSpecies), item: toID(s.requiredItem ?? '') } : null;
    ext.species[s.id] = {
      abilities: Object.values(s.abilities), baseSpecies: s.baseSpecies, baseStats: { ...s.baseStats }, calc: 'ok', forme: s.forme ?? '', hash: 'sim',
      legal: true, mega, name: s.name, num: s.num, outOfBattle: s.isMega ? toID(s.baseSpecies) : s.id, types: [...s.types], weightkg: s.weightkg,
    };
  }
  for (const i of DEX.items.all()) {
    if (i.isNonstandard || ext.items[i.id]) continue;
    ext.items[i.id] = { calc: 'ok', hash: 'sim', megaStone: stoneMap(i), name: i.name };
  }
  for (const m of DEX.moves.all()) {
    if (m.isNonstandard || ext.moves[m.id]) continue;
    ext.moves[m.id] = moveRow(m);
  }
  // Abilities of the new species (the wrapper passes the engine a lower-case id when the table has no row, which matches nothing).
  const abRow = Object.values(ext.abilities)[0] ?? { calc: 'ok' };
  for (const s of DEX.species.all()) {
    if (s.isNonstandard) continue;
    for (const a of Object.values(s.abilities)) if (!ext.abilities[toID(a)]) ext.abilities[toID(a)] = { ...abRow, hash: 'sim', name: a };
  }
  for (const id of STALE_MOVES) { const m = DEX.moves.get(id); if (m.exists) ext.moves[id] = moveRow(m); }
  // Learnsets: open for every species, new or not (M-D may add moves; Showdown's validator already gated the teams): every move of the extended table.
  const old = ext.learnsetMoves;
  const mi = Object.keys(ext.moves).sort();
  void old;
  ext.learnsetMoves = mi;
  for (const sp of Object.values(ext.species)) ext.learnsets[sp.outOfBattle] = mi.map((_, i) => i);
  return ext;
}

/** The calc engine with Generations.get(0) falling back to gen 9 for species/items/moves the Champions gen lacks. */
export function overlayEngine(engine) {
  const g0 = engine.Generations.get(0), g9 = engine.Generations.get(9);
  const wrap = (a, b, alias) => new Proxy(a, {
    get: (t, k) => (k === 'get'
      ? (id) => t.get(id) ?? b.get(id) ?? (alias?.[toID(id)] ? b.get(alias[toID(id)]) : undefined)
      : Reflect.get(t, k)),
  });
  const gen = new Proxy(g0, {
    get: (t, k) => (k === 'species' ? wrap(t[k], g9[k], SPECIES_ALIAS) : k === 'items' || k === 'moves' ? wrap(t[k], g9[k]) : Reflect.get(t, k)),
  });
  return { ...engine, Generations: { ...engine.Generations, get: () => gen } };
}

// The vendored calc's Champions branch (calculateChampions) models only what Reg M-C allows, so it silently ignores Choice
// Band/Specs, Assault Vest, Transistor and Dragon's Maw. For the sim's M-D mode only, load a patched in-memory copy of the
// engine (the file on disk, and the app, are untouched) with those modifiers added to the Champions attack/defense chains.
const PATCHES = [
  ['function fe(e,a,t,i,r,s){var o=[];return a.hasAbility("Solar Power")',
    'function fe(e,a,t,i,r,s){var o=[];("Choice Band"===a.item&&"Physical"===i.category||"Choice Specs"===a.item&&"Special"===i.category)&&(o.push(6144),s.attackerItem=a.item),a.hasAbility("Dragon\'s Maw")&&i.hasType("Dragon")&&(o.push(6144),s.attackerAbility=a.ability),a.hasAbility("Transistor")&&i.hasType("Electric")&&(o.push(5325),s.attackerAbility=a.ability);return a.hasAbility("Solar Power")'],
  ['function Se(e,a,t,i,r,s,o,n){void 0===o&&(o=!1),void 0===n&&(n=!1);var l=[];return t.hasAbility("Marvel Scale")',
    'function Se(e,a,t,i,r,s,o,n){void 0===o&&(o=!1),void 0===n&&(n=!1);var l=[];!n&&"Assault Vest"===t.item&&(l.push(6144),s.defenderItem=t.item);return t.hasAbility("Marvel Scale")'],
];
export async function loadPatchedEngine() {
  const { readFileSync } = await import('node:fs');
  let src = readFileSync(new URL('../../../public/vendor/smogon-calc-0.12.0.mjs', import.meta.url), 'utf8');
  for (const [from, to] of PATCHES) {
    if (src.split(from).length !== 2) throw new Error('mech-md: calc engine patch anchor not found exactly once (engine changed?)');
    src = src.replace(from, () => to);
  }
  return overlayEngine(await import(`data:text/javascript;base64,${Buffer.from(src).toString('base64')}`));
}
