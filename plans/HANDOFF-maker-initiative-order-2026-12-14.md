# Order: initiative, as print has it

**For:** Opus, building. **From:** Fable, 14 December 2026. **Audit:**
`scripts/smoke-evidence/AUDIT-maker-blank-and-messy-paste-2026-12-14.md`, sections 2 and 3 (Kenji asked for the
sources to be checked). Two small parts. **Not committed; commit on Kenji's word.**

## What print says (the official SRD 5.2.1 PDF, every stat block's Initiative line read; 5e.tools agrees)

- "A monster's Initiative modifier is typically equal to its Dexterity modifier, but some monsters have additional
  modifiers, such as Proficiency Bonus, applied to that number." (page 254). Of 328: the DEX modifier 218, plus PB 73,
  plus twice PB 36, none of those 1 (the Archmage, +7).
- "If you have Advantage on Initiative rolls, increase your Initiative score by 5." (page 184). The score is 10 plus
  the bonus on 330 of 332 stat blocks, and 15 plus the bonus on two: Gray Ooze −2 (13), Invisible Stalker +7 (22).

## 1. The initiative rule accepts Advantage

The linter's `initiative` rule (`format-2024/lint.mjs`) asks that the score be 10 plus the bonus. A real Invisible
Stalker or Gray Ooze, pasted, raises the finding, and the fix button offers to change a correct number.

**Build:** the score may be 10 plus the bonus, or 15 plus the bonus. Nothing else about the rule changes, and it still
says nothing about Dexterity. The fix button (`findingFixes`) is offered only when the score is neither, and sets 10
plus the bonus, as now.

Tests: Gray Ooze and Invisible Stalker with print's numbers raise no arithmetic finding; a score that is 12 above its
bonus still does, with its one button. Mutation proof: the 15 taken out, red.

**This is the generator's linter.** It only loosens (the generator always writes 10 plus the bonus), so nothing
generated should change. Prove it: both replays, exactly
(`SMOKE_TIMEOUT_MS=300000 node scripts/smoke-statblock.mjs --replay …/gm40-2026-11-25` and `…/baseline-2026-11-25`,
39 of 39 and 38 of 38).

## 2. Our SRD data's initiative, corrected from print

`src/data/srd52-monsters.json` is wrong on 30 monsters (it was built from a source that dropped the doubled
proficiency bonus). Correct `initiative_bonus` and `initiative_score` on these 30 and nothing else; do not re-parse
the file.

| Monster | Print (SRD 5.2.1) | Our data |
|---|---|---|
| Aboleth | +7 (17) | +3 (13) |
| Adult Black Dragon | +12 (22) | +6 (16) |
| Adult Blue Dragon | +10 (20) | +4 (14) |
| Adult Brass Dragon | +10 (20) | +4 (14) |
| Adult Bronze Dragon | +10 (20) | +4 (14) |
| Adult Copper Dragon | +11 (21) | +5 (15) |
| Adult Gold Dragon | +14 (24) | +6 (16) |
| Adult Green Dragon | +11 (21) | +5 (15) |
| Adult Red Dragon | +12 (22) | +4 (14) |
| Adult Silver Dragon | +10 (20) | +4 (14) |
| Adult White Dragon | +10 (20) | +4 (14) |
| Ancient Black Dragon | +16 (26) | +6 (16) |
| Ancient Blue Dragon | +14 (24) | +4 (14) |
| Ancient Brass Dragon | +12 (22) | +4 (14) |
| Ancient Bronze Dragon | +14 (24) | +4 (14) |
| Ancient Copper Dragon | +15 (25) | +5 (15) |
| Ancient Gold Dragon | +16 (26) | +6 (16) |
| Ancient Green Dragon | +15 (25) | +5 (15) |
| Ancient Red Dragon | +14 (24) | +4 (14) |
| Ancient Silver Dragon | +14 (24) | +4 (14) |
| Ancient White Dragon | +12 (22) | +4 (14) |
| Archmage | +7 (17) | +6 (16) |
| Gray Ooze | -2 (13) | -2 (8) |
| Invisible Stalker | +7 (22) | +7 (17) |
| Kraken | +14 (24) | +4 (14) |
| Lich | +17 (27) | +7 (17) |
| Mummy Lord | +10 (20) | +4 (14) |
| Sphinx of Lore | +10 (20) | +6 (16) |
| Sphinx of Valor | +12 (22) | +4 (14) |
| Vampire | +14 (24) | +8 (18) |

What reads it: the paste layout writers and the tests that compare against it. The generator does not; no page shows
it. So:
- the layout table's initiative targets move (`paste-fixes.spec.js`, "every 2024 layout that prints initiative"):
  measure them again and say why each is what it is (source B printed print's numbers all along);
- add a data test that holds the file to print: every monster's bonus is its DEX modifier, that plus PB, or that plus
  twice PB, except the Archmage; every score is 10 plus its bonus, except Gray Ooze and Invisible Stalker (15 plus);
  and the counts are 218 / 73 / 36 / 1 over the 328 found in the PDF (329 with the Will-o'-Wisp, +9 on DEX +9).
- take the paste snapshot first: no block's reading may move except initiative.

## 3. Cadence

`npx jest src/tools/statblock-generator src/tools/statblock-maker src/tools/statblock-converter src/util src/components src/parchment src/composables src/data --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`, and both replays (part 1 touches the linter). One report in
`scripts/smoke-evidence/`.

## 4. Not in this order

- **The generator's own initiative.** It gives every monster its plain DEX modifier, where print gives a third of its
  monsters more (an adult dragon +10 to +14). A generation question for Kenji; not the maker's.
- `reskin/checker.mjs`'s review rule that initiative is DEX or DEX plus PB (print has 36 with twice PB).
