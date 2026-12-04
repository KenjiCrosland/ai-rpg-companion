# Work order: action forms, stage 0, the ground (Fable to Opus, 4 December)

**Do not start until the owner says go.** This is the first of six stages in
`plans/PROPOSAL-action-forms-2026-12-03.md`. Read that proposal first; this order does not repeat it.

**No screen changes in this stage.** It builds what the forms will stand on and ends in a measurement that decides
whether the forms can say what published monsters say. The owner and Fable read that measurement before stage 1.

## 0. What the owner has decided (4 December)

He saw the mockup and said "it looks good". The mockup is a design canvas the Artifact tool can read:
`https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36` (seven boards). Read it; it is what the later stages build.

1. The forms open in a modal that shows the printed sentence and a live balance line.
2. A sentence written by a form is not edited by hand. The form has a free "anything else" field, and a one-way
   "make this row freehand".
3. The Multiattack points at attack rows on the sheet. A "quick attack" makes a real attack row when none exists.
4. The SRD spell list becomes a data file at the spell block stage.
5. The rule, restated: **the card always shows what will print; plain fields are edited in place; attack, save,
   Multiattack, spell block and legendary "use an attack" rows are edited in a form.**
6. Add attack and Add save always show. A Multiattack and a spell block are added once, then edited or removed.
7. Damage per round does not count reactions. It counts the best legendary option as often as the uses allow, as
   today (proposal, section 4b).

## 1. The rule this stage makes real

**The fields are the truth; the sentence is written from them.**

- A row may carry `fields`. When it does, its `text` is what the writer makes from those fields, and the balance
  check reads the fields.
- A row with no `fields` is exactly what it is today. Nothing about it changes, on the page or in the check.

## 2. What is true today

- A 2024 row is `{ name, text, …flags }` inside `sheet.sections[section]`. It has no id. A 2014 sheet is the legacy
  shape; `toLegacyModel` and `fromLegacyModel` (`format-2024/generate.mjs`) convert, and already carry `ability`.
- The check reads sentences:
  - `readAttack` and `inferAbilities` (`format-2024/edit-help.mjs`): an attack row's bonus, form and flat bonus;
  - `attackRowsOf`, `novasOf`, `sustainedOf` (`reskin/damage-read.mjs`): damage per row, the Multiattack's count, the
    legendary option;
  - `bestThreeRounds`, `damagePartsOf` (`format-2024/spell-damage.mjs`) and `balanceCheck`
    (`format-2024/balance-check.mjs`): the page's figures.
- The Multiattack read is the weak one. It takes one count ("makes three") and prices it at the best attack the
  sentence names. Measured 3 December: wrong on 22 of 178 SRD 2024 Multiattacks and 86 of 146 in 2014, in both
  directions (`scripts/smoke-evidence/HANDOFF-edit-mode-round-two-report-2026-12-03.md`, section 8).
- What sheets hold, by kind of row: `scripts/smoke-evidence/MEASURE-action-forms-2026-12-03.md`.

## 3. Part A: a row's id

- Every row can have an `id`: short, unique on its sheet, never reused, never changed by a rename or a re-roll of
  its text.
- One function gives ids to rows that lack them and leaves the rest alone. Calling it twice changes nothing.
- Ids survive `toLegacyModel` and `fromLegacyModel`, and saving and loading.
- Nothing calls it on a stored sheet yet. Stage 1 decides when (entering edit mode is the likely place). In this
  stage it is called by tests and by the measurement.

## 4. Part B: the fields

One module holds the shapes, the reader and the writer. It imports nothing from the page.

These are starting shapes. Change one where published monsters need it, and say what and why in the report.

**Attack**

```
{ kind: 'attack',
  form: 'melee' | 'ranged' | 'either',
  ability: 'STR' | 'DEX' | …,   bonus: 0,          // attack bonus = proficiency + modifier + bonus
  reach: 5,                      range: [80, 320],  // whichever the form uses
  damage: [ { n: 2, die: 6, type: 'Slashing', flat: 'ability' | 0 | <number> } , … ],
  grapple: { escapeDc: 14 } | null,
  also: '' }                     // free text after the damage, kept word for word
```

**Save**

```
{ kind: 'save',
  often: { type: 'at-will' } | { type: 'recharge', from: 5 } | { type: 'per-day', n: 1 },
  who: { type: 'one', range: 60 } | { type: 'area', shape: 'Cone', size: 30 },
  save: 'DEX',
  dc: { ability: 'CON' } | { value: 15 },
  damage: [ { n: 6, die: 6, type: 'Poison' } ],   half: true,
  condition: { name: 'Restrained', ends: <one of a closed list> } | null,
  also: '' }
```

**Multiattack**

```
{ kind: 'multiattack',
  lines: [ { count: 1, rows: [<row id>] },            // "one Bite attack"
           { count: 2, rows: [<row id>, <row id>] } ], // two ids: "two attacks, using A or B in any combination"
  replace: <row id> | null,    // "It can replace one attack with a use of X"
  also: <row id> | null }      // "…and uses X"
```

**Use an attack** (a legendary action; proposal 4b)

```
{ kind: 'use-attack', count: 1, row: <row id>, before: '', cost: 1, once: false }
```

Rules for all four:
- A legendary row's `cost` and `once`, and a reaction's `trigger`, sit beside `fields` on any row in those sections.
- `ability` on an attack's fields is the one copy. A row with fields does not also keep the row-level `ability` that
  Part F of the generator order added; a row without fields keeps it.
- The closed lists (abilities, damage types, conditions, area shapes, how a condition ends) come from the rules and
  from what print uses. They are closed facts, not a reading of what a GM meant.

## 5. Part C: the writer

`fields + the sheet → the sentence`, in print's wording, for 2024 and for 2014.

- It works out every number it prints: the attack bonus from the ability, the proficiency bonus and the bonus; the
  average from the dice; the DC from its ability. The names of the attacks a Multiattack uses come from the rows its
  ids point at, so a rename shows up the next time the sentence is written.
- The monster's short name in a sentence ("The stalker", "Marta") is read from the sheet the way the sheet's other
  rows already say it. Find how the engine does this before writing a second way.
- 2014 wording is its own form, not 2024's with words swapped: "*Melee Weapon Attack:* +6 to hit, reach 5 ft., one
  target. *Hit:* 10 (2d6 + 3) slashing damage."; "…must make a DC 14 Dexterity saving throw, taking 21 (6d6) poison
  damage on a failed save, or half as much damage on a successful one."; "makes three attacks: one with its bite and
  two with its claws."

## 6. Part D: the reader

`a sentence in print's form → fields`, or nothing.

- It reads print's own sentence forms, which are closed, with the readers that exist. It is for published rows and
  rows already on a saved sheet.
- **It never guesses.** A sentence it cannot place whole stays a row without fields. Words left over after the parts
  it knows go into `also`, word for word; if they cannot go there without changing the printed order, the row is not
  read.
- A Multiattack is read into lines by the attack names it uses, matched to rows on the same sheet. A name with no
  row is not read.
- This is not a place for a word list about meaning. If reading a row seems to need one, that row stays unread and
  goes in the report.

## 7. Part E: the check reads fields first

- Where a row has fields, `attackRowsOf`, `sustainedOf`, the save DC read and the page's parts take their numbers
  from the fields. Where it has none, they read the sentence as today.
- A Multiattack with fields is priced by its lines: a line with one row is its count times that attack's damage; a
  line with several is its count times the best of them; the routine is the sum. `replace` and `also` are priced as
  the sentence read prices them today.
- "Use an attack" with fields: the attack's damage times its count, as often as `cost`, `once` and the section's
  uses allow, by today's rule.
- No saved sheet has fields, so no figure on any page changes in this stage.

## 8. Part F: the measurement that decides

Run it on every row under Actions, Bonus Actions, Reactions and Legendary Actions of: SRD 2024
(`src/data/srd52-monsters.json`, 329 monsters), SRD 2014 (the corpus `reskin/print-2014.mjs` reads, 327) and the 80
recorded sheets.

**1. The round trip.** Read each row into fields, write the sentence back, compare with the original. Report, for
attacks, saves, Multiattacks and "use an attack" separately, per source:

| | Meaning |
|---|---|
| Exact | the written sentence is the original, character for character |
| Same but for markup or spacing | say exactly what was ignored |
| Differs | every case listed, with both sentences (if more than 40, the first 40 and a count by what differs) |
| Not read | stays freehand; counted by reason |

**2. The numbers.** For every row that was read: the attack bonus, each damage amount, the DC and every count in the
written sentence equal the original's. **This must be zero differences.** A difference is a bug in the reader or the
writer, or something a field cannot hold; fix it or report it.

**3. The check, before and after.** For every monster and sheet, with fields put on every row that reads: damage per
round, attack bonus and save DC by the field read, beside today's sentence read.
- They should be equal except where a Multiattack mixes attacks. List every monster that changes, with both
  figures. Expect about 22 in 2024 and 86 in 2014.
- Hand-check five that change, among them the 2014 Adult Red Dragon (bite and two claws) and the 2024 Balor (two
  different attacks), against the printed block.

**4. What a form cannot say.** From "Differs" and "Not read": the shapes that came up more than a handful of times,
each with its count and one example. This list is what the owner and Fable decide stage 1 on.

The measurement script goes in `scripts/` and its output in `scripts/smoke-evidence/`.

## 9. Tests

Behaviour only; no test reads wording that is not print's own.

1. **Round trip on pinned rows.** A dozen published rows per edition, chosen to cover each form and each field
   (two damage lines, a grapple, a recharge cone, half on a success, a choice line, "replace one attack"): the
   written sentence equals the original.
2. **The corpus law.** On all three sources, no read row's numbers differ after the round trip (section 8.2). Pin
   the measured counts of section 8.1 beside it, with the date.
3. **Fields win.** A row whose fields and text disagree: the check's figure follows the fields.
4. **The Multiattack by lines:** one Bite and two Claws is Bite + 2 × Claw; a choice line is its count times the
   best; a rename of an attack changes the written sentence and not the price.
5. **Ids:** given once, unique, unchanged by a second call, a rename, and both legacy conversions.
6. **A row without fields is untouched:** every figure on every recorded sheet and SRD monster equals today's.
7. A mutation proof for each: the test goes red when its subject is taken out.

## 10. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
  `npm run build`, `npm run test:e2e:mocked`.
- Both forties replay exactly (`SMOKE_TIMEOUT_MS=300000 node scripts/smoke-statblock.mjs --replay <dir>` on
  `gm40-2026-11-25` and `baseline-2026-11-25`): GM 39 of 39, canary 38 of 38. Nothing here changes generation.
- Section 8's four reports, in a handoff report in `scripts/smoke-evidence/`.

## 11. Stop and report instead of pressing on if

1. A read row's numbers differ after the round trip and the cause is not a plain bug.
2. Reading or writing a row seems to need a word list about what a GM meant.
3. Any figure changes on a row without fields, or either forty does not replay exactly.
4. A field shape in section 4 has to change in a way that changes what a later form would show (a new control, a
   control removed). Small additions to hold print's wording are fine; report them.
5. The 2014 wording cannot be written from the same fields as 2024's for some form.

## 12. Not in this order

- Any form, button or modal (stages 1 to 4).
- Giving ids or fields to stored sheets.
- The other edition's printing of a row with fields. **Stage 1 must do this:** `convertEdition` rewrites row text
  with a model call today; a row with fields must be written by the writer instead, or the fields and the sentence
  can drift.
- The spell block and the SRD spell list (stage 4); freehand's declared damage (stage 5); the generator filling
  fields when it builds a row (stage 6).
- Traits, lair and mythic actions, a second Multiattack routine, a condition on a routine.
