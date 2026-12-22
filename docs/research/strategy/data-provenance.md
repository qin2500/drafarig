# Provenance notes for the app's guide and mock data files

On 2026-12-22 the comment headers in `lib/guides/*.mjs` and `lib/mocks/*.mjs` were cut to one line each, to keep the Worker bundle under 3 MiB (commit adding `lib/mocks/9v8.mjs`). The removed comments are kept here verbatim, so where each file's sets, calcs and preview notes came from is not lost.

## lib/guides/5v1.mjs

    Matchup guide: Anthony (seat 5) vs Hex (seat 1), Week 4 — round 2 (2026-11-05), rebuilt after the mock with Calvin,
    where Kleavor + Rotom-Heat beat the round-1 six (Simipour, Stunfisk-Galar). Schema: docs/research/strategy/guide-schema.md (v1).
    Evidence: docs/research/strategy/sim/hex2-report.md (84-six screen, engine runs, Hex-side counters, preview tests);
    pool docs/research/strategy/sp-assist/gen_hex2.py -> tools/sim/candidates/hex2.json; calcs
    docs/research/strategy/sim/scripts/hex2-guide-calcs.mjs (app engine; node docs/research/strategy/sp-assist/verify_curated.mjs
    re-runs every one). 'ladder' = Smogon Reg M-C >= 1760, Sept 2026, modal set; 'worst' = full learnset, max offence.
    Our sets
    Hex's sets

## lib/guides/5v3.mjs

    Matchup guide: Anthony (seat 5) vs ZhuZi (seat 3), Week 3. Schema: docs/research/strategy/guide-schema.md (v1).
    Readable versions with sources: docs/research/strategy/match-zhuzi.md (the plan) and
    docs/research/strategy/sim/zhuzi-sim-report.md (the Showdown simulation that chose this six, "c1", and this preview table:
    round 7, each candidate six with its own fitted preview, validated on fresh games).
    Every calc reproduces in the app engine (node docs/research/strategy/sp-assist/verify_curated.mjs).
    'ladder' = Smogon Reg M-C >= 1760, Sept 2026, modal spread / top item / top ability. 'worst' = full learnset, max offence.
    Revised 2026-10-22 for the sim's six (c1): 32 HP / 0 Speed Charizard, Kasib / Shadow Sneak Aegislash, Silk Scarf
    Double-Edge Kangaskhan, Bold Sitrus Sinistcha, Conkeldurr in Rotom-Fan's slot.
    Our sets (sp = Champions Stat Points).
    ZhuZi's sets

## lib/guides/5v4.mjs

    Guide: Anthony (seat 5) vs Jacky (seat 4), Week 5. Evidence: docs/research/strategy/sim/jacky-report.md; calcs: sim/scripts/jacky-guide-calcs.mjs.
    Our sets (six yJ10)
    Jacky's sets
    Alternatives (index.mjs applyAlt), jacky-report.md §7. Aegislash for Morpeko, Life Orb Conkeldurr (as simmed); main-six sim numbers dropped.

## lib/guides/5v6.mjs

    Guide: Anthony (seat 5) vs Taro (seat 6), playoff round 1 (Bo3, closed sheets). App-engine calcs only; nothing simmed.
    Our six: docs/research/strategy/mock-taro-playoff.md. His modelled sixes t01–t06: same file.
    Ours
    Taro: his modelled sets (t01–t06) or learnset worst cases

## lib/guides/5v9.mjs

    Guide: Anthony (seat 5) vs DingDing (seat 9), playoff round 2 (Bo3, closed sheets). App-engine calcs only; nothing simmed (sims pending).
    Our six: docs/research/strategy/mock-taro-playoff.md "Our six" with Kangaskhan changed (tools/sim/candidates/dingding/opp.json, arm o02).
    Ours (o02)
    DingDing: his modelled sets (opp.json dd01–dd12; guesses from learnsets and his old league teams, not observed)
    calcs are listed once; threats point at them by name (index into the raw array)

## lib/mocks/1v8.mjs

    Mock: Hex (seat 1) vs Calvin (seat 8), Week 5. Evidence and calc scripts: docs/research/strategy/sim/scripts/hex-vs-calvin-*.mjs.
    Hex's sets (gen_hex_vs_calvin.py HX library)
    Calvin's sets (its K library: ladder; Tauros worst case)

## lib/mocks/2v8.mjs

    Mock opponent: Ning's (seat 2) team vs Calvin (seat 8), playoff round 2 (week of 2026-12-09), for Anthony to pilot in friendly mocks.
    Format: docs/research/strategy/mock-method.md §4. Written by hand from calcs, NOT by simulation (the sim slot was busy): teams, reasoning
    and the full tables are in docs/research/strategy/mock-ning-calvin.md; calc script docs/research/strategy/sp-assist/mock_ning_calvin.mjs.
    Calcs: the app engine (node docs/research/strategy/sp-assist/verify_curated.mjs). Both teams pass the vendored TeamValidator (gen9championsvgc2026regmc).
    Ning's sets (matchup-tuned, see departures)
    Calvin's sets: ladder (Smogon Reg M-C >= 1760) where there is data, his Week 1 Mega Staraptor; worst cases for Weavile (Knock Off / Triple Axel, Sash) and Tauros (Sheer Force, Life Orb)

## lib/mocks/3v8.mjs

    Mock opponent: ZhuZi's (seat 3) teams vs Calvin (seat 8), Week 4, for Anthony to pilot in friendly mocks.
    Format: docs/research/strategy/mock-method.md §4. Chosen by simulation, not judgement (mock-method.md §5): 29 ZhuZi sixes
    (his 24 candidates + 5 Calvin-targeted) screened vs 12 Calvin sixes with the heuristic AI, the top 6 confirmed with the
    depth-2 search engine on both sides (closed sheets, usage-based beliefs). Results: tools/sim/results/mock-calvin/.
    Calcs: the app engine (node docs/research/strategy/sp-assist/verify_curated.mjs).
    ZhuZi's sets (from his candidate library, tools/sim/candidates/zhuzi.json)
    Calvin's sets: ladder (>= 1760); his Week 1 Mega Staraptor; Tauros worst case (no ladder data)

## lib/mocks/4v8.mjs

    Mock opponent: Jacky's (seat 4) strongest realistic team vs Calvin (seat 8), for Anthony to pilot in friendly mocks.
    Format: docs/research/strategy/mock-method.md §4. Numbers: sp-assist/spcalc.py (sp-assist/mock_jacky_calvin.py).

## lib/mocks/6v5.mjs

    Mock opponent: Taro's (seat 6) team vs Anthony (seat 5), for Anthony to pilot or face in friendly mocks. Playoff round 1, Bo3, closed sheets.
    Format: docs/research/strategy/mock-method.md §4. Source: sim opponent pool opp-taro-md (6 validated teams); no calcs.

## lib/mocks/9v8.mjs


## lib/mocks/index.mjs

    Curated mock opponents (docs/research/strategy/mock-method.md §4): coach X's strongest realistic team vs coach Y, for
    Anthony to pilot in friendly mocks. One file per pair, lib/mocks/<xSeat>v<ySeat>.mjs, imported here statically (no build
    step). They only ever show in Mocks (never in your own Brief or teambuilder). Validation is tolerant, like guides.
