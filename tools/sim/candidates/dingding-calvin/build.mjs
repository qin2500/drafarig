// Builds pool.json: DingDing variants A-D (ours, piloted by Anthony) vs Calvin's likely sixes (opponent), 2026-12-22.
// Calvin's sets come from his candidate files (tools/sim/candidates/calvin, league/8-*), Weavile/Alcremie from
// docs/research/strategy/sp-assist/ning_calvin_sets.mjs (+ Fake Out / Protect), Mamoswine dropped (gone since the redraft).
import { readFileSync, writeFileSync } from 'node:fs';
const here = new URL('.', import.meta.url);
const read = (p) => readFileSync(new URL(p, here), 'utf8');
const blocks = (t) => t.split(/\r?\n\s*\r?\n/).map((b) => b.trim()).filter(Boolean);
const find = (file, re) => blocks(read(file)).find((b) => re.test(b.split('\n')[0]));
const S = {
  rapM: find('../calvin/cal-1.txt', /^Staraptor @ Staraptite/),
  rapS: find('../calvin/cal-5.txt', /^Staraptor @ Choice Scarf/),
  grimm: find('../calvin/cal-1.txt', /^Grimmsnarl/),
  volc: find('../calvin/cal-1.txt', /^Volcarona/),
  volcOff: find('../league/8-0.txt', /^Volcarona/),
  basc: find('../calvin/cal-1.txt', /^Basculegion/),
  tsa: find('../calvin/cal-2.txt', /^Tsareena/),
  taurosLO: find('../calvin/cal-3.txt', /^Tauros/),
  taurosSit: find('../calvin/cal-1.txt', /^Tauros/),
  emp: find('../calvin/cal-3.txt', /^Empoleon/),
  jolt: find('../calvin/cal-4.txt', /^Jolteon/),
  weav: 'Weavile @ Focus Sash\nAbility: Pressure\nLevel: 50\nEVs: 2 HP / 32 Atk / 32 Spe\nJolly Nature\n- Fake Out\n- Knock Off\n- Triple Axel\n- Low Kick',
  weavBG: 'Weavile @ Black Glasses\nAbility: Pressure\nLevel: 50\nEVs: 2 HP / 32 Atk / 32 Spe\nJolly Nature\n- Fake Out\n- Knock Off\n- Triple Axel\n- Low Kick',
  alc: 'Alcremie @ Leftovers\nAbility: Sweet Veil\nLevel: 50\nEVs: 32 HP / 32 Def / 2 SpD\nBold Nature\n- Dazzling Gleam\n- Mystical Fire\n- Decorate\n- Protect',
  grimmTaunt: 'Grimmsnarl @ Light Clay\nAbility: Prankster\nLevel: 50\nEVs: 32 HP / 19 Def / 15 SpD\nCareful Nature\n- Spirit Break\n- Taunt\n- Light Screen\n- Reflect',
};
for (const [k, v] of Object.entries(S)) if (!v) throw new Error('missing set ' + k);
const six = (...k) => k.map((x) => S[x]).join('\n\n') + '\n';
const C = [
  ['c01', 'Ning-mock six: Mega Staraptor Tailwind, screens, Volcarona, Basculegion-F, Weavile, Tsareena', 0.22, ['rapM', 'grimm', 'volc', 'basc', 'weav', 'tsa']],
  ['c02', 'Week 1 core with Weavile + Sheer Force Tauros', 0.15, ['rapM', 'grimm', 'volc', 'basc', 'weav', 'taurosSit']],
  ['c03', 'Empoleon (vs Mega Glimmora / Kingambit) + Tauros', 0.12, ['rapM', 'grimm', 'volc', 'emp', 'weav', 'taurosLO']],
  ['c04', 'Jolteon + Tsareena (his cal-4)', 0.12, ['rapM', 'grimm', 'volc', 'basc', 'jolt', 'tsa']],
  ['c05', 'No Volcarona: Empoleon, Jolteon, Weavile, Tauros (his cal-6 shape)', 0.10, ['rapM', 'grimm', 'emp', 'jolt', 'weavBG', 'taurosLO']],
  ['c06', 'Scarf Staraptor (no Mega) with offensive Quiver Dance Volcarona', 0.08, ['rapS', 'grimm', 'volcOff', 'basc', 'weav', 'tsa']],
  ['c07', 'Anti-DingDing: Taunt Grimmsnarl, offensive Volcarona, Empoleon, Tsareena blocks priority', 0.13, ['rapM', 'grimmTaunt', 'volcOff', 'emp', 'tsa', 'weav']],
  ['c08', 'Alcremie instead of Weavile', 0.08, ['rapM', 'grimm', 'alc', 'volc', 'basc', 'tsa']],
];
const scratch = new URL('teams/', here).pathname; // variant exports (design: docs/research/strategy/mock-dingding-calvin.md)
const V = [
  ['A', 'Trick Room + Mega Glimmora (Malamar/Audino setters)', 'A-tr-mega-glimmora.txt'],
  ['B', 'Tailwind + Mega Glimmora + snow (Audino TR backup)', 'B-tw-mega-glimmora-snow.txt'],
  ['C', 'Mega Audino Trick Room', 'C-tr-mega-audino.txt'],
  ['D', 'Tailwind + Mega Malamar', 'D-tw-mega-malamar.txt'],
  ['A2', 'A with SpD Mega Glimmora; bring Malamar+Glimmora / Kingambit+Basculegion', 'A2-tr-mega-glimmora-spdef.txt'],
  ['B2', 'Tailwind + Mega Glimmora, Ghosts (Zoroark-H, Basculegion) in the back', 'B2-tw-mega-glimmora-ghosts.txt'],
  ['C2', 'Mega Audino TR, Audino+Kingambit lead', 'C2-tr-mega-audino-kingambit-lead.txt'],
];
const dd = JSON.parse(read('../dingding/opp.json')).opponent.teams.filter((t) => ['dd01', 'dd03', 'dd11', 'dd12'].includes(t.id));
const out = {
  version: 1, written: new Date().toISOString(), format: 'gen9championsvgc2026regmc', level: 50,
  notes: 'DingDing (ours, Anthony pilots) vs Calvin (opponent) playoff mock. League: M-D mechanics, M-D-new items banned (regmc). Calvin believes DingDing sets come from our earlier DingDing guesses dd11/dd01/dd12/dd03 (closed sheets).',
  opponent: { coach: 'Calvin', seat: 8, personas: {}, teams: C.map(([id, label, weight, sets]) => ({ id, label, weight, why: label, sets, team: six(...sets) })) },
  ours: { coach: 'DingDing', seat: 9, beliefRef: 'dd11,dd01,dd12,dd03',
    teams: [...V.map(([id, label, f]) => ({ id, label, weight: 0.25, why: label, sets: [], team: readFileSync(scratch + f, 'utf8') })), ...dd.map((t) => ({ ...t, weight: 0 }))] },
};
writeFileSync(new URL('pool.json', here), JSON.stringify(out, null, 1));
console.log('wrote', out.opponent.teams.length, 'Calvin teams,', out.ours.teams.length, 'DingDing teams');
