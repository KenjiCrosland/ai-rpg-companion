# Report: damage per round counts 2014's legendary attacks (Opus, 8 December)

Work order: `plans/HANDOFF-2014-legendary-attacks-2026-12-08.md`, retired 8 December after Fable's read (in git history; its sections are kept in section 8 below). **Built. No stop rule tripped.**

## 1. What changed

A legendary action with no fields is now priced by the reader's answer: when the reader reads it as "use an attack", it
is priced as a form-made row is (the attack it names, as often as three uses and its cost allow). On a 2014 sheet
"The dragon makes a tail attack." is counted; until now the text read looked only for 2024's "makes one Tail attack".
No new pattern: a row the reader does not read keeps its old reading. The reader setup the unlimited-saves read already
built (a copy with row ids, a context in the sheet's own edition) is now built once per read and shared by both.

## 2. The order's table, as built

Exactly the order's sheets moved, to its figures, and nothing else (unit tests 1 to 3 compare every sheet with figures
written before the change: 327 SRD 2014 monsters, 329 SRD 2024, 80 recorded sheets).

| Sheet (2014) | Before → after | Verdict |
|---|---|---|
| Aboleth (CR 10) | 66 → 81 | in → in |
| Adult Black / Blue / Brass / Bronze Dragon | 91 → 123 · 104 → 138 · 77 → 109 · 94 → 128 | in → in |
| Adult Copper / Gold / Green / Red / Silver Dragon | 83 → 115 · 97 → 133 · 98 → 130 · 109 → 145 · 92 → 128 | in → in |
| Adult White Dragon (CR 13) | 91 → 123 | **in → above** |
| Ancient Black / Blue / Brass / Bronze / Copper Dragon | 116 → 152 · 137 → 175 · 90 → 126 · 115 → 153 · 95 → 131 | in → in |
| Ancient Gold / Green / Red / Silver / White Dragon | 106 → 146 · 124 → 160 · 148 → 188 · 104 → 144 · 119 → 155 | in → in |
| Androsphinx (CR 17) | 56 → 107 | **below → in** |
| Gynosphinx (CR 11) | 26 → 65 | **below → in** |
| **Recorded:** the canary forty's Ancient Gold Dragon | 106 → 146 | in → in |

No SRD 2024 monster moved. **Both forties replay exactly: GM 39 of 39, canary 38 of 38** (the usual skips), the canary
Ancient Gold Dragon among them; nothing needs recording again.

## 3. One change outside the order's "Where": the 2014 conversion keeps the monster's name

Test 4 (a form-made row and the same row typed by hand read the same) failed at first: on Captain Iress Vane the
form-made row read 126 and the typed one 63. The 2014-to-2024 conversion (`fromLegacyModel`) dropped the sheet's
`inline`, the monster's name as its sentences use it ("Iress"), so on our own 2014 sheets the reader fell back to
"the creature" and could not read any sentence that names the monster (33 of our 34 recorded 2014 sheets lost it).
Print's 2014 monsters say "The dragon…", which the reader works out for itself, so the table above was unaffected.

**Fix:** the conversion keeps `inline` when the sheet has one. Measured before keeping it: **no figure on any sheet in
the data moves because of it** (all 736 compared), and the whole unit suite stays green. With it, test 4 holds: 126 and
84 both ways on Iress.

## 4. Calibration

The expected-values file was rebuilt (`node --import ./scripts/alias-loader.mjs scripts/build-expected-values.mjs`).
**Every typical figure and every band width, both editions, is unchanged** (unit test 6 compares them with the file
before the change). Only the tallies of how SRD 2014 monsters read moved:

| SRD 2014 tally | Before → after |
|---|---|
| Offense: on / slightly over / slightly under / over | 189 → 181 / 43 → 52 / 33 → 31 / 25 → 26 |
| Overall: slightly under / slightly over | 23 → 21 / 30 → 32 |
| Monsters with a stat outside the band (of them, on target overall) | 145 → 144 (77 → 76) |

Tests updated, each with a dated note: the balance-check calibration (2014 `allInside` 182 → 183); the caster test,
where the Gynosphinx now reads inside the band, so the "spells not counted" caveat for a caster reading under falls
away (`[Gynosphinx, undefined, on, on]`); and the three earlier orders' "nothing else moves" tests, which now allow this
order's one recorded move by name.

## 5. Numbers

- Unit: **7,079 passed**, 26 skipped, 347 suites (7 new in `format-2024/__tests__/legendary-2014.spec.js`).
- `npm run build`: clean.
- `npm run test:e2e:mocked`: **204 passed**.
- Replays: GM 39 of 39, canary 38 of 38, exact.

## 6. Tests, and what removing each subject turned red

Each filter was first run unmutated and matched its tests (counts printed); then:

| Removed | Went red |
|---|---|
| the reader's answer used for a row without fields | units 1, 3 and 4 |
| (a 2024 figure moving: a reader-read row priced twice) | unit 2 |
| the cost in the name, for a reader-read row | units 1 and 4 |
| the name kept by the 2014 conversion | unit 4 (both cases) |
| a row the reader does not read, priced as before | unit 5 |
| (a band width moving) | unit 6 |

Fixture: `format-2024/__tests__/fixtures/dpr-before-2014-legendary-2026-12-08.json`.

## 7. Fable's read (8 December)

Committed as `222a6cac`. Tests on Fable's run: 100 unit (this order's, the balance check, and the three earlier orders
whose pinned figures it touches). On the recorded 2014 Ancient Gold Dragon the page now says "…plus 57 a round from
legendary actions" and the Tail Attack row's note reads "Adds 57 to every round of damage." The monster's name survives
the conversion to the 2024 layout and back on all 34 recorded 2014 sheets. Speed: 0.42 ms a check.

**A wrong note, for the next order:** a legendary action that is priced but weaker than the one counted says "the check
does not price a legendary action like this" (the same dragon's Wing Attack; 19 rows on SRD 2024, 2 on the recorded
sheets). It should say a stronger legendary action is counted.

## 8. The order, as written (retired; the tests cite its section 5 by number)

### The order's section 1: The problem

A legendary action's damage is added to every round, its strongest option as often as three uses allow. On a 2014 sheet
a legendary action written as text, **"The dragon makes a tail attack."**, is not counted: the read looks for 2024's
wording, a capital letter and "one" ("makes one Tail attack"). So every 2014 dragon counts its Wing Attack (13 a round,
it costs 2 of the 3 uses) where three Tail Attacks are 45, and both sphinxes count nothing.

The same sentence made by the "use an attack" form is counted, because the form stores fields. On Captain Iress Vane a
form-made row reads 126, and the same row typed by hand reads 63.

### The order's section 2: What was measured first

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

### The order's section 3: The rule

**A legendary action with no fields is priced by the reader's answer.** When the reader reads the row as "use an
attack" (in the sheet's own edition), it is priced exactly as a row with those fields is: the attack it points at,
times its count, as often as the uses allow (three, divided by the cost in its name; once when it is once a round).
A row the reader does not read keeps today's reading from its text, unchanged.

Which rows are "use an attack" is the reader's answer (`readRow`), never a new pattern. Do not widen the text read's
pattern to match 2014's wording: that is the word-list fix this order replaces.

### The order's section 4: Where

`sustainedOf` in `reskin/damage-read.mjs`, the legendary block. It needs what `unlimitedSavesOf` in the same file
already builds: a copy of the sheet with row ids and a reader's context in the sheet's own edition (a 2014 sheet
reaches this read converted to the 2024 shape and stamped 2024; `sustainedOf` already takes the edition). Share that,
do not build it twice. The page's row note follows by itself: the row counted gets "Adds N to every round".

### The order's section 5: Tests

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

### The order's section 6: Stop and report instead of building on

- **A sheet outside section 2's table moves, or one in it moves to a different figure.** The table is a simulation;
  where the build disagrees, say which is right and why before going on.
- **Either replay stops matching.** Report which sheet, and at which call it parts from the recording. **Do not record
  again:** that costs API calls and is the owner's decision. Leave the build in place, uncommitted, and say so.
- A typical figure or a band width changes (test 6).

