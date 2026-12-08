// Hand-built tracker positions for the M-D AI unit tests (no battle). Import './env-md.mjs' before this file.
import { Tracker } from '../../../ai/tracker.mjs';
import { snapshot } from '../../../ai/engine.mjs';
import { setsFromText } from '../../../ai/data.mjs';

export const OURS = `
Sneasler @ Weakness Policy
Ability: Unburden
Level: 50
EVs: 32 Atk / 32 Spe
Adamant Nature
- Close Combat
- Dire Claw
- Protect
- Fake Out

Regieleki @ Choice Specs
Ability: Transistor
Level: 50
EVs: 32 SpA / 32 Spe
Timid Nature
- Thunderbolt
- Volt Switch
- Protect
- Electroweb

Gengar
Ability: Cursed Body
Level: 50
EVs: 32 SpA / 32 Spe
Timid Nature
- Shadow Ball
- Perish Song
- Protect
- Sludge Bomb

Rillaboom
Ability: Grassy Surge
Level: 50
EVs: 32 HP / 32 Atk
Adamant Nature
- Wood Hammer
- Fake Out
- Protect
- Grassy Glide
`;

export const THEIRS = `
Dondozo @ Assault Vest
Ability: Unaware
Level: 50
EVs: 32 HP / 32 Atk
Adamant Nature
- Wave Crash
- Order Up
- Protect
- Yawn

Tatsugiri
Ability: Commander
Level: 50
EVs: 32 SpA / 32 Spe
Modest Nature
- Draco Meteor
- Muddy Water
- Protect
- Nasty Plot

Sableye
Ability: Shadow Tag
Level: 50
EVs: 32 HP / 32 SpD
Careful Nature
- Foul Play
- Protect
- Will-O-Wisp
- Taunt

Slowking @ Weakness Policy
Ability: Regenerator
Level: 50
EVs: 32 HP / 32 SpD
Calm Nature
- Scald
- Protect
- Trick Room
- Slack Off
`;

export const SETS = { p1: setsFromText(OURS), p2: setsFromText(THEIRS) };

/**
 * pos({ us: [species|null, species|null], them: [...], bench: { p1: [], p2: [] }, gone: ['p2:dondozo'], ... }) → { T, S, mon(side, sp) }
 * us / them are the two active slots (slot 0 = "a", slot 1 = "b").
 */
export function pos({ us, them, bench = {}, gone = [], hp = {}, turn = 3 }) {
  const T = new Tracker({ p1: SETS.p1, p2: SETS.p2 });
  T.turn = turn;
  const mon = (side, sp) => { const m = T.mons[side].find((x) => x.set.species === sp); if (!m) throw new Error(`no ${sp} on ${side}`); return m; };
  const place = (side, sp, i) => {
    if (!sp) return;
    const m = mon(side, sp);
    T.active[side][i] = m; m.pos = i; m.seen = m.brought = true; m.entered = turn - 3;
    T.byIdent.set(`${side}|${m.set.name}`, m);
  };
  us.forEach((sp, i) => place('p1', sp, i));
  them.forEach((sp, i) => place('p2', sp, i));
  for (const side of ['p1', 'p2']) for (const sp of bench[side] ?? []) { const m = mon(side, sp); m.brought = m.seen = true; }
  for (const k of gone) { const [s, sp] = k.split(':'); mon(s, sp).itemGone = true; }
  for (const [k, f] of Object.entries(hp)) { const [s, sp] = k.split(':'); mon(s, sp).hp = f; }
  return { T, mon, snap: () => snapshot(T) };
}
/** Feed Showdown protocol lines to a tracker. */
export const feed = (T, lines) => { for (const l of lines) T.line(l); };
