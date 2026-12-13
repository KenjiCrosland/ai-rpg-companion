# Report: stage 6, Part B (the page prices a row its reader reads by its fields)

**For:** Fable, auditing; then Kenji. **From:** Opus, 11 December 2026. **Order:**
`scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md`, section 6. The owner said yes on Part A's table (11 December).
Not committed.

## 1. What changed

- **`format-2024/spell-damage.mjs`:** `readRowsView(m, edition)` makes a copy of the sheet in which every row with no
  fields that the reader reads carries the fields it reads (and a legendary row's cost, once and trigger), as
  `readSheet` would stamp them. Sentences untouched; a row with fields, a declared row, and a row the reader does not
  read are left as they are. `bestThreeRounds(m, edition, { readRows = true })` runs its read on that copy and returns
  it as `view`; `damagePartsOf` compares rows against `best.view`, so the notes land on the same rows by name.
- **The exception Part A named:** a Multiattack whose read fields "replace one attack with" another attack keeps no
  fields in the copy. The Ice Devil and the four lycanthropes read as before (99, 34, 16, 24, 24).
- **`src/data/expected-values.json` rebuilt.**
- **`format-2024/expected-values.mjs`, one line beyond the order:** the stored Overall counts now judge damage per round
  rounded, as the page does (section 4).
- **The change stays in the shared read.** `bestThreeRounds` is also the generator's checker's damage read
  (`dmgRead` in `reskin/checker.mjs`). With the change in place both replays reproduced exactly (below), so, as the
  order says, it was left there, with `readRows` on by default. A test that needs the old read passes
  `{ readRows: false }`.

## 2. What moved

Exactly Part A's sheets less the five, to Part A's figures: **SRD 2014 77, SRD 2024 34, recorded 3** (the Pit Fiend
43 → 113, the Purple Worm 78 → 93, the Ancient Gold Dragon 146 → 141). Checked sheet by sheet against Part A's table
before any test was written: 114 moved, 0 not as Part A said. The moves are kept in
`format-2024/__tests__/fixtures/dpr-moves-read-rows-2026-12-11.json`.

**The typical figures differ slightly from Part A's table**, because Part A's "after" included the five swap monsters
and Part B leaves them as they were:

| | Today (before) | Part A's table | Built now |
|---|---|---|---|
| 2024 typical, CR 2 | 15 | 15 | **16** (the Wererat no longer drops to 12) |
| 2024 typical, CR 5 | 33 | 34 | 34 |
| 2024 typical, CR 6 | 40 | 45 | 45 |
| 2024 band, low and high edge | 0.62, 1.43 | 0.69, 1.42 | 0.69, **1.40** |
| 2014 band, low and high edge | 0.56, 1.45 | 0.56, 1.40 | 0.56, 1.40 |

No other stat's typical or width moved.

## 3. Tests

New, `format-2024/__tests__/read-rows-priced.spec.js` (12):

1. Exactly the 114 sheets move, to their figures, and every other sheet of the 736 reads what it read before.
2. The recorded Pit Fiend reads 113 typed, read into fields, and with its Multiattack made by the form; the 2014 Troll
   reads the same four ways (as stored by print, read into fields, as the page stores a 2014 sheet, and made by the
   form), and it is one that moved.
3. The Hydra (a Multiattack the reader does not read) reads as before, with and without the change; the five swap
   monsters read as before; a row with stored fields keeps its fields' price even when its sentence disagrees.
4. The typical figures and widths are section 2's table; nothing else in the file moved.
5. The Pit Fiend's attacks carry their own amounts ("2 hits of 26", "1 hit of 43"); no "counted at another attack's
   damage" note.

Mutation proofs (each filter run unmutated first, all PASS):

| Subject removed | Test | Result |
|---|---|---|
| `readRows` off by default | 1, 2 (Pit Fiend), 2 (Troll), 5 | RED in each |
| the swap exception | 3 (the five) | RED (5 failed) |
| a row with stored fields read again from its sentence | 3 (stored fields) | RED |
| the stored counts judged unrounded | the rebuild test ("reproduces the file exactly") | RED. The page-versus-stored test stayed green under it, because it reads the stored file, not the build |

**Earlier orders' tests, updated with dated notes** (each pinned a figure Part B moves on purpose):

- "Only the sheets this order names move" now merges Part B's moves file: `legendary-actions`, `spell-block`,
  `unlimited-saves`, `legendary-2014`, `declared-damage`.
- The Pit Fiend's own figures (43 → 113, and everything built on it, 70 higher): `unlimited-saves` (section 4),
  `save-form` (section 6), `legendary-actions` (the panel's numbers), `multiattack-edit`.
- `spell-block` test 5 now uses the Pit Fiend without its Multiattack: at 113 the spells no longer count on the whole
  sheet and the test would prove nothing.
- `declared-damage` test 2 uses bigger saves (40d6 and 30d10) so each case still beats the attack round.
- `legendary-2014` test 5: the 2014 Adult Red Dragon without its Tail Attack reads 94 (109 before; its "one bite and two
  claws" was read as three bites). Test 6 now leaves damage per round out of "typicals and widths did not move".
- `spell-damage` ("reads as the offense read always did") compares with `readRows: false`: the old read prices sentences.
- `balance-check`: the calibration counts (2014 inside 183 → 190 and 104 → 108; 2024 rich inside 136 → 135), the
  generated sample (2024 card 19 → 20 of 23; 2014 srd 18 → 17 of 20), and the Couatl's Offense, on → slightly under.
  The Couatl's damage did not change; the 2024 band's low edge moved.

Jest: 349 suites, **7,116 passed**. Build clean. `npm run test:e2e:mocked`: **214 passed**, after five end-to-end
tests that pin the Pit Fiend were updated with dated notes: `statblock-legendary-actions` 9 (172 → 242, 86 → 156),
`statblock-multiattack-form` (it now reads 113 typed and after the form), `statblock-save-form` 7b and 7c (99 → 145;
43, 57, 323 → 113, 127, 393), and `statblock-spell-block` 9, whose 2024 case now uses the pinned Young Black Dragon
(61), because on the Pit Fiend no 1/Day spell beats its 113 and the panel's line no longer moved. Replays, with the
change in the shared read: GM forty **39 of 39** exactly (1 skipped), canary forty **38 of 38** exactly (2 skipped).

## 4. One thing beyond the order, for Fable to check

The balance check's own test "the page agrees with the stored counts" failed by one monster: the Green Dragon
Wyrmling (2024, CR 2). The page judges damage per round after rounding it (27); the build judged it unrounded (27.33),
and with the new band its 27.33 sits on the edge between two Overall levels. This was always possible; Part B's
narrower band made it happen. I made the build's stored tallies (`srd.overall`, `offense`, `with_outside`,
`unbalanced`) judge the rounded figure, as the page does; the typicals and widths keep the unrounded figures. The file's
tallies moved by one or two (2024 Overall on 258 → 259; offense on 188 → 187; outside 111 → 112). The other way, making
the page judge unrounded, would change what the page shows; I did not.

## 5. Not done, by the order

- Part C (new sheets keep their fields): stopped, see `scripts/smoke-evidence/AUDIT-stage-6-and-maker-2026-12-13.md`.
- The five swap monsters: priced as before until Fable plans pricing the swap.
