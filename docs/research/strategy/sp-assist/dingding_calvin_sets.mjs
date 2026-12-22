// Shared sets for mock_dingding_calvin.mjs and lib/mocks/9v8.mjs: DingDing's sets as simmed (tools/sim/candidates/dingding-calvin,
// A2 main plus B2 / D / C2), Calvin's sets as in that pool (his candidate files; Weavile worst case; offensive Volcarona worst case).
const sp = (hp = 0, atk = 0, def = 0, spa = 0, spd = 0, spe = 0) => ({ hp, atk, def, spa, spd, spe });

export const DINGDING = {
  // A2 (main)
  malamar: { id: 'malamar', ability: 'contrary', item: 'roseliberry', nature: 'brave', sp: sp(32, 32, 0, 0, 2, 0) },
  glimmora: { id: 'glimmoramega', nature: 'quiet', sp: sp(32, 0, 0, 14, 20, 0) },
  kingambit: { id: 'kingambit', ability: 'defiant', item: 'chopleberry', nature: 'brave', sp: sp(32, 32, 0, 0, 2, 0) },
  basculegion: { id: 'basculegion', ability: 'adaptability', item: 'lifeorb', nature: 'brave', sp: sp(32, 32, 0, 0, 2, 0) },
  // variants
  zoroark: { id: 'zoroarkhisui', ability: 'illusion', item: 'choicescarf', nature: 'timid', sp: sp(2, 0, 0, 32, 0, 32) },
  basculegionB: { id: 'basculegion', ability: 'adaptability', item: 'mysticwater', nature: 'adamant', sp: sp(32, 32, 0, 0, 0, 2) },
  malamarM: { id: 'malamarmega', nature: 'jolly', sp: sp(2, 32, 0, 0, 0, 32) },
  audinoM: { id: 'audinomega', nature: 'relaxed', sp: sp(32, 0, 32, 0, 2, 0) },
  glimmoraC: { id: 'glimmora', ability: 'toxicdebris', item: 'lifeorb', nature: 'quiet', sp: sp(32, 0, 0, 32, 2, 0) },
};

export const CALVIN = {
  staraptor: { id: 'staraptormega', nature: 'jolly', sp: sp(2, 32, 0, 0, 0, 32) },
  grimmsnarl: { id: 'grimmsnarl', ability: 'prankster', item: 'lightclay', nature: 'careful', sp: sp(32, 0, 19, 0, 15, 0) },
  volcarona: { id: 'volcarona', ability: 'flamebody', item: 'grassyseed', nature: 'bold', sp: sp(32, 0, 32, 0, 2, 0) },
  volcaronaO: { id: 'volcarona', ability: 'flamebody', item: 'grassyseed', nature: 'modest', sp: sp(21, 0, 15, 5, 1, 24) },
  basculegionf: { id: 'basculegionf', ability: 'swiftswim', item: 'lifeorb', nature: 'modest', sp: sp(0, 0, 1, 32, 1, 32) },
  weavile: { id: 'weavile', ability: 'pressure', item: 'focussash', nature: 'jolly', sp: sp(2, 32, 0, 0, 0, 32) },
  tsareena: { id: 'tsareena', ability: 'queenlymajesty', item: 'widelens', nature: 'jolly', sp: sp(2, 32, 0, 0, 0, 32) },
  tauros: { id: 'tauros', ability: 'sheerforce', item: 'lifeorb', nature: 'adamant', sp: sp(2, 32, 0, 0, 0, 32) },
  empoleon: { id: 'empoleon', ability: 'competitive', item: 'leftovers', nature: 'modest', sp: sp(32, 0, 0, 32, 2, 0) },
  jolteon: { id: 'jolteon', ability: 'voltabsorb', item: 'focussash', nature: 'timid', sp: sp(2, 0, 0, 32, 0, 32) },
};

export const SET_KIND = { staraptor: 'ladder', grimmsnarl: 'ladder', volcarona: 'ladder', volcaronaO: 'worst', basculegionf: 'ladder', weavile: 'worst', tsareena: 'ladder', tauros: 'ladder', empoleon: 'ladder', jolteon: 'ladder' };

// [attacker, defender, move, field, verdict, why]. field.intimidate 1 = after Mega Staraptor's Intimidate on switch-in.
const I = { intimidate: 1 };
export const CASES = [
  ['glimmora', 'grimmsnarl', 'sludgebomb', {}, 'OHKO', 'not through Light Screen'],
  ['glimmora', 'tsareena', 'sludgebomb', {}, 'OHKO', 'Poison into Grass'],
  ['glimmora', 'staraptor', 'sludgebomb', {}, '2HKO', 'any chip first finishes it'],
  ['glimmora', 'volcaronaO', 'powergem', {}, 'OHKO', '4x; Rage Powder only feeds it'],
  ['glimmora', 'weavile', 'powergem', {}, 'OHKO (Sash: 1 HP left)', ''],
  ['glimmora', 'empoleon', 'earthpower', {}, '2HKO', 'his Glimmora answer; finish it with Kingambit'],
  ['malamar', 'weavile', 'superpower', I, 'OHKO', '4x, at +1 from Contrary + Intimidate'],
  ['malamar', 'empoleon', 'superpower', I, 'OHKO', 'at +1; Superpower then raises Atk and Def again'],
  ['kingambit', 'grimmsnarl', 'ironhead', I, 'OHKO', 'at +1 (Defiant); he Fake Outs, you kill'],
  ['kingambit', 'weavile', 'brickbreak', I, 'OHKO (Sash: 1 HP left)', 'also breaks Light Screen / Reflect'],
  ['kingambit', 'empoleon', 'brickbreak', I, '2HKO', 'after any chip it KOs'],
  ['basculegion', 'staraptor', 'wavecrash', {}, 'OHKO', 'Life Orb; not when Intimidated'],
  ['basculegion', 'staraptor', 'wavecrash', I, '2HKO', 'at -1 from Intimidate'],
  ['staraptor', 'malamar', 'bravebird', {}, 'survives', 'Trick Room goes up unless double-targeted'],
  ['staraptor', 'kingambit', 'closecombat', {}, 'OHKO 38%', 'through Chople Berry'],
  ['weavile', 'malamar', 'knockoff', {}, 'survives', 'item boost included'],
  ['empoleon', 'glimmora', 'hydropump', {}, 'OHKO 13%', 'why the spread is 14 SpA / 20 SpD'],
  // variants
  ['zoroark', 'weavile', 'focusblast', {}, 'OHKO', 'variant 1; 70% accurate'],
  ['basculegionB', 'staraptor', 'wavecrash', {}, 'OHKO', 'variant 1; bring it after Intimidate has gone off'],
  ['staraptor', 'audinoM', 'closecombat', {}, 'survives', 'variant 3: Trick Room goes up'],
];
