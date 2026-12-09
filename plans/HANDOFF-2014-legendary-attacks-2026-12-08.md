# Work order: damage per round counts 2014's legendary attacks

**For:** Opus, building. **From:** Fable, 8 December 2026. **Owner:** Kenji ("I'm a yes on the 2014 legendary attacks",
8 December).
**Before this:** `scripts/smoke-evidence/HANDOFF-legendary-actions-report-2026-12-08.md` (section 7 and the order's
section 9: where this was found) and `scripts/smoke-evidence/HANDOFF-unlimited-saves-report-2026-12-07.md` (the last
change to the damage read, and its method: figures pinned first, only the named sheets may move).

## 1. The problem

A legendary action's damage is added to every round, its strongest option as often as three uses allow. On a 2014 sheet
a legendary action written as text, **"The dragon makes a tail attack."**, is not counted: the read looks for 2024's
wording, a capital letter and "one" ("makes one Tail attack"). So every 2014 dragon counts its Wing Attack (13 a round,
it costs 2 of the 3 uses) where three Tail Attacks are 45, and both sphinxes count nothing.

The same sentence made by the "use an attack" form is counted, because the form stores fields. On Captain Iress Vane a
form-made row reads 126, and the same row typed by hand reads 63.

## 2. What was measured first

`node --import ./scripts/alias-loader.mjs scripts/measure-2014-legendary-attacks.mjs "$PWD"` (new, in the repo). It
prices every legendary row the reader reads as "use an attack" the way a form-made row is priced, and lists every sheet
that would move.

**SRD 2014: 23 of the 30 legendary monsters move. SRD 2024: none of 30. Recorded sheets: one of 7.**

| Sheet (2014) | Now → after | Typical | Verdict | The strongest legendary option |
|---|---|---|---|---|
| Aboleth (CR 10) | 66 → 81 | 63 | in → in | Psychic Drain 30 → Tail Swipe 45 |
| Adult Black Dragon (14) | 91 → 123 | 88 | in → in | Wing Attack 13 → Tail Attack 45 |
| Adult Blue Dragon (16) | 104 → 138 | 100 | in → in | 14 → 48 |
| Adult Brass Dragon (13) | 77 → 109 | 81 | in → in | 13 → 45 |
| Adult Bronze Dragon (15) | 94 → 128 | 94 | in → in | 14 → 48 |
| Adult Copper Dragon (14) | 83 → 115 | 88 | in → in | 13 → 45 |
| Adult Gold Dragon (17) | 97 → 133 | 106 | in → in | 15 → 51 |
| Adult Green Dragon (15) | 98 → 130 | 94 | in → in | 13 → 45 |
| Adult Red Dragon (17) | 109 → 145 | 106 | in → in | 15 → 51 |
| Adult Silver Dragon (16) | 92 → 128 | 100 | in → in | 15 → 51 |
| Adult White Dragon (13) | 91 → 123 | 81 | **in → above** | 13 → 45 |
| Ancient Black Dragon (21) | 116 → 152 | 131 | in → in | 15 → 51 |
| Ancient Blue Dragon (23) | 137 → 175 | 144 | in → in | 16 → 54 |
| Ancient Brass Dragon (20) | 90 → 126 | 125 | in → in | 15 → 51 |
| Ancient Bronze Dragon (22) | 115 → 153 | 138 | in → in | 16 → 54 |
| Ancient Copper Dragon (21) | 95 → 131 | 131 | in → in | 15 → 51 |
| Ancient Gold Dragon (24) | 106 → 146 | 150 | in → in | 17 → 57 |
| Ancient Green Dragon (22) | 124 → 160 | 138 | in → in | 15 → 51 |
| Ancient Red Dragon (24) | 148 → 188 | 150 | in → in | 17 → 57 |
| Ancient Silver Dragon (23) | 104 → 144 | 144 | in → in | 17 → 57 |
| Ancient White Dragon (20) | 119 → 155 | 125 | in → in | 15 → 51 |
| Androsphinx (17) | 56 → 107 | 106 | **below → in** | nothing → Claw Attack 51 |
| Gynosphinx (11) | 26 → 65 | 69 | **below → in** | nothing → Claw Attack 39 |
| **Recorded: Ancient Gold Dragon** (canary forty, 2014) | **106 → 146** | 150 | in → in | 17 → 57 |

- **The typical figures do not move.** Every sheet above is CR 10 or higher. The 2014 typical figures and band widths
  come from SRD 2014 only at CR 1/4 to 6; above that they come from the card. Only the stored tallies of how published
  2014 monsters read will change.
- On the page's own evidence the fix is right: 20 stay inside the band, both sphinxes come up into it, and the ancient
  dragons that sat well under typical land near it.

## 3. The rule

**A legendary action with no fields is priced by the reader's answer.** When the reader reads the row as "use an
attack" (in the sheet's own edition), it is priced exactly as a row with those fields is: the attack it points at,
times its count, as often as the uses allow (three, divided by the cost in its name; once when it is once a round).
A row the reader does not read keeps today's reading from its text, unchanged.

Which rows are "use an attack" is the reader's answer (`readRow`), never a new pattern. Do not widen the text read's
pattern to match 2014's wording: that is the word-list fix this order replaces.

## 4. Where

`sustainedOf` in `reskin/damage-read.mjs`, the legendary block. It needs what `unlimitedSavesOf` in the same file
already builds: a copy of the sheet with row ids and a reader's context in the sheet's own edition (a 2014 sheet
reaches this read converted to the 2024 shape and stamped 2024; `sustainedOf` already takes the edition). Share that,
do not build it twice. The page's row note follows by itself: the row counted gets "Adds N to every round".

## 5. Tests

Each new test is proven by taking its subject out; run each filter on unchanged code first and see it match tests,
counts printed; a mutation must break the one thing the test checks.

**Write the "before" fixture first, on the code as it is:** damage per round for every SRD 2014 monster, every SRD 2024
monster and every recorded sheet of both forties.

**Unit**
1. SRD 2014: the 23 sheets in section 2 read their "after" figures; the other 304 read what they read before.
2. SRD 2024: every monster reads what it read before.
3. The recorded sheets: the canary forty's Ancient Gold Dragon reads 146; the other 79 read what they read before.
4. Captain Iress Vane with a legendary "use an attack" on Rapier reads 126 with its fields and 126 with them removed
   (the sentence typed by hand); with "(Costs 2 Actions)" in its name, 84 both ways.
5. A legendary row the reader does not read (print 2014's Wing Attack, a save with its area in a free sentence) is
   priced as before.
6. The expected-values file rebuilt: every typical figure and every band width, both editions, is what it was; only
   the tallies of how SRD 2014 monsters read differ. Update the file and the calibration numbers the balance-check
   test pins, with a dated note beside them as earlier moves have.

**Replays:** both forties, GM 39 of 39 and canary 38 of 38. The generator's checker shares this read, and the canary
forty holds the 2014 Ancient Gold Dragon. No `src/` edits while one runs.

Then: `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`.

## 6. Stop and report instead of building on

- **A sheet outside section 2's table moves, or one in it moves to a different figure.** The table is a simulation;
  where the build disagrees, say which is right and why before going on.
- **Either replay stops matching.** Report which sheet, and at which call it parts from the recording. **Do not record
  again:** that costs API calls and is the owner's decision. Leave the build in place, uncommitted, and say so.
- A typical figure or a band width changes (test 6).

## 7. Report

`scripts/smoke-evidence/HANDOFF-2014-legendary-attacks-report-2026-12-08.md`: section 2's table as built, the test
numbers, what each mutation turned red, the calibration tallies before and after, and the replay lines.
