# Report: damage per round counts a saving throw the monster can use every round (Opus, 7 December)

Work order: `plans/HANDOFF-unlimited-saves-2026-12-07.md`, retired 7 December after Fable's read (in git history; its sections are kept in section 8 below). **Built.** One stop rule tripped during the build and was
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

## 7. Fable's read (7 December)

Read the diff; ran the new unit file with its neighbours (144 passed) and the Save form browser tests (12 passed);
probed what the tests do not cover. Committed as `eacf2f20`.

- **Speed:** 0.64 ms a check across the 329 SRD monsters; the reader running on every check costs nothing a GM would feel.
- **A 2014 sheet:** a form-made 30d6 cone on Captain Iress Vane reads 210 with its fields and 210 typed by hand.
- **The notes read plainly:** "Constrict: The Multiattack uses it: adds 28 to each round of attacks." and "Every round:
  Multiattack 44, plus 11 a round from its bonus action."

**One gap, mine, not the build's (the order did not foresee it): a breath menu.** A Recharge row that "uses one of the
following", with its options as rows of their own below it and no Recharge on them, now has each damaging option counted
as usable every round. The Adult Red Dragon rewritten that way reads 172 where it read 130. The limited-ability read
already knows this shape (`novasOf` prices the parent by its strongest option); `unlimitedSavesOf` does not skip those
options. **No sheet in the data has the shape** (0 of 329 SRD 2024, 0 of the 80 recorded sheets; the fixture tests would
have shown it), so nothing reads wrong today; a GM who hand-builds a menu would see it. A small fix for the next order:
an option of a limited menu is not an unlimited save.

## 8. The order, as written (retired; the tests cite its section 5 by number)

### The order's section 1: The problem

Damage per round is the average of the monster's three best rounds. A saving-throw row with a Recharge or a per-day
limit is counted as one of those rounds. **A saving-throw row with no limit is not counted at all**, unless the Save
form made it and it sits in Actions (built 6 December). So:

- a 40d6 cone as a **bonus action** on the pinned Pit Fiend leaves damage per round at 43;
- the Pit Fiend's form-made 30d6 cone reads 210, and falls back to 43 the moment the GM **types in its sentence**
  (typing drops the fields, and a save read from text is not counted);
- print's own **"…and uses Constrict"** is not counted: the Behir's Multiattack is one Bite and a Constrict, and only
  the Bite is priced.

### The order's section 2: What was measured first

`node --import ./scripts/alias-loader.mjs scripts/measure-unlimited-saves.mjs "$PWD"` (new, in the repo). It simulates
the rule below on the page's own three best rounds, on SRD 2024's 329 monsters and the 80 recorded sheets.

**Print overruled the first version of the rule.** Counting every unlimited save moved the Elephant (30 → 47) and the
Mammoth (36 → 65) from inside the band to above it, because their Trample needs a target that is already Prone ("one
creature within 5 feet that has the Prone condition"). The fields hold no such limit, and reading it from the words
would be a word list. So the rule counts a save only when its target clause holds nothing the forms cannot write; a row
with extra target words keeps today's reading. That is 4 rows on SRD 2024 (three Tramples) and 1 on the canary forty.

With that, **these sheets move and no others**:

| Sheet | Now → after | Typical | Verdict | Why |
|---|---|---|---|---|
| Behir (CR 11) | 64 → 83 | 72 | in → in | the Multiattack uses Constrict (28) |
| Chain Devil (CR 8) | 22 → 31 | 54 | below → below | the Multiattack uses Conjure Infernal Chain (9) |
| Marilith (CR 16) | 102 → 117 | 102 | in → in | the Multiattack uses Constrict (15) |
| Vampire (CR 13) | 75 → 94 | 105 | in → in | the Multiattack uses Bite (19) |
| Vampire Spawn (CR 5) | 16 → 31 | 33 | **below → in** | the Multiattack uses Bite (15) |
| Giant Constrictor Snake (CR 2) | 11 → 24 | 15 | **in → above** | the Multiattack uses Constrict (13) |
| Weeping Icon (GM forty, CR 7) | 44 → 55 | 48 | in → in | a bonus-action save, Weeping Gaze (11) |

Six of 329 on SRD 2024, one of the 80 recorded sheets, none on the canary forty. The Giant Constrictor Snake reading
above is print's own routine added up (a Bite and a Constrict every round); it is a Beast, which the typical figures
already leave out.

### The order's section 3: The rule

All three parts are for a row with **no Recharge and no per-day limit in its name** that is **a save with damage**: it
has save fields, or the reader reads it as one (`readRow`; never a pattern on the sentence). A row the reader cannot fit
keeps today's reading, except where part A says otherwise.

**A. The Multiattack uses it.** When the Multiattack's fields (stored, or as the reader reads them) point at the row
with "…and uses" (`also`), its damage is added to the attack round, twice for an area. The Multiattack says it is used
every round, so this counts whatever the row's target clause says. A row the save reader cannot fit (the Behir's
"one Large or smaller creature…") is priced by the read `novasOf` already uses for a save with a Recharge: its first
printed average, twice when that read calls it an area. No new pattern.

**B. Alone in Actions.** Not pointed at by the Multiattack: a round the monster can take instead, offered in each of the
three rounds, twice for an area. This is what the Save form order built for rows with fields; it now also holds for a
row the reader reads. **Only when the target clause is plain** (below).

**C. In Bonus Actions.** Added to every one of the three rounds, twice for an area: a bonus action is used as well as
the action, not instead of it. **Only when the target clause is plain.**

**A plain target clause** holds only what the forms write: no words after the area or range (`who.tail` empty), or an
Emanation's "originating from [the monster]", or a Sphere's "centered on a point [the monster] can see within N feet".
Anything else (a size, "that has the Prone condition", "that can see the ghost") is a limit the fields do not hold, and
the row is left as it is read today. This is a check on the fields' shape; it reads no words.

Not in this order: a save the reader cannot fit that stands alone (25 rows with dice on SRD 2024); the Multiattack's
"replace one attack with X" (priced today when X is an area); 2014 print (the reader reads none of its saves).

### The order's section 4: Where

`reskin/damage-read.mjs` (`sustainedOf`, `novasOf`) and `format-2024/spell-damage.mjs` (the three rounds), the one
damage read the page and the generator's checker share. A counted row gets its part in the rounds' `rows`, so the page's
note under the row says it is counted, as it does for an aura or a "replace" row (`tagText` in
`components/balance-words.mjs`; that copy is reviewed by hand, not tested).

### The order's section 5: Tests

**Write the two "before" fixtures first, on the code as it is:** damage per round for every SRD 2024 monster and for
every recorded sheet of both forties. Each new test is proven by taking its subject out.

**Unit**
1. SRD 2024: the six sheets in section 2 read their "after" figures; every other monster reads what it read before.
2. The recorded sheets: the Weeping Icon reads 55; every other sheet reads what it read before.
3. The Elephant, the Mammoth and the Gorgon are unchanged (30, 36, 18).
4. The pinned Pit Fiend: the 30d6 cone in Actions with its fields removed reads 210, as it does with them; a form-made
   40d6 cone in Bonus Actions reads 323 (43 + 280); the same row with a Recharge 5-6 in its name reads what a Recharge
   row reads today; the same sentence with "that has the Prone condition" after its target reads 43.
5. A Multiattack with fields whose "also uses" points at a form-made save adds that save to the attack round; pointing
   at a save with a Recharge adds nothing (it is still one of the three rounds on its own).
6. Nothing is counted twice: a save the Multiattack uses is not also offered as a round of its own.

**End to end** (mocked)
7. On the Pit Fiend, "+ Add save" in Bonus Actions: the panel's damage-per-round line moves when the damage is filled
   in, and the saved sheet's bar shows the same figure.

**Replays:** both forties, GM 39 of 39 and canary 38 of 38. The generator's checker reads the same figure, so this is
the test that generation did not change course. No `src/` edits while one runs.

Then the usual: `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`.

### The order's section 6: Stop and report instead of building on

- **A sheet outside section 2's table moves, or one in it moves to a different figure.** The table is a simulation;
  where the build disagrees, say which is right and why before going on.
- **Either replay stops matching.** Report which sheets and at which call. Recording again costs API calls and is the
  owner's decision.
- A part of the rule seems to need a pattern on the sentence beyond the reader and the existing text read in part A.

