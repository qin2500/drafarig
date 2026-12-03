// Mock opponent: Taro's (seat 6) team vs Anthony (seat 5), for Anthony to pilot or face in friendly mocks. Playoff round 1, Bo3, closed sheets.
// Format: docs/research/strategy/mock-method.md §4. Source: sim opponent pool opp-taro-md (6 validated teams); no calcs.

export default {
  version: 1, coach: 'Taro', seat: 6, vs: 'Anthony', vsSeat: 5, written: '2026-12-03',
  rosters: {
    x: ['salamence', 'tyranitar', 'excadrill', 'sneasler', 'rotomwash', 'avalugghisui', 'serperior', 'skeledirge', 'dedenne', 'arbok'],
    y: ['charizard', 'sinistcha', 'kangaskhan', 'conkeldurr', 'politoed', 'archaludon', 'morpeko', 'rotomfan', 'simipour', 'stunfiskgalar'],
  },
  archetype: 'Sand speed (Tyranitar + Excadrill) with Tailwind Mega Salamence, Fake Out Sneasler and Life Orb Rotom-Wash',
  assumptions: [
    'Champions v1.3.0 mechanics; M-D items and new Mega Stones banned. Closed team sheets, Bo3.',
    'Worst case (t01, weight 0.25): Tailwind outspeeds our whole six; Hydro Pump 2x on Mega Charizard Y; Contrary Serperior answers Politoed, Archaludon, Sinistcha.',
  ],
  team: `Tyranitar @ Chople Berry
Ability: Sand Stream
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Rock Slide
- Knock Off
- Low Kick
- Protect

Excadrill @ Focus Sash
Ability: Sand Rush
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- Iron Head
- High Horsepower
- Rock Slide
- Protect

Salamence @ Salamencite
Ability: Intimidate
Level: 50
EVs: 2 HP / 32 SpA / 32 Spe
Timid Nature
- Hyper Voice
- Tailwind
- Draco Meteor
- Protect

Sneasler @ White Herb
Ability: Unburden
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Close Combat
- Fake Out
- Rock Slide
- Protect

Rotom-Wash @ Life Orb
Ability: Levitate
Level: 50
EVs: 2 HP / 32 SpA / 32 Spe
Timid Nature
- Hydro Pump
- Thunderbolt
- Will-O-Wisp
- Protect

Serperior @ Occa Berry
Ability: Contrary
Level: 50
EVs: 1 HP / 32 SpA / 1 SpD / 32 Spe
Timid Nature
- Leaf Storm
- Dragon Pulse
- Glare
- Protect
`,
  variants: [
    { name: "B: Mega Tyranitar, Will-O-Wisp Rotom-Wash, Torch Song Skeledirge", note: "Tests Haze/sand: Torch Song stacks +1 SpA, Sneasler Fake Out, Will-O-Wisp on Kangaskhan.", team: `Tyranitar @ Tyranitarite
Ability: Sand Stream
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Rock Slide
- Knock Off
- Low Kick
- Protect

Excadrill @ Focus Sash
Ability: Sand Rush
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- Iron Head
- High Horsepower
- Rock Slide
- Protect

Skeledirge @ Leftovers
Ability: Unaware
Level: 50
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Torch Song
- Shadow Ball
- Slack Off
- Protect

Rotom-Wash @ Sitrus Berry
Ability: Levitate
Level: 50
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Hydro Pump
- Thunderbolt
- Will-O-Wisp
- Protect

Sneasler @ Grassy Seed
Ability: Unburden
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- Close Combat
- Dire Claw
- Fake Out
- Protect

Dedenne @ Mental Herb
Ability: Cheek Pouch
Level: 50
EVs: 32 HP / 2 Def / 32 SpD
Timid Nature
- Nuzzle
- Electroweb
- Helping Hand
- Protect
` },
    { name: "C: Dragon Dance Mega Salamence, Swords Dance Excadrill, Avalugg", note: "Setup team: Dragon Dance Salamence and Swords Dance Excadrill are Haze targets.", team: `Tyranitar @ Chople Berry
Ability: Sand Stream
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Rock Slide
- Knock Off
- Low Kick
- Protect

Excadrill @ Occa Berry
Ability: Sand Rush
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Swords Dance
- Iron Head
- High Horsepower
- Protect

Salamence @ Salamencite
Ability: Intimidate
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Dragon Dance
- Double-Edge
- Dragon Claw
- Protect

Rotom-Wash @ Life Orb
Ability: Levitate
Level: 50
EVs: 2 HP / 32 SpA / 32 Spe
Timid Nature
- Hydro Pump
- Thunderbolt
- Electroweb
- Protect

Avalugg-Hisui @ Sitrus Berry
Ability: Sturdy
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Ice Spinner
- Rock Slide
- Recover
- Protect

Arbok @ Leftovers
Ability: Intimidate
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Gunk Shot
- Knock Off
- Glare
- Protect
` },
    { name: "D: min-Speed Wide Guard Avalugg vs Trick Room", note: "Avalugg moves first under Sinistcha Trick Room (Wide Guard / Rock Slide); Contrary Serperior.", team: `Tyranitar @ Tyranitarite
Ability: Sand Stream
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Rock Slide
- Knock Off
- Low Kick
- Protect

Excadrill @ Focus Sash
Ability: Sand Rush
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- Iron Head
- High Horsepower
- Rock Slide
- Protect

Avalugg-Hisui @ Leftovers
Ability: Sturdy
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Brave Nature
- Ice Spinner
- Rock Slide
- Wide Guard
- Protect

Serperior @ Occa Berry
Ability: Contrary
Level: 50
EVs: 1 HP / 32 SpA / 1 SpD / 32 Spe
Timid Nature
- Leaf Storm
- Dragon Pulse
- Glare
- Protect

Rotom-Wash @ Sitrus Berry
Ability: Levitate
Level: 50
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Hydro Pump
- Thunderbolt
- Will-O-Wisp
- Protect

Sneasler @ White Herb
Ability: Unburden
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Close Combat
- Fake Out
- Rock Slide
- Protect
` },
    { name: "E: Skeledirge + Dedenne", note: "Skeledirge Torch Song behind Dedenne Nuzzle / Helping Hand.", team: `Tyranitar @ Chople Berry
Ability: Sand Stream
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Rock Slide
- Knock Off
- Low Kick
- Protect

Excadrill @ Focus Sash
Ability: Sand Rush
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- Iron Head
- High Horsepower
- Rock Slide
- Protect

Salamence @ Salamencite
Ability: Intimidate
Level: 50
EVs: 2 HP / 32 SpA / 32 Spe
Timid Nature
- Hyper Voice
- Tailwind
- Draco Meteor
- Protect

Skeledirge @ Leftovers
Ability: Unaware
Level: 50
EVs: 32 HP / 32 SpA / 2 SpD
Modest Nature
- Torch Song
- Shadow Ball
- Slack Off
- Protect

Sneasler @ Grassy Seed
Ability: Unburden
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- Close Combat
- Dire Claw
- Fake Out
- Protect

Dedenne @ Mental Herb
Ability: Cheek Pouch
Level: 50
EVs: 32 HP / 2 Def / 32 SpD
Timid Nature
- Nuzzle
- Electroweb
- Helping Hand
- Protect
` },
    { name: "F: Life Orb Salamence + Arbok", note: "Intimidate stack (Salamence + Arbok), Life Orb Salamence.", team: `Tyranitar @ Tyranitarite
Ability: Sand Stream
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Rock Slide
- Knock Off
- Low Kick
- Protect

Excadrill @ Focus Sash
Ability: Sand Rush
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Adamant Nature
- Iron Head
- High Horsepower
- Rock Slide
- Protect

Salamence @ Life Orb
Ability: Intimidate
Level: 50
EVs: 2 HP / 32 SpA / 32 Spe
Modest Nature
- Draco Meteor
- Tailwind
- Flamethrower
- Protect

Arbok @ Sitrus Berry
Ability: Intimidate
Level: 50
EVs: 32 HP / 32 Atk / 2 SpD
Adamant Nature
- Gunk Shot
- Knock Off
- Glare
- Protect

Sneasler @ White Herb
Ability: Unburden
Level: 50
EVs: 2 HP / 32 Atk / 32 Spe
Jolly Nature
- Close Combat
- Fake Out
- Rock Slide
- Protect

Dedenne @ Mental Herb
Ability: Cheek Pouch
Level: 50
EVs: 32 HP / 2 Def / 32 SpD
Timid Nature
- Nuzzle
- Electroweb
- Helping Hand
- Protect
` },
  ],
  pilotNotes: {
    wins: 'Sand speed plus Rock Slide (now 95% accurate, 20% flinch), Sneasler Fake Out + Close Combat, Tailwind Mega Salamence, Rotom-Wash Hydro Pump.',
    leads: [
      { ours: ['sinistcha', 'kangaskhan'], t1: 'Kangaskhan (Inner Focus) Fake Out; Sinistcha Trick Room.', t2: 'Conkeldurr in late.', note: 'vs Tyranitar + Sneasler' },
      { ours: ['politoed', 'charizard'], t1: 'Politoed rain; protect Charizard from Hydro Pump.', t2: 'Reassess vs Tailwind.', note: 'vs Sneasler + Salamence' },
    ],
    back: ['conkeldurr'],
    theyTry: ['Trick Room via Sinistcha with Inner Focus Mega Kangaskhan Fake Out', 'Conkeldurr in late', 'Politoed rain'],
    ifThen: [
      { if: 'he leads Tyranitar + Sneasler', do: 'Expect Fake Out plus Rock Slide; set Trick Room behind Kangaskhan Fake Out.' },
      { if: 'he leads Sneasler + Salamence', do: 'Expect Fake Out then Tailwind; Trick Room turn 2 beats it.' },
    ],
  },
};
