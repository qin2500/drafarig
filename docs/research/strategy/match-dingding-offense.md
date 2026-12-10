# Our offense into DingDing's ten (playoff round 2)

Generated 2026-12-09 by `sp-assist/match_dingding_offense.mjs` in the app engine (`lib/calc`, @smogon/calc 0.12.0). Raw numbers: `match-dingding-offense.json` (every set, variant, move, weather and range; the bottom of each attacker's list is trimmed to the set's moves plus the three best off-set moves per weather). Nothing simmed. No crits, no Helping Hand, no screens.

Format: Champions doubles, level 50, Stat Points (max 32 per stat, 66 total), Reg M-D mechanics, M-D items banned. All hits are into a full-HP target. A "spread" hit has the 0.75 cut with both his mons in; "lone" is the same hit when only one is left (or the other Protects).

## 1. Sets used

**Ours** (source: `lib/guides/5v6.mjs`, `docs/research/strategy/mock-taro-playoff.md`, `match_calvin2.mjs`, `benchmarks-league.md`).

| Mon | Set | Source |
|---|---|---|
| Mega Charizard Y | Modest 32 HP / 32 SpA / 2 SpD, Charizardite Y. Heat Wave, Weather Ball, Solar Beam, Protect. Drought on the Mega turn. | 5v6, mock-taro |
| Sinistcha | Bold 32 HP / 14 Def / 20 SpD, Occa. Trick Room, Rage Powder, Matcha Gotcha, Protect (0 SpA) | 5v6 |
| Archaludon | Modest 2 HP / 32 SpA / 32 Spe, Leftovers, Stamina. Electro Shot, Flash Cannon, Draco Meteor, Protect | 5v6 |
| Mega Kangaskhan | Brave 32 HP / 32 Atk / 2 SpD, Kangaskhanite. Fake Out, Double-Edge, Sucker Punch, Protect. Parental Bond (2 hits). Alts tested: Body Slam, Low Kick | 5v6 |
| Politoed | Modest 32 HP / 2 Def / 32 SpA, Sitrus, Drizzle. Weather Ball, Ice Beam, Haze (or Muddy Water), Protect | 5v6 |
| Conkeldurr | Brave 32 HP / 32 Atk / 2 SpD, Life Orb. Drain Punch, Mach Punch, Ice Punch, Protect. **Iron Fist is used for the numbers** (punches x1.2); the base mock has Guts, which is 1/1.2 lower on every punch unless it is statused. Alts tested: Thunder Punch, Knock Off | mock-taro |
| Morpeko | Jolly 2 HP / 32 Atk / 32 Spe, Focus Sash. Fake Out, Aura Wheel, Taunt, Protect. Full Belly (Electric Aura Wheel) and Hangry (Dark Aura Wheel) both shown | match_calvin2 |
| Rotom-Fan | Modest 32 HP / 32 SpA / 2 SpD, Expert Belt (`lib/guides/5v1.mjs`). Thunderbolt, Air Slash, Will-O-Wisp, Protect. Life Orb and Thunder are in the raw JSON | 5v1, benchmarks |
| Stunfisk-Galar | Brave 32 HP / 32 Atk / 2 Def, Sitrus. **Guessed set** (no moveset on file); Earthquake / Stomping Tantrum used. Mimicry is refused by the engine and does nothing without terrain, so a second engine instance swaps in an inert Levitate for it | benchmarks |
| Simipour | Modest 2 HP / 32 SpA / 32 Spe, Mystic Water. **Guessed set**; Hydro Pump, Ice Beam, Muddy Water used | benchmarks |

Item clause: Sitrus (Politoed, Stunfisk-Galar) and Life Orb (Conkeldurr, Rotom-Fan alt) are one each per team; no damage number depends on a defender-side Sitrus of ours.

**His ten**: no sets on file, so each gets two variants, then the right bulk side per hit.

- **Bulk**: 32 HP and 32 in the defence our hit targets (Def for physical, SpD for special), 2 in the other, +Def/-Atk or +SpD/-Atk nature (Bold/Calm; Impish/Careful for the physical mons), a bulky item (Leftovers, Sitrus, or the stone).
- **Fast**: 2 HP / 32 attack / 32 Spe, Timid / Jolly / Adamant / Modest, Focus Sash (Black Glasses on Kingambit, Sitrus on Avalugg). Everything in his fast variant is paper, so it shows how little the Sash buys.
- Megas: Glimmora-Mega, Malamar-Mega and Audino-Mega (Audinite) are legal in the app data and shown as separate rows. Basculegion is the male form (Adaptability, Mold Breaker, Swift Swim). Samurott and Avalugg are the Kanto forms.
- Weather: our sun (Charizard) and rain (Politoed) are shown as their own rows. Vanilluxe and Avalugg also have a `[Snow]` row (his Snow Warning / Ice Body weather up: Ice types get Def x1.5, which matters for every physical hit, and it also cancels our sun or rain depending on who set it last).
- Electro Shot is only listed in Rain (one-turn there; elsewhere it needs a charge turn, and the engine already counts that charge's +1 SpA).
- Overheat, Scorching Sands, Close Combat etc. that are in our learnsets but not in our set are marked **off-set** in the tables and only matter if a slot changes.

## 2. Best answer into each of his ten (one line each)

Ranges are into the bulk variant, with the moves on our sets (and the Low Kick / Body Slam / Knock Off / Thunder Punch alternates). Thunder is 70% accurate outside rain.

| His mon | Our best answer | Off-set upgrade |
|---|---|---|
| Whimsicott | Mega Charizard Y Weather Ball in sun 170-201% (OHKO); Heat Wave 80-95% spread (lone 108-127%). Archaludon Flash Cannon 77-91% and Conkeldurr Ice Punch 75-89% 2HKO | Charizard Overheat 220%+, Conkeldurr Poison Jab 134-159% (OHKO) |
| Glimmora / Mega | Simipour Hydro Pump in rain 134-158% OHKO (Mega 121-143%); Politoed Weather Ball in rain 98-115% (81% OHKO, Mega 88-104%, 25%). Stunfisk-Galar Earthquake 84-101% | Conkeldurr High Horsepower 134-159% OHKO (Rock/Poison is 4x weak to Ground; Stunfisk-Galar's Earthquake is 84-101%). **Charizard's Fire is resisted: Heat Wave 17-20% spread, Weather Ball in sun 35-42%, so Glimmora walls it** |
| Vanilluxe | Charizard Weather Ball in sun 138-163% OHKO; Conkeldurr Drain Punch 105-124% OHKO (Iron Fist). In its snow Drain Punch falls to 71-85% (2HKO) and Double-Edge to 41-49% | Conkeldurr Close Combat 140-166% OHKO |
| Audino | Conkeldurr Drain Punch 89-105% (OHKO 37.5%, 2HKO always); Weather Ball in sun 62-73% (2HKO 99.6%) | Conkeldurr Close Combat 116-139% OHKO |
| Mega Audino | Charizard Weather Ball in sun 49-58% (2HKO 95%); Overheat in sun 63-75% (2HKO 85%). **Nobody 2HKOs it for certain** | none |
| Malamar | Charizard Weather Ball in sun 74-87% (2HKO always, no OHKO); Simipour Hydro Pump in rain 69-81% | Charizard Overheat in sun 95-112% (OHKO 75%) |
| Mega Malamar | Charizard Weather Ball in sun 55-65%, Mega Kangaskhan Double-Edge 55-66%, Simipour rain 51-61%: all 2HKO | Conkeldurr Close Combat 63-75% |
| Zoroark-Hisui | Conkeldurr Knock Off 101-120% OHKO (Drain Punch is **immune**: Normal/Ghost); Charizard Weather Ball in sun 99-117% (94% OHKO); Hangry Morpeko Aura Wheel (Dark) 93-109% (56%) | Charizard Overheat 128-151% |
| Basculegion (M) | Archaludon Electro Shot in rain 90-107% (38% OHKO, 2HKO always); Conkeldurr Knock Off 70-82%; Rotom-Fan Thunderbolt 68-80% | Rotom-Fan Thunder 80-96% |
| Kingambit | Conkeldurr Drain Punch 146-173% OHKO (4x Fighting); Charizard Weather Ball in sun 129-152% OHKO; Mega Kangaskhan Low Kick 95-114% (77% OHKO) | Simipour Focus Blast 99-116% |
| Samurott (Kanto) | Archaludon Electro Shot in rain 106-125% OHKO; Rotom-Fan Thunderbolt 78-93% (2HKO always) | Rotom-Fan Thunder 96-114% (81% OHKO) |
| Avalugg (Kanto) | Charizard Weather Ball in sun 182-215%; Heat Wave 86-102% spread (lone 116-137%); Archaludon Flash Cannon 81-96%. Sturdy: nothing OHKOs it at full HP, so it is always two hits | Charizard Overheat in sun 238-280% |

(The Glimmora off-set cell is corrected in the section 4 note.)

## 3. What we cannot 2HKO

The bulk variant is the test (his fast variants die to almost anything).

- **Mega Audino (bulk)**: no mon of ours has a guaranteed 2HKO. Best is Charizard Weather Ball in sun 49-58% (2HKO 95%), then Overheat 63-75% (85%), Simipour rain Hydro Pump 46-54% (48%). Heat Wave is only 23-27% spread (31-36% lone). It also heals (Healer) and has Regenerator on the non-Mega.
- **Audino (bulk)**: only Conkeldurr guarantees it (Drain Punch 89-105%, 2HKO always, Sitrus counted).
- **Samurott (Kanto)**: only Archaludon (rain Electro Shot) and Rotom-Fan (Thunderbolt) get there. Charizard's Weather Ball is only 37-43%; Kangaskhan 54-64% (2HKO 2%).
- His fast variants (2 HP, 0 defence) are 2HKO'd by almost everything of ours; the question there is the Focus Sash and Speed (section 5), not damage.
- Stunfisk-Galar and Morpeko (Sash, low power) and Sinistcha (0 SpA) can 2HKO almost nothing of his bulk side: Sinistcha's best into any of the ten is 10-43% (Matcha Gotcha), Morpeko's is under 40% except on Zoroark-Hisui, Basculegion, Samurott and Glimmora.

## 4. Ability, Fake Out and Prankster interactions

None of his ten has Intimidate, Inner Focus, or learns Fake Out (checked in the app learnsets), so our Fake Outs are never blocked by Inner Focus and he cannot Fake Out our leads.

- **Fake Out (ours)**: Normal-type, so **Zoroark-Hisui (Ghost) is immune**. No Inner Focus among his ten, so it flinches all the rest. **Own Tempo (Avalugg's alternate ability) stops Intimidate and confusion, not flinch**; Sturdy is Avalugg's usual ability, and Sturdy blocks any OHKO from full HP. Kangaskhan's own Inner Focus matters for Intimidate: he has none.
- **Defiant (Kingambit)**: any stat drop by us gives it +2 Atk. Our sources: Flash Cannon (10% SpD drop, Archaludon), Electroweb and Icy Wind (if Rotom-Fan / Simipour carry them), Snarl-type moves. Archaludon's Flash Cannon is a poor idea on Kingambit anyway (Steel resists it). We have no Intimidate. Supreme Overlord raises its damage with fainted allies; keep an eye on it late. Overheat and Draco Meteor lower **our own** stat, not his.
- **Contrary (Malamar, Mega Malamar)**: a stat drop from us becomes a boost: never use Flash Cannon/Electroweb into it. Its Superpower/Overheat-style drops become boosts too.
- **Prankster (Whimsicott)**: Taunt, Encore, Helping Hand, Tailwind, Light Screen, Charm, Fake Tears, Memento, Switcheroo and Trick Room (-6 instead of -7, so it still goes last) all get +1 priority. **Dark types are immune to Prankster-boosted status moves aimed at them: Morpeko (Electric/Dark) cannot be Taunted, Encored or Charmed by Prankster Whimsicott**; Tailwind and screens on his own side are unaffected. We have no Prankster user.
- **Illusion (Zoroark-Hisui)**: it appears as the last mon in his back slot. True typing is Normal/Ghost: Fighting and Normal moves (Conkeldurr punches except Knock Off, Kangaskhan Double-Edge/Low Kick/Fake Out, Mega Kanga Body Slam) do nothing to it. Hit it with Knock Off, Aura Wheel (Dark, Hangry), or Charizard.
- **Swift Swim (Basculegion)**: in our rain its Speed doubles: 130 (fast) becomes **260**, above every mon of ours (Morpeko 163, Archaludon 137). So Politoed's rain also powers his Basculegion. Mold Breaker ignores Sturdy-type abilities; Adaptability gives STAB x2.
- **Snow Warning / Ice Body (Vanilluxe, Avalugg)**: Snow multiplies Ice-type Def by 1.5. Our physical attackers drop by roughly a third into a Vanilluxe in snow (Drain Punch 105-124% to 71-85%, Double-Edge 61-73% to 41-49%). Charizard's sun cancels snow if it is the later setter.
- **Toxic Debris / Corrosion (Glimmora)**: Toxic Debris puts Toxic Spikes on our side when it is hit by a physical move; Corrosion lets it poison Steel types (Archaludon, Stunfisk-Galar). Mega Glimmora loses Toxic Debris (Adaptability).
- **Chople Berry on Kingambit** halves one Fighting hit: Conkeldurr Drain Punch drops from 146-173% to 73-87% (no OHKO). Mega Kangaskhan Low Kick into a Chople Kingambit is refused by the engine (Parental Bond plus a berry), so estimate: hit one halves (about 38-46%) plus hit two (about 19-23%) is 57-68%, a 2HKO.
- **Healer / Regenerator (Audino)**: Regenerator heals 1/3 on switch.

## 5. Speed (level 50, from the same engine)

| Ours | Speed | His fast | His bulk |
|---|---|---|---|
| Morpeko | 163 | Whimsicott 184, Zoroark-H 178, Glimmora-Mega 168 | Whimsicott 136, Zoroark-H 130 |
| Simipour | 153 | Glimmora 151 (we outspeed), Malamar-Mega 154 (it outspeeds) | Glimmora-Mega 121 |
| Archaludon | 137 | Malamar 137 (tie), Basculegion 130 (260 in rain) | Malamar-Mega 108 |
| Mega Charizard Y | 120 | Audino 112, Kingambit 102, Samurott 122 | Vanilluxe 99 |
| Mega Kangaskhan | 108 | | Basculegion 98, Samurott 90 |
| Rotom-Fan | 106 | | Kingambit 70, Avalugg 48 |
| Sinistcha / Politoed | 90 | | |
| Conkeldurr | 58 | | |
| Stunfisk-Galar | 46 | | |

Kingambit (70 bulk, 102 fast) and Avalugg (48/80) are the slow ones: under Trick Room Conkeldurr (58) moves before Kingambit bulk (70) and fast (102), but **after Avalugg (48)**, so Avalugg gets to Sturdy-then-hit first.

## 6. Verification

The 11 numbers in the section 2 table that matter most (Charizard Weather Ball in sun into Whimsicott; Charizard Heat Wave into Malamar; Conkeldurr Drain Punch into Kingambit; Kangaskhan Low Kick into Kingambit; Simipour and Politoed in rain into Glimmora; Archaludon Flash Cannon into Avalugg; Rotom-Fan into Basculegion; Conkeldurr Knock Off and Hangry Morpeko Aura Wheel into Zoroark-Hisui; Archaludon Electro Shot in rain into Samurott) were re-run through `sp-assist/verify_curated.mjs`: **11/11 match** to the tenth of a percent.

```
node docs/research/strategy/sp-assist/match_dingding_offense.mjs     # tables and raw JSON
node docs/research/strategy/sp-assist/dingding_verify_gen.mjs && node docs/research/strategy/sp-assist/verify_curated.mjs docs/research/strategy/sp-assist/dingding_verify_calcs.mjs
```

Caveats: the engine's 2HKO odds count Sitrus and Focus Sash/Sturdy between hits but not Leftovers or Regenerator between turns. Items for his ten are guesses (no sheet): the damage-relevant ones are Chople on Kingambit, Focus Sash, Sitrus, and the Mega stones. Mega Audino / Glimmora / Malamar are legal here but he may run any.

## 7. Full tables

"bulk / fast" are the two ranges; "spread" means the hit is a spread move (with 0.75 cut) and "lone" is the single-target value. KO: OHKO odds, then 2HKO odds (no healing between hits; Overheat's -2 SpA on the second hit is included).

### Whimsicott

Bulk: bold 32 hp / 32 def / 2 spd @ leftovers (physical hits) or calm 32 hp / 2 def / 32 spd @ leftovers (special hits). Fast: timid 2 hp / 32 spa / 32 spe @ focussash.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 80.2–94.6% / 144.5–170.8% (lone 107.8–126.9% / 192.7–227.7%) spread | bulk: 2HKO always; fast: 2HKO always |
|  | Weather Ball [Sun] | 170.1–201.2% / 302.2–356.2% | bulk: OHKO; fast: 2HKO always |
|  | **off-set** Overheat [Sun] | 220.4–259.9% / 391.2–461.3% | bulk: OHKO; fast: 2HKO always |
| Sinistcha | Matcha Gotcha | 10.2–12.6% / 18.2–21.9% (lone 13.8–16.2% / 24.1–29.2%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Shadow Ball | 27.5–32.9% / 48.9–59.1% | bulk: 2HKO never; fast: 2HKO 98% |
| Archaludon | Flash Cannon | 76.6–91% / 135.8–159.1% | bulk: 2HKO always; fast: 2HKO always |
| Mega Kangaskhan | Double-Edge (2 hits) | 65.3–77.8% / 114.6–135% | bulk: 2HKO always; fast: OHKO |
|  | **off-set** Iron Tail | 71.9–86.2% / 127–151.8% | bulk: 2HKO always; fast: OHKO |
| Politoed | Ice Beam [Rain] | 46.7–55.1% / 81.8–97.8% | bulk: 2HKO 9.8%; fast: 2HKO always |
| Conkeldurr (Iron Fist) | Ice Punch | 74.9–88.6% / 129.2–154% | bulk: 2HKO always; fast: 2HKO always |
|  | **off-set** Poison Jab | 134.1–158.7% / 231.4–273% | bulk: OHKO; fast: 2HKO always |
| Morpeko (Full Belly) | Aura Wheel | 18–21.6% / 31.4–37.2% | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Fire Fang | 29.9–35.9% / 51.1–61.3% | bulk: 2HKO never; fast: 2HKO always |
| Morpeko (Hangry) | Aura Wheel | 18–21.6% / 31.4–37.2% | bulk: 2HKO never; fast: 2HKO never |
| Rotom-Fan (Expert Belt) | Air Slash | 74.9–90.4% / 132.8–159.1% | bulk: 2HKO always; fast: 2HKO always |
| Stunfisk-Galar | Earthquake *hits ally* | 12.6–14.4% / 21.2–25.5% (lone 12.6–14.4% / 21.2–25.5%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Sludge Bomb | 52.7–62.3% / 90.5–108% | bulk: 2HKO 93.8%; fast: 2HKO always |
| Simipour | Ice Beam | 49.1–58.7% / 86.1–102.2% | bulk: 2HKO 66.8%; fast: 2HKO always |
|  | **off-set** Gunk Shot | 79–93.4% / 134.3–160.6% | bulk: 2HKO always; fast: 2HKO always |

### Glimmora

Bulk: bold 32 hp / 32 def / 2 spd @ leftovers (physical hits) or calm 32 hp / 2 def / 32 spd @ leftovers (special hits). Fast: timid 2 hp / 32 spa / 32 spe @ focussash.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 16.8–20% / 28.8–33.8% (lone 22.1–26.8% / 38.8–45.6%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | Weather Ball [Sun] | 35.3–41.6% / 60.6–71.9% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Scorching Sands | 88.4–105.3% / 152.5–180% | bulk: OHKO 31.3%; 2HKO always; fast: 2HKO always |
| Sinistcha | Matcha Gotcha | 17.4–20.5% / 30–35.6% (lone 22.6–27.4% / 40–47.5%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Scald [Rain] | 46.3–54.7% / 80–95% | bulk: 2HKO 6.3%; fast: 2HKO always |
| Archaludon | Flash Cannon | 63.2–75.8% / 108.8–128.8% | bulk: 2HKO always; fast: 2HKO always |
| Mega Kangaskhan | Double-Edge (2 hits) | 27.4–32.6% / 46.9–55.6% | bulk: 2HKO never; fast: 2HKO 70.5% |
|  | **off-set** Earthquake | 73.7–88.4% / 125–147.5% | bulk: 2HKO always; fast: 2HKO always |
| Politoed | Weather Ball [Rain] | 97.9–114.7% / 162.5–192.5% | bulk: OHKO 81.3%; 2HKO always; fast: 2HKO always |
|  | **off-set** Hydro Pump [Rain] | 105.3–124.2% / 180–213.8% | bulk: OHKO; fast: 2HKO always |
| Conkeldurr (Iron Fist) | Drain Punch | 47.4–56.3% / 78.8–93.1% | bulk: 2HKO 25.8%; fast: 2HKO always |
|  | **off-set** High Horsepower | 134.2–158.9% / 224.4–266.3% | bulk: OHKO; fast: 2HKO always |
| Morpeko (Full Belly) | Aura Wheel | 30.5–36.8% / 52.5–61.9% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Stomping Tantrum | 58.9–69.5% / 97.5–115% | bulk: 2HKO always; fast: 2HKO always |
| Morpeko (Hangry) | Aura Wheel | 30.5–36.8% / 52.5–61.9% | bulk: 2HKO never; fast: 2HKO always |
| Rotom-Fan (Expert Belt) | Thunderbolt | 31.6–37.9% / 54.4–64.4% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Thunder | 39.5–46.3% / 66.3–78.8% | bulk: 2HKO never; fast: 2HKO always |
| Stunfisk-Galar | Earthquake *hits ally* | 84.2–101.1% / 142.5–167.5% (lone 84.2–101.1% / 142.5–167.5%) spread | bulk: OHKO 6.3%; 2HKO always; fast: 2HKO always |
| Simipour | Hydro Pump | 88.4–105.3% / 151.3–180% | bulk: OHKO 31.3%; 2HKO always; fast: 2HKO always |
|  | Hydro Pump [Rain] | 133.7–157.9% / 228.8–270% | bulk: OHKO; fast: 2HKO always |

### Glimmora-Mega

Bulk: bold 32 hp / 32 def / 2 spd @ glimmoranite (physical hits) or calm 32 hp / 2 def / 32 spd @ glimmoranite (special hits). Fast: timid 2 hp / 32 spa / 32 spe @ glimmoranite.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 15.3–17.9% / 25–30% (lone 20–23.7% / 33.8–39.4%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | Weather Ball [Sun] | 32.1–37.9% / 53.1–63.1% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Scorching Sands | 82.1–96.8% / 132.5–157.5% | bulk: 2HKO always; fast: OHKO |
| Sinistcha | Matcha Gotcha | 15.8–18.9% / 26.3–30.6% (lone 21.1–25.3% / 34.4–41.3%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Scald [Rain] | 42.1–50.5% / 70–82.5% | bulk: 2HKO 2%; fast: 2HKO always |
| Archaludon | Flash Cannon | 57.9–69.5% / 95–112.5% | bulk: 2HKO always; fast: OHKO 68.8%; 2HKO always |
| Mega Kangaskhan | Double-Edge (2 hits) | 24.7–29.5% / 40–48.1% | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Earthquake | 67.4–80% / 110–130% | bulk: 2HKO always; fast: OHKO |
| Politoed | Weather Ball [Rain] | 88.4–104.2% / 143.8–170% | bulk: OHKO 25%; 2HKO always; fast: OHKO |
|  | **off-set** Hydro Pump [Rain] | 95.8–113.7% / 158.8–187.5% | bulk: OHKO 75%; 2HKO always; fast: OHKO |
| Conkeldurr (Iron Fist) | Drain Punch | 43.2–51.1% / 68.8–83.1% | bulk: 2HKO 5.1%; fast: 2HKO always |
|  | **off-set** High Horsepower | 123.2–145.3% / 198.1–233.8% | bulk: OHKO; fast: OHKO |
| Morpeko (Full Belly) | Aura Wheel | 28.4–33.7% / 45.6–54.4% | bulk: 2HKO never; fast: 2HKO 48.8% |
|  | **off-set** Stomping Tantrum | 52.6–63.2% / 85–100% | bulk: 2HKO always; fast: OHKO 6.3%; 2HKO always |
| Morpeko (Hangry) | Aura Wheel | 28.4–33.7% / 45.6–54.4% | bulk: 2HKO never; fast: 2HKO 48.8% |
| Rotom-Fan (Expert Belt) | Thunderbolt | 28.9–34.7% / 47.5–56.3% | bulk: 2HKO never; fast: 2HKO 80.9% |
|  | **off-set** Thunder | 35.3–41.6% / 58.1–68.1% | bulk: 2HKO never; fast: 2HKO always |
| Stunfisk-Galar | Stomping Tantrum | 77.9–94.7% / 127.5–150% | bulk: 2HKO always; fast: OHKO |
| Simipour | Hydro Pump | 80–95.8% / 132.5–157.5% | bulk: 2HKO always; fast: OHKO |
|  | Hydro Pump [Rain] | 121.1–143.2% / 200–236.3% | bulk: OHKO; fast: OHKO |

### Vanilluxe

Bulk: bold 32 hp / 32 def / 2 spd @ sitrusberry (physical hits) or calm 32 hp / 2 def / 32 spd @ sitrusberry (special hits). Fast: timid 2 hp / 32 spa / 32 spe @ focussash. Snow rows: his Snow Warning / Ice Body weather up (Ice Def x1.5).

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 65.2–77.5% / 109.5–129.7% (lone 87.6–104.5% / 147.3–174.3%) spread | bulk: 2HKO always; fast: 2HKO always |
|  | Weather Ball [Sun] | 138.2–162.9% / 231.1–273% | bulk: OHKO; fast: 2HKO always |
|  | Heat Wave [Snow] | 65.2–77.5% / 109.5–129.7% (lone 87.6–104.5% / 147.3–174.3%) spread | bulk: 2HKO always; fast: 2HKO always |
|  | **off-set** Overheat [Sun] | 179.8–212.4% / 300–354.1% | bulk: OHKO; fast: 2HKO always |
| Sinistcha | Matcha Gotcha | 16.9–20.2% / 28.4–34.5% (lone 22.5–27% / 38.5–45.3%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | Matcha Gotcha [Snow] | 16.9–20.2% / 28.4–34.5% (lone 22.5–27% / 38.5–45.3%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Leaf Storm | 37.1–43.8% / 61.5–73% | bulk: 2HKO never; fast: 2HKO 53.5% |
| Archaludon | Flash Cannon | 61.8–74.2% / 102.7–123% | bulk: 2HKO 98.4%; fast: 2HKO always |
|  | Flash Cannon [Snow] | 61.8–74.2% / 102.7–123% | bulk: 2HKO 98.4%; fast: 2HKO always |
| Mega Kangaskhan | Double-Edge (2 hits) | 61.2–73% / 106.1–125% | bulk: 2HKO 99.3%; fast: OHKO |
|  | Double-Edge [Snow] (2 hits) | 41–49.4% / 70.9–84.5% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Dynamic Punch | 67.4–80.9% / 117.6–140.5% | bulk: 2HKO always; fast: OHKO |
| Politoed | Weather Ball [Rain] | 47.2–55.6% / 77.7–91.9% | bulk: 2HKO 16.8%; fast: 2HKO always |
|  | Muddy Water [Snow] | 20.8–25.3% / 34.5–41.2% (lone 28.7–33.7% / 46.6–55.4%) spread | bulk: 2HKO never; fast: 2HKO never |
| Conkeldurr (Iron Fist) | Drain Punch | 105.1–124.2% / 179.1–212.8% | bulk: OHKO; fast: 2HKO always |
|  | Drain Punch [Snow] | 71.3–84.8% / 120.9–143.9% | bulk: 2HKO always; fast: 2HKO always |
|  | **off-set** Close Combat | 140.4–166.3% / 239.2–284.5% | bulk: OHKO; fast: 2HKO always |
| Morpeko (Full Belly) | Aura Wheel | 34.3–41% / 58.8–69.6% | bulk: 2HKO never; fast: 2HKO always |
|  | Aura Wheel [Snow] | 23.6–27.5% / 39.2–47.3% | bulk: 2HKO never; fast: 2HKO never |
| Morpeko (Hangry) | Aura Wheel | 34.3–41% / 58.8–69.6% | bulk: 2HKO never; fast: 2HKO always |
| Rotom-Fan (Expert Belt) | Thunderbolt | 30.9–37.1% / 51.4–61.5% | bulk: 2HKO never; fast: 2HKO always |
|  | Thunderbolt [Snow] | 30.9–37.1% / 51.4–61.5% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Thunder | 37.6–44.4% / 62.8–75% | bulk: 2HKO never; fast: 2HKO always |
| Stunfisk-Galar | Earthquake *hits ally* | 23.6–27.5% / 39.2–47.3% (lone 23.6–27.5% / 39.2–47.3%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | Stomping Tantrum [Snow] | 15.7–19.1% / 27–32.4% | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Stone Edge | 41.6–49.4% / 71.6–85.1% | bulk: 2HKO never; fast: 2HKO always |
| Simipour | Hydro Pump | 42.7–51.1% / 73–85.8% | bulk: 2HKO 2%; fast: 2HKO always |
|  | Hydro Pump [Rain] | 64.6–76.4% / 108.1–128.4% | bulk: 2HKO always; fast: 2HKO always |
|  | Hydro Pump [Snow] | 42.7–51.1% / 73–85.8% | bulk: 2HKO 2%; fast: 2HKO always |

### Audino

Bulk: bold 32 hp / 32 def / 2 spd @ sitrusberry (physical hits) or calm 32 hp / 2 def / 32 spd @ sitrusberry (special hits). Fast: timid 2 hp / 32 spa / 32 spe @ focussash.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 29–34.8% / 48.9–58.3% (lone 40–47.1% / 65.6–77.2%) spread | bulk: 2HKO never; fast: 2HKO 97.3% |
|  | Weather Ball [Sun] | 61.9–73.3% / 103.3–122.2% | bulk: 2HKO 99.6%; fast: 2HKO always |
|  | **off-set** Overheat [Sun] | 80.5–94.8% / 133.9–158.3% | bulk: 2HKO always; fast: 2HKO always |
| Sinistcha | Matcha Gotcha | 14.8–17.6% / 25–30% (lone 20–24.3% / 33.3–40%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Leaf Storm | 32.9–39% / 55–65% | bulk: 2HKO never; fast: 2HKO never |
| Archaludon | Draco Meteor | 44.8–53.3% / 75–88.3% | bulk: 2HKO never; fast: 2HKO always |
| Mega Kangaskhan | Double-Edge (2 hits) | 51.4–61% / 85.6–101.7% | bulk: 2HKO never; fast: OHKO 4.3%; 2HKO always |
| Politoed | Weather Ball [Rain] | 41.9–50% / 70–82.2% | bulk: 2HKO never; fast: 2HKO always |
| Conkeldurr (Iron Fist) | Drain Punch | 89–105.2% / 147.2–173.3% | bulk: OHKO 37.5%; 2HKO always; fast: 2HKO always |
|  | **off-set** Close Combat | 116.2–138.6% / 195–231.1% | bulk: OHKO; fast: 2HKO always |
| Morpeko (Full Belly) | Aura Wheel | 29–34.8% / 48.3–57.2% | bulk: 2HKO never; fast: 2HKO 93.8% |
| Morpeko (Hangry) | Aura Wheel | 29–34.8% / 48.3–57.2% | bulk: 2HKO never; fast: 2HKO 93.8% |
| Rotom-Fan (Expert Belt) | Thunderbolt | 27.6–33.3% / 46.7–55% | bulk: 2HKO never; fast: 2HKO 64.8% |
|  | **off-set** Thunder | 34.3–40.5% / 56.7–66.7% | bulk: 2HKO never; fast: 2HKO always |
| Stunfisk-Galar | Earthquake *hits ally* | 20–23.3% / 32.2–38.3% (lone 20–23.3% / 32.2–38.3%) spread | bulk: 2HKO never; fast: 2HKO never |
| Simipour | Hydro Pump | 39–46.2% / 65–76.7% | bulk: 2HKO never; fast: 2HKO always |
|  | Hydro Pump [Rain] | 58.6–69% / 97.2–115% | bulk: 2HKO 74.2%; fast: 2HKO always |

### Audino-Mega

Bulk: bold 32 hp / 32 def / 2 spd @ audinite (physical hits) or calm 32 hp / 2 def / 32 spd @ audinite (special hits). Fast: timid 2 hp / 32 spa / 32 spe @ audinite.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 22.9–27.1% / 35.6–42.2% (lone 30.5–36.2% / 47.2–56.7%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | Weather Ball [Sun] | 48.6–57.6% / 75–88.3% | bulk: 2HKO 95.3%; fast: 2HKO always |
|  | **off-set** Overheat [Sun] | 63.3–74.8% / 97.2–115% | bulk: 2HKO 85.2%; fast: OHKO 87.5%; 2HKO always |
| Sinistcha | Matcha Gotcha | 11.9–14.3% / 18.3–21.7% (lone 15.7–19% / 23.9–28.9%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Leaf Storm | 25.7–30.5% / 40–47.2% | bulk: 2HKO never; fast: 2HKO never |
| Archaludon | Flash Cannon | 43.8–52.4% / 66.7–80% | bulk: 2HKO 17.6%; fast: 2HKO always |
| Mega Kangaskhan | Double-Edge (2 hits) | 39.5–47.6% / 62.8–75% | bulk: 2HKO never; fast: 2HKO always |
| Politoed | Weather Ball [Rain] | 32.9–39% / 51.7–60.6% | bulk: 2HKO never; fast: 2HKO always |
| Conkeldurr (Iron Fist) | Drain Punch | 33.8–41% / 53.9–63.3% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Close Combat | 46.2–54.3% / 71.7–84.4% | bulk: 2HKO 53.5%; fast: 2HKO always |
| Morpeko (Full Belly) | Aura Wheel | 22.9–27.1% / 35–41.7% | bulk: 2HKO never; fast: 2HKO never |
| Morpeko (Hangry) | Aura Wheel | 11.4–13.3% / 17.2–20.6% | bulk: 2HKO never; fast: 2HKO never |
| Rotom-Fan (Expert Belt) | Thunderbolt | 21.4–25.7% / 33.3–40% | bulk: 2HKO never; fast: 2HKO never |
| Stunfisk-Galar | Stomping Tantrum | 15.7–18.6% / 23.9–28.9% | bulk: 2HKO never; fast: 2HKO never |
| Simipour | Hydro Pump | 30.5–36.2% / 46.7–55.6% | bulk: 2HKO never; fast: 2HKO 73.8% |
|  | Hydro Pump [Rain] | 45.7–54.3% / 70.6–83.3% | bulk: 2HKO 47.7%; fast: 2HKO always |

### Malamar

Bulk: impish 32 hp / 32 def / 2 spd @ leftovers (physical hits) or careful 32 hp / 2 def / 32 spd @ leftovers (special hits). Fast: jolly 2 hp / 32 atk / 32 spe @ focussash.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 34.7–40.9% / 60.7–71.8% (lone 46.6–54.9% / 81–95.7%) spread | bulk: 2HKO never; fast: 2HKO always |
|  | Weather Ball [Sun] | 73.6–87% / 127–149.7% | bulk: 2HKO always; fast: 2HKO always |
|  | **off-set** Overheat [Sun] | 95.3–112.4% / 164.4–193.9% | bulk: OHKO 75%; 2HKO always; fast: 2HKO always |
| Sinistcha | Matcha Gotcha | 17.6–21.8% / 31.3–36.8% (lone 23.8–28.5% / 41.1–49.7%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Leaf Storm | 39.4–46.6% / 66.9–79.1% | bulk: 2HKO never; fast: 2HKO always |
| Archaludon | Draco Meteor | 52.8–62.7% / 92–108.6% | bulk: 2HKO never; fast: 2HKO always |
| Mega Kangaskhan | Double-Edge (2 hits) | 54.9–65.8% / 92.6–110.4% | bulk: 2HKO always; fast: OHKO 60.9%; 2HKO always |
| Politoed | Weather Ball [Rain] | 49.7–59.1% / 86.5–101.8% | bulk: 2HKO 71.9%; fast: 2HKO always |
| Conkeldurr (Iron Fist) | Drain Punch | 47.2–56.5% / 79.8–93.9% | bulk: 2HKO 23.4%; fast: 2HKO always |
|  | **off-set** Close Combat | 62.7–74.6% / 106.1–125.2% | bulk: 2HKO always; fast: 2HKO always |
| Morpeko (Full Belly) | Aura Wheel | 31.1–37.3% / 51.5–61.3% | bulk: 2HKO never; fast: 2HKO always |
| Morpeko (Hangry) | Aura Wheel | 31.1–37.3% / 51.5–61.3% | bulk: 2HKO never; fast: 2HKO always |
| Rotom-Fan (Expert Belt) | Thunderbolt | 33.2–39.4% / 57.1–66.9% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Thunder | 39.4–47.2% / 68.7–81.6% | bulk: 2HKO never; fast: 2HKO always |
| Stunfisk-Galar | Stomping Tantrum | 21.8–25.4% / 35.6–42.3% | bulk: 2HKO never; fast: 2HKO never |
| Simipour | Hydro Pump | 45.6–54.4% / 79.1–93.9% | bulk: 2HKO 4.7%; fast: 2HKO always |
|  | Hydro Pump [Rain] | 68.9–81.3% / 119.6–140.5% | bulk: 2HKO always; fast: 2HKO always |

### Malamar-Mega

Bulk: impish 32 hp / 32 def / 2 spd @ malamarite (physical hits) or careful 32 hp / 2 def / 32 spd @ malamarite (special hits). Fast: jolly 2 hp / 32 atk / 32 spe @ malamarite.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 26.4–31.1% / 41.1–48.5% (lone 34.7–40.9% / 55.2–65%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | Weather Ball [Sun] | 54.9–65.3% / 86.5–101.8% | bulk: 2HKO always; fast: OHKO 12.5%; 2HKO always |
|  | **off-set** Overheat [Sun] | 70.5–83.9% / 112.3–132.5% | bulk: 2HKO always; fast: OHKO |
| Sinistcha | Matcha Gotcha | 13–16.1% / 20.9–25.8% (lone 17.6–21.8% / 28.2–33.7%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Leaf Storm | 28.5–34.2% / 46–54% | bulk: 2HKO never; fast: 2HKO never |
| Archaludon | Draco Meteor | 39.4–46.6% / 62.6–74.2% | bulk: 2HKO never; fast: 2HKO 75.4% |
| Mega Kangaskhan | Double-Edge (2 hits) | 54.9–65.8% / 92.6–110.4% | bulk: 2HKO always; fast: OHKO 60.9%; 2HKO always |
| Politoed | Weather Ball [Rain] | 37.3–44% / 58.9–69.9% | bulk: 2HKO never; fast: 2HKO always |
| Conkeldurr (Iron Fist) | Drain Punch | 47.2–56.5% / 79.8–93.9% | bulk: 2HKO 80.1%; fast: 2HKO always |
|  | **off-set** Close Combat | 62.7–74.6% / 106.1–125.2% | bulk: 2HKO always; fast: OHKO |
| Morpeko (Full Belly) | Aura Wheel | 31.1–37.3% / 51.5–61.3% | bulk: 2HKO never; fast: 2HKO always |
| Morpeko (Hangry) | Aura Wheel | 31.1–37.3% / 51.5–61.3% | bulk: 2HKO never; fast: 2HKO always |
| Rotom-Fan (Expert Belt) | Thunderbolt | 24.9–29.5% / 38.7–46% | bulk: 2HKO never; fast: 2HKO never |
| Stunfisk-Galar | Stomping Tantrum | 21.8–25.4% / 35.6–42.3% | bulk: 2HKO never; fast: 2HKO never |
| Simipour | Hydro Pump | 34.2–40.4% / 54–64.4% | bulk: 2HKO never; fast: 2HKO always |
|  | Hydro Pump [Rain] | 51.3–60.6% / 81.6–96.3% | bulk: 2HKO always; fast: 2HKO always |

### Zoroark-Hisui

Bulk: bold 32 hp / 32 def / 2 spd @ leftovers (physical hits) or calm 32 hp / 2 def / 32 spd @ leftovers (special hits). Fast: timid 2 hp / 32 spa / 32 spe @ focussash.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 46.9–55.6% / 88.6–104.5% (lone 63–74.1% / 118.2–139.4%) spread | bulk: 2HKO 15.6%; fast: 2HKO always |
|  | Weather Ball [Sun] | 98.8–116.7% / 186.4–218.9% | bulk: OHKO 93.8%; 2HKO always; fast: 2HKO always |
|  | **off-set** Overheat [Sun] | 127.8–150.6% / 240.9–284.1% | bulk: OHKO; fast: 2HKO always |
| Sinistcha | Matcha Gotcha | 24.1–28.4% / 45.5–54.5% (lone 32.1–38.9% / 61.4–72.7%) spread | bulk: 2HKO never; fast: 2HKO 49.6% |
|  | **off-set** Leaf Storm | 51.9–61.7% / 97.7–115.9% | bulk: 2HKO never; fast: 2HKO always |
| Archaludon | Draco Meteor | 72.2–85.2% / 134.8–159.1% | bulk: 2HKO always; fast: 2HKO always |
| Mega Kangaskhan | Sucker Punch (2 hits) | 64.2–76.5% / 121.2–143.9% | bulk: 2HKO always; fast: OHKO |
|  | **off-set** Crunch | 72.8–87.7% / 137.9–165.2% | bulk: 2HKO always; fast: OHKO |
| Politoed | Weather Ball [Rain] | 66.7–78.4% / 125–147.7% | bulk: 2HKO always; fast: 2HKO always |
|  | **off-set** Hydro Pump [Rain] | 72.8–87% / 138.6–163.6% | bulk: 2HKO always; fast: 2HKO always |
| Conkeldurr (Iron Fist) | Knock Off | 101.2–120.4% / 189.4–224.2% | bulk: OHKO; fast: 2HKO always |
| Morpeko (Full Belly) | Aura Wheel | 46.3–54.3% / 86.4–102.3% | bulk: 2HKO 6.3%; fast: 2HKO always |
|  | **off-set** Knock Off | 82.7–97.5% / 154.5–181.8% | bulk: 2HKO always; fast: 2HKO always |
| Morpeko (Hangry) | Aura Wheel | 92.6–108.6% / 172.7–204.5% | bulk: OHKO 56.3%; 2HKO always; fast: 2HKO always |
| Rotom-Fan (Expert Belt) | Thunderbolt | 44.4–52.5% / 82.6–98.5% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Dark Pulse | 63.6–75.3% / 118.2–140.2% | bulk: 2HKO always; fast: 2HKO always |
| Stunfisk-Galar | Earthquake *hits ally* | 31.5–37% / 57.6–68.9% (lone 31.5–37% / 57.6–68.9%) spread | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Crunch | 44.4–53.1% / 84.8–100% | bulk: 2HKO 0.4%; fast: 2HKO always |
| Simipour | Hydro Pump | 61.7–72.8% / 115.9–137.1% | bulk: 2HKO always; fast: 2HKO always |
|  | Hydro Pump [Rain] | 92.6–109.3% / 173.5–205.3% | bulk: OHKO 56.3%; 2HKO always; fast: 2HKO always |

### Basculegion (M)

Bulk: impish 32 hp / 32 def / 2 spd @ sitrusberry (physical hits) or careful 32 hp / 2 def / 32 spd @ sitrusberry (special hits). Fast: adamant 2 hp / 32 atk / 32 spe @ focussash.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 14.5–17.2% / 24.9–29.4% (lone 19.8–23.3% / 33.5–39.6%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | Weather Ball [Sun] | 31.3–37% / 52.3–61.9% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Solar Beam [Sun] | 67–79.3% / 111.7–132% | bulk: 2HKO always; fast: 2HKO always |
| Sinistcha | Matcha Gotcha | 30–37% / 51.8–60.9% (lone 40.5–48.5% / 68–82.2%) spread | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Leaf Storm | 67–79.3% / 110.7–131% | bulk: 2HKO 98.4%; fast: 2HKO always |
| Archaludon | Draco Meteor | 44.9–53.3% / 76.1–89.8% | bulk: 2HKO never; fast: 2HKO always |
|  | Electro Shot [Rain] | 89.9–106.6% / 152.3–179.7% | bulk: OHKO 37.5%; 2HKO always; fast: 2HKO always |
| Mega Kangaskhan | Sucker Punch (2 hits) | 44.1–52.9% / 77.2–91.4% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Crunch | 50.2–60.8% / 87.3–103.6% | bulk: 2HKO never; fast: OHKO 13.3%; 2HKO always |
| Politoed | Weather Ball [Rain] | 21.1–25.1% / 35.5–42.1% | bulk: 2HKO never; fast: 2HKO never |
| Conkeldurr (Iron Fist) | Knock Off | 70–82.4% / 118.8–141.1% | bulk: 2HKO always; fast: 2HKO always |
| Morpeko (Full Belly) | Aura Wheel | 63.4–74.9% / 109.6–128.9% | bulk: 2HKO always; fast: 2HKO always |
| Morpeko (Hangry) | Aura Wheel | 63.4–74.9% / 109.6–128.9% | bulk: 2HKO always; fast: 2HKO always |
| Rotom-Fan (Expert Belt) | Thunderbolt | 67.8–80.2% / 113.2–133% | bulk: 2HKO always; fast: 2HKO always |
|  | **off-set** Thunder | 80.2–96% / 136.5–161.9% | bulk: 2HKO always; fast: 2HKO always |
| Stunfisk-Galar | Earthquake *hits ally* | 21.6–25.6% / 37.1–44.2% (lone 21.6–25.6% / 37.1–44.2%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Foul Play | 33.5–39.6% / 77.2–91.4% | bulk: 2HKO never; fast: 2HKO always |
| Simipour | Hydro Pump | 19.4–22.9% / 32.5–38.6% | bulk: 2HKO never; fast: 2HKO never |
|  | Hydro Pump [Rain] | 29.1–34.4% / 49.2–57.9% | bulk: 2HKO never; fast: 2HKO 97.7% |

### Kingambit

Bulk: impish 32 hp / 32 def / 2 spd @ leftovers (physical hits) or careful 32 hp / 2 def / 32 spd @ leftovers (special hits). Fast: adamant 2 hp / 32 atk / 32 spe @ blackglasses.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 58.9–70.5% / 99.4–118.6% (lone 81.2–95.7% / 133.3–159.3%) spread | bulk: 2HKO always; fast: OHKO 93.8%; 2HKO always |
|  | Weather Ball [Sun] | 128.5–151.7% / 211.3–250.8% | bulk: OHKO; fast: OHKO |
|  | **off-set** Overheat [Sun] | 165.2–195.2% / 275.7–325.4% | bulk: OHKO; fast: OHKO |
| Sinistcha | Matcha Gotcha | 7.7–9.2% / 13–15.3% (lone 10.1–12.6% / 16.9–20.3%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Scald [Rain] | 21.3–25.1% / 35–41.2% | bulk: 2HKO never; fast: 2HKO never |
| Archaludon | Draco Meteor | 22.7–27.1% / 37.9–45.2% | bulk: 2HKO never; fast: 2HKO never |
|  | Electro Shot [Rain] | 45.9–54.1% / 76.8–90.4% | bulk: 2HKO 48.4%; fast: 2HKO always |
|  | **off-set** Aura Sphere | 75.4–90.8% / 126.6–151.4% | bulk: 2HKO always; fast: OHKO |
| Mega Kangaskhan | Low Kick (2 hits) | 94.7–114% / 144.6–174% | bulk: OHKO 76.6%; 2HKO always; fast: OHKO |
| Politoed | Weather Ball [Rain] | 42.5–50.7% / 71.8–84.7% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Focus Blast [Rain] | 90.8–108.2% / 153.7–180.8% | bulk: OHKO 50%; 2HKO always; fast: OHKO |
| Conkeldurr (Iron Fist) | Drain Punch | 145.9–173.4% / 223.2–267.2% | bulk: OHKO; fast: OHKO |
|  | **off-set** Close Combat | 190.8–226.1% / 299.4–355.4% | bulk: OHKO; fast: OHKO |
| Morpeko (Full Belly) | Aura Wheel | 23.7–28% / 37.3–44.1% | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Brick Break | 42.5–52.2% / 67.8–81.4% | bulk: 2HKO never; fast: 2HKO always |
| Morpeko (Hangry) | Aura Wheel | 11.6–14% / 18.6–22% | bulk: 2HKO never; fast: 2HKO never |
| Rotom-Fan (Expert Belt) | Thunderbolt | 28–33.8% / 47.5–55.9% | bulk: 2HKO never; fast: 2HKO 78.9% |
|  | **off-set** Thunder | 34.8–41.1% / 57.6–68.4% | bulk: 2HKO never; fast: 2HKO always |
| Stunfisk-Galar | Earthquake *hits ally* | 31.9–37.7% / 48.6–58.8% (lone 31.9–37.7% / 48.6–58.8%) spread | bulk: 2HKO never; fast: 2HKO 97.3% |
| Simipour | Hydro Pump | 39.6–46.9% / 66.7–78.5% | bulk: 2HKO never; fast: 2HKO always |
|  | Hydro Pump [Rain] | 59.4–70% / 100–117.5% | bulk: 2HKO always; fast: OHKO |
|  | **off-set** Focus Blast | 98.6–115.9% / 160.5–189.8% | bulk: OHKO 87.5%; 2HKO always; fast: OHKO |

### Samurott (Kanto)

Bulk: bold 32 hp / 32 def / 2 spd @ sitrusberry (physical hits) or calm 32 hp / 2 def / 32 spd @ sitrusberry (special hits). Fast: modest 2 hp / 32 spa / 32 spe @ focussash.

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 16.8–20.3% / 29.7–35.5% (lone 22.8–27.2% / 40.1–47.1%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | Weather Ball [Sun] | 36.6–43.1% / 63.4–75% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Solar Beam [Sun] | 78.2–92.1% / 136–160.5% | bulk: 2HKO always; fast: 2HKO always |
| Sinistcha | Matcha Gotcha | 35.6–42.6% / 62.8–74.4% (lone 48.5–57.4% / 83.7–98.8%) spread | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Leaf Storm | 77.2–92.1% / 133.7–158.1% | bulk: 2HKO always; fast: 2HKO always |
| Archaludon | Draco Meteor | 52.5–62.4% / 92.4–108.7% | bulk: 2HKO never; fast: 2HKO always |
|  | Electro Shot [Rain] | 105.9–124.8% / 183.7–216.3% | bulk: OHKO; fast: 2HKO always |
| Mega Kangaskhan | Double-Edge (2 hits) | 54–64.4% / 91.3–107.6% | bulk: 2HKO 2.3%; fast: OHKO 48.4%; 2HKO always |
| Politoed | Weather Ball [Rain] | 24.8–29.2% / 43–50.6% | bulk: 2HKO never; fast: 2HKO 2.3% |
| Conkeldurr (Iron Fist) | Thunder Punch | 61.9–73.3% / 102.9–122.7% | bulk: 2HKO 99.6%; fast: 2HKO always |
| Morpeko (Full Belly) | Aura Wheel | 60.4–72.3% / 101.2–119.8% | bulk: 2HKO 96.5%; fast: 2HKO always |
| Morpeko (Hangry) | Aura Wheel | 30.2–36.1% / 50.6–59.9% | bulk: 2HKO never; fast: 2HKO always |
| Rotom-Fan (Expert Belt) | Thunderbolt | 78.2–92.6% / 135.5–160.5% | bulk: 2HKO always; fast: 2HKO always |
|  | **off-set** Thunder | 96–113.9% / 164.5–196.5% | bulk: OHKO 81.3%; 2HKO always; fast: 2HKO always |
| Stunfisk-Galar | Earthquake *hits ally* | 20.8–24.3% / 33.7–40.7% (lone 20.8–24.3% / 33.7–40.7%) spread | bulk: 2HKO never; fast: 2HKO never |
| Simipour | Hydro Pump | 22.8–26.7% / 39.5–47.1% | bulk: 2HKO never; fast: 2HKO never |
|  | Hydro Pump [Rain] | 34.2–40.1% / 59.3–70.3% | bulk: 2HKO never; fast: 2HKO always |

### Avalugg (Kanto)

Bulk: impish 32 hp / 32 def / 2 spd @ leftovers (physical hits) or careful 32 hp / 2 def / 32 spd @ leftovers (special hits). Fast: adamant 2 hp / 32 atk / 32 spe @ sitrusberry. Snow rows: his Snow Warning / Ice Body weather up (Ice Def x1.5).

| Our mon | Best hit(s) into it: bulk | fast | KO |
|---|---|---|---|
| Mega Charizard Y | Heat Wave | 86.1–102% / 164–193% (lone 115.8–136.6% / 217.4–258.1%) spread | bulk: 2HKO always; fast: 2HKO always |
|  | Weather Ball [Sun] | 182.2–214.9% / 345.3–408.1% | bulk: 2HKO always; fast: 2HKO always |
|  | Heat Wave [Snow] | 86.1–102% / 164–193% (lone 115.8–136.6% / 217.4–258.1%) spread | bulk: 2HKO always; fast: 2HKO always |
|  | **off-set** Overheat [Sun] | 237.6–280.2% / 450–530.2% | bulk: 2HKO always; fast: 2HKO always |
| Sinistcha | Matcha Gotcha | 22.3–26.7% / 42.4–50.6% (lone 29.7–35.6% / 56.4–66.9%) spread | bulk: 2HKO never; fast: 2HKO 0.4% |
|  | Matcha Gotcha [Snow] | 22.3–26.7% / 42.4–50.6% (lone 29.7–35.6% / 56.4–66.9%) spread | bulk: 2HKO never; fast: 2HKO 0.4% |
|  | **off-set** Leaf Storm | 48–56.9% / 91.3–108.1% | bulk: 2HKO never; fast: 2HKO always |
| Archaludon | Flash Cannon | 81.2–96% / 154.7–182.6% | bulk: 2HKO always; fast: 2HKO always |
|  | Flash Cannon [Snow] | 81.2–96% / 154.7–182.6% | bulk: 2HKO always; fast: 2HKO always |
| Mega Kangaskhan | Low Kick (2 hits) | 41.6–50.5% / 64–75.6% | bulk: 2HKO never; fast: 2HKO always |
|  | Low Kick [Snow] (2 hits) | 27.7–34.7% / 41.9–51.2% | bulk: 2HKO never; fast: 2HKO never |
| Politoed | Weather Ball [Rain] | 62.4–73.3% / 117.4–138.4% | bulk: 2HKO always; fast: 2HKO always |
|  | Muddy Water [Snow] | 27.2–32.7% / 52.3–61.6% (lone 37.1–43.6% / 69.8–82.6%) spread | bulk: 2HKO never; fast: 2HKO never |
| Conkeldurr (Iron Fist) | Drain Punch | 54–65.8% / 78.5–95.3% | bulk: 2HKO always; fast: 2HKO always |
|  | Drain Punch [Snow] | 36.1–43.6% / 54.7–65.1% | bulk: 2HKO never; fast: 2HKO 8.6% |
|  | **off-set** Close Combat | 73.3–86.1% / 105.8–126.7% | bulk: 2HKO always; fast: 2HKO always |
| Morpeko (Full Belly) | Aura Wheel | 17.8–21.3% / 26.2–31.4% | bulk: 2HKO never; fast: 2HKO never |
|  | Aura Wheel [Snow] | 12.4–14.9% / 18–21.5% | bulk: 2HKO never; fast: 2HKO never |
| Morpeko (Hangry) | Aura Wheel | 17.8–21.3% / 26.2–31.4% | bulk: 2HKO never; fast: 2HKO never |
| Rotom-Fan (Expert Belt) | Thunderbolt | 40.6–48% / 77.3–91.3% | bulk: 2HKO never; fast: 2HKO always |
|  | Thunderbolt [Snow] | 40.6–48% / 77.3–91.3% | bulk: 2HKO never; fast: 2HKO always |
|  | **off-set** Thunder | 49.5–58.4% / 94.2–111.6% | bulk: 2HKO 68.4%; fast: 2HKO always |
| Stunfisk-Galar | Stomping Tantrum | 12.4–14.9% / 18–21.5% | bulk: 2HKO never; fast: 2HKO never |
|  | Earthquake [Snow] *hits ally* | 7.9–9.4% / 11–14% (lone 7.9–9.4% / 11–14%) spread | bulk: 2HKO never; fast: 2HKO never |
|  | **off-set** Flash Cannon | 36.6–44.6% / 67.4–81.4% | bulk: 2HKO never; fast: 2HKO always |
| Simipour | Hydro Pump | 56.9–67.3% / 108.1–127.9% | bulk: 2HKO always; fast: 2HKO always |
|  | Hydro Pump [Rain] | 85.1–101% / 162.8–191.9% | bulk: 2HKO always; fast: 2HKO always |
|  | Hydro Pump [Snow] | 56.9–67.3% / 108.1–127.9% | bulk: 2HKO always; fast: 2HKO always |

