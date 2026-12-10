# What DingDing's ten can do to our ten (playoff round 2)

Generated 2026-12-10 from `sp-assist/match_dingding_threats.mjs` (full-learnset scan, raw rows in `match-dingding-threats.json`) and `sp-assist/match_dingding_threats_report.mjs` (usable-move pass, `match-dingding-threats-usable.json`), both in the app engine (`lib/calc`, @smogon/calc 0.12.0). Sibling report: `match-dingding-offense.md` (our offense into his ten). Nothing simmed. No crits, no Helping Hand, no screens.

Format: Champions doubles, level 50, Stat Points, Reg M-D mechanics, M-D items banned. All numbers are % of the target's max HP from full HP.

## 1. Method and caveats

- **His sets are unknown**, so every attacker is the worst case: 2 HP / 32 offence / 32 Speed, Adamant (physical) or Modest (special), best of Life Orb, no item and the matching type item, over each of its abilities. Mega forms hold their stone. A Choice Band or Specs would add about 15% on top of Life Orb (1.5x against 1.3x), so read every number as "Life Orb ceiling, Choice would be higher". Life Orb recoil is not counted.
- **Our ten are our real sets** (same as the offense report: Charizard Modest 32/32/2 in sun, Sinistcha Bold 32/14/20 with Occa, Archaludon Modest 2/32/32 Stamina, Mega Kangaskhan Brave 32/32/2, Politoed Modest 32/32 Sitrus, Morpeko Jolly 2/32/32 Sash, Conkeldurr Brave 32/32/2, Rotom-Fan Modest 32/32/2, plus the guessed Stunfisk-Galar Bold 32 HP / 32 Def / 2 SpD and Simipour Modest 2/32/32). Kangaskhan is shown twice: Mega (Parental Bond) and **non-Mega Scrappy** (no stone, base Def, so it takes more physical damage). Morpeko's Focus Sash means no hit shows as a certain OHKO on it from full HP even above 100% (it is left on 1 HP); Sinistcha's Occa halves one Super Effective Fire hit and is not counted.
- **Excluded as not a clean "worst hit"**: charge, recharge and delayed moves (Hyper Beam, Giga Impact, Hydro Cannon, Meteor Beam, Solar Beam, Future Sight, Focus Punch, Electro Shot, Dig/Fly), self-KO moves, and Steel Beam. The raw JSON still has them. Meteor Beam (Glimmora), Solar Beam (Whimsicott, Audino in sun) and Hydro Cannon (Samurott, rain) are real if he gets a free turn or Power Herb; Hydro Cannon 150 BP is the one to remember against Conkeldurr and Rotom-Fan in rain.
- **Weather**: "any field" takes the best of no weather, Rain (Politoed's, never against Charizard because Drought replaces it), Sun (Charizard's, never against Politoed) and Snow. Rain/Sun only exist while the setter is on the field, so the "Without weather" column is the safe floor. Rain is the big one: it multiplies his Water moves and doubles Basculegion's Speed.
- **Spread moves** are shown with the 0.75 cut for two targets; where the best hit is a spread move the lone-target number is in the second column.
- **Late game**: Last Respects (Basculegion) and Kingambit (Supreme Overlord) are shown at 0 fainted allies in the main column and 2 fainted in "Late game".
- **Stunfisk-Galar**: Mimicry is refused by the engine as a defender ability. An inert stand-in (Pressure, not Levitate, which would falsely give a Ground immunity) was used in a second engine instance; the real Mimicry changes its type only under terrain, which none of his ten sets.
- Multi-hit ranges (Rock Blast, Icicle Spear) run from the minimum 2 hits to 5 hits.

## 2. What can hurt us most (top 10)

1. **Mega Charizard Y is the most exposed mon.** Stealth Rock (Glimmora, Kingambit) takes 50% on switch-in (4x Rock). Without weather: Glimmora Rock Blast 102-308% (always OHKO, 90% acc), Mega Glimmora 138-411%, Kingambit Stone Edge 222-264% (80% acc; 267-315% late), Avalugg Stone Edge 202-239% (80%), Basculegion Head Smash 292-346% (80%), Samurott Aqua Tail 122-145% (90%). Five of his ten OHKO it without weather or help.
2. **Basculegion in our own rain.** Swift Swim 286 Speed (above Morpeko 163). Wave Crash in rain OHKOs Kangaskhan (125-149%), Conkeldurr (131-155%), Rotom-Fan (159-189%), Simipour (126-149%) and takes Morpeko to 1 HP (301-354%); Aqua Jet priority 102-122% on Morpeko, 79-96% on Charizard; Head Smash OHKOs Charizard. Last Respects late game 196-231% on Sinistcha, 106-126% on Archaludon. Politoed's rain is what powers it; Aqua Jet and Shadow Ball (108-129% on Sinistcha) work without it.
3. **Glimmora and Mega Glimmora.** Earth Power always OHKOs Archaludon (Glimmora 125-148%, Mega 107-126%); base Glimmora Energy Ball OHKOs Simipour (140-166%) and Politoed is at 75-90%; Rock Blast (Mega) threatens Rotom-Fan (61-191%, 30% OHKO) and Morpeko (59-178%, 35% through the Sash). Mega Glimmora Speed 168 outruns every one of ours (Morpeko 163 is next). Stealth Rock plus Charizard's Fire being resisted make it the matchup's hardest mon for our sun plan.
4. **Kingambit Sucker Punch + Kowtow Cleave.** Priority Sucker Punch 79-93% on Sinistcha, 85-100% on Simipour; Kowtow Cleave never misses and OHKOs Simipour (101-120%), nearly Sinistcha (93-111%, 62.5%), always at two fainted allies. Focus Blast 103-122% on Archaludon. Defiant punishes any Flash Cannon or Icy Wind of ours.
5. **Zoroark-Hisui behind Illusion.** Shadow Ball 107-127% OHKOs Sinistcha, Focus Blast 160-190% OHKOs Archaludon (70% acc), Mega Kick 116-139% OHKOs Simipour, and it carries Psych Up, Will-O-Wisp, Taunt, Snarl, Icy Wind. Plan for the last-slot mon being Zoroark.
6. **Whimsicott support.** Prankster Taunt/Encore/Tailwind/Helping Hand/Trick Room, Moonblast OHKO on Conkeldurr (107-126%) and a 187-222% hit on Morpeko (but Morpeko is immune to its Prankster status), Energy Ball OHKO on Simipour, Chlorophyll doubles to 368 in our sun.
7. **Samurott in rain.** Hydro Pump 115-136% always OHKO on Conkeldurr and 107-127% on Rotom-Fan (80% acc); Hydro Pump takes Morpeko to 1 HP (203-240%); Aqua Tail 122-145% on Charizard without rain; priority Aqua Jet 55-65% on Charizard, Upper Hand (works only against a target using a priority move, e.g. our Fake Out or Sucker Punch) 102-122% on Morpeko.
8. **Vanilluxe in its own snow.** Weather Ball 123-146% always OHKO on Sinistcha, Freeze-Dry 145-174% on Simipour, Icicle Spear 59-181% on Rotom-Fan, 58-174% on Morpeko; Aurora Veil and Icy Wind.
9. **Malamar and Mega Malamar.** Rock Slide 96-115% spread on Charizard (81% OHKO; Mega 78-93%, lone 106-125%); Psychic 96-114% on Conkeldurr (Mega 92-109%); Superpower 75-89% on Archaludon, 74-87% on Kangaskhan, 176-208% on Morpeko; Contrary turns our Flash Cannon and Icy Wind drops into boosts; Psych Up and Trick Room. Never OHKOs anything reliably, so it is a support/setup threat more than a revenge killer.
10. **Avalugg's Wide Guard and Stone Edge.** Stone Edge 202-239% on Charizard (80% acc), Superpower 87-104% on Archaludon and Kangaskhan, Icicle Spear on Rotom-Fan; Wide Guard cancels Heat Wave and Muddy Water, and Own Tempo/Sturdy make it hard to remove.

Counting always-OHKOs from full HP (any field), Simipour (frail, 8 of his 13 forms), Mega Charizard Y (Rock) and Morpeko (Ground/Fighting/Water, held up only by the Sash) fold to the most. Stunfisk-Galar is the safest of ours: only rain Water (Samurott Hydro Pump 188-221%, Basculegion 207-245%), Sun Fire (Zoroark-Hisui Flamethrower 113-134%) and Vanilluxe's rain Weather Ball 114-135% OHKO it.

## 3. Support, spread and priority access

| Mon | Taunt | Encore | Tailwind | Trick Room | Psych Up | Wide Guard | Quick Guard | Stealth Rock | Helping Hand | Icy Wind | Thunder Wave | Will-O-Wisp | Snowscape | Aurora Veil | Priority attacks | Prankster |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Whimsicott | yes | yes | yes | yes |  |  |  |  | yes |  |  |  |  |  | none | yes |
| Glimmora / Mega |  |  |  |  |  |  |  | yes |  |  |  |  |  |  | none |  |
| Vanilluxe | yes |  |  |  |  |  |  |  |  | yes |  |  | yes | yes | Ice Shard |  |
| Audino / Mega |  | yes |  | yes |  |  |  |  | yes | yes | yes |  |  |  | none |  |
| Malamar / Mega | yes |  |  | yes | yes |  |  |  | yes |  |  |  |  |  | none |  |
| Zoroark-Hisui | yes |  |  |  | yes |  |  |  | yes | yes |  | yes | yes |  | Shadow Sneak |  |
| Basculegion |  |  |  |  |  |  |  |  |  | yes |  |  | yes |  | Aqua Jet |  |
| Kingambit | yes |  |  |  |  |  | yes | yes |  |  | yes |  |  |  | Sucker Punch |  |
| Samurott | yes | yes |  |  |  |  |  |  | yes | yes |  |  | yes |  | Aqua Jet, Upper Hand, Vacuum Wave |  |
| Avalugg |  |  |  |  |  | yes |  |  |  | yes |  |  | yes | yes | none |  |

- **No Fake Out, Follow Me or Rage Powder among his ten**: our leads are not Fake Outed, and nothing redirects.
- **Psych Up**: Malamar (and Mega), Zoroark-Hisui. It copies Archaludon's Stamina and any Charizard boost. Contrary Malamar also reverses stat drops.
- **Trick Room**: Whimsicott (Prankster, still moves last at -6 and slower than every Speed in our team except Conkeldurr/Stunfisk under it), Audino, Malamar. Sinistcha is our own Trick Room setter.
- **Wide Guard**: Avalugg only. **Quick Guard**: Kingambit only (stops our Fake Out and Sucker Punch).
- **Stealth Rock**: Glimmora and Kingambit; Spikes and Toxic Spikes on Glimmora.
- **Spread moves of his that matter**: Rock Slide (Malamar, Mega Malamar on Charizard), Dazzling Gleam (Mega Audino, 93-111% on Morpeko alone), Icy Wind and Snarl as Speed/SpA control. Other spread moves from each learnset are in the raw JSON; the 0.75 cut is applied in the tables.
- **Priority attacks**: Ice Shard (Vanilluxe), Shadow Sneak (Zoroark-Hisui), Aqua Jet (Basculegion, Samurott), Sucker Punch (Kingambit), Upper Hand and Vacuum Wave (Samurott). Numbers are in the "Priority" columns below. Basculegion's Aqua Jet in rain takes Morpeko to 1 HP; Kingambit's Sucker Punch fails if we are not attacking; Upper Hand only works against a target using a priority move (our Fake Out, Sucker Punch, Aqua Jet or Ice Shard).
- **Illusion notes**: Zoroark-Hisui (Normal/Ghost) is immune to Fighting and Normal (including our Fake Out and Conkeldurr's punches and Kangaskhan's Double-Edge) unless the attacker has Scrappy; non-Mega Scrappy Kangaskhan hits it. Illusion breaks when it takes damage, and it copies the last mon in his party order.

## 4. Speed tiers at level 50 (all twenty plus Megas)

His forms (Min = 0 SP and a minus nature, Max = 32 SP and a plus nature):

| Pokemon | Base | Min (0 SP, -) | Neutral 0 SP | Max (32 SP, +) | Scarf (max) | Tailwind (max) |
|---|---|---|---|---|---|---|
| Whimsicott | 116 | 122 | 136 | 184 | 276 | 368 |
| Glimmora | 86 | 95 | 106 | 151 | 226 | 302 |
| Glimmora-Mega | 101 | 108 | 121 | 168 | 252 | 336 |
| Vanilluxe | 79 | 89 | 99 | 144 | 216 | 288 |
| Audino | 50 | 63 | 70 | 112 | 168 | 224 |
| Audino-Mega | 50 | 63 | 70 | 112 | 168 | 224 |
| Malamar | 73 | 83 | 93 | 137 | 205 | 274 |
| Malamar-Mega | 88 | 97 | 108 | 154 | 231 | 308 |
| Zoroark-Hisui | 110 | 117 | 130 | 178 | 267 | 356 |
| Basculegion | 78 | 88 | 98 | 143 | 214 | 286 |
| Kingambit | 50 | 63 | 70 | 112 | 168 | 224 |
| Samurott | 70 | 81 | 90 | 134 | 201 | 268 |
| Avalugg | 28 | 43 | 48 | 88 | 132 | 176 |

| Ours | Base | Our set Speed | Tailwind | Note |
|---|---|---|---|---|
| Mega Charizard Y | 100 | 120 | 240 |  |
| Sinistcha | 70 | 90 | 180 |  |
| Archaludon | 85 | 137 | 274 |  |
| Mega Kangaskhan | 100 | 108 | 216 |  |
| Politoed | 70 | 90 | 180 |  |
| Morpeko | 97 | 163 | 326 |  |
| Conkeldurr | 45 | 58 | 116 |  |
| Rotom-Fan | 86 | 106 | 212 |  |
| Stunfisk-Galar | 32 | 52 | 104 | no saved set; standard spread |
| Simipour | 101 | 153 | 306 | no saved set; standard spread |

- **Swift Swim (Basculegion) doubles in our rain**: 143 becomes 286. **Chlorophyll (Whimsicott) doubles in our sun**: 184 becomes 368. Tailwind doubles anyone.
- **None of ours outspeeds a max Whimsicott (184), Zoroark-Hisui (178) or Mega Glimmora (168).** Morpeko (163) beats Glimmora (151), Vanilluxe (144) and Basculegion (143); Simipour (153) beats Glimmora; Archaludon (137) beats Samurott (134). Everything else of ours is slower than most of his ten, so Trick Room and Tailwind decide the Speed game.
- Under Trick Room (Sinistcha, Whimsicott, Audino, Malamar) our Conkeldurr 58 and Stunfisk-Galar 52 are the fastest; his Avalugg 88 max and Kingambit 112 max are slower than most of his own team.

## 5. Per-attacker tables (worst usable hit into each of ours)

Columns: worst hit in any field (weather as tagged), the figure without weather (and lone-target for a spread best), the best priority hit, and the late-game number where it differs. OHKO tag is the chance to remove a full-HP target in one hit (always = every damage roll).

### Whimsicott

Abilities Prankster / Chlorophyll / Infiltrator. **Prankster** (+1 priority on status): Tailwind, Taunt, Encore, Trick Room (still last at -6), Helping Hand, Light Screen, Fake Tears, Switcheroo, Memento. Dark types (Morpeko) are immune to its Prankster status. Chlorophyll doubles Speed in sun, so **our Charizard's Drought lets Whimsicott outspeed everything** (up to 368).

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Hurricane 30.3-35.7% [70% acc] | - | - | - |
| Sinistcha | Hurricane 71.3-84.8% [70% acc] | - | - | - |
| Archaludon | Moonblast 70.1-82.6% | - | - | - |
| Mega Kangaskhan | Grass Knot 40.6-47.6% | - | - | - |
| Kangaskhan (Scrappy) | Moonblast 45.8-53.8% | - | - | - |
| Politoed | Seed Bomb 80.7-96.4% | - | - | - |
| Morpeko | Moonblast 186.7-221.5% | - | - | - |
| Conkeldurr | Moonblast 106.6-126.4% [**OHKO**] | - | - | - |
| Rotom-Fan | Moonblast 47.8-58% | - | - | - |
| Stunfisk-Galar | Energy Ball 40.3-48.6% | - | - | - |
| Simipour | Energy Ball 148.7-176.3% [**OHKO**] | - | - | - |

### Glimmora

Abilities Toxic Debris / Corrosion. **Stealth Rock, Spikes, Toxic Spikes** (Stealth Rock does 50% to Mega Charizard Y, 4x Rock). Rock/Poison is neutral to everything but Ground/Psychic; Charizard's Fire is resisted (see offense report). Multi-hit Rock Blast is 90% accurate; ranges show 2 to 5 hits.

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Rock Blast 101.6-308.1% [**OHKO**, 90% acc] | - | - | - |
| Sinistcha | Sludge Bomb 61.8-74.7% | - | - | - |
| Archaludon | Earth Power 124.6-147.9% [**OHKO**] | - | - | - |
| Mega Kangaskhan | Sludge Bomb 51.4-60.8% | - | - | - |
| Kangaskhan (Scrappy) | Sludge Bomb 61.3-72.2% | - | - | - |
| Politoed | Energy Ball 75.1-89.8% | - | - | - |
| Morpeko | Earth Power 167.4-198.5% | - | - | - |
| Conkeldurr | Sludge Bomb 72.2-85.4% | - | - | - |
| Rotom-Fan | Rock Blast 49.7-149.7% [OHKO 14.8%, 90% acc] | - | - | - |
| Stunfisk-Galar | Earth Power 76.9-91.7% | - | - | - |
| Simipour | Energy Ball 140.1-165.8% [**OHKO**] | - | - | - |

### Mega Glimmora (Glimmoranite)

Adaptability, 150 SpA. No hazards needed: it is already the hardest-hitting special mon of the ten. Same hazard access as Glimmora (it Megas after setting them). Meteor Beam (charge turn) is excluded from the tables; it is bigger but telegraphed.

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Rock Blast 138.4-410.8% [**OHKO**, 90% acc] | - | - | - |
| Sinistcha | Sludge Bomb 70.8-84.3% | - | - | - |
| Archaludon | Earth Power 106.6-125.7% [**OHKO**] | - | - | - |
| Mega Kangaskhan | Rock Blast 24.5-75.5% [90% acc] | - | - | - |
| Kangaskhan (Scrappy) | Rock Blast 30.2-89.6% [90% acc] | - | - | - |
| Politoed | Rock Blast 32.5-96.4% [90% acc] | - | - | - |
| Morpeko | Rock Blast 59.3-177.8% [OHKO 35.0%, 90% acc] | - | - | - |
| Conkeldurr | Sludge Bomb 82.1-97.2% | - | - | - |
| Rotom-Fan | Rock Blast 61.1-191.1% [OHKO 30.0%, 90% acc] | - | - | - |
| Stunfisk-Galar | Earth Power 65.7-77.8% | - | - | - |
| Simipour | Rock Blast 47.4-144.7% [OHKO 14.6%, 90% acc] | - | - | - |

### Vanilluxe

Abilities Snow Warning / Ice Body / Weak Armor. **Snow Warning makes Weather Ball Ice and 2x**, and Snow boosts its Weather Ball and Blizzard (100% in snow). Aurora Veil, Icy Wind, Taunt, Imprison, Mirror Coat. Ice Shard is its only priority. Snow also cancels our sun or rain depending on who sets last.

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Icicle Spear 34.6-105.4% [OHKO 0.1%] | - | Ice Shard 25.9-31.4% [+1] | - |
| Sinistcha | Weather Ball (Snow) 122.5-146.1% [**OHKO**] | Icicle Spear 47.2-137.6% [OHKO 25.3%] | Ice Shard 36.5-43.8% [+1] | - |
| Archaludon | Weather Ball (Sun) 92.8-109.6% [OHKO 56.3%] | Frost Breath 83.8-98.8% [90% acc] | Ice Shard 19.2-23.4% [+1] | - |
| Mega Kangaskhan | Icicle Spear 23.6-73.1% | - | Ice Shard 18.9-22.6% [+1] | - |
| Kangaskhan (Scrappy) | Icicle Spear 29.2-84.9% | - | Ice Shard 22.6-27.4% [+1] | - |
| Politoed | Freeze-Dry 76.6-92.4% | - | Ice Shard 12.7-15.2% [+1] | - |
| Morpeko | Icicle Spear 57.8-174.1% [OHKO 30.6%] | - | Ice Shard 45.9-54.8% [+1] | - |
| Conkeldurr | Weather Ball (Rain) 71.7-84.4% | Frost Breath 65.1-77.4% [90% acc] | Ice Shard 20.3-24.1% [+1] | - |
| Rotom-Fan | Icicle Spear 59.9-181.5% [OHKO 29.0%] | - | Ice Shard 49.7-59.9% [+1] | - |
| Stunfisk-Galar | Weather Ball (Rain) 114.4-134.7% [**OHKO**] | Frost Breath 52.3-62% [90% acc] | Ice Shard 14.4-16.7% [+1] | - |
| Simipour | Freeze-Dry 145.4-174.3% [**OHKO**] | - | Ice Shard 19.1-23% [+1] | - |

### Audino

Abilities Healer / Klutz / Regenerator. Support: **Trick Room**, Encore, Helping Hand, Thunder Wave, Icy Wind, Heal Pulse, Wish, Calm Mind, Yawn, Reflect/Light Screen. Not a damage threat on its own; the worst hit is Thunder 70% on Simipour or Double-Edge on Morpeko.

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Wild Charge 60.5-71.9% | - | - | - |
| Sinistcha | Ice Beam 51.1-61.2% | - | - | - |
| Archaludon | Fire Blast (Sun) 70.7-83.8% [85% acc] | Fire Blast 47.3-56.3% [85% acc] | - | - |
| Mega Kangaskhan | Low Kick 47.6-57.5% | - | - | - |
| Kangaskhan (Scrappy) | Double-Edge 51.4-60.8% | - | - | - |
| Politoed | Wild Charge 57.9-68.5% | - | - | - |
| Morpeko | Double-Edge 103.7-122.2% | - | - | - |
| Conkeldurr | Psychic 59-69.8% | - | - | - |
| Rotom-Fan | Double-Edge 55.4-65.6% | - | - | - |
| Stunfisk-Galar | Fire Blast (Sun) 88-104.6% [OHKO 31.3%, 85% acc] | Fire Blast 58.8-69.9% [85% acc] | - | - |
| Simipour | Thunder 105.9-125% [**OHKO**, 70% acc] | - | - | - |

### Mega Audino (Audinite)

Healer only. Hits are weaker than base Audino because the Mega holds Audinite instead of Life Orb; Dazzling Gleam is a spread move (lone-target number shown).

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Thunder 48.6-57.3% [70% acc] | - | - | - |
| Sinistcha | Ice Beam 46.1-55.1% | - | - | - |
| Archaludon | Fire Blast (Sun) 64.1-75.4% [85% acc] | Fire Blast 42.5-50.3% [85% acc] | - | - |
| Mega Kangaskhan | Low Kick 36.8-44.3% | - | - | - |
| Kangaskhan (Scrappy) | Fire Blast (Sun) 42-49.5% [85% acc] | Double-Edge 39.6-46.7% | - | - |
| Politoed | Thunder 51.8-60.9% [70% acc] | - | - | - |
| Morpeko | Dazzling Gleam 93.3-111.1% [spread] | lone Dazzling Gleam 124.4-148.1% | - | - |
| Conkeldurr | Psychic 53.8-64.2% | - | - | - |
| Rotom-Fan | Ice Beam 49.7-58.6% | - | - | - |
| Stunfisk-Galar | Fire Blast (Sun) 79.6-94.4% [85% acc] | Fire Blast 52.8-63% [85% acc] | - | - |
| Simipour | Thunder 96.1-113.2% [OHKO 75.0%, 70% acc] | - | - | - |

### Malamar

Abilities Contrary / Infiltrator / Suction Cups. **Psych Up, Trick Room, Taunt, Trick, Switcheroo, Foul Play, Disable, Torment, Destiny Bond, Gravity, Nasty Plot, Calm Mind.** Contrary turns Superpower into +1/+1 and turns our Flash Cannon/Icy Wind drops into boosts. Psych Up copies our boosts (Archaludon Stamina, Charizard).

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Rock Slide 95.7-115.1% [OHKO 81.3%, spread, 90% acc] | lone Rock Slide 129.2-154.6% | - | - |
| Sinistcha | Knock Off 83.1-97.8% | - | - | - |
| Archaludon | Superpower 74.9-88.6% | - | - | - |
| Mega Kangaskhan | Superpower 73.6-87.3% | - | - | - |
| Kangaskhan (Scrappy) | Superpower 88.2-104.2% [OHKO 25.0%] | - | - | - |
| Politoed | Knock Off 59.4-70.1% | - | - | - |
| Morpeko | Superpower 175.6-208.1% | - | - | - |
| Conkeldurr | Psychic 95.8-114.2% [OHKO 75.0%] | - | - | - |
| Rotom-Fan | Knock Off 57.3-68.2% | - | - | - |
| Stunfisk-Galar | Flamethrower (Sun) 76.9-91.7% | Superpower 52.8-62.5% | - | - |
| Simipour | Thunderbolt 92.1-109.2% [OHKO 50.0%] | - | - | - |

### Mega Malamar (Malamarite)

Contrary only (Malamarite; 86/102/88/98/120/88 base). Same utility as Malamar (Psych Up, Trick Room, Taunt). Hits less than base Life Orb Malamar; the Mega is the bulky version (120 SpD).

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Rock Slide 77.8-93% [spread, 90% acc] | lone Rock Slide 105.9-125.4% | - | - |
| Sinistcha | Dark Pulse 70.8-84.3% | - | - | - |
| Archaludon | Superpower 61.1-73.1% | - | - | - |
| Mega Kangaskhan | Superpower 60.4-71.7% | - | - | - |
| Kangaskhan (Scrappy) | Superpower 72.6-85.8% | - | - | - |
| Politoed | Knock Off 48.7-57.9% | - | - | - |
| Morpeko | Superpower 145.2-171.9% | - | - | - |
| Conkeldurr | Psychic 91.5-108.5% [OHKO 50.0%] | - | - | - |
| Rotom-Fan | Knock Off 46.5-55.4% | - | - | - |
| Stunfisk-Galar | Flamethrower (Sun) 73.1-87% | Flamethrower 49.1-58.3% | - | - |
| Simipour | Thunderbolt 89.5-105.3% [OHKO 37.5%] | - | - | - |

### Zoroark-Hisui

Illusion (Normal/Ghost true typing; it shows as the last mon in his back slot). **Psych Up, Taunt, Will-O-Wisp, Snarl, Icy Wind, Helping Hand, Trick, Memento, Roar, U-turn, Swords Dance, Nasty Plot, Calm Mind.** Shadow Sneak is its priority. Normal and Fighting moves from our side do nothing to it unless the attacker has Scrappy (non-Mega Kangaskhan).

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Mega Kick 80.5-95.7% [75% acc] | - | Shadow Sneak 27.6-32.4% [+1] | - |
| Sinistcha | Shadow Ball 106.7-127% [**OHKO**] | - | Shadow Sneak 36.5-45.5% [+1] | - |
| Archaludon | Focus Blast 160.5-189.8% [**OHKO**, 70% acc] | - | Shadow Sneak 19.2-24% [+1] | - |
| Mega Kangaskhan | Focus Blast 88.2-104.2% [OHKO 25.0%, 70% acc] | - | - | - |
| Kangaskhan (Scrappy) | Focus Blast 105.7-125% [**OHKO**, 70% acc] | - | - | - |
| Politoed | Mega Kick 77.2-90.9% [75% acc] | - | Shadow Sneak 26.4-31.5% [+1] | - |
| Morpeko | Focus Blast 217.8-256.3% [70% acc] | - | Shadow Sneak 23-28.1% [+1] | - |
| Conkeldurr | Psychic 93.4-110.4% [OHKO 56.3%] | - | Shadow Sneak 20.3-24.5% [+1] | - |
| Rotom-Fan | Mega Kick 74.5-87.9% [75% acc] | - | Shadow Sneak 25.5-30.6% [+1] | - |
| Stunfisk-Galar | Flamethrower (Sun) 113-133.8% [**OHKO**] | Focus Blast 100-118.1% [**OHKO**, 70% acc] | Shadow Sneak 14.4-16.7% [+1] | - |
| Simipour | Mega Kick 116.4-138.8% [**OHKO**, 75% acc] | - | Shadow Sneak 39.5-46.7% [+1] | - |

### Basculegion (M)

Male: Adaptability / Mold Breaker / Swift Swim. **Swift Swim doubles its Speed in our rain: 143 becomes 286, past every mon of ours.** Aqua Jet is a priority Water move (Adaptability 2x STAB, 1.5x more in rain). **Last Respects** adds 50 power per fainted ally and is the number in the "late" column. Icy Wind, Flip Turn, Snowscape.

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Head Smash 292.4-345.9% [**OHKO**, 80% acc] | - | Aqua Jet 78.9-95.7% [+1] | - |
| Sinistcha | Shadow Ball 107.9-128.7% [**OHKO**] | - | Aqua Jet (Rain) 20.2-24.2% [+1] | Last Respects 195.5-230.9% [**OHKO**] |
| Archaludon | Hydro Pump (Rain) 83.2-98.2% [80% acc] | Shadow Ball 80.8-96.4% | Aqua Jet (Rain) 21.6-26.3% [+1] | Last Respects 106-126.3% [**OHKO**] |
| Mega Kangaskhan | Wave Crash (Rain) 125-148.6% [**OHKO**] | Wave Crash 83.5-99.5% | Aqua Jet (Rain) 42.9-51.4% [+1] | - |
| Kangaskhan (Scrappy) | Wave Crash (Rain) 150.9-177.8% [**OHKO**] | Wave Crash 100.5-118.9% [**OHKO**] | Aqua Jet (Rain) 50.5-59.9% [+1] | - |
| Politoed | Wave Crash (Rain) 82.2-97.5% | Head Smash 69-81.7% [80% acc] | Aqua Jet (Rain) 28.4-33.5% [+1] | Last Respects 138.6-163.5% [**OHKO**] |
| Morpeko | Wave Crash (Rain) 300.7-354.1% | Wave Crash 200-237% | Aqua Jet (Rain) 102.2-121.5% [+1] | - |
| Conkeldurr | Wave Crash (Rain) 131.1-154.7% [**OHKO**] | Wave Crash 87.3-102.8% [OHKO 18.8%] | Aqua Jet (Rain) 44.3-52.8% [+1] | - |
| Rotom-Fan | Wave Crash (Rain) 159.2-188.5% [**OHKO**] | Head Smash 132.5-157.3% [**OHKO**, 80% acc] | Aqua Jet (Rain) 54.8-64.3% [+1] | - |
| Stunfisk-Galar | Hydro Pump (Rain) 206.9-245.4% [**OHKO**, 80% acc] | Hydro Pump 137-163.9% [**OHKO**, 80% acc] | Aqua Jet (Rain) 62.5-74.5% [+1] | - |
| Simipour | Wave Crash (Rain) 125.7-148.7% [**OHKO**] | Head Smash 105.3-123.7% [**OHKO**, 80% acc] | Aqua Jet (Rain) 43.4-51.3% [+1] | Last Respects 210.5-248% [**OHKO**] |

### Kingambit

Defiant / Pressure / Supreme Overlord. **Sucker Punch (priority), Quick Guard, Taunt, Thunder Wave, Snarl, Stealth Rock, Swords Dance, Iron Head, Kowtow Cleave (never misses).** Defiant punishes any drop from us (Flash Cannon, Icy Wind). Supreme Overlord: +10% per fainted ally, up to +50%. "Late" column is two allies down.

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Stone Edge 222.2-264.3% [**OHKO**, 80% acc] | - | Sucker Punch 58.9-69.7% [+1] | Stone Edge 267-314.6% [**OHKO**, 80% acc] |
| Sinistcha | Kowtow Cleave 93.3-111.2% [OHKO 62.5%] | - | Sucker Punch 78.7-93.3% [+1] | Kowtow Cleave 111.2-133.1% [**OHKO**] |
| Archaludon | Focus Blast 103-121.6% [**OHKO**, 70% acc] | - | Sucker Punch 42.5-51.5% [+1] | Focus Blast 122.8-144.9% [**OHKO**, 70% acc] |
| Mega Kangaskhan | Low Kick 79.7-94.3% | - | Sucker Punch 41-49.5% [+1] | Low Kick 95.8-112.7% [OHKO 68.8%] |
| Kangaskhan (Scrappy) | Low Kick 75.9-90.6% | - | Sucker Punch 50.5-59.4% [+1] | Low Kick 90.6-108% [OHKO 43.8%] |
| Politoed | Kowtow Cleave 67.5-79.7% | - | Sucker Punch 55.3-66% [+1] | Kowtow Cleave 79.7-94.9% |
| Morpeko | X-Scissor 151.9-180.7% | - | Sucker Punch 48.9-58.5% [+1] | X-Scissor 185.2-217.8% |
| Conkeldurr | Zen Headbutt 66-78.3% [90% acc] | - | Sucker Punch 21.2-25.9% [+1] | Zen Headbutt 79.7-94.3% [90% acc] |
| Rotom-Fan | Stone Edge 102.5-121% [**OHKO**, 80% acc] | - | Sucker Punch 52.9-63.1% [+1] | Stone Edge 121-143.9% [**OHKO**, 80% acc] |
| Stunfisk-Galar | Focus Blast 63.9-75.9% [70% acc] | - | Sucker Punch 30.6-36.1% [+1] | Focus Blast 75.9-90.3% [70% acc] |
| Simipour | Kowtow Cleave 100.7-120.4% [**OHKO**] | - | Sucker Punch 84.9-100% [OHKO 6.3%, +1] | Kowtow Cleave 121.7-143.4% [**OHKO**] |

### Samurott (Kanto)

Kanto form: Shell Armor / Torrent. **Aqua Jet, Upper Hand and Vacuum Wave (three priority moves)**, Taunt, Encore, Helping Hand, Icy Wind, Knock Off, Swords Dance, Snowscape, Screech. Rain (Politoed) makes Hydro Pump and Hydro Cannon (excluded, recharge) hit hard; it is mostly a rain threat to Zard, Conkeldurr and Rotom-Fan.

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Aqua Tail 122.2-144.9% [**OHKO**, 90% acc] | - | Aqua Jet 54.6-64.9% [+1] | - |
| Sinistcha | Ice Beam 74.7-87.6% | - | Aqua Jet (Rain) 14-16.9% [+1] | - |
| Archaludon | Superpower 79.6-93.4% | - | Vacuum Wave 49.7-59.3% [+1] | - |
| Mega Kangaskhan | Hydro Pump (Rain) 82.5-97.6% [80% acc] | Superpower 77.4-92% | Upper Hand 41.5-50.5% [+3] | - |
| Kangaskhan (Scrappy) | Hydro Pump (Rain) 98.1-116.5% [OHKO 93.8%, 80% acc] | Superpower 93.4-110.4% [OHKO 56.3%] | Upper Hand 50.5-59.9% [+3] | - |
| Politoed | Megahorn 51.3-60.9% [85% acc] | - | Upper Hand 28.4-33.5% [+3] | - |
| Morpeko | Hydro Pump (Rain) 203-240% [80% acc] | Megahorn 186.7-221.5% [85% acc] | Upper Hand 102.2-121.5% [+3] | - |
| Conkeldurr | Hydro Pump (Rain) 114.6-136.3% [**OHKO**, 80% acc] | Hydro Pump 77.4-90.6% [80% acc] | Aqua Jet (Rain) 31.1-36.8% [+1] | - |
| Rotom-Fan | Hydro Pump (Rain) 107-126.8% [**OHKO**, 80% acc] | Ice Beam 77.7-93% | Aqua Jet (Rain) 38.2-45.2% [+1] | - |
| Stunfisk-Galar | Hydro Pump (Rain) 188-221.3% [**OHKO**, 80% acc] | Hydro Pump 124.1-148.1% [**OHKO**, 80% acc] | Aqua Jet (Rain) 40.7-50.5% [+1] | - |
| Simipour | Hydro Pump (Rain) 84.9-100% [OHKO 6.3%, 80% acc] | Grass Knot 82.2-97.4% | Upper Hand 42.8-50.7% [+3] | - |

### Avalugg (Kanto)

Kanto form: Ice Body / Own Tempo / Sturdy. **Wide Guard** (blocks our Heat Wave, Muddy Water, Earthquake and every spread move), Aurora Veil, Icy Wind, Snowscape, Rapid Spin, Body Press, Mirror Coat. It is slow (88 max); the threat is Stone Edge on Charizard and being a Wide Guard wall.

| Target | Worst hit (any field) | Without weather / lone target | Priority | Late game |
|---|---|---|---|---|
| Mega Charizard Y | Stone Edge 202.2-238.9% [**OHKO**, 80% acc] | - | - | - |
| Sinistcha | Icicle Spear 52.8-160.1% [OHKO 30.0%] | - | - | - |
| Archaludon | Superpower 87.4-104.2% [OHKO 18.8%] | - | - | - |
| Mega Kangaskhan | Superpower 85.8-101.9% [OHKO 12.5%] | - | - | - |
| Kangaskhan (Scrappy) | Superpower 102.8-121.2% [**OHKO**] | - | - | - |
| Politoed | Double-Edge 56.9-67.5% | - | - | - |
| Morpeko | Superpower 205.9-244.4% | - | - | - |
| Conkeldurr | Icicle Spear 29.2-84.9% | - | - | - |
| Rotom-Fan | Icicle Spear 72.6-222.9% [OHKO 32.6%] | - | - | - |
| Stunfisk-Galar | Hydro Pump (Rain) 74.5-88% [80% acc] | Superpower 61.6-72.2% | - | - |
| Simipour | Double-Edge 86.2-102% [OHKO 12.5%] | - | - | - |


## 6. Verification

- `sp-assist/verify_curated.mjs`: 418/418 curated guide and mock calcs match the app engine (run 2026-12-10).
- `sp-assist/match_dingding_threats_verify.mjs`: ten headline numbers re-derived with the textbook damage formula (level 50, 16 rolls, STAB, type chart, Life Orb 5324/4096), stats from `lib/calc/stats.mjs`, compared with the engine rows. All ten match to 0.1%: Kingambit Stone Edge on Charizard 222.2-264.3%, Basculegion Head Smash on Charizard 292.4-345.9%, Samurott Aqua Tail on Charizard 122.2-144.9%, Avalugg Stone Edge on Charizard 202.2-238.9%, Whimsicott Moonblast on Conkeldurr 106.6-126.4%, Zoroark-Hisui Shadow Ball on Sinistcha 106.7-127.0%, Zoroark-Hisui Focus Blast on Archaludon 160.5-189.8%, Glimmora Earth Power on Archaludon 124.6-147.9%, Kingambit Sucker Punch on Sinistcha 78.7-93.3%, Vanilluxe Freeze-Dry on Simipour 145.4-174.3%.
- Mega Malamar (Malamarite, Contrary, base 86/102/88/98/120/88) and Mega Glimmora (Glimmoranite, 83/90/105/150/96/101) were already in the JSON; base stats checked against `data/mechanics.json`.
