# Mock: Ning's team vs Calvin (playoff round 2)

2026-12-10. App data: `lib/mocks/2v8.mjs`. Calcs: `sp-assist/mock_ning_calvin.mjs` (sets in `sp-assist/ning_calvin_sets.mjs`), all in the app engine and re-checked by `sp-assist/verify_curated.mjs`.
**Not simulated** (the heavy-job slot was busy): the teams come from calc matrices and Ning's own draft style. Both pass the vendored `TeamValidator` under `gen9championsvgc2026regmc`.

## Rosters (sheet, 2026-12-10)
- **Ning:** Rillaboom, Gholdengo, Milotic, Lucario, Alolan Ninetales, Ceruledge, Spiritomb, Toucannon, Emolga, Hisuian Avalugg.
- **Calvin:** Staraptor, Grimmsnarl, Volcarona, Basculegion-F, Weavile, Tsareena, Tauros, Alcremie, Jolteon, Empoleon (Mamoswine is gone since the redraft).

## Ning's style
His candidate sets (`tools/sim/candidates/league/2-*.txt`) always use Rillaboom, Gholdengo, Ceruledge, Ninetales and two of Spiritomb / Lucario / Milotic: Fake Out + Grassy Glide, Nasty Plot Life Orb Gholdengo, Sash / Colbur Ceruledge, Aurora Veil Ninetales, and a Trick Room option on Spiritomb. He never holds Lucarionite there, but it is his only Mega.

## Calvin's likely six
Mega Staraptor (Tailwind), Grimmsnarl (Light Clay screens), Volcarona, Basculegion-F, Weavile, Tsareena. Alternatives: Tauros (Sheer Force Rock Slide / Iron Head), Jolteon (200 Speed), Empoleon, Alcremie. No ladder data for Weavile, Tauros, Alcremie: worst-case sets.

## What the calcs say
Ning into Calvin (key numbers, no screens):
- **Make It Rain** (Gholdengo, Life Orb, spread): Weavile 159–188%, Grimmsnarl 98–117% (94% OHKO), Alcremie 100–118%, Mega Staraptor 57–67%.
- **Wood Hammer** Rillaboom: Basculegion-F 188–222%, Weavile 127–149%. **Shadow Ball** Gholdengo: Basculegion-F 116–137%.
- **Mega Lucario:** Close Combat Weavile 571–675%, Tsareena 102–121%, Tauros 205–242%; Meteor Mash Grimmsnarl 129–153%, Mega Staraptor 59–71%.
- **Ninetales:** Moonblast Weavile 91–110%, Staraptor 67–79%, Grimmsnarl 57–69%; Blizzard (snow) Staraptor 57–68%, Tsareena 70–85%.
- **Ceruledge:** Bitter Blade Weavile 159–188%, Tsareena 113–134%; Poltergeist Basculegion-F 145–170%, Volcarona 49–58%. **Milotic:** Scald Volcarona 45–54%.
- Nothing OHKOs Mega Staraptor alone (best single hit 67–79%): it takes Fake Out chip or a second hit.

Calvin into Ning (threat table from `mock_ning_calvin.mjs threat` and the full-learnset `scan`):
- **Volcarona** Overheat OHKOs Rillaboom, Gholdengo, Lucario, Ninetales, Spiritomb; Heat Wave (spread) 94–112% on Lucario. **Ceruledge is immune (Flash Fire)**, Milotic takes 19–23%.
- **Mega Staraptor** Brave Bird OHKOs Rillaboom (114–136%), Close Combat OHKOs Lucario (163–193%), Brave Bird Ninetales 91–109% (62–73% in snow). Gholdengo takes 35–41% and is immune to Close Combat.
- **Weavile** Knock Off OHKOs Gholdengo (100–118%, and it moves first, 194 vs 149); Triple Axel OHKOs Rillaboom.
- **Basculegion-F** Shadow Ball OHKOs Gholdengo, 44% OHKO on Ceruledge; **Tauros** Iron Head is 4x on Ninetales (Sash holds); **Tsareena** High Jump Kick OHKOs Lucario; **Empoleon** Hydro Pump OHKOs Ceruledge.

Speed (Mega Staraptor 178): Ning's Mega Lucario (Jolly 32) 180, Ninetales (Timid 32) 177, Gholdengo 149, Rillaboom / Ceruledge 105, Milotic 101, Spiritomb 49. Calvin: Jolteon 200, Weavile 194, Volcarona 167 (Timid) / 120 (bulky), Tauros 162, Tsareena 136, Basculegion-F 130.

## Team A (main): Fake Out + Make It Rain offense, Lucario Mega
```
Rillaboom @ Miracle Seed / Gholdengo @ Life Orb / Ceruledge @ Colbur Berry / Ninetales-Alola @ Focus Sash / Lucario @ Lucarionite / Milotic @ Sitrus Berry
```
Full export in `lib/mocks/2v8.mjs`. Why these six: Gholdengo is immune to Close Combat and resists Brave Bird, so Mega Staraptor cannot touch it; Ceruledge (Flash Fire) and Milotic are the only answers to Volcarona that do not die to it; Rillaboom's Fake Out stops Tailwind; Mega Lucario outspeeds Mega Staraptor and kills Weavile, Grimmsnarl and Tsareena; Ninetales adds Veil and Moonblast (Weavile, Staraptor, Grimmsnarl). Spiritomb stays out because it is the weakest attacker into this six and Milotic does its Volcarona job.

## Team B (variant): Trick Room
Spiritomb (Trick Room, Foul Play, Will-O-Wisp, Snarl), Ceruledge (Swords Dance), Rillaboom, Gholdengo (Quiet), Mega Lucario (Brave), Ninetales (Light Clay). Ning's own six shape, built to beat the Tailwind plan: under Trick Room Staraptor, Weavile, Jolteon and Volcarona move last. Spiritomb is immune to Close Combat and the Normal moves of Staraptor and Tauros; weak only to Fairy (Grimmsnarl, Alcremie). Costs Milotic, so Volcarona is handled by Ceruledge and Snarl / Will-O-Wisp.

## Assumptions and limits
- Calvin's sets are ladder / worst case, not his real sets. Calvin may bring Tauros or Jolteon over Tsareena; the table above covers all ten.
- M-D mechanics (Rock Slide 95% / 20% flinch, Flash Fire surviving the Mega) are not in the app engine; Rock Slide damage is unchanged.
- Aurora Veil, Light Screen, Reflect are not modelled in the calc harness: through a screen, ranges drop to about two thirds.
- No win rate: run the sim (`tools/sim`, closed sheets) when the slot is free, with Calvin's pool from `tools/sim/candidates/calvin` plus Weavile.
