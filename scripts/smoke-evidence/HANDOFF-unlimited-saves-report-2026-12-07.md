# Report: damage per round counts a saving throw the monster can use every round (Opus, 7 December)

Work order: `plans/HANDOFF-unlimited-saves-2026-12-07.md`. **Built.** One stop rule tripped during the build and was
resolved in the order's favour (section 3).

## 1. What changed for a GM

A saving-throw row with **no Recharge and no per-day limit** now counts in damage per round:

- **The Multiattack uses it** ("…makes one Bite attack and uses Constrict"): added to each round of attacks. Its row
  note says "The Multiattack uses it: adds N to each round of attacks".
- **It stands alone in Actions:** a round the monster can take instead, in each of the three rounds. This now holds for
  a row typed by hand as well as one the Save form made: the Pit Fiend's 30d6 cone reads 210 either way.
- **It is in Bonus Actions:** added to every round, as legendary damage is. The damage sum says "plus N a round from its
  bonus action".

"Alone" and "Bonus Actions" count only a save whose target clause holds nothing the forms cannot write. Print's Trample
("one creature within 5 feet that has the Prone condition") keeps today's reading.

## 2. What moved: the order's table, as built

Exactly the order's seven sheets, to its figures, and no other (unit tests 1 and 2 compare every sheet with figures
written before the change: 329 SRD 2024 monsters, 80 recorded sheets).

| Sheet | Before → after | Verdict |
|---|---|---|
| Behir (CR 11) | 64 → 83 | in → in |
| Chain Devil (CR 8) | 22 → 31 | below → below |
| Marilith (CR 16) | 102 → 117 | in → in |
| Vampire (CR 13) | 75 → 94 | in → in |
| Vampire Spawn (CR 5) | 16 → 31 | below → in |
| Giant Constrictor Snake (CR 2) | 11 → 24 | in → above |
| Weeping Icon (GM forty, CR 7) | 44 → 55 | in → in |

The Elephant (30), the Mammoth (36) and the Gorgon (18) are unchanged.

## 3. The stop rule that tripped: a 2014 sheet read as 2024

The first build moved one sheet outside the table: **the canary forty's Vampire, 75 → 81.** It is a 2014 sheet whose
Multiattack says "…makes two Grave Strike attacks and uses Bite" (2024 wording). The damage read reaches a 2014 sheet
converted to the 2024 shape, and `fromLegacyModel` stamps that copy `format: '2024'`, so the reader read the 2014 sheet's
rows in 2024's forms. That was the bug, not the table. The read now takes the sheet's own edition (`sustainedOf(m, edition)`,
passed by the three best rounds and by the generator's checker). With it, the canary Vampire is back at 75 and the build
matches the table exactly.

**Found, not fixed:** that Vampire's Bite is a save it uses every round, and stays uncounted, because its 2014 sheet carries
a 2024 sentence the 2014 reader does not read. The generator wrote it that way; that is the generator's to fix.

## 4. Departures from the order

- **Unlimited saves are priced in the three best rounds, not in the nova list** (`novasOf`). The generator's checker reads
  `novasOf` for its "two novas" failure, the nova damage cap and a "limited save" test; an unlimited save there would
  change what the generator refuses. So `unlimitedSavesOf` (in `reskin/damage-read.mjs`) feeds `sustainedOf` (the
  Multiattack's part) and `bestThreeRounds` (the other two). The Save form's "At will" entry in `novasOf` and
  `NOVA_USES` (6 December) is taken out: the new function covers it.
- **The calibration tallies were rebuilt** (`node --import ./scripts/alias-loader.mjs scripts/build-expected-values.mjs`).
  Only the stored counts of how published monsters read changed (2024 offense: over 3 → 4, slightly over 43 → 44,
  slightly under 28 → 26; overall: slightly over 11 → 12, slightly under 22 → 21; outside the band 113 → 112). **Every
  typical figure and band width is unchanged.** The balance-check test's calibration moved 216 → 217 and 135 → 136, with
  a dated note beside it as earlier moves have.
- **The target-clause check** (`isPlainWho`) lives in `row-fields.mjs` with the form's own tail builders, which the Save
  form now imports from there: one copy of the words a form writes.
- **Two tests changed:** the Save form test that pinned "a save read from text is not counted" is removed (this order
  reverses it), and the damage-sum test subtracts a bonus-action save as it does legendary damage.
- **Test 5's figures:** given fields, the Pit Fiend's Multiattack is priced at 113 (its lines), not 43 (its sentence),
  the stage 1 finding. So "…and uses" a 4d10 save reads 113 + 22 = 135; with a Recharge it stays 113.

## 5. Numbers

- Unit: **7,026 passed**, 26 skipped, 344 suites (12 new in `format-2024/__tests__/unlimited-saves.spec.js`).
- `npm run build`: clean.
- `npm run test:e2e:mocked`: **183 passed** (1 new, `statblock-save-form.spec.js` test 7c).
- Replays: **GM 39 of 39, canary 38 of 38, exact** (the usual skips). Generation did not change course.

## 6. Tests, and what removing each subject turned red

Each filter was first run unmutated and matched its tests (counts printed); then:

| Removed | Went red |
|---|---|
| a save the Multiattack uses, counted | unit 1 (the six) and 5 |
| a save alone in Actions, counted | unit 4 (210 from text) |
| a bonus-action save, counted | unit 2 (Weeping Icon) and 4 (323) |
| the plain-target check | unit 3 (Elephant, Mammoth, Gorgon) and 4 (the Prone target) |
| "not counted twice" | unit 6 |
| the sheet's own edition passed to the reader | unit 2 (the canary Vampire) |
| a Recharge row left out of the unlimited ones | unit 4 (122) and 5 |
| the bonus save in the attack round | e2e 7c |

Fixture: `format-2024/__tests__/fixtures/dpr-before-unlimited-saves-2026-12-07.json` (every sheet's figure before).
