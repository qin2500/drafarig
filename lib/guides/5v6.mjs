// Guide: Anthony (seat 5) vs Taro (seat 6), playoff round 1 (Bo3, closed sheets). App-engine calcs only; nothing simmed.
// Our six: docs/research/strategy/mock-taro-playoff.md. His modelled sixes t01–t06: same file.

const SP = (hp, atk, def, spa, spd, spe) => ({ hp, atk, def, spa, spd, spe });
// Ours
const SINI = { id: 'sinistcha', set: 'ours', ability: 'hospitality', item: 'occaberry', nature: 'Bold', sp: SP(32, 0, 14, 0, 20, 0) };
const KANGA = { id: 'kangaskhan', set: 'ours', ability: 'innerfocus', item: 'kangaskhanite', nature: 'Brave', sp: SP(32, 32, 0, 0, 2, 0) };
const KM = { id: 'kangaskhanmega', set: 'ours', item: 'kangaskhanite', nature: 'Brave', sp: SP(32, 32, 0, 0, 2, 0) };
const TOAD = { id: 'politoed', set: 'ours', ability: 'drizzle', item: 'sitrusberry', nature: 'Modest', sp: SP(32, 0, 2, 32, 0, 0) };
const CONK = { id: 'conkeldurr', set: 'ours', ability: 'guts', item: 'lifeorb', nature: 'Brave', sp: SP(32, 32, 0, 0, 2, 0) };
const CONK_IF = { ...CONK, ability: 'ironfist' };
const ARC = { id: 'archaludon', set: 'ours', ability: 'stamina', item: 'leftovers', nature: 'Modest', sp: SP(2, 0, 0, 32, 0, 32) };
const ZARD = { id: 'charizardmegay', set: 'ours', item: 'charizarditey', nature: 'Modest', sp: SP(32, 0, 0, 32, 2, 0) };
// Taro: his modelled sets (t01–t06) or learnset worst cases
const W = (id, ability, item, nature, sp) => ({ id, set: 'worst', ability, item, nature, sp });
const PHYS = SP(2, 32, 0, 0, 0, 32), SPEC = SP(2, 0, 0, 32, 0, 32), BULK = SP(32, 32, 0, 0, 2, 0);
const TTAR = W('tyranitar', 'sandstream', 'chopleberry', 'Jolly', PHYS);
const TTARM = W('tyranitarmega', '', 'tyranitarite', 'Adamant', BULK);
const EXC = W('excadrill', 'sandrush', 'focussash', 'Adamant', PHYS);
const EXC_LO = W('excadrill', 'sandrush', 'lifeorb', 'Jolly', PHYS);
const SALAM = W('salamencemega', '', 'salamencite', 'Timid', SPEC);
const SALAM_B = W('salamencemega', '', 'salamencite', 'Modest', SP(32, 0, 0, 32, 2, 0));
const SALA_LO = W('salamence', 'intimidate', 'lifeorb', 'Modest', SPEC);
const SNEAS = W('sneasler', 'unburden', 'whiteherb', 'Jolly', PHYS);
const SNEAS_A = W('sneasler', 'unburden', 'grassyseed', 'Adamant', PHYS);
const WASH = W('rotomwash', 'levitate', 'lifeorb', 'Timid', SPEC);
const WASH_M = W('rotomwash', 'levitate', 'lifeorb', 'Modest', SPEC);
const WASH_B = W('rotomwash', 'levitate', 'sitrusberry', 'Modest', SP(32, 0, 0, 32, 2, 0));
const LUGG = W('avalugghisui', 'sturdy', 'leftovers', 'Brave', BULK);
const SERP = W('serperior', 'contrary', 'occaberry', 'Timid', SP(1, 0, 0, 32, 1, 32));
const DIRGE = W('skeledirge', 'unaware', 'leftovers', 'Modest', SP(32, 0, 0, 32, 2, 0));
const DED = W('dedenne', 'cheekpouch', 'mentalherb', 'Timid', SP(32, 0, 2, 0, 32, 0));
const RAIN = { weather: 'Rain' }, SUN = { weather: 'Sun' }, SAND = { weather: 'Sand' }, INTIM = { intimidate: 1 };

const K = (attacker, defender, move, range, verdict, why = '', field = {}) => ({ attacker, defender, move, field, range, verdict, ...(why ? { why } : {}) });
export default {
  version: 2, pov: 5, opp: 6, coach: 'Taro', week: null, written: '2026-12-03',
  rosters: {
    ours: ['charizard', 'sinistcha', 'kangaskhan', 'politoed', 'conkeldurr', 'archaludon', 'morpeko', 'rotomfan', 'simipour', 'stunfiskgalar'],
    theirs: ['salamence', 'tyranitar', 'excadrill', 'sneasler', 'rotomwash', 'avalugghisui', 'serperior', 'skeledirge', 'dedenne', 'arbok'],
  },
  overview: {
    archetype: 'Sand offense: Tyranitar + Sand Rush Excadrill, Fake Out Sneasler, Mega Salamence (Tailwind) or Mega Tyranitar, Rotom-Wash',
    summary: [
      'Fast and physical. Tyranitar sets sand for Excadrill (280+ Speed). Sneasler gives Fake Out, Close Combat, Quick Guard and Taunt. Mega Salamence brings Tailwind and Aerilate Hyper Voice. Rotom-Wash hits our Charizard, Politoed and Conkeldurr.',
      'Six of his ten learn Rock Slide (Salamence, Tyranitar, Excadrill, Sneasler, Avalugg, Arbok), so Charizard stays home. Trick Room flips his speed: Kangaskhan and Conkeldurr move first.',
      'Slow pieces punish our Trick Room: Mega Tyranitar (91), Hisuian Avalugg (52, Sturdy, Wide Guard) and Skeledirge (86, immune to Normal and Fighting).',
    ],
    roster: [
      { id: 'tyranitar', role: 'Sand; Rock Slide, Knock Off, Low Kick. Chople or Mega (91 Speed)', tier: 'core' },
      { id: 'excadrill', role: 'Sand Rush; High Horsepower, Iron Head, Rock Slide. Usually Focus Sash', tier: 'core' },
      { id: 'sneasler', role: 'Fake Out, Close Combat, Rock Slide; Quick Guard / Taunt possible (189 Speed)', tier: 'core' },
      { id: 'salamence', role: 'Mega: Tailwind + Hyper Voice / Draco Meteor; Intimidate before it Megas', tier: 'core' },
      { id: 'rotomwash', role: 'Hydro Pump, Thunderbolt, Will-O-Wisp; Life Orb or bulky Sitrus', tier: 'core' },
      { id: 'skeledirge', role: 'Torch Song, Shadow Ball; Unaware; Ghost/Fire', tier: 'likely' },
      { id: 'serperior', role: 'Contrary Leaf Storm (SpA rises); Glare', tier: 'likely' },
      { id: 'avalugghisui', role: 'Anti-Trick Room: Sturdy, 52 Speed, Wide Guard, Rock Slide', tier: 'likely' },
      { id: 'dedenne', role: 'Nuzzle, Helping Hand, Electroweb', tier: 'likely' },
      { id: 'arbok', role: 'Second Intimidate; Glare, Gunk Shot', tier: 'fringe' },
    ],
    likely: [
      { label: 't01 worst case: Tailwind Mega Salamence + Rotom-Wash + Serperior', ids: ['tyranitar', 'excadrill', 'salamence', 'sneasler', 'rotomwash', 'serperior'], share: '25%' },
      { label: 't02 Mega Tyranitar + Skeledirge + Dedenne', ids: ['tyranitar', 'excadrill', 'skeledirge', 'rotomwash', 'sneasler', 'dedenne'], share: '18%' },
      { label: 't04 Mega Tyranitar + Avalugg (anti-Trick Room) + Serperior', ids: ['tyranitar', 'excadrill', 'avalugghisui', 'serperior', 'rotomwash', 'sneasler'], share: '15%' },
      { label: 't05 Tailwind Mega Salamence + Skeledirge', ids: ['tyranitar', 'excadrill', 'salamence', 'skeledirge', 'sneasler', 'dedenne'], share: '15%' },
      { label: 't06 Double Intimidate: Mega Tyranitar + Salamence + Arbok', ids: ['tyranitar', 'excadrill', 'salamence', 'arbok', 'sneasler', 'dedenne'], share: '15%' },
      { label: 't03 Dragon Dance Mega Salamence + Avalugg + Arbok', ids: ['tyranitar', 'excadrill', 'salamence', 'rotomwash', 'avalugghisui', 'arbok'], share: '12%' },
    ],
  },
  threats: [
    { id: 'sneasler', title: 'Sneasler: Fake Out + Close Combat', why: 'At 189 Speed, Close Combat KOs Archaludon (101–119%) and is an 88% KO on Mega Kangaskhan (97–116%). It can also Taunt Sinistcha or Quick Guard our Fake Out.', answer: 'Turn 1: Kangaskhan Fake Outs it WITHOUT Mega (Inner Focus blocks his Fake Out flinch and Intimidate; Sinistcha is a Ghost). Sinistcha sets Trick Room. Turn 2: Mega, Double-Edge KOs it (131–155%) before it moves.', calc: 0 },
    { id: 'salamence', title: 'Mega Salamence: Tailwind + Hyper Voice', why: 'Aerilate Hyper Voice does 74–88% to Sinistcha and 85–100% to Conkeldurr. Intimidate drops our physical hitters before it Megas.', answer: 'Politoed Ice Beam KOs Timid Mega (114–135%), 69% on max HP. Archaludon Draco Meteor KOs every Mega set, but Archaludon is slower. Conkeldurr Ice Punch KOs from +0 (121–145%), not at -1. Trick Room undoes Tailwind.', calc: 14 },
    { id: 'rotomwash', title: 'Rotom-Wash: Hydro Pump', why: 'Life Orb Hydro Pump KOs Charizard outside sun (101.1–119.5%). It does 75.5–88.7% to Conkeldurr, and in our rain it KOs (104–122%). Thunderbolt is an 81% KO on Politoed (96–115%).', answer: 'Mega Kangaskhan Double-Edge KOs the Life Orb set (100.8–120.5%) and does 81.5–97.5% to the bulky one. Archaludon rain Electro Shot 89–105%. If Rotom-Wash is in his six, bring Archaludon, not Politoed.', calc: 26 },
    { id: 'tyranitar', title: 'Mega Tyranitar: Knock Off into Sinistcha', why: 'Mega Knock Off is a 69% KO on Sinistcha (94–112%), and it moves before Sinistcha (91 vs 90) on the Trick Room turn. Low Kick does 70–83% to Mega Kangaskhan. Its Mega resets sand over our rain.', answer: 'Conkeldurr Drain Punch KOs it (130.4–158.5%). Rain Weather Ball 91–108% (44%). Under Trick Room it moves before Mega Kangaskhan.', calc: 2 },
    { id: 'excadrill', title: 'Excadrill: Sand Rush', why: 'In sand it outspeeds everything. Life Orb High Horsepower KOs Archaludon (104–126%); the Sash set is a 38% KO.', answer: 'Trick Room. Rain Weather Ball 167–197% (Sash holds at full HP); Conkeldurr Mach Punch finishes it.', calc: 36 },
    { id: 'avalugghisui', title: 'Avalugg / Skeledirge: anti-Trick Room', why: 'Avalugg (52) moves before Conkeldurr (58) under Trick Room; Mountain Gale is an 88% KO on Sinistcha (98–116%); Sturdy and Wide Guard. Skeledirge is immune to Fake Out, Double-Edge and both punches; Shadow Ball does 75–91% to Sinistcha.', answer: 'Do not set Trick Room into these leads. Rain Weather Ball KOs Skeledirge (129–154%). Avalugg needs two hits: Matcha Gotcha 81–96%, Drain Punch 116–139%.', calc: 40 },
  ],
  team: {
    summary: [
      'Trick Room team. Inner Focus Kangaskhan + Sinistcha lead: Fake Out Sneasler, set Trick Room, then Mega Kangaskhan Double-Edge. Conkeldurr and Archaludon (or Politoed) behind.',
      'Charizard comes to preview only: six of his ten learn Rock Slide, and Rotom-Wash Hydro Pump KOs it outside sun.',
    ],
    evidence: 'Not simmed. App-engine calcs only. The only sim data is 54 games of an older version without Haze (43%).',
    members: [
      { id: 'kangaskhan', role: 'Lead: Fake Out, then the Mega', why: 'Inner Focus blocks Fake Out flinch and Intimidate until it Megas, and a drop it never took stays off after the Mega. Double-Edge KOs Sneasler, Dedenne and Life Orb Rotom-Wash.', spread: 'Brave 32 HP / 32 Atk: 108 Speed as Mega' },
      { id: 'sinistcha', role: 'Lead: Trick Room, Rage Powder', why: 'Ghost: immune to Fake Out and Close Combat. Occa Berry halves Torch Song. Mega Tyranitar Knock Off (69% KO) and Avalugg Mountain Gale are the hits that stop it.', spread: 'Bold 32 HP / 14 Def / 20 SpD: 90 Speed' },
      { id: 'conkeldurr', role: 'Back: Drain Punch, Mach Punch, Ice Punch', why: 'Drain Punch KOs both Tyranitars. Ice Punch KOs Mega Salamence from +0. Come in only after a faint, so no Intimidate fires and it takes no free Hyper Voice (85–100%).', spread: 'Brave 32 HP / 32 Atk, Life Orb: 58 Speed' },
      { id: 'archaludon', role: 'Back: Draco Meteor, Electro Shot', why: 'Draco Meteor KOs every Mega Salamence set. Electro Shot handles Rotom-Wash. Close Combat and Life Orb High Horsepower KO it.', spread: 'Modest 32 SpA / 32 Spe: 137 Speed' },
      { id: 'politoed', role: 'Back when no Rotom-Wash: rain, Ice Beam', why: 'Nothing Salamence has KOs it. Rain Weather Ball KOs Chople Tyranitar, Excadrill and Skeledirge. Rain also powers Rotom-Wash Hydro Pump, so skip it when Rotom-Wash is in his six.', spread: 'Modest 32 HP / 2 Def / 32 SpA: 90 Speed' },
      { id: 'charizard', role: 'Preview only', why: 'Rock Slide KOs it from Jolly Tyranitar (130–156%) and Avalugg (138–164%). Never in front of a Rock Slide user or Rotom-Wash.' },
    ],
  },
  assumptions: [
    'Playoff round 1, Bo3, closed sheets. League rules: Champions v1.3.0 mechanics (Rock Slide 95%, 20% flinch); M-D items and Megas banned.',
    'His sets are his six modelled teams (t01–t06, tuned against us; t01 is the worst case) plus learnset worst cases: Life Orb Excadrill, Modest Life Orb Rotom-Wash, bulky Mega Salamence, Mountain Gale Avalugg.',
    'Nothing here is simmed. The plan comes from app-engine calcs: doubles, spread ×0.75, full HP, no crits. Guts is unboosted (no status), so Conkeldurr hits are Life Orb only.',
    'Tonight\'s three tests: Politoed Haze → Muddy Water; Conkeldurr Guts → Iron Fist; Conkeldurr Ice Punch → Knock Off.',
    'Iron Fist: Ice Punch after Intimidate becomes an 88% KO on Timid Mega Salamence (96.5–115.1%). Muddy Water: 86–102% to Chople Tyranitar, spread. Knock Off: 80–95% to Skeledirge, which Ice Punch barely scratches.',
  ],
  remember: [
    'Turn 1 vs Sneasler: Fake Out it WITHOUT Mega (Inner Focus), Sinistcha Trick Room. Turn 2: Mega, Double-Edge KOs it (131–155%).',
    'Trick Room into Sneasler, Salamence or Excadrill leads. Not into Mega Tyranitar, Avalugg or Skeledirge leads.',
    'Conkeldurr only comes in after a faint, never as a switch-in.',
    'Charizard stays home: six of his ten learn Rock Slide.',
    'Rotom-Wash in his six: bring Archaludon, not Politoed (rain Hydro Pump KOs Conkeldurr, 104–122%).',
  ],
  bring: {
    six: ['charizard', 'sinistcha', 'kangaskhan', 'politoed', 'conkeldurr', 'archaludon'],
    bench: [
      { id: 'morpeko', why: 'Fake Out is covered by Kangaskhan, and Sneasler outspeeds it.' },
      { id: 'rotomfan', why: 'No room; Rock Slide and Sneasler hit it.' },
      { id: 'simipour', why: 'Out (Anthony\'s rule: stats too low).' },
      { id: 'stunfiskgalar', why: 'Out (Anthony\'s rule: stats too low).' },
    ],
    mega: { id: 'kangaskhan', why: 'Mega Kangaskhan is the Trick Room attacker. Mega on turn 2, after Fake Out, so Inner Focus stops turn-1 Fake Out and Intimidate. Charizardite Y stays in the six for preview.' },
  },
  previews: [
    { if: 'their 6 includes Sneasler + Rotom-Wash', bring4: ['kangaskhan', 'sinistcha', 'conkeldurr', 'archaludon'], lead: ['kangaskhan', 'sinistcha'],
      note: 't01, t02, t04 (58%). Fake Out Sneasler + Trick Room. Archaludon, not Politoed: rain would power Hydro Pump.' },
    { if: 'their 6 includes Sneasler', bring4: ['kangaskhan', 'sinistcha', 'conkeldurr', 'politoed'], lead: ['kangaskhan', 'sinistcha'],
      note: 't05, t06. No Rotom-Wash: Politoed in. Ice Beam KOs Mega Salamence; rain Weather Ball KOs Skeledirge.' },
    { if: 'their 6 includes Rotom-Wash', bring4: ['kangaskhan', 'sinistcha', 'conkeldurr', 'archaludon'], lead: ['kangaskhan', 'sinistcha'],
      note: 't03 (no Sneasler). Dragon Dance Salamence and Arbok: two Intimidates, and Inner Focus ignores both. Draco Meteor KOs Salamence.' },
    { if: 'their 6 includes Tyranitar', bring4: ['kangaskhan', 'sinistcha', 'conkeldurr', 'politoed'], lead: ['kangaskhan', 'sinistcha'],
      note: 'Default.' },
  ],
  leads: [
    { ours: ['kangaskhan', 'sinistcha'], vs: ['sneasler', 'salamence'],
      t1: 'No Mega. Fake Out Sneasler; Sinistcha Trick Room. Inner Focus blocks his Intimidate. Hyper Voice does 74–88% to Sinistcha.',
      t2: 'Mega, then Double-Edge Sneasler (131–155%); under Trick Room Kangaskhan moves first. Sinistcha Rage Powder.',
      t3: 'Salamence: Conkeldurr in after a faint. Once Salamence has Mega Evolved (Aerilate) it cannot Intimidate again: Ice Punch KOs (121–145%).',
      ifs: ['Quick Guard blocks Fake Out, not Trick Room', 'Tailwind: Trick Room overrides it for the speed order'] },
    { ours: ['kangaskhan', 'sinistcha'], vs: ['sneasler', 'tyranitar'],
      t1: 'No Mega. Fake Out Sneasler; Sinistcha Trick Room. Risk: Mega Knock Off is a 69% KO on Sinistcha (94–112%); Chople Knock Off 75–89%.',
      t2: 'Mega, Double-Edge Sneasler. Mega Tyranitar (91) moves before Mega Kangaskhan under Trick Room: Low Kick 70–83%.',
      t3: 'Conkeldurr after a faint: Drain Punch KOs Mega Tyranitar (130.4–158.5%) and Chople (101.1–120.3%).',
      ifs: ['Sinistcha falls turn 1: no Trick Room. Protect Kangaskhan from Close Combat; bring Archaludon / Politoed.'] },
    { ours: ['kangaskhan', 'sinistcha'], vs: ['tyranitar', 'avalugghisui'],
      t1: 'No Trick Room (both slow). Fake Out Tyranitar; Matcha Gotcha Avalugg (81–96%: it lives on Sturdy only from full HP).',
      t2: 'Mega, Kangaskhan (108) outspeeds both. Switch Sinistcha out before Mountain Gale (98–116%).',
      t3: 'Politoed rain Weather Ball KOs a chipped Avalugg; Conkeldurr Drain Punch Tyranitar.',
      ifs: ['Wide Guard blocks Matcha Gotcha'] },
    { ours: ['kangaskhan', 'sinistcha'], vs: ['skeledirge', 'dedenne'],
      t1: 'No Trick Room (Skeledirge 86 moves first under it). Fake Out Dedenne. Skeledirge is immune to Kangaskhan; Shadow Ball does 75–91% to Sinistcha.',
      t2: 'Mega, Double-Edge KOs Dedenne (119.5–140.8%). Sinistcha out to Politoed.',
      t3: 'Rain Weather Ball KOs Skeledirge (129–154%).',
      ifs: ['Torch Song raises his SpA each hit: remove Skeledirge first'] },
  ],
  tells: [
    { see: 'Sneasler on the field', means: 'Fake Out, Close Combat (KOs Archaludon), Taunt', do: 'Fake Out it turn 1 without the Mega; Double-Edge under Trick Room' },
    { see: 'Salamence Mega Evolves', means: 'Aerilate: no more Intimidate from it', do: 'Conkeldurr can come in after a faint and Ice Punch from +0' },
    { see: 'Tailwind goes up', means: 'Everything he has outspeeds us for 4 turns', do: 'Trick Room: the slowest moves first regardless of Tailwind' },
    { see: 'Tyranitar Mega Evolves', means: 'Sand Stream fires again: rain is gone', do: 'Weather Ball is no longer Water; Conkeldurr Drain Punch it' },
    { see: 'Avalugg or Skeledirge on the field', means: 'Slow: they move first under Trick Room', do: 'Let Trick Room run out; hit them with rain Weather Ball' },
    { see: 'Rotom-Wash on the field', means: 'Hydro Pump; rain powers it', do: 'Keep rain off; Mega Kangaskhan Double-Edge it' },
  ],
  lose: [
    { how: 'Sinistcha falls before Trick Room (Mega Knock Off, Hyper Voice + another hit)', fix: 'Rage Powder only after Trick Room is up; Fake Out the bigger threat.' },
    { how: 'Mega Kangaskhan on turn 1 and Sneasler Fake Out flinches it', fix: 'Mega on turn 2, never turn 1 into Sneasler.' },
    { how: 'Conkeldurr switched in: Intimidate, then Hyper Voice', fix: 'Conkeldurr only after a faint.' },
    { how: 'Sand Excadrill after Trick Room ends', fix: 'Remove Excadrill inside Trick Room; keep Sinistcha alive to reset it.' },
    { how: 'Contrary Serperior snowballs Leaf Storm', fix: 'Mega Kangaskhan Double-Edge (95–113%); Archaludon Draco Meteor.' },
  ],
  endgame: [
    'Count Trick Room turns: Excadrill and Sneasler win once it ends.',
    'Keep Conkeldurr for Tyranitar and Salamence.',
    'Archaludon Draco Meteor for the last Salamence.',
  ],
  combos: {
    theirs: [
      { attackers: [['salamencemega', 'hypervoice'], ['tyranitarmega', 'knockoff']], into: 'sinistcha', range: '169–200%', answer: 'Fake Out the Tyranitar or Protect Sinistcha; set Trick Room the next turn.' },
    ],
    ours: [
      { attackers: [['kangaskhan', 'fakeout'], ['kangaskhanmega', 'doubleedge']], into: 'sneasler', range: '174–207%', verdict: 'KO (turn 1 + turn 2)' },
    ],
  },
  calcs: [
    K(KM, SNEAS, 'doubleedge', '130.6–154.8%', 'OHKO', 'Under Trick Room Mega Kangaskhan (108) moves before Sneasler (189)'),
    K(KANGA, SNEAS, 'fakeout', '29.2–35%', 'Chip', 'Inner Focus, no Mega: his Intimidate does not lower it'),
    K(TTARM, SINI, 'knockoff', '94.4–112.4%', '69% OHKO', 'Mega Tyranitar (91) moves before Sinistcha (90) outside Trick Room', SAND),
    K(TTAR, SINI, 'knockoff', '75.3–88.8%', '2HKO', 'Chople Tyranitar', SAND),
    K(SALAM, SINI, 'hypervoice', '74.2–87.6%', '2HKO', 'Timid Mega (189)'),
    K(SNEAS, KM, 'closecombat', '97.2–116.0%', '88% OHKO', 'White Herb Jolly'),
    K(SNEAS_A, KM, 'closecombat', '107.5–127.4%', 'OHKO', 'Adamant (t02, t05)'),
    K(SNEAS, ARC, 'closecombat', '100.6–118.6%', 'OHKO'),
    K(CONK, SALAM, 'icepunch', '120.9–145.3%', 'OHKO', 'From +0'),
    K(CONK, SALAM_B, 'icepunch', '103.0–123.8%', 'OHKO', 'Bulky Modest Mega'),
    K(CONK, SALAM, 'icepunch', '81.4–96.5%', 'No KO', 'After Intimidate', INTIM),
    K(CONK, SALA_LO, 'icepunch', '120.9–145.3%', 'OHKO', 'Non-Mega Life Orb Salamence, after its Intimidate', INTIM),
    K(CONK_IF, SALAM, 'icepunch', '96.5–115.1%', '88% OHKO', 'Iron Fist swap, after Intimidate', INTIM),
    K(SALAM, CONK, 'hypervoice', '84.9–100.0%', '6% OHKO', 'Aerilate Flying Hyper Voice'),
    K(TOAD, SALAM, 'icebeam', '114.0–134.9%', 'OHKO', '', RAIN),
    K(TOAD, SALAM_B, 'icebeam', '95.0–112.9%', '69% OHKO', 'Max-HP Modest Mega', RAIN),
    K(TOAD, TTAR, 'weatherball', '125.4–149.2%', 'OHKO', 'Chople does not cover Water', RAIN),
    K(TOAD, TTARM, 'weatherball', '90.8–108.2%', '44% OHKO', '', RAIN),
    K(TOAD, EXC_LO, 'weatherball', '166.8–196.8%', 'OHKO (Sash holds)', '', RAIN),
    K(TOAD, DIRGE, 'weatherball', '128.9–153.6%', 'OHKO', '', RAIN),
    K(TOAD, LUGG, 'weatherball', '226.7–267.3%', 'Sturdy holds at full HP', '', RAIN),
    K(ARC, SALAM, 'dracometeor', '150.0–177.9%', 'OHKO', 'Archaludon (137) is slower than Salamence'),
    K(ARC, SALAM_B, 'dracometeor', '125.7–149.5%', 'OHKO'),
    K(ARC, WASH, 'electroshot', '89.0–104.7%', '31% OHKO', 'Rain: fires without charging', RAIN),
    K(KM, WASH, 'doubleedge', '100.8–120.5%', 'OHKO'),
    K(KM, WASH_B, 'doubleedge', '81.5–97.5%', '2HKO', 'Bulky Sitrus set'),
    K(WASH, ZARD, 'hydropump', '101.1–119.5%', 'OHKO', 'Outside sun'),
    K(WASH, ZARD, 'hydropump', '47.6–58.9%', '2HKO', 'In sun', SUN),
    K(WASH_M, CONK, 'hydropump', '75.5–88.7%', '2HKO', 'Modest Life Orb'),
    K(WASH, CONK, 'hydropump', '103.8–122.2%', 'OHKO', 'In rain', RAIN),
    K(WASH_M, TOAD, 'thunderbolt', '96.4–114.7%', '81% OHKO', 'Modest Life Orb', RAIN),
    K(KM, SERP, 'doubleedge', '94.7–112.6%', '77% OHKO'),
    K(KM, DED, 'doubleedge', '119.5–140.8%', 'OHKO'),
    K(CONK, TTARM, 'drainpunch', '130.4–158.5%', 'OHKO'),
    K(CONK, TTAR, 'drainpunch', '101.1–120.3%', 'OHKO'),
    K(CONK, LUGG, 'drainpunch', '115.8–139.1%', 'Sturdy holds at full HP'),
    K(EXC_LO, ARC, 'highhorsepower', '104.2–126.3%', 'OHKO', 'Sand Rush: 308 Speed', SAND),
    K(EXC, ARC, 'highhorsepower', '89.8–105.4%', '38% OHKO', 'Sash set', SAND),
    K(TTAR, ZARD, 'rockslide', '129.7–155.7%', 'OHKO', '', SAND),
    K(LUGG, ZARD, 'rockslide', '138.4–164.3%', 'OHKO'),
    K(LUGG, SINI, 'mountaingale', '97.8–115.7%', '88% OHKO', 'Learnset worst case; Avalugg (52) moves first under Trick Room'),
    K(SINI, LUGG, 'matchagotcha', '81.2–96.0%', '2HKO'),
    K(DIRGE, SINI, 'shadowball', '75.3–91.0%', '2HKO'),
    K(TTARM, KM, 'lowkick', '69.8–83.0%', '2HKO', '', SAND),
    K(SERP, TOAD, 'leafstorm', '79.2–94.4%', '2HKO', 'Contrary: each Leaf Storm raises his SpA'),
    K(TOAD, TTAR, 'muddywater', '85.9–101.7%', '6% OHKO', 'Muddy Water swap (spread)', RAIN),
    K(CONK, DIRGE, 'knockoff', '80.1–94.8%', '2HKO', 'Knock Off swap'),
  ],
  perMon: {
    sneasler: { role: 'Fake Out, Close Combat, Rock Slide; Quick Guard / Taunt (189)', worstCase: 'Close Combat Archaludon 101–119%, Mega Kangaskhan 97–116%', answer: 'Fake Out turn 1, Mega Double-Edge under Trick Room 131–155%' },
    salamence: { role: 'Mega: Tailwind, Hyper Voice / Draco Meteor; Intimidate first', worstCase: 'Hyper Voice Conkeldurr 85–100%, Sinistcha 74–88%', answer: 'Politoed Ice Beam 114–135%; Draco Meteor 150–178%; Ice Punch from +0 121–145%' },
    tyranitar: { role: 'Sand; Chople or Mega (91)', worstCase: 'Mega Knock Off Sinistcha 94–112%; Rock Slide Charizard 130–156%', answer: 'Conkeldurr Drain Punch 101.1–120.3% (Chople), 130.4–158.5% (Mega)' },
    excadrill: { role: 'Sand Rush; Sash or Life Orb', worstCase: 'High Horsepower Archaludon 104–126%', answer: 'Trick Room; rain Weather Ball 167–197%' },
    rotomwash: { role: 'Hydro Pump, Thunderbolt, Will-O-Wisp', worstCase: 'Hydro Pump Charizard 101.1–119.5%; rain Hydro Pump Conkeldurr 104–122%', answer: 'Mega Kangaskhan Double-Edge 100.8–120.5%; Electro Shot 89–105%' },
    avalugghisui: { role: 'Sturdy, 52 Speed, Wide Guard', worstCase: 'Mountain Gale Sinistcha 98–116%', answer: 'No Trick Room; Matcha Gotcha 81–96% then any hit' },
    skeledirge: { role: 'Torch Song, Shadow Ball; immune to Normal and Fighting', worstCase: 'Shadow Ball Sinistcha 75–91%', answer: 'Rain Weather Ball 129–154%' },
    serperior: { role: 'Contrary Leaf Storm, Glare (181)', worstCase: 'Leaf Storm Politoed 79–94%, stronger each use', answer: 'Mega Kangaskhan Double-Edge 95–113%' },
    dedenne: { role: 'Nuzzle, Helping Hand, Electroweb', worstCase: 'Helping Hand on Torch Song or Hyper Voice', answer: 'Mega Kangaskhan Double-Edge 119.5–140.8%' },
    arbok: { role: 'Second Intimidate; Glare, Gunk Shot', worstCase: 'Intimidate into Conkeldurr', answer: 'Inner Focus Kangaskhan ignores it' },
    kangaskhan: { job: 'Lead: Fake Out Sneasler (no Mega), then Mega Double-Edge', avoid: 'Mega turn 1 into Sneasler; Close Combat outside Trick Room' },
    sinistcha: { job: 'Trick Room into fast leads; Rage Powder', avoid: 'Trick Room into Avalugg, Skeledirge or Mega Tyranitar leads' },
    conkeldurr: { job: 'Drain Punch Tyranitar, Ice Punch Salamence', avoid: 'Switching in (Intimidate, Hyper Voice); our rain with Rotom-Wash in' },
    archaludon: { job: 'Draco Meteor Salamence; Electro Shot Rotom-Wash', avoid: 'Sneasler and Excadrill outside Trick Room' },
    politoed: { job: 'Ice Beam Salamence; rain Weather Ball Tyranitar / Excadrill / Skeledirge', avoid: 'Rotom-Wash Thunderbolt 96–115%' },
    charizard: { job: 'Preview only', avoid: 'Any Rock Slide user; Rotom-Wash' },
  },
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

Kangaskhan @ Kangaskhanite
Ability: Inner Focus
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Brave Nature
- Fake Out
- Double-Edge
- Sucker Punch
- Protect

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
