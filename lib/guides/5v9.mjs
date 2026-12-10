// Guide: Anthony (seat 5) vs DingDing (seat 9), playoff round 2 (Bo3, closed sheets). App-engine calcs only; nothing simmed (sims pending).
// Our six: docs/research/strategy/mock-taro-playoff.md "Our six" with Kangaskhan changed (tools/sim/candidates/dingding/opp.json, arm o02).

const SP = (hp, atk, def, spa, spd, spe) => ({ hp, atk, def, spa, spd, spe });
// Ours (o02)
const SINI = { id: 'sinistcha', set: 'ours', ability: 'hospitality', item: 'occaberry', nature: 'Bold', sp: SP(32, 0, 14, 0, 20, 0) };
const KANGA = { id: 'kangaskhan', set: 'ours', ability: 'scrappy', item: 'silkscarf', nature: 'Adamant', sp: SP(32, 32, 0, 0, 0, 2) };
const TOAD = { id: 'politoed', set: 'ours', ability: 'drizzle', item: 'sitrusberry', nature: 'Modest', sp: SP(32, 0, 2, 32, 0, 0) };
const CONK = { id: 'conkeldurr', set: 'ours', ability: 'guts', item: 'lifeorb', nature: 'Brave', sp: SP(32, 32, 0, 0, 2, 0) };
const CONK_IF = { ...CONK, ability: 'ironfist' };
const ARC = { id: 'archaludon', set: 'ours', ability: 'stamina', item: 'leftovers', nature: 'Modest', sp: SP(2, 0, 0, 32, 0, 32) };
const ZARD = { id: 'charizardmegay', set: 'ours', item: 'charizarditey', nature: 'Modest', sp: SP(32, 0, 0, 32, 2, 0) };
// DingDing: his modelled sets (opp.json dd01–dd12; guesses from learnsets and his old league teams, not observed)
const W = (id, ability, item, nature, sp) => ({ id, set: 'worst', ability, item, nature, sp });
const WHIM = W('whimsicott', 'prankster', 'focussash', 'Timid', SP(2, 0, 0, 32, 0, 32));
const BASC = W('basculegion', 'swiftswim', 'mysticwater', 'Adamant', SP(2, 32, 0, 0, 0, 32));
const KING = W('kingambit', 'defiant', 'lifeorb', 'Adamant', SP(32, 32, 0, 0, 2, 0));
const ZORO = W('zoroarkhisui', 'illusion', 'choicescarf', 'Timid', SP(2, 0, 0, 32, 0, 32));
const GLIMM = W('glimmoramega', '', 'glimmoranite', 'Timid', SP(2, 0, 0, 32, 0, 32));
const MALM = W('malamarmega', '', 'malamarite', 'Jolly', SP(2, 32, 0, 0, 0, 32));
const MALM_B = W('malamarmega', '', 'malamarite', 'Brave', SP(32, 32, 0, 0, 0, 2));
const RAIN = { weather: 'Rain' }, SUN = { weather: 'Sun' };

// calcs are listed once; threats point at them by name (index into the raw array)
const calcs = [], C = {};
const K = (key, attacker, defender, move, range, verdict, a7 = '', a8 = {}) => { C[key] = calcs.length; calcs.push({ attacker, defender, move, field: typeof a7 === 'object' ? a7 : a8, range, verdict, ...(typeof a7 === 'string' && a7 ? { why: a7 } : {}) }); };
K('foWhim', KANGA, WHIM, 'fakeout', '30.7–37.2%', 'Chip');
K('hwWhim', ZARD, WHIM, 'heatwave', '216.1–255.5%', 'OHKO', SUN);
K('lrWhim', KANGA, WHIM, 'lastresort', '105.8–125.5%', 'OHKO (after Fake Out)');
K('foZoro', KANGA, ZORO, 'fakeout', '41.7–50.0%', 'Chip');
K('lrZoro', KANGA, ZORO, 'lastresort', '143.9–170.5%', 'OHKO');
K('foBasc', KANGA, BASC, 'fakeout', '26.4–32.0%', 'Chip');
K('lrBasc', KANGA, BASC, 'lastresort', '91.4–108.1%', '50% OHKO');
K('wbGlimm', TOAD, GLIMM, 'weatherball', '143.8–170.0%', 'OHKO', RAIN);
K('fcGlimm', ARC, GLIMM, 'flashcannon', '95.0–112.5%', '69% OHKO');
K('pgZard', GLIMM, ZARD, 'powergem', '194.6–229.2%', 'OHKO');
K('epArc', GLIMM, ARC, 'earthpower', '97.0–115.0%', '81% OHKO');
K('wcZard', BASC, ZARD, 'wavecrash', '162.2–191.4%', 'OHKO');
K('wcZardSun', BASC, ZARD, 'wavecrash', '81.1–95.1%', 'No KO', SUN);
K('wcZardRain', BASC, ZARD, 'wavecrash', '243.2–286.5%', 'OHKO', RAIN);
K('wcKangaRain', BASC, KANGA, 'wavecrash', '103.8–123.1%', 'OHKO', RAIN);
K('wcConkRain', BASC, CONK, 'wavecrash', '90.6–106.6%', '38% OHKO', RAIN);
K('esBasc', ARC, BASC, 'electroshot', '152.3–179.7%', 'OHKO', RAIN);
K('tbBasc', ARC, BASC, 'thunderbolt', '70.1–83.2%', '2HKO');
K('dpMalm', CONK, MALM, 'drainpunch', '66.9–79.1%', '2HKO');
K('dpMalmIF', CONK_IF, MALM, 'drainpunch', '79.8–93.9%', '2HKO');
K('spConk', MALM_B, CONK, 'superpower', '31.6–37.3%', 'Chip');
K('dpKing', CONK, KING, 'drainpunch', '160.9–190.8%', 'OHKO');
K('lkArc', KING, ARC, 'lowkick', '65.3–77.8%', '2HKO');
K('kcSini', KING, SINI, 'kowtowcleave', '93.3–111.2%', '62.5% OHKO');

export default {
  version: 2, pov: 5, opp: 9, coach: 'DingDing', week: null, written: '2026-12-10',
  rosters: {
    ours: ['charizard', 'sinistcha', 'kangaskhan', 'politoed', 'conkeldurr', 'archaludon', 'morpeko', 'rotomfan', 'simipour', 'stunfiskgalar'],
    theirs: ['whimsicott', 'glimmora', 'vanilluxe', 'audino', 'malamar', 'zoroarkhisui', 'basculegion', 'kingambit', 'samurott', 'avalugg'],
  },
  overview: {
    archetype: 'Tailwind or Trick Room, with Basculegion, Kingambit, Glimmora and a Mega (Malamar, Glimmora or Audino) behind Prankster Whimsicott',
    summary: [
      'Whimsicott is in eleven of his twelve modelled teams. It brings Prankster Tailwind, Taunt, Encore and Trick Room reversal at 184 Speed (Focus Sash on every set).',
      'Basculegion is the way we lose. With Tailwind, or with rain (our Politoed doubles its Speed), Wave Crash OHKOs Charizard outside sun and Kangaskhan or Conkeldurr in rain. Mega Glimmora (168 Speed) and Mega Malamar (154 Speed) both outrun our whole team.',
    ],
    roster: [
      { id: 'whimsicott', role: 'Prankster Tailwind / Taunt / Encore / Trick Room; Focus Sash; Moonblast', tier: 'core' },
      { id: 'basculegion', role: 'Swift Swim (rain) or Tailwind; Wave Crash, Aqua Jet, Last Respects', tier: 'core' },
      { id: 'kingambit', role: 'Sucker Punch, Kowtow Cleave, Low Kick; Quick Guard; Stealth Rock on some sets', tier: 'core' },
      { id: 'glimmora', role: 'Stealth Rock; Power Gem, Earth Power; Mega: 168 Speed, Adaptability', tier: 'core' },
      { id: 'malamar', role: 'Mega Malamar: Contrary Superpower, Knock Off, Rock Slide; Psych Up and Trick Room on some sets', tier: 'core' },
      { id: 'zoroarkhisui', role: 'Illusion; Choice Scarf Hyper Voice, Bitter Malice, Taunt, Icy Wind', tier: 'likely' },
      { id: 'audino', role: 'Trick Room setter (Mega on dd09); Heal Pulse, Thunderbolt', tier: 'likely' },
      { id: 'avalugg', role: 'Anti-Trick Room wall; Wide Guard, Rock Slide, Body Press; slow', tier: 'likely' },
    ],
    likely: [
      { label: 'dd11 Tailwind + Mega Malamar', ids: ['whimsicott', 'malamar', 'kingambit', 'basculegion', 'glimmora', 'zoroarkhisui'], share: 'about 13%' },
      { label: 'dd12 Trick Room + Mega Malamar', ids: ['audino', 'malamar', 'avalugg', 'kingambit', 'glimmora', 'whimsicott'], share: 'about 12%' },
    ],
  },
  threats: [
    { id: 'basculegion', title: 'Basculegion with Tailwind (or our rain)', why: 'Wave Crash OHKOs Charizard outside sun (162.2–191.4%); an Adaptability Life Orb set does even in sun (115–138%). And, with our rain on, Kangaskhan (103.8–123.1%) and nearly Conkeldurr (90.6–106.6%). Swift Swim makes rain a 260 Speed Basculegion. Basculegion + Tailwind is how we lose.',
      answer: 'Fake Out Whimsicott before Tailwind goes up. Never set rain for Basculegion. Mega Charizard\'s sun halves Wave Crash (81.1–95.1%). Archaludon outspeeds the 130 Speed set: Thunderbolt 70.1–83.2%; Kangaskhan Last Resort 91.4–108.1%.', calc: C.wcZard },
    { id: 'glimmora', title: 'Mega Glimmora', why: 'Speed 168 outruns our whole team. Power Gem OHKOs Charizard (194.6–229.2%) and Earth Power OHKOs Archaludon 81% of the time (97.0–115.0%). Stealth Rock also takes 50% off Charizard on entry, and Charizard\'s Fire is resisted by it.',
      answer: 'Politoed rain Weather Ball is the only clean OHKO (143.8–170.0%); Archaludon Flash Cannon is 69% (95.0–112.5%). Fake Out it on turn 1 and bring Politoed for the preview that shows Glimmora. Keep rain brief: it doubles Basculegion.', calc: C.pgZard },
    { id: 'whimsicott', title: 'Whimsicott: Tailwind, Taunt, Encore', why: 'Prankster support at 184 Speed with a Focus Sash. Taunt or Encore stops our Trick Room, and Tailwind gives Basculegion and Glimmora the turn.',
      answer: 'Kangaskhan Fake Out (30.7–37.2%) flinches it (+3 beats Prankster +1) and breaks the Sash; Charizard Heat Wave then KOs (216.1–255.5%). Last Resort alone also does 105.8–125.5%.', calc: C.foWhim },
    { id: 'malamar', title: 'Mega Malamar: Contrary', why: 'Speed 154 beats our whole team. Superpower becomes +1 Atk and +1 Def, so each Superpower makes it harder to kill. Any stat drop from us (Flash Cannon, Icy Wind) boosts it instead.',
      answer: 'Conkeldurr Drain Punch (66.9–79.1%, Iron Fist 79.8–93.9%) beats it 1v1; its Superpower does 31.6–37.3% to Conkeldurr and nothing to Sinistcha (Ghost). Politoed Haze resets the boosts.', calc: C.dpMalm },
    { id: 'kingambit', title: 'Kingambit: Sucker Punch, Low Kick', why: 'Low Kick 2HKOs Archaludon (65.3–77.8%), not a 3HKO. Kowtow Cleave never misses: 93.3–111.2% on Sinistcha; Sucker Punch is close behind. Quick Guard on some sets stops Fake Out.',
      answer: 'Conkeldurr Drain Punch OHKOs it (160.9–190.8%) unless it holds Chople or Shuca. Defiant: never drop its stats.', calc: C.lkArc },
    { id: 'zoroarkhisui', title: 'Zoroark-Hisui behind Illusion', why: 'It shows as his last slot and is Normal/Ghost. Choice Scarf Bitter Malice hits Sinistcha hard; Taunt and Icy Wind also on the set.',
      answer: 'Scrappy Kangaskhan hits it: Fake Out 41.7–50.0%, Last Resort OHKOs (143.9–170.5%). Conkeldurr punches do nothing to it.', calc: C.lrZoro },
  ],
  team: {
    summary: [
      'Mega Charizard Y (sun halves Basculegion\'s Wave Crash), Kangaskhan with Scrappy Fake Out and Last Resort, Sinistcha Trick Room, Conkeldurr as the Trick Room cleaner, Archaludon and Politoed as the specific answers. Charizard is the one Mega; Kangaskhan does not Mega.',
      'Open choices for Anthony (not decided): Archaludon Thunderbolt, Thunder Wave or Electro Shot; Conkeldurr Iron Fist or Guts; Sinistcha Mental Herb or Occa Berry. The pasted set uses the o02 base: Electro Shot, Guts, Occa Berry.',
    ],
    evidence: 'Calcs only. No sim results yet (sims pending).',
    members: [
      { id: 'kangaskhan', role: 'Lead: Fake Out the Whimsicott (or Taunt user), then Last Resort', why: 'Scrappy hits Zoroark-Hisui and Basculegion through their Ghost typing. Last Resort needs Fake Out used first, so Kangaskhan has only two moves and one clean turn of Fake Out.', spread: 'Adamant 32 HP / 32 Atk / 2 Spe, Silk Scarf: 112 Speed' },
      { id: 'charizard', role: 'Lead: Mega on turn 1 for the sun', why: 'Sun halves Wave Crash and takes Swift Swim away; Heat Wave KOs Whimsicott after the Fake Out chip. It leads because Stealth Rock (Glimmora, Kingambit) costs it 50% on a later entry. It cannot stand Power Gem (Mega Glimmora) or Wave Crash outside sun.', spread: 'Modest 32 HP / 32 SpA / 2 SpD: 120 Speed as Mega' },
      { id: 'sinistcha', role: 'Back: Trick Room, Rage Powder', why: 'Lead B Trick Room, or the second Trick Room that reverses his. Immune to Superpower and Fake Out (Ghost). None of his modelled sets has a Fire move, so Occa is insurance; Mental Herb blocks the first Taunt or Encore.', spread: 'Bold 32 HP / 14 Def / 20 SpD: 90 Speed' },
      { id: 'conkeldurr', role: 'Back: Drain Punch, Mach Punch, Ice Punch', why: 'Fastest mon under Trick Room (58 Speed). Beats Mega Malamar 1v1 and OHKOs Kingambit. Guts has no status to use (Flame Orb banned). Iron Fist adds x1.2 to every punch.', spread: 'Brave 32 HP / 32 Atk / 2 SpD, Life Orb: 58 Speed' },
      { id: 'archaludon', role: 'Back: answer to Basculegion, Zoroark and Glimmora cleanup', why: 'Electro Shot OHKOs Basculegion but only in rain, and rain is bad here (Swift Swim); elsewhere it charges a turn. Thunderbolt is 70.1–83.2% with no charge. Thunder Wave slows Basculegion for the Tailwind turns. Earth Power from Mega Glimmora OHKOs it 81% of the time.', spread: 'Modest 2 HP / 32 SpA / 32 Spe, Leftovers: 137 Speed' },
      { id: 'politoed', role: 'Preview swap: Mega Glimmora', why: 'Drizzle plus Weather Ball is our only clean OHKO on Mega Glimmora, but rain doubles Basculegion. Bring it only when Glimmora is in his six, and let Charizard\'s Mega sun overwrite the rain.', spread: 'Modest 32 HP / 2 Def / 32 SpA, Sitrus: 90 Speed' },
    ],
  },
  assumptions: [
    'Playoff round 2, Bo3, closed sheets. League rules: Reg M-D mechanics, M-D items banned (so no Power Herb).',
    'Status: calcs only. Nothing here is simmed yet; sims are pending.',
    'His sets are the twelve modelled teams dd01–dd12 (tools/sim/candidates/dingding/opp.json): guesses from learnsets and his old league teams, not observed. Basculegion Adamant Mystic Water (130 Speed); Mega Glimmora Timid (168); Mega Malamar Jolly (154) or Brave bulky; Kingambit Life Orb. Calcs: doubles, spread x0.75, full HP, no crits, no Helping Hand.',
    'Open choices, not decisions: Archaludon Thunderbolt / Thunder Wave / Electro Shot; Conkeldurr Iron Fist / Guts; Sinistcha Mental Herb / Occa Berry.',
    'Corrections to the league chat (Klein): Imprison cannot stop our Trick Room (none of his ten learns both Imprison and Trick Room); Kingambit Low Kick 2HKOs Archaludon, not a 3HKO; Mega Malamar (154) is faster than our whole team.',
  ],
  remember: [
    'Whimsicott (in eleven of twelve sixes): lead Kangaskhan + Charizard, Fake Out Whimsicott (+3 beats Prankster Tailwind +1) and Heat Wave it.',
    'Basculegion + Tailwind is the loss condition. Never set rain except to KO Mega Glimmora.',
    'Mega Glimmora outspeeds us (168); Power Gem OHKOs Charizard. Bring Politoed for the rain Weather Ball.',
    'Mega Malamar has Contrary: no stat-dropping moves into it. Conkeldurr beats it, Sinistcha is immune to Superpower, Haze resets it.',
    'Zoroark-Hisui under Illusion: Scrappy Fake Out and Last Resort hit it; Last Resort OHKOs.',
    'Taunt (Whimsicott, Kingambit, Zoroark-H, Malamar, Vanilluxe, Samurott) and Encore (Whimsicott, Audino, Samurott) stop our Trick Room.',
  ],
  bring: {
    six: ['charizard', 'sinistcha', 'kangaskhan', 'politoed', 'conkeldurr', 'archaludon'],
    bench: [
      { id: 'morpeko', why: 'Fake Out is covered by Kangaskhan.' },
      { id: 'simipour', why: 'Out (Anthony\'s rule: stats too low).' },
      { id: 'stunfiskgalar', why: 'Out (Anthony\'s rule: stats too low).' },
    ],
    mega: { id: 'charizard', why: 'Charizard is the Mega (Charizardite Y): turn-1 sun halves Wave Crash and removes Swift Swim. Kangaskhan does not Mega.' },
  },
  previews: [
    { if: 'their 6 includes Whimsicott (eleven of twelve sixes)', bring4: ['kangaskhan', 'charizard', 'sinistcha', 'conkeldurr'], lead: ['kangaskhan', 'charizard'],
      note: 'Default. Lead A: Fake Out Whimsicott, Mega Charizard Heat Wave. Sinistcha + Conkeldurr behind for Trick Room or a Trick Room reversal.' },
    { if: 'their 6 includes Glimmora (the Mega is possible)', bring4: ['kangaskhan', 'charizard', 'politoed', 'conkeldurr'], lead: ['kangaskhan', 'charizard'],
      note: 'Politoed replaces Sinistcha (no Lead B). Weather Ball in rain is the only clean OHKO on Mega Glimmora. Bring Politoed in only for that and let Charizard\'s sun take the rain back; rain doubles Basculegion.' },
    { if: 'their 6 is heavy Trick Room (Audino, Malamar, Avalugg; dd02, dd09, dd12)', bring4: ['kangaskhan', 'charizard', 'conkeldurr', 'sinistcha'], lead: ['kangaskhan', 'charizard'],
      note: 'Keep Charizard and Conkeldurr. Fake Out the setter; Sinistcha\'s own Trick Room reverses his if it goes up.' },
  ],
  leads: [
    { ours: ['kangaskhan', 'charizard'], vs: ['whimsicott', 'basculegion'],
      t1: 'Kangaskhan Fake Out Whimsicott (30.7–37.2%): no Tailwind, no Sash. Charizard Mega Evolves (sun) and Heat Wave KOs Whimsicott (216.1–255.5%). If Basculegion moves first, sun makes Wave Crash 81.1–95.1% instead of 162.2–191.4%.',
      t2: 'Kangaskhan Last Resort: Basculegion 91.4–108.1% (50% OHKO), Kingambit only chip. Charizard Weather Ball or Heat Wave on the rest.',
      t3: 'Conkeldurr or Sinistcha in after a faint. Archaludon Thunderbolt for a remaining Basculegion.',
      ifs: ['Whimsicott Protects turn 1 → Fake Out wasted, Tailwind next turn: Thunder Wave or Trick Room', 'Kingambit Quick Guard stops Fake Out'] },
    { ours: ['kangaskhan', 'charizard'], vs: ['whimsicott', 'glimmora'],
      t1: 'Fake Out Glimmora if it can Mega (Power Gem OHKOs Charizard, 194.6–229.2%); Charizard Weather Ball or Heat Wave on the other mon. Fire is resisted by Glimmora.',
      t2: 'Politoed in for Charizard: rain Weather Ball OHKOs Mega Glimmora (143.8–170.0%). Last Resort the rest.',
      ifs: ['Stealth Rock up: Charizard must not switch back in'] },
    { ours: ['kangaskhan', 'sinistcha'], vs: ['whimsicott', 'kingambit'],
      t1: 'Lead B: Fake Out the Taunt user (Whimsicott, Kingambit, Zoroark-H, Malamar), Sinistcha Trick Room. Mental Herb (option) blocks the first Taunt or Encore.',
      t2: 'Under Trick Room Conkeldurr (58) is among the first to move: Drain Punch OHKOs Kingambit (160.9–190.8%) and beats Mega Malamar.',
      t3: 'Last Resort on whatever is left; Sinistcha Rage Powder.',
      ifs: ['Encore on Trick Room: nothing to do, switch', 'Whimsicott, Malamar or Audino reverse Trick Room: Sinistcha sets it again'] },
  ],
  tells: [
    { see: 'Whimsicott leads', means: 'Tailwind, Taunt or Encore on turn 1', do: 'Fake Out it (+3 beats Prankster +1) and Heat Wave it' },
    { see: 'Basculegion on the field with Tailwind or rain', means: 'Wave Crash OHKOs Charizard outside sun and Kangaskhan in rain', do: 'Mega Charizard sun; remove it; never set rain' },
    { see: 'Mega Malamar Evolves', means: 'Contrary: Superpower raises it; 154 Speed', do: 'Conkeldurr Drain Punch; never drop its stats; Haze resets' },
  ],
  lose: [
    { how: 'Basculegion + Tailwind outspeeds and OHKOs Charizard', fix: 'Fake Out Whimsicott turn 1; Mega Charizard sun halves Wave Crash; never set rain' },
    { how: 'Mega Glimmora Power Gem OHKOs Charizard before it moves', fix: 'Fake Out Glimmora; bring Politoed on the Glimmora preview' },
    { how: 'Mega Malamar snowballs with Superpower', fix: 'Conkeldurr; Politoed Haze; never stat drops' },
  ],
  endgame: [
    'Count his Trick Room turns and Tailwind turns before committing Conkeldurr.',
    'Keep Conkeldurr and Sinistcha for Mega Malamar and the Trick Room cleanup.',
  ],
  combos: { theirs: [], ours: [] },
  calcs,
  perMon: {},
  sets: `Charizard @ Charizardite Y
Ability: Blaze
Level: 50
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Heat Wave
- Weather Ball
- Solar Beam
- Protect

Sinistcha @ Occa Berry
Ability: Hospitality
Level: 50
EVs: 32 HP / 14 Def / 20 SpD
Bold Nature
- Trick Room
- Rage Powder
- Matcha Gotcha
- Protect

Kangaskhan @ Silk Scarf
Ability: Scrappy
Level: 50
EVs: 32 HP / 32 Atk / 2 Spe
Adamant Nature
- Fake Out
- Last Resort

Politoed @ Sitrus Berry
Ability: Drizzle
Level: 50
EVs: 32 HP / 2 Def / 32 SpA
Modest Nature
- Weather Ball
- Ice Beam
- Haze
- Protect

Conkeldurr @ Life Orb
Ability: Guts
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Brave Nature
- Drain Punch
- Mach Punch
- Ice Punch
- Protect

Archaludon @ Leftovers
Ability: Stamina
Level: 50
EVs: 2 HP / 32 SpA / 32 Spe
Modest Nature
- Electro Shot
- Flash Cannon
- Draco Meteor
- Protect`,
};
