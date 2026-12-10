// Shared sets for mock_ning_calvin.mjs (Ning's ten as tuned vs Calvin; Calvin's ten as ladder / worst-case sets).
const sp = (hp = 0, atk = 0, def = 0, spa = 0, spd = 0, spe = 0) => ({ hp, atk, def, spa, spd, spe });

// Ning's ten (2026-12-10). Main six first; the rest are the sets he would run if they came in.
export const NING = {
  ninetales: { id: 'ninetalesalola', ability: 'snowwarning', item: 'focussash', nature: 'timid', sp: sp(1, 0, 0, 32, 1, 32) },
  rillaboom: { id: 'rillaboom', ability: 'grassysurge', item: 'miracleseed', nature: 'adamant', sp: sp(32, 32, 0, 0, 2, 0) },
  ceruledge: { id: 'ceruledge', ability: 'flashfire', item: 'colburberry', nature: 'adamant', sp: sp(32, 32, 0, 0, 2, 0) },
  gholdengo: { id: 'gholdengo', ability: 'goodasgold', item: 'lifeorb', nature: 'timid', sp: sp(2, 0, 0, 32, 0, 32) },
  lucario: { id: 'lucariomega', nature: 'jolly', sp: sp(2, 32, 0, 0, 0, 32) },
  milotic: { id: 'milotic', ability: 'competitive', item: 'sitrusberry', nature: 'bold', sp: sp(32, 0, 32, 0, 2, 0) },
  spiritomb: { id: 'spiritomb', ability: 'infiltrator', item: 'roseliberry', nature: 'relaxed', sp: sp(2, 32, 32, 0, 0, 0) },
  toucannon: { id: 'toucannon', ability: 'skilllink', item: 'lifeorb', nature: 'adamant', sp: sp(2, 32, 0, 0, 0, 32) },
  emolga: { id: 'emolga', ability: 'motordrive', item: 'focussash', nature: 'timid', sp: sp(2, 0, 0, 32, 0, 32) },
  avalugg: { id: 'avalugghisui', ability: 'sturdy', item: 'chopleberry', nature: 'adamant', sp: sp(32, 32, 2, 0, 0, 0) },
};
export const NING_MOVES = {
  ninetales: ['blizzard', 'freezedry', 'moonblast', 'icebeam'],
  rillaboom: ['woodhammer', 'grassyglide', 'knockoff', 'highhorsepower'],
  ceruledge: ['bitterblade', 'shadowsneak', 'poltergeist'],
  gholdengo: ['makeitrain', 'shadowball'],
  lucario: ['closecombat', 'meteormash', 'bulletpunch', 'extremespeed', 'thunderpunch', 'icepunch', 'aurasphere'],
  milotic: ['scald', 'muddywater', 'icebeam'],
  spiritomb: ['foulplay', 'shadowsneak'],
};

// Calvin's ten: his Week 1 Mega Staraptor, ladder (Smogon Reg M-C >= 1760) sets, worst cases where there is no ladder data.
export const CALVIN = {
  staraptor: { id: 'staraptormega', nature: 'jolly', sp: sp(2, 32, 0, 0, 0, 32), target: { id: 'staraptormega', nature: 'jolly', sp: sp(29, 1, 0, 0, 4, 32) } },
  grimmsnarl: { id: 'grimmsnarl', ability: 'prankster', item: 'lightclay', nature: 'careful', sp: sp(32, 0, 19, 0, 15, 0) },
  volcarona: { id: 'volcarona', ability: 'flamebody', item: 'grassyseed', nature: 'bold', sp: sp(32, 0, 32, 0, 2, 0) },
  basculegionf: { id: 'basculegionf', ability: 'swiftswim', item: 'lifeorb', nature: 'modest', sp: sp(0, 0, 1, 32, 1, 32) },
  weavile: { id: 'weavile', ability: 'pressure', item: 'focussash', nature: 'jolly', sp: sp(2, 32, 0, 0, 0, 32) },
  tsareena: { id: 'tsareena', ability: 'queenlymajesty', item: 'widelens', nature: 'jolly', sp: sp(2, 32, 0, 0, 0, 32) },
  tauros: { id: 'tauros', ability: 'sheerforce', item: 'lifeorb', nature: 'adamant', sp: sp(2, 32, 0, 0, 0, 32) },
  jolteon: { id: 'jolteon', ability: 'voltabsorb', item: 'focussash', nature: 'timid', sp: sp(2, 0, 0, 32, 0, 32) },
  empoleon: { id: 'empoleon', ability: 'competitive', item: 'leftovers', nature: 'modest', sp: sp(32, 0, 0, 32, 2, 0) },
  alcremie: { id: 'alcremie', ability: 'sweetveil', item: 'leftovers', nature: 'bold', sp: sp(32, 0, 32, 0, 2, 0) },
};

// Calvin's realistic attacks (ladder moves + his worst-case Tauros), for the "threat" table.
export const CALVIN_MOVES = {
  staraptor: ['bravebird', 'closecombat'],
  grimmsnarl: ['spiritbreak', 'foulplay', 'playrough', 'throatchop'],
  volcarona: ['heatwave', 'overheat', 'bugbuzz', 'gigadrain'],
  basculegionf: ['muddywater', 'shadowball', 'icebeam'],
  weavile: ['knockoff', 'iciclecrash', 'tripleaxel', 'lowkick', 'iceshard'],
  tsareena: ['tripleaxel', 'powerwhip', 'lowkick', 'knockoff', 'highjumpkick'],
  tauros: ['rockslide', 'closecombat', 'ironhead', 'throatchop', 'bodyslam'],
  jolteon: ['thunderbolt', 'weatherball', 'shadowball'],
  empoleon: ['hydropump', 'flashcannon', 'icebeam'],
  alcremie: ['dazzlinggleam', 'mysticalfire', 'psychic'],
};

// Calcs that go into lib/mocks/2v8.mjs (mode "gen" prints them with the app engine's ranges). [attacker, defender, move, field, verdict, why]
// Calvin keys: staraptor (attacking set) / staraptorT (29/1/0/0/4/32 as the target); set kinds follow the other mocks.
export const SET_KIND = { staraptor: 'ladder', staraptorT: 'ladder', grimmsnarl: 'ladder', volcarona: 'ladder', basculegionf: 'ladder', weavile: 'worst', tsareena: 'ladder', tauros: 'worst', jolteon: 'ladder', empoleon: 'ladder', alcremie: 'worst' };
export const CASES = [
  ['gholdengo', 'weavile', 'makeitrain', {}, 'OHKO (Sash: 1 HP left)', 'spread, also hits his partner; Focus Sash leaves it at 1 HP from full'],
  ['gholdengo', 'grimmsnarl', 'makeitrain', {}, 'OHKO 94%', 'spread; NOT through Light Screen'],
  ['gholdengo', 'staraptorT', 'makeitrain', {}, '2HKO', 'spread; with Moonblast or Meteor Mash it KOs'],
  ['gholdengo', 'basculegionf', 'shadowball', {}, 'OHKO', 'Ghost into Water / Ghost'],
  ['rillaboom', 'basculegionf', 'woodhammer', {}, 'OHKO', 'Grass into Water; Fake Out first if it is slower'],
  ['lucario', 'weavile', 'closecombat', {}, 'OHKO', 'Adaptability Close Combat into a 4x weakness (Sash holds only if it was at full HP)'],
  ['lucario', 'grimmsnarl', 'meteormash', {}, 'OHKO', 'Steel into Dark / Fairy; not through Reflect'],
  ['lucario', 'staraptorT', 'meteormash', {}, '2HKO', 'with Fake Out chip or Moonblast it KOs'],
  ['lucario', 'tsareena', 'closecombat', {}, 'OHKO', ''],
  ['ninetales', 'staraptorT', 'moonblast', {}, '2HKO', 'Fairy; Aurora Veil stays up behind it'],
  ['ninetales', 'staraptorT', 'blizzard', { weather: 'Snow' }, '2HKO', 'spread; never misses in his own snow'],
  ['ninetales', 'weavile', 'moonblast', {}, 'OHKO-ish', 'Fairy into Dark / Ice; Sash holds, Fake Out first'],
  ['ceruledge', 'tsareena', 'bitterblade', {}, 'OHKO', 'Fire into Grass'],
  ['ceruledge', 'basculegionf', 'poltergeist', {}, 'OHKO', 'Ghost into Water / Ghost'],
  ['ceruledge', 'volcarona', 'poltergeist', {}, '2HKO', 'Flash Fire makes it immune to his Fire moves'],
  ['milotic', 'volcarona', 'scald', {}, '2HKO', 'Water into Bug / Fire; Competitive after Intimidate / Spirit Break doubles it'],
  ['staraptor', 'rillaboom', 'bravebird', {}, 'OHKO', 'Flying into Grass; Rillaboom must not meet it unprotected'],
  ['staraptor', 'ninetales', 'bravebird', {}, 'survives only with Sash', 'no snow'],
  ['staraptor', 'ninetales', 'bravebird', { weather: 'Snow' }, 'survives', 'Ice types get +50% Defense in his own snow'],
  ['staraptor', 'lucario', 'closecombat', {}, 'OHKO', 'Fighting into Fighting / Steel; Lucario outspeeds it by 2 (180 vs 178) and can Protect'],
  ['staraptor', 'ceruledge', 'bravebird', {}, 'survives', ''],
  ['staraptor', 'gholdengo', 'bravebird', {}, 'survives', 'Steel resists Flying; Close Combat is a 0 (Ghost)'],
  ['volcarona', 'gholdengo', 'overheat', {}, 'OHKO', 'Steel is 2x weak to Fire'],
  ['volcarona', 'lucario', 'heatwave', {}, '63% OHKO', 'spread'],
  ['volcarona', 'rillaboom', 'overheat', {}, 'OHKO', ''],
  ['weavile', 'gholdengo', 'knockoff', {}, 'OHKO', 'Dark into Ghost, item boost; he outspeeds it (194 vs 149)'],
  ['weavile', 'rillaboom', 'tripleaxel', {}, 'OHKO', 'Ice into Grass'],
  ['basculegionf', 'ceruledge', 'shadowball', {}, '44% OHKO', 'Water moves are 2x too (Muddy Water 74–90%)'],
  ['basculegionf', 'gholdengo', 'shadowball', {}, 'OHKO', 'Ghost into Ghost; it moves second (130 vs 149)'],
  ['tauros', 'ninetales', 'ironhead', {}, 'Sash holds', 'Steel is 4x on Ice / Fairy (Sheer Force Life Orb worst case)'],
  ['tauros', 'ceruledge', 'rockslide', {}, '2HKO', 'spread; Rock into Fire / Ghost'],
  ['tsareena', 'lucario', 'highjumpkick', {}, 'OHKO', 'Fighting into Fighting / Steel'],
  ['tsareena', 'milotic', 'powerwhip', {}, '2HKO', 'Milotic Sitrus makes it a clean 2HKO'],
  ['empoleon', 'ceruledge', 'hydropump', {}, 'OHKO', 'Water into Fire'],
  ['jolteon', 'rillaboom', 'weatherball', { weather: 'Snow' }, '2HKO', 'Ice Weather Ball in the snow Ninetales sets (Jolteon is 200 Speed)'],
];
