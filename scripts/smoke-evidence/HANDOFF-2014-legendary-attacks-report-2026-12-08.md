# Report: damage per round counts 2014's legendary attacks (Opus, 8 December)

Work order: `plans/HANDOFF-2014-legendary-attacks-2026-12-08.md`. **Built. No stop rule tripped.**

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
