# DingDing opponent pool (playoff round 2)

2026-12-09. `opp.json`: 10 sixes, weights sum to 1, format `gen9championsvgc2026regmc`, every team passes the vendored
TeamValidator (item clause, banned M-D items checked). Items were de-duplicated per team (item clause), so a few sets carry a
berry or Leftovers in place of the first-choice item.

His roster: Whimsicott, Glimmora, Vanilluxe, Audino, Malamar, Zoroark-Hisui, Basculegion, Kingambit, Samurott, Avalugg.
Our side in the file: `o01`, the usual six (Charizard Y, Sinistcha, Kangaskhan, Conkeldurr, Politoed, Archaludon).
Personas: `tr` on dd02/dd09 (0.6) and dd03 (0.3), `rock` on dd05 (0.6), same keys as hex.json.

| id | weight | six | reasoning |
|---|---|---|---|
| dd01 | 0.113 | Whimsicott, Basculegion, Kingambit, Zoroark-H, Glimmora, Samurott | Tailwind offense, his most natural six |
| dd02 | 0.075 | Audino, Malamar, Avalugg, Vanilluxe, Kingambit, Glimmora | Pure Trick Room (setters: Audino, Malamar; Whimsicott also learns it but is Prankster-slow) |
| dd03 | 0.090 | Whimsicott, Audino, Kingambit, Basculegion, Malamar, Zoroark-H | Tailwind first, Trick Room as backup (his old 9-5 shape) |
| dd04 | 0.052 | Audino, Malamar, Zoroark-H, Whimsicott, Kingambit, Avalugg | Psych Up / boost gimmick (Nasty Plot, Contrary Superpower, Swords Dance, Curse), replaces the dropped Overqwil Minimize plan |
| dd05 | 0.090 | Whimsicott, Glimmora, Avalugg, Basculegion, Kingambit, Malamar | His POV vs Charizard: Rock Slide x3 users, Avalugg Wide Guard vs Heat Wave |
| dd06 | 0.068 | Vanilluxe, Avalugg, Whimsicott, Kingambit, Audino, Samurott | His POV vs rain and sun: Snow Warning, Freeze-Dry, Aurora Veil, Blizzard |
| dd07 | 0.075 | Whimsicott, Samurott, Kingambit, Zoroark-H, Glimmora, Audino | His POV vs Kangaskhan/Conkeldurr/Archaludon: Upper Hand, Sacred Sword, Quick Guard, Knock Off, Earth Power |
| dd08 | 0.052 | Whimsicott, Audino, Basculegion, Malamar, Kingambit, Samurott | His POV vs Politoed rain: Thunderbolt, Giga Drain, Rock Slide, no Swift Swim |
| dd09 | 0.068 | Audino (Mega), Avalugg, Kingambit, Glimmora, Vanilluxe, Whimsicott | Mega Audino Trick Room; one Mega per team |
| dd10 | 0.068 | Whimsicott, Glimmora (Mega), Basculegion, Kingambit, Zoroark-H, Audino | Mega Glimmora Tailwind |
| dd11 | .130 | Whimsicott, Mega Malamar, Kingambit, Basculegion, Glimmora, Zoroark-H | Tailwind + Mega Malamar (Jolly, Superpower, Knock Off, Rock Slide) |
| dd12 | .120 | Audino, Mega Malamar, Avalugg, Kingambit, Glimmora, Whimsicott | Trick Room + Mega Malamar |

Mega Malamar total weight .25. Glimmora sets are special (Power Gem, Earth Power, Stealth Rock or Sludge Bomb, Protect).

Notes and uncertainty
- All sets are guesses from learnsets (champions mod) and his old league teams (`../league/9-*.txt`), not from observed ladder data.
- Basculegion Swift Swim (dd01, dd10) loves our own Drizzle; Adaptability Scarf is the other likely form.
- Whimsicott Chlorophyll was not used: our Charizard sun would make it a speed threat, worth one variant if he leans on it.
