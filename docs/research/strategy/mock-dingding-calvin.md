# Mock: DingDing's team vs Calvin (playoff)

2026-12-22. App data: `lib/mocks/9v8.mjs`. Calcs: `sp-assist/mock_dingding_calvin.mjs` (sets in `sp-assist/dingding_calvin_sets.mjs`), all in the app engine and re-checked by `sp-assist/verify_curated.mjs`.
**Simulated.** Pool: `tools/sim/candidates/dingding-calvin/` (`build.mjs`, `pool.json`). All teams pass the vendored `TeamValidator` under `gen9championsvgc2026regmc`.
Week 7 in the app data is an assumption (the sheet has no playoff bracket; round 2 was week 6).

## Rosters (sheet, 2026-12-22)
- **DingDing:** Whimsicott, Glimmora, Vanilluxe, Audino, Malamar, Hisuian Zoroark, Basculegion, Kingambit, Samurott, Avalugg.
- **Calvin:** Staraptor, Grimmsnarl, Volcarona, Basculegion-F, Weavile, Tsareena, Tauros, Alcremie, Jolteon, Empoleon.

## Sim results
200 games per team, AI on both sides, closed sheets, AI-picked preview with our export's first four as the usual bring, Calvin's usual four in 60% of games, 8 Calvin sixes (c01–c08 in `pool.json`). Raw logs are in `tools/sim/results/ddcal/` (gitignored, not committed).

| Team | Wins | 95% | Note |
|---|---|---|---|
| **Main (A2): Trick Room + Mega Glimmora** | 168/200 = 84% | 78–88% | Malamar + Glimmora led all 200 games |
| 1 (B2): Tailwind + Mega Glimmora, Ghosts in back | 141/200 = 71% | 64–76% | 16 games had sim errors, 14 of them losses: the true rate may be a bit higher |
| 2 (D): Tailwind + Mega Malamar | 121/200 = 61% | 54–67% | His most likely real look |
| 3 (C2): Mega Audino Trick Room | 104/200 = 52% | 45–59% | Weakest |

Main team by opponent (wins of 25): c01 23, c02 21, c03 19, c04 24, c05 21, c06 20, **c07 15** (anti-DingDing: Taunt Grimmsnarl, offensive Volcarona, Empoleon, Tsareena, Weavile), c08 25.
With Trick Room set it won 94/103 (91%), without 74/97 (76%). Not a causal split: games where the room went up are also games that started well.
D's leads: Kingambit + Glimmora 84/147 (57%), Malamar + Basculegion 35/49 (71%).

Earlier rounds (why the sets changed): round 1 A/B/C/D, round 2 re-runs, round 3 the redesigns A2, B2, C2. B's first version won 24%: two speed modes and a usual bring weak to Fighting moves. A2 moved Mega Glimmora to 32 HP / 14 SpA / 20 SpD so Empoleon's Hydro Pump rarely OHKOs it.

## Why the main team
- **Trick Room flips Calvin's plan.** His Tailwind, Quiver Dance and fast core (Weavile 194, Staraptor 178, Tauros 162) move last. Malamar (Dark) cannot be Prankster-Taunted.
- **Mega Glimmora** OHKOs Grimmsnarl, Tsareena, Volcarona and Weavile.
- **Intimidate helps us:** Kingambit (Defiant) and Malamar (Contrary) get +1.
- **Speed under Trick Room (low moves first):** Kingambit 63, Grimmsnarl / Empoleon 80, Malamar 83, Basculegion 88, Glimmora 108, then Calvin's others (120+).

## How to pilot (main)
- **Bring:** Malamar + Mega Glimmora lead; Kingambit + Basculegion back.
- **T1:** Malamar sets Trick Room; Glimmora takes the OHKO on the board or Protects from Empoleon.
- **If Fake Out stops it:** set it next turn.
- **Screens:** Kingambit Brick Break or Basculegion Psychic Fangs.
- **Empoleon:** Malamar Superpower or Kingambit Brick Break; keep Glimmora away.
- **Game 2, if they focus Malamar:** bring Audino for Basculegion; only one of the two sets Trick Room (two cancel). Not simmed.

## Assumptions and limits
- AI pilots on both sides: rates rank the teams, they do not predict Anthony vs Calvin.
- Calvin's sets come from his candidate files; Weavile and the offensive Volcarona are worst cases.
- No screens or crits in the calcs. Light Screen cuts special damage to about two thirds.
- The app file is written compactly (helper functions) to fit the Worker's 3 MiB budget. To make room, the comment headers of the other `lib/mocks` and `lib/guides` files were cut to one line each; their sources are in the docs they point to and in git history.

The header comments removed from the other guide and mock data files in this commit (bundle budget) are kept in `data-provenance.md`.
