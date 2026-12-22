// DingDing vs Calvin, playoff. docs/research/strategy/mock-dingding-calvin.md (compact: bundle budget).
const m = (id, set, ability, item, nature, hp, atk, def, spa, spd, spe) => ({ id, set, ability, item, nature, sp: { hp, atk, def, spa, spd, spe } });
const c = (attacker, defender, move, range, verdict, why, field = {}) => ({ attacker, defender, move, field, range, verdict, why });
const I = { intimidate: 1 };
const team = (...sets) => sets.map((s) => { const [n, item, a, ev, nat, mv] = s.split('|'); return `${n} @ ${item}\nAbility: ${a}\nLevel: 50\nEVs: ${ev}\n${nat} Nature\n- ${mv.split('/').join('\n- ')}\n`; }).join('\n');
const MALAM0 = 'Malamar|Roseli Berry|Contrary|32 HP / 32 Atk / 2 SpD|Brave|Trick Room/Knock Off/Superpower/Protect';
const GLIMM1 = 'Glimmora|Glimmoranite|Toxic Debris|32 HP / 14 SpA / 20 SpD|Quiet|Sludge Bomb/Power Gem/Earth Power/Protect';
const KINGA2 = 'Kingambit|Chople Berry|Defiant|32 HP / 32 Atk / 2 SpD|Brave|Kowtow Cleave/Iron Head/Brick Break/Protect';
const BASCU3 = 'Basculegion|Life Orb|Adaptability|32 HP / 32 Atk / 2 SpD|Brave|Wave Crash/Last Respects/Psychic Fangs/Protect';
const AUDIN4 = 'Audino|Mental Herb|Healer|32 HP / 9 Def / 25 SpD|Sassy|Trick Room/Heal Pulse/Helping Hand/Protect';
const VANIL5 = 'Vanilluxe|Never-Melt Ice|Snow Warning|32 HP / 32 SpA / 2 SpD|Quiet|Blizzard/Freeze-Dry/Aurora Veil/Protect';
const WHIMS6 = 'Whimsicott|Focus Sash|Prankster|2 HP / 32 SpA / 32 Spe|Timid|Tailwind/Moonblast/Encore/Protect';
const GLIMM7 = 'Glimmora|Glimmoranite|Toxic Debris|32 HP / 32 SpA / 2 Spe|Modest|Sludge Bomb/Power Gem/Earth Power/Protect';
const ZOROA8 = 'Zoroark-Hisui|Choice Scarf|Illusion|2 HP / 32 SpA / 32 Spe|Timid|Shadow Ball/Focus Blast/Hyper Voice/Icy Wind';
const BASCU9 = 'Basculegion|Mystic Water|Adaptability|32 HP / 32 Atk / 2 Spe|Adamant|Wave Crash/Last Respects/Psychic Fangs/Protect';
const KINGA10 = 'Kingambit|Chople Berry|Defiant|32 HP / 32 Atk / 2 SpD|Adamant|Kowtow Cleave/Iron Head/Brick Break/Protect';
const SAMUR11 = 'Samurott|Sitrus Berry|Torrent|2 HP / 32 SpA / 32 Spe|Modest|Hydro Pump/Ice Beam/Grass Knot/Protect';
const MALAM12 = 'Malamar|Malamarite|Contrary|2 HP / 32 Atk / 32 Spe|Jolly|Superpower/Knock Off/Rock Slide/Protect';
const KINGA13 = 'Kingambit|Chople Berry|Defiant|32 HP / 32 Atk / 2 SpD|Adamant|Kowtow Cleave/Sucker Punch/Iron Head/Protect';
const BASCU14 = 'Basculegion|Mystic Water|Adaptability|2 HP / 32 Atk / 32 Spe|Adamant|Wave Crash/Last Respects/Psychic Fangs/Protect';
const GLIMM15 = 'Glimmora|Life Orb|Toxic Debris|2 HP / 32 SpA / 32 Spe|Timid|Sludge Bomb/Power Gem/Earth Power/Protect';
const AUDIN16 = 'Audino|Audinite|Healer|32 HP / 32 Def / 2 SpD|Relaxed|Trick Room/Heal Pulse/Helping Hand/Protect';
const GLIMM17 = 'Glimmora|Life Orb|Toxic Debris|32 HP / 32 SpA / 2 SpD|Quiet|Sludge Bomb/Power Gem/Earth Power/Protect';
const BASCU18 = 'Basculegion|Mystic Water|Adaptability|32 HP / 32 Atk / 2 SpD|Brave|Wave Crash/Last Respects/Psychic Fangs/Protect';
const MALAM19 = 'Malamar|Roseli Berry|Contrary|32 HP / 32 Atk / 2 SpD|Brave|Trick Room/Knock Off/Superpower/Psych Up';
const AVALU20 = 'Avalugg|Sitrus Berry|Sturdy|32 HP / 32 Def / 2 SpD|Relaxed|Body Press/Wide Guard/Recover/Protect';
const GLIMMORA = m('glimmoramega', 'mock', 'adaptability', 'glimmoranite', 'Quiet', 32, 0, 0, 14, 20, 0);
const C_GRIMMSNARL = m('grimmsnarl', 'ladder', 'prankster', 'lightclay', 'Careful', 32, 0, 19, 0, 15, 0);
const C_TSAREENA = m('tsareena', 'ladder', 'queenlymajesty', 'widelens', 'Jolly', 2, 32, 0, 0, 0, 32);
const C_STARAPTOR = m('staraptormega', 'ladder', 'contrary', 'staraptite', 'Jolly', 2, 32, 0, 0, 0, 32);
const C_VOLCARONA_O = m('volcarona', 'worst', 'flamebody', 'grassyseed', 'Modest', 21, 0, 15, 5, 1, 24);
const C_WEAVILE = m('weavile', 'worst', 'pressure', 'focussash', 'Jolly', 2, 32, 0, 0, 0, 32);
const C_EMPOLEON = m('empoleon', 'ladder', 'competitive', 'leftovers', 'Modest', 32, 0, 0, 32, 2, 0);
const MALAMAR = m('malamar', 'mock', 'contrary', 'roseliberry', 'Brave', 32, 32, 0, 0, 2, 0);
const C_BASCULEGIONF = m('basculegionf', 'ladder', 'swiftswim', 'lifeorb', 'Modest', 0, 0, 1, 32, 1, 32);
const KINGAMBIT = m('kingambit', 'mock', 'defiant', 'chopleberry', 'Brave', 32, 32, 0, 0, 2, 0);
const BASCULEGION = m('basculegion', 'mock', 'adaptability', 'lifeorb', 'Brave', 32, 32, 0, 0, 2, 0);
const ZOROARK = m('zoroarkhisui', 'mock', 'illusion', 'choicescarf', 'Timid', 2, 0, 0, 32, 0, 32);
const BASCULEGION_B = m('basculegion', 'mock', 'adaptability', 'mysticwater', 'Adamant', 32, 32, 0, 0, 0, 2);
const AUDINO_M = m('audinomega', 'mock', 'healer', 'audinite', 'Relaxed', 32, 0, 32, 0, 2, 0);

export default {
  version: 1, coach: 'DingDing', seat: 9, vs: 'Calvin', vsSeat: 8, week: 7, written: '2026-12-22',
  rosters: {
    x: ['whimsicott', 'glimmora', 'vanilluxe', 'audino', 'malamar', 'zoroarkhisui', 'basculegion', 'kingambit', 'samurott', 'avalugg'],
    y: ['staraptor', 'grimmsnarl', 'volcarona', 'basculegionf', 'weavile', 'tsareena', 'tauros', 'alcremie', 'jolteon', 'empoleon'],
  },
  archetype: 'Trick Room + Mega Glimmora; variants are his Tailwind looks and a Mega Audino room',
  assumptions: [
    'Sim: 200 games per team, AI both sides, closed sheets, 8 likely Calvin sixes (usual four in 60%). Rates rank the teams, no more.',
    'Weavile and offensive Volcarona are worst-case sets. M-D mechanics, no new M-D items. No screens or crits in calcs.',
  ],
  team: team(MALAM0, GLIMM1, KINGA2, BASCU3, AUDIN4, VANIL5),
  departures: [
    { mon: 'glimmora', what: 'Mega, Quiet 32 HP / 14 SpA / 20 SpD', why: 'Empoleon Hydro Pump drops from a 94% OHKO to 13%' },
    { mon: 'kingambit', what: 'Chople, Brick Break (screens), Brave', why: 'Tsareena blocks Sucker Punch' },
    { mon: 'basculegion', what: 'Life Orb Brave, Psychic Fangs', why: 'Tsareena blocks Aqua Jet' },
  ],
  variants: [{
    name: '1: Tailwind + Mega Glimmora, Ghosts in back (71%)',
    note: 'Sim 141/200 (64–76%); 16 games had sim errors, 14 of them losses. Lead Whimsicott + Mega Glimmora, Scarf Zoroark-H + Basculegion behind: both immune to Close Combat, Low Kick and Fake Out. Staraptor in his lead: Moonblast + Sludge Bomb on it; else Tailwind and take the best OHKO.',
    team: team(WHIMS6, GLIMM7, ZOROA8, BASCU9, KINGA10, SAMUR11),
  }, {
    name: '2: Tailwind + Mega Malamar (61%)',
    note: 'His likely look. Sim 121/200 (54–67%). The AI led Kingambit + Glimmora (57%) or Malamar + Basculegion (71%). Mega Malamar is 4x weak to Volcarona: hold it until Volcarona and Grimmsnarl are gone.',
    team: team(WHIMS6, MALAM12, KINGA13, BASCU14, GLIMM15, ZOROA8),
  }, {
    name: '3: Mega Audino Trick Room (52%, weakest)',
    note: 'Sim 104/200 (45–59%). Lead Mega Audino + Kingambit; Glimmora + Basculegion behind. Little damage.',
    team: team(AUDIN16, KINGA2, GLIMM17, BASCU18, MALAM19, AVALU20),
  }],
  pilotNotes: {
    wins: 'Set Trick Room turn 1: his Tailwind and speed then work against him. Mega Glimmora OHKOs Grimmsnarl, Tsareena, Volcarona and Weavile; Kingambit and Basculegion clean up. Sim 84% (168/200, 78–88%); 91% with the room up, 76% without.',
    leads: [
      { ours: ['malamar', 'glimmora'], t1: 'Malamar Trick Room; Glimmora takes the OHKO on the board (Sludge Bomb Grimmsnarl / Tsareena, Power Gem Weavile / Volcarona) or Protects from Empoleon.', t2: 'Glimmora keeps firing; Malamar Superpower or Knock Off. Bring Kingambit and Basculegion in on KOs.', note: 'default, the only lead the sim used' },
      { ours: ['malamar', 'kingambit'], t1: 'Malamar Trick Room; Kingambit hits the Fake Out user (Iron Head Grimmsnarl, Brick Break Weavile).', t2: 'Kingambit moves first; Malamar Superpower.', note: 'if Fake Out on Malamar is the worry (not simmed)' },
      { ours: ['audino', 'malamar'], t1: 'Only ONE of them clicks Trick Room (two cancel).', t2: 'The other sets it if the first was stopped.', note: 'game 2 if they focus Malamar; drop Basculegion for Audino (not simmed)' },
    ],
    back: ['kingambit', 'basculegion'],
    theyTry: [
      'Staraptor + Weavile focusing Malamar before the room: Fake Out, Brave Bird, Knock Off',
      'Grimmsnarl screens and Protect stalling through the four room turns',
      'Volcarona Rage Powder (Glimmora just Power Gems it)',
      'Empoleon for Weavile: Hydro Pump into Mega Glimmora',
      'Taunt Grimmsnarl + offensive Volcarona, Empoleon, Tsareena, Weavile: your worst matchup (15/25)',
    ],
    ifThen: [
      { if: 'Fake Out stops Trick Room', do: 'Set it next turn: Fake Out is first-turn only and Taunt fails on Malamar (Dark)' },
      { if: 'Staraptor switches in first', do: 'Intimidate gives Kingambit +1 (Defiant) and Malamar +1 (Contrary): attack' },
      { if: 'screens go up', do: 'Brick Break / Psychic Fangs' },
      { if: 'Empoleon is out', do: 'Malamar Superpower or Kingambit Brick Break it; keep Glimmora away' },
      { if: 'Trick Room ends', do: 'Set it again' },
    ],
  },
  calcs: [
    c(GLIMMORA, C_GRIMMSNARL, 'sludgebomb', '112.9–134.7%', 'OHKO', 'not through Light Screen'),
    c(GLIMMORA, C_TSAREENA, 'sludgebomb', '155.7–185.2%', 'OHKO', 'Poison into Grass'),
    c(GLIMMORA, C_STARAPTOR, 'sludgebomb', '76.5–91.4%', '2HKO', 'any chip first finishes it'),
    c(GLIMMORA, C_VOLCARONA_O, 'powergem', '216.6–256.4%', 'OHKO', '4x; Rage Powder only feeds it'),
    c(GLIMMORA, C_WEAVILE, 'powergem', '157.8–187.8%', 'OHKO (Sash: 1 HP left)', ''),
    c(GLIMMORA, C_EMPOLEON, 'earthpower', '58.6–70.2%', '2HKO', 'his Glimmora answer; finish it with Kingambit'),
    c(MALAMAR, C_WEAVILE, 'superpower', '342.9–405.4%', 'OHKO', '4x, at +1 from Contrary + Intimidate', I),
    c(MALAMAR, C_EMPOLEON, 'superpower', '103.7–122.5%', 'OHKO', 'at +1; Superpower then raises Atk and Def again', I),
    c(KINGAMBIT, C_GRIMMSNARL, 'ironhead', '131.7–155.4%', 'OHKO', 'at +1 (Defiant); he Fake Outs, you kill', I),
    c(KINGAMBIT, C_WEAVILE, 'brickbreak', '277.6–329.3%', 'OHKO (Sash: 1 HP left)', 'also breaks Light Screen / Reflect', I),
    c(KINGAMBIT, C_EMPOLEON, 'brickbreak', '83.8–99.5%', '2HKO', 'after any chip it KOs', I),
    c(BASCULEGION, C_STARAPTOR, 'wavecrash', '109.3–130.2%', 'OHKO', 'Life Orb; not when Intimidated'),
    c(BASCULEGION, C_STARAPTOR, 'wavecrash', '72.2–86.4%', '2HKO', 'at -1 from Intimidate', I),
    c(C_STARAPTOR, MALAMAR, 'bravebird', '62.2–73.6%', 'survives', 'Trick Room goes up unless double-targeted'),
    c(C_STARAPTOR, KINGAMBIT, 'closecombat', '89.9–107.2%', 'OHKO 38%', 'through Chople Berry'),
    c(C_WEAVILE, MALAMAR, 'knockoff', '45.1–53.4%', 'survives', 'item boost included'),
    c(C_EMPOLEON, GLIMMORA, 'hydropump', '86.3–102.1%', 'OHKO 13%', 'why the spread is 14 SpA / 20 SpD'),
    c(ZOROARK, C_WEAVILE, 'focusblast', '209.5–247.6%', 'OHKO', 'variant 1; 70% accurate'),
    c(BASCULEGION_B, C_STARAPTOR, 'wavecrash', '101.2–119.8%', 'OHKO', 'variant 1; bring it after Intimidate has gone off'),
    c(C_STARAPTOR, AUDINO_M, 'closecombat', '31.9–37.6%', 'survives', 'variant 3: Trick Room goes up'),
  ],
};
