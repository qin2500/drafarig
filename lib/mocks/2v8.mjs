// Mock opponent: Ning's (seat 2) team vs Calvin (seat 8), playoff round 2 (week of 2026-12-09), for Anthony to pilot in friendly mocks.
// Format: docs/research/strategy/mock-method.md §4. Written by hand from calcs, NOT by simulation (the sim slot was busy): teams, reasoning
// and the full tables are in docs/research/strategy/mock-ning-calvin.md; calc script docs/research/strategy/sp-assist/mock_ning_calvin.mjs.
// Calcs: the app engine (node docs/research/strategy/sp-assist/verify_curated.mjs). Both teams pass the vendored TeamValidator (gen9championsvgc2026regmc).

// Ning's sets (matchup-tuned, see departures)
// Calvin's sets: ladder (Smogon Reg M-C >= 1760) where there is data, his Week 1 Mega Staraptor; worst cases for Weavile (Knock Off / Triple Axel, Sash) and Tauros (Sheer Force, Life Orb)
const GHOLDENGO = { id: 'gholdengo', set: 'mock', ability: 'goodasgold', item: 'lifeorb', nature: 'Timid', sp: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 } };
const C_WEAVILE = { id: 'weavile', set: 'worst', ability: 'pressure', item: 'focussash', nature: 'Jolly', sp: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 } };
const C_GRIMMSNARL = { id: 'grimmsnarl', set: 'ladder', ability: 'prankster', item: 'lightclay', nature: 'Careful', sp: { hp: 32, atk: 0, def: 19, spa: 0, spd: 15, spe: 0 } };
const C_STARAPTORT = { id: 'staraptormega', set: 'ladder', ability: 'contrary', item: 'staraptite', nature: 'Jolly', sp: { hp: 29, atk: 1, def: 0, spa: 0, spd: 4, spe: 32 } };
const C_BASCULEGIONF = { id: 'basculegionf', set: 'ladder', ability: 'swiftswim', item: 'lifeorb', nature: 'Modest', sp: { hp: 0, atk: 0, def: 1, spa: 32, spd: 1, spe: 32 } };
const RILLABOOM = { id: 'rillaboom', set: 'mock', ability: 'grassysurge', item: 'miracleseed', nature: 'Adamant', sp: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 } };
const LUCARIO = { id: 'lucariomega', set: 'mock', ability: 'adaptability', item: 'lucarionite', nature: 'Jolly', sp: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 } };
const C_TSAREENA = { id: 'tsareena', set: 'ladder', ability: 'queenlymajesty', item: 'widelens', nature: 'Jolly', sp: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 } };
const NINETALES = { id: 'ninetalesalola', set: 'mock', ability: 'snowwarning', item: 'focussash', nature: 'Timid', sp: { hp: 1, atk: 0, def: 0, spa: 32, spd: 1, spe: 32 } };
const CERULEDGE = { id: 'ceruledge', set: 'mock', ability: 'flashfire', item: 'colburberry', nature: 'Adamant', sp: { hp: 32, atk: 32, def: 0, spa: 0, spd: 2, spe: 0 } };
const C_VOLCARONA = { id: 'volcarona', set: 'ladder', ability: 'flamebody', item: 'grassyseed', nature: 'Bold', sp: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 } };
const MILOTIC = { id: 'milotic', set: 'mock', ability: 'competitive', item: 'sitrusberry', nature: 'Bold', sp: { hp: 32, atk: 0, def: 32, spa: 0, spd: 2, spe: 0 } };
const C_STARAPTOR = { id: 'staraptormega', set: 'ladder', ability: 'contrary', item: 'staraptite', nature: 'Jolly', sp: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 } };
const C_TAUROS = { id: 'tauros', set: 'worst', ability: 'sheerforce', item: 'lifeorb', nature: 'Adamant', sp: { hp: 2, atk: 32, def: 0, spa: 0, spd: 0, spe: 32 } };
const C_EMPOLEON = { id: 'empoleon', set: 'ladder', ability: 'competitive', item: 'leftovers', nature: 'Modest', sp: { hp: 32, atk: 0, def: 0, spa: 32, spd: 2, spe: 0 } };
const C_JOLTEON = { id: 'jolteon', set: 'ladder', ability: 'voltabsorb', item: 'focussash', nature: 'Timid', sp: { hp: 2, atk: 0, def: 0, spa: 32, spd: 0, spe: 32 } };

export default {
  version: 1, coach: 'Ning', seat: 2, vs: 'Calvin', vsSeat: 8, week: 6, written: '2026-12-10',
  rosters: {
    x: ['rillaboom', 'gholdengo', 'milotic', 'lucario', 'ninetalesalola', 'ceruledge', 'spiritomb', 'toucannon', 'emolga', 'avalugghisui'],
    y: ['staraptor', 'grimmsnarl', 'volcarona', 'basculegionf', 'weavile', 'tsareena', 'tauros', 'alcremie', 'jolteon', 'empoleon'],
  },
  archetype: "Ning's Gholdengo / Rillaboom / Ceruledge / Alolan Ninetales core, with Mega Lucario as the Mega and Milotic as the Volcarona answer; variant B is his Trick Room six (Spiritomb) against Tailwind",
  assumptions: [
    "Hand-built from calcs, not simulated (no sim run: the heavy-job slot was busy). Treat the six as the strongest realistic one by calcs and by Ning's own draft style, not as a measured win rate.",
    "Calvin's likely six (judgement): Mega Staraptor, Grimmsnarl, Volcarona, Basculegion-F, Weavile + Tsareena (Tauros, Jolteon, Empoleon, Alcremie are the alternatives). Sets are ladder or worst case; Weavile, Tauros and Alcremie have no ladder data.",
    'League rules: Reg M-D mechanics but no new M-D items (Rock Slide 95% accuracy and 20% flinch are not in the app engine). Champions Stat Points, 66 total, 32 per stat. Closed sheets, Bo3.',
    'Ranges are without Light Screen / Reflect / Aurora Veil and without crits; through a screen they drop to roughly two thirds. Spread moves include the x0.75.',
    "Ning's own candidate sets (tools/sim/candidates/league/2-*.txt) never hold Lucarionite; Mega Lucario is added because it is his only Mega and the best attacker he has into Weavile, Grimmsnarl and Tsareena.",
  ],
  team: `Rillaboom @ Miracle Seed
Ability: Grassy Surge
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Fake Out
- Wood Hammer
- Grassy Glide
- U-turn

Gholdengo @ Life Orb
Ability: Good as Gold
Level: 50
EVs: 2 HP / 32 SpA / 32 Spe
Timid Nature
- Make It Rain
- Shadow Ball
- Nasty Plot
- Protect

Ceruledge @ Colbur Berry
Ability: Flash Fire
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Bitter Blade
- Poltergeist
- Shadow Sneak
- Protect

Ninetales-Alola @ Focus Sash
Ability: Snow Warning
Level: 50
EVs: 1 HP / 32 SpA / 1 SpD / 32 Spe
Timid Nature
- Aurora Veil
- Blizzard
- Moonblast
- Protect

Lucario @ Lucarionite
Ability: Inner Focus
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Close Combat
- Meteor Mash
- Bullet Punch
- Protect

Milotic @ Sitrus Berry
Ability: Competitive
Level: 50
EVs: 32 HP / 32 Def / 2 SpD
Bold Nature
- Scald
- Ice Beam
- Muddy Water
- Protect
`,
  departures: [
    { mon: 'lucario', what: 'Lucarionite (Mega Lucario) instead of Choice Scarf / Life Orb', why: 'His only Mega; Inner Focus blocks Mega Staraptor\'s Intimidate before it Megas, and Adaptability Close Combat deletes Weavile, Tsareena and Tauros' },
    { mon: 'gholdengo', what: 'Life Orb Timid, Make It Rain + Shadow Ball (no Scarf)', why: 'Scarf cuts Make It Rain on Grimmsnarl from 98–117% to 75–90% and on Weavile to 122–144%; the Life Orb version still beats Basculegion-F and Tsareena for Speed' },
    { mon: 'ceruledge', what: 'Colbur Berry, Poltergeist instead of Swords Dance, 32 HP / 32 Atk', why: "Colbur halves Weavile Knock Off and Grimmsnarl's Dark moves; Poltergeist OHKOs Basculegion-F (145–170%); Flash Fire eats Volcarona's Fire moves" },
    { mon: 'milotic', what: 'Bold 32 HP / 32 Def, Scald / Ice Beam / Muddy Water instead of Coil', why: "Calvin's attackers are physical (Staraptor, Weavile, Tsareena); Competitive turns Intimidate and Spirit Break into +2 SpA; Scald is its only real hit on Volcarona (45–54%)" },
    { mon: 'ninetales', what: 'Focus Sash Timid: Aurora Veil / Blizzard / Moonblast / Protect', why: 'Sash lets Veil go up against Weavile / Jolteon speed; snow halves Mega Staraptor Brave Bird on it (91–109% down to 62–73%)' },
    { mon: 'rillaboom', what: 'Fake Out + U-turn, Adamant 32 HP / 32 Atk', why: "Fake Out stops Staraptor's Tailwind; U-turn is the exit from Brave Bird (114–136% OHKO)" },
  ],
  variants: [{
    name: "B: Trick Room (Spiritomb + Ninetales Light Clay)",
    note: "Ning's own six shape (Ceruledge, Rillaboom, Spiritomb, Gholdengo, Lucario, Ninetales) with Mega Lucario. It answers Mega Staraptor's Tailwind: under Trick Room his side moves last, and Spiritomb is immune to Close Combat. It loses Milotic, so Volcarona is Ceruledge's job (Flash Fire) and a Snarl / Will-O-Wisp plan. Lead Spiritomb + Rillaboom (Fake Out the Tailwind user, Trick Room); Light Clay Aurora Veil is the second plan when Tsareena blocks Fake Out.",
    team: `Spiritomb @ Roseli Berry
Ability: Infiltrator
Level: 50
EVs: 2 HP / 32 Def / 32 SpD
Relaxed Nature
- Trick Room
- Foul Play
- Will-O-Wisp
- Snarl

Ceruledge @ Colbur Berry
Ability: Flash Fire
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Brave Nature
- Bitter Blade
- Poltergeist
- Swords Dance
- Protect

Rillaboom @ Miracle Seed
Ability: Grassy Surge
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Brave Nature
- Fake Out
- Wood Hammer
- Grassy Glide
- Protect

Gholdengo @ Life Orb
Ability: Good as Gold
Level: 50
EVs: 32 HP / 32 SpA / 2 SpD
Quiet Nature
- Make It Rain
- Shadow Ball
- Nasty Plot
- Protect

Lucario @ Lucarionite
Ability: Inner Focus
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Brave Nature
- Close Combat
- Meteor Mash
- Bullet Punch
- Protect

Ninetales-Alola @ Light Clay
Ability: Snow Warning
Level: 50
EVs: 1 HP / 32 SpA / 1 SpD / 32 Spe
Timid Nature
- Aurora Veil
- Blizzard
- Moonblast
- Protect
`,
  }],
  pilotNotes: {
    wins: "Win the first two turns and Calvin's speed stops mattering. Rillaboom Fake Out on Mega Staraptor stops Tailwind; Gholdengo Make It Rain hits both of his leads (Grimmsnarl 98–117%, Weavile 159–188%, Staraptor 57–67%). Mega Lucario outspeeds Mega Staraptor by 2 (180 vs 178), is immune to its Intimidate before the Mega, and one Close Combat / Meteor Mash ends Weavile, Tsareena or Grimmsnarl. Keep Ceruledge and Milotic for Volcarona, whose Overheat / Heat Wave deletes everything else on our side.",
    leads: [
      { ours: ['rillaboom', 'gholdengo'], t1: 'Rillaboom Fake Out the Tailwind user (Mega Staraptor if it leads, else Weavile); Gholdengo Make It Rain (spread: Grimmsnarl 98–117%, Weavile 159–188% but its Sash leaves 1 HP).', t2: 'Wood Hammer or Grassy Glide finish what Sash left; Gholdengo Shadow Ball for Basculegion-F (OHKO). Pivot Rillaboom out with U-turn before a Brave Bird.', note: "default vs Staraptor + Grimmsnarl / Weavile. Tsareena on the field blocks Fake Out (Queenly Majesty): use lead 3 instead" },
      { ours: ['ceruledge', 'milotic'], t1: 'Milotic Scald Volcarona (45–54%); Ceruledge soaks up Heat Wave / Overheat (Flash Fire: immune, then boosted). Intimidate and Spirit Break give Milotic +2 SpA.', t2: 'Ceruledge Bitter Blade (Weavile OHKO, Tsareena OHKO) or Poltergeist (Basculegion-F, Volcarona 49–58%); Milotic Scald again for the KO.', note: 'when Volcarona is in his six and leads' },
      { ours: ['ninetales', 'lucario'], t1: 'Ninetales Aurora Veil (snow arrives on entry; Sash in hand); Lucario Mega + Bullet Punch / Close Combat into Weavile, or Meteor Mash on Grimmsnarl (OHKO, not through Reflect).', t2: 'Moonblast / Blizzard (Staraptor 57–68%) with Lucario Meteor Mash (59–71%): together a KO on Mega Staraptor.', note: "vs Tsareena (blocks Fake Out) or a Tailwind lead; Lucario Protects the turn Staraptor's Close Combat (163–193% OHKO) can come" },
    ],
    back: ['ceruledge', 'milotic'],
    theyTry: [
      'Mega Staraptor Tailwind T1, then Brave Bird / Close Combat with doubled Speed: Rillaboom (114–136%) and Lucario (163–193%) die, Ninetales only survives in snow',
      'Volcarona Heat Wave / Overheat into our Rillaboom, Gholdengo, Lucario and Ninetales (all weak to Fire); Rage Powder to pull attacks',
      'Weavile Knock Off on Gholdengo (OHKO 100–118%, it is faster 194 vs 149), Ice Shard / Triple Axel on Rillaboom',
      'Basculegion-F Shadow Ball / Muddy Water on Ceruledge and Gholdengo (OHKO / 74–90%)',
      "Tsareena Queenly Majesty to blank Fake Out and Grassy Glide; Tauros Iron Head on Ninetales (4x) and Rock Slide on Ceruledge (66–79%); Grimmsnarl screens (Light Clay)",
    ],
    ifThen: [
      { if: 'he leads Mega Staraptor', do: 'Fake Out it with Rillaboom (no Tailwind), Gholdengo Make It Rain, then Lucario / Moonblast to finish; do not leave Rillaboom in front of Brave Bird afterwards' },
      { if: 'he sets Tailwind', do: 'Protect the threatened slot for the turns it matters, or (variant B) set Trick Room the same turn: his side then moves last' },
      { if: 'Volcarona is on the field', do: 'Switch Rillaboom / Gholdengo / Lucario / Ninetales out of Heat Wave range; bring Ceruledge (immune, then boosted) or Milotic in. Overheat OHKOs all four' },
      { if: 'Tsareena is on his side', do: 'No Fake Out and no Grassy Glide priority: lead Ninetales + Lucario instead, and Moonblast / Ceruledge Bitter Blade it (OHKO 113–134%)' },
      { if: 'Weavile leads', do: 'Fake Out it (or Gholdengo Protect the first turn), then Close Combat / Bullet Punch / Bitter Blade; Sash means two hits, Knock Off on Gholdengo is a clean OHKO' },
      { if: 'Grimmsnarl sets Light Screen / Reflect', do: 'Gholdengo Make It Rain and Lucario Meteor Mash lose the OHKO (about two thirds of 98–129%); hit it before the screens or go for the others' },
    ],
  },
  calcs: [
    { attacker: GHOLDENGO, defender: C_WEAVILE, move: 'makeitrain', field: {}, range: '159.2–187.8%', verdict: 'OHKO (Sash: 1 HP left)', why: 'spread, also hits his partner; Focus Sash leaves it at 1 HP from full' },
    { attacker: GHOLDENGO, defender: C_GRIMMSNARL, move: 'makeitrain', field: {}, range: '98.0–117.3%', verdict: 'OHKO 94%', why: 'spread; NOT through Light Screen' },
    { attacker: GHOLDENGO, defender: C_STARAPTORT, move: 'makeitrain', field: {}, range: '56.6–66.7%', verdict: '2HKO', why: 'spread; with Moonblast or Meteor Mash it KOs' },
    { attacker: GHOLDENGO, defender: C_BASCULEGIONF, move: 'shadowball', field: {}, range: '115.9–137.4%', verdict: 'OHKO', why: 'Ghost into Water / Ghost' },
    { attacker: RILLABOOM, defender: C_BASCULEGIONF, move: 'woodhammer', field: {}, range: '187.7–221.5%', verdict: 'OHKO', why: 'Grass into Water; Fake Out first if it is slower' },
    { attacker: LUCARIO, defender: C_WEAVILE, move: 'closecombat', field: {}, range: '571.4–674.8%', verdict: 'OHKO', why: 'Adaptability Close Combat into a 4x weakness (Sash holds only if it was at full HP)' },
    { attacker: LUCARIO, defender: C_GRIMMSNARL, move: 'meteormash', field: {}, range: '128.7–152.5%', verdict: 'OHKO', why: 'Steel into Dark / Fairy; not through Reflect' },
    { attacker: LUCARIO, defender: C_STARAPTORT, move: 'meteormash', field: {}, range: '59.3–70.9%', verdict: '2HKO', why: 'with Fake Out chip or Moonblast it KOs' },
    { attacker: LUCARIO, defender: C_TSAREENA, move: 'closecombat', field: {}, range: '102.0–120.8%', verdict: 'OHKO', why: '' },
    { attacker: NINETALES, defender: C_STARAPTORT, move: 'moonblast', field: {}, range: '66.7–79.4%', verdict: '2HKO', why: 'Fairy; Aurora Veil stays up behind it' },
    { attacker: NINETALES, defender: C_STARAPTORT, move: 'blizzard', field: { weather: 'Snow' }, range: '57.1–67.7%', verdict: '2HKO', why: 'spread; never misses in his own snow' },
    { attacker: NINETALES, defender: C_WEAVILE, move: 'moonblast', field: {}, range: '91.2–110.2%', verdict: 'OHKO-ish', why: 'Fairy into Dark / Ice; Sash holds, Fake Out first' },
    { attacker: CERULEDGE, defender: C_TSAREENA, move: 'bitterblade', field: {}, range: '112.8–134.2%', verdict: 'OHKO', why: 'Fire into Grass' },
    { attacker: CERULEDGE, defender: C_BASCULEGIONF, move: 'poltergeist', field: {}, range: '144.6–170.3%', verdict: 'OHKO', why: 'Ghost into Water / Ghost' },
    { attacker: CERULEDGE, defender: C_VOLCARONA, move: 'poltergeist', field: {}, range: '49.0–58.3%', verdict: '2HKO', why: 'Flash Fire makes it immune to his Fire moves' },
    { attacker: MILOTIC, defender: C_VOLCARONA, move: 'scald', field: {}, range: '44.8–54.2%', verdict: '2HKO', why: 'Water into Bug / Fire; Competitive after Intimidate / Spirit Break doubles it' },
    { attacker: C_STARAPTOR, defender: RILLABOOM, move: 'bravebird', field: {}, range: '114.0–136.2%', verdict: 'OHKO', why: 'Flying into Grass; Rillaboom must not meet it unprotected' },
    { attacker: C_STARAPTOR, defender: NINETALES, move: 'bravebird', field: {}, range: '91.3–108.7%', verdict: 'survives only with Sash', why: 'no snow' },
    { attacker: C_STARAPTOR, defender: NINETALES, move: 'bravebird', field: { weather: 'Snow' }, range: '62.4–73.2%', verdict: 'survives', why: 'Ice types get +50% Defense in his own snow' },
    { attacker: C_STARAPTOR, defender: LUCARIO, move: 'closecombat', field: {}, range: '163.3–193.2%', verdict: 'OHKO', why: 'Fighting into Fighting / Steel; Lucario outspeeds it by 2 (180 vs 178) and can Protect' },
    { attacker: C_STARAPTOR, defender: CERULEDGE, move: 'bravebird', field: {}, range: '71.4–84.6%', verdict: 'survives', why: '' },
    { attacker: C_STARAPTOR, defender: GHOLDENGO, move: 'bravebird', field: {}, range: '34.8–40.9%', verdict: 'survives', why: 'Steel resists Flying; Close Combat is a 0 (Ghost)' },
    { attacker: C_VOLCARONA, defender: GHOLDENGO, move: 'overheat', field: {}, range: '124.4–147.6%', verdict: 'OHKO', why: 'Steel is 2x weak to Fire' },
    { attacker: C_VOLCARONA, defender: LUCARIO, move: 'heatwave', field: {}, range: '93.9–111.6%', verdict: '63% OHKO', why: 'spread' },
    { attacker: C_VOLCARONA, defender: RILLABOOM, move: 'overheat', field: {}, range: '119.8–142.0%', verdict: 'OHKO', why: '' },
    { attacker: C_WEAVILE, defender: GHOLDENGO, move: 'knockoff', field: {}, range: '100.0–118.3%', verdict: 'OHKO', why: 'Dark into Ghost, item boost; he outspeeds it (194 vs 149)' },
    { attacker: C_WEAVILE, defender: RILLABOOM, move: 'tripleaxel', field: {}, range: '104.3–124.6%', verdict: 'OHKO', why: 'Ice into Grass' },
    { attacker: C_BASCULEGIONF, defender: CERULEDGE, move: 'shadowball', field: {}, range: '90.1–107.1%', verdict: '44% OHKO', why: 'Water moves are 2x too (Muddy Water 74–90%)' },
    { attacker: C_BASCULEGIONF, defender: GHOLDENGO, move: 'shadowball', field: {}, range: '106.1–128.7%', verdict: 'OHKO', why: 'Ghost into Ghost; it moves second (130 vs 149)' },
    { attacker: C_TAUROS, defender: NINETALES, move: 'ironhead', field: {}, range: '240.9–285.9%', verdict: 'Sash holds', why: 'Steel is 4x on Ice / Fairy (Sheer Force Life Orb worst case)' },
    { attacker: C_TAUROS, defender: CERULEDGE, move: 'rockslide', field: {}, range: '65.9–78.6%', verdict: '2HKO', why: 'spread; Rock into Fire / Ghost' },
    { attacker: C_TSAREENA, defender: LUCARIO, move: 'highjumpkick', field: {}, range: '107.5–126.5%', verdict: 'OHKO', why: 'Fighting into Fighting / Steel' },
    { attacker: C_TSAREENA, defender: MILOTIC, move: 'powerwhip', field: {}, range: '81.2–96.0%', verdict: '2HKO', why: 'Milotic Sitrus makes it a clean 2HKO' },
    { attacker: C_EMPOLEON, defender: CERULEDGE, move: 'hydropump', field: {}, range: '102.2–119.8%', verdict: 'OHKO', why: 'Water into Fire' },
    { attacker: C_JOLTEON, defender: RILLABOOM, move: 'weatherball', field: { weather: 'Snow' }, range: '64.7–76.3%', verdict: '2HKO', why: 'Ice Weather Ball in the snow Ninetales sets (Jolteon is 200 Speed)' },
  ],

};
