# Report: a row the check can't read, and what the GM says it counts as (action forms, stage 5)

**For:** Fable, reviewing; then Kenji. **From:** Opus, 9 December 2026. **Order:** section 9 below
(board 11 of the mockup). Committed `6d5862d9` after Fable's review (section 8); the order retired 11 December.

## 1. What was built

In the sheet editor, a row with damage dice that the balance check leaves out (Traits, Actions, Bonus Actions) keeps
its note, now "Not counted in damage per round: the check can't read this row.", with a link beside it, **"Say what it
counts as"**. The link opens a box under the row's text, as board 11 draws it:

- **Counts as** [number] damage to · **Who it hits** One target | An area · **How often**: the limit from the row's
  name ("Recharge 5-6 from its name"), or Every round | Once a fight when the name has none.
- The help line: "Its text says 21 (6d6)." (every figure the text prints) and how the choice is counted.
- The balance line (damage per round before → after, typical, verdict), **Cancel** and **Done**.

After Done the row reads "You said this counts as **21 damage to an area** (42), on its Recharge 5-6." with **Change**
and **Stop counting it**, and the row's usual note under it.

Stored on the row: `declared: { damage, area, often? }`. The damage read counts it by what the GM said and nothing else:

| The row | Counted as |
|---|---|
| A limit in its name, or "Once a fight" (as a 1/Day) | one of the three best rounds, as often as the limit allows (`novasOf`) |
| Every round, in Actions | a round the monster can take instead (with the unlimited saves' "alone" rounds) |
| Every round, in Traits or Bonus Actions | added to every round; its note "Adds 10 to every round of damage (two targets)."; the working line ", plus 10 a round from Fire Aura" |

Every other read (attack rows, text saves and "and uses", the aura read, rays, "replace one attack with", the limited
menu, the spell block) skips a declared row. The text is never read for how often.

The legendary note: a legendary action priced above nothing that another one beats now says "Not used for damage per
round: Tail Attack adds more." (`weaker-legendary`). `sustainedOf` returns every legendary option it priced
(`legendaryOptions`); nothing else it returns changed.

## 2. Files

| File | What |
|---|---|
| `reskin/damage-read.mjs` | `DECLARE_SECTIONS`, `declaredOf(row, section)`, `declaredRowsOf(m)`; every read skips a declared row; `novasOf` lists a limited one; `sustainedOf` returns `declared` and `legendaryOptions` |
| `format-2024/spell-damage.mjs` | `bestThreeRounds` adds the "added" rows to every round and the "alone" ones as rounds; `damagePartsOf` gains `added` and `weaker-legendary` |
| `format-2024/declare-edit.mjs` (new) | the box's state, the value stored, the limit from the name, the sheet with it in place |
| `format-2024/generate.mjs` | `declared` added to the row keys that cross the 2014 conversion (both ways) |
| `components/balance-words.mjs` | the notes, `canDeclare`, the box's help words, the declared line, the working line's named additions |
| `components/DeclareBox.vue` (new) | the box |
| `components/SheetEditor.vue` | the link, the declared line with Change and Stop counting it, the box as one of the editor's forms |

## 3. Choices the order left open, and two places I differ from the board

- **`often` is stored whenever the box asked** (no limit in the name), as `'round'` or `'once'`; it is left out when the
  name has a limit. Absent still means every round.
- **A declaration counts only when its damage is a whole number of 1 or more, stored as a number** (a string "7" is no
  declaration). Honoured in Traits, Actions and Bonus Actions, never on the Multiattack, as the order says.
- **On a 2014 sheet the check's own section decides**: a trait named "… (Bonus Action)" is in Bonus Actions and gets the
  link; one named "… (Reaction)" is in Reactions and does not.
- **Done is burgundy, not the board's blue**: every other form's Done on the page is the system's primary button, so
  this one is too. (The owner, 9 December: "burgundy makes sense".)
- **Who it hits and How often are radio groups with a label, not a fieldset with a legend**: a legend sat a few pixels
  lower than "Counts as" beside it.
- The 2024 Aboleth's Psychic Drain (a legendary action priced at nothing) keeps its old sentence; legendary rows get no
  link.

## 4. Tests

Unit, `format-2024/__tests__/declared-damage.spec.js`: **21 passed**. The "before" figures
(`fixtures/dpr-before-declared-2026-12-09.json`: 327 SRD 2014, 329 SRD 2024, 80 recorded) were written on the code before
the change.

1. No stored sheet moves, and no stored row carries `declared`.
2. A declared row equals a Save-form row of the same damage and area: "(Recharge 5-6)", "(2/Day)", no limit in Actions,
   no limit in Bonus Actions, and a Recharge in Bonus Actions (2024); the first three on Captain Iress Vane (2014). Each
   for an area (20d6, 70) and one target (12d10, 66), and each case moves the figure.
3. Azer Sentinel: Fire Aura declared 5 to an area: **11 → 21**.
4. Once a fight equals "(1/Day)" in the name, in Actions, Bonus Actions and Traits, and differs from every round.
5. Renamed Recharge → 2/Day → no limit: three figures, each its test 2 case.
6. Counted once: a declared trait whose text then reads as an aura keeps its figure; a declared save the Multiattack is
   then made to use ("and uses Brand") keeps its figure.
7. "The first time … is Bloodied in a fight" in the text, no `often`: prices as every round.
8. 2014: a declared trait on Iress adds its 14 to every round through the page's own path; `declared` crosses
   `fromLegacyModel` and `toLegacyModel`.
9. The legendary note: SRD 2024 `{ weaker-legendary: 18, unpriced: 1 }`, SRD 2014 `{ weaker-legendary: 21 }` (the
   order's section 2 counts); the note names the one counted.
- Also: a non-whole or non-positive number is no declaration; a declaration in Reactions or on the Multiattack is not
  honoured.

End to end, `tests/lifecycle/statblock-declared-damage.spec.js`: **7 passed** (tests 10 to 15; 10 on the Pit Fiend and
on Iress with a trait typed in the editor).

### Mutation proofs (each filter run unmutated first: all PASS with the counts shown in the run)

| Subject removed | Test | Result |
|---|---|---|
| added rows not added to every round | 3 | RED (1 failed) |
| a declared action not a round instead | 2 | RED (2 failed) |
| limited declared rows not priced as limited | 2 | RED (5 failed) |
| "once a fight" not a 1/Day | 4 | RED |
| the aura read does not skip a declared row | 6a | RED |
| the save read does not skip a declared row | 6b | RED |
| the text's "first time … Bloodied" sets how often | 7 | RED (after raising the test's damage to 100: at 21 the extra round never beat the attack rounds, so the first proof stayed green) |
| any number is a declaration | the number test | RED |
| Reactions honoured | the sections test | RED |
| `declared` not in the 2014 row keys | 8 and the 2014 cases of 2 | RED (4 failed) |
| a weaker legendary action left as `unpriced` | 9 | RED |
| every row reads as declared | 1 | RED |
| Done does not store | e2e 10 | RED (2 failed) |
| Stop counting keeps the declaration | e2e 11 | RED |
| Escape is not Cancel | e2e 12 | RED |
| the name's limit not shown | e2e 13 | RED |
| the bar's Save passes a box it cannot store | e2e 14 | RED |
| the box does not stack on a phone | e2e 15 | RED (after adding a check that nothing spills past the box's edge: the first version measured only the box and the page, and stayed green) |

### The cadence

- Jest (`src/tools/statblock-generator src/util src/components src/parchment`): **348 suites, 7,100 passed**, 26 skipped.
- `npm run build`: clean (the usual chunk-size warning only).
- `npm run test:e2e:mocked`: **211 passed** (the 7 new ones among them).
- Replays: GM forty **39 of 39** reproduced exactly (1 skipped, not replayable); canary forty **38 of 38** exactly (2 skipped), the same as before.

## 5. Section 12

Nothing to stop on. No stored figure moved; test 2's equality held in every case; `declared` rides a 2014 sheet as one
added key; the box fit the editor's panel code (one open at a time, Escape, the bar's Save, asking before leaving) with
one change: the row whose box is open is not inert, its own name and text are, and they are not dimmed (board 11 draws
them as they are). No pattern over a row's words decides what it counts as; the help line's figures are shown only.

## 6. Pictures (`scripts/smoke-evidence/declared-damage-2026-12-09/`)

- `1-the-link.png` · `2-the-box.png` · `3-after-done.png`: War Cry (Recharge 5-6) typed into the Pit Fiend's Actions
  (its 42 does not beat the Pit Fiend's attack rounds, so the line reads 43 → 43 and "its three best rounds deal more").
- `4-no-limit-every-round.png`: Fire Aura as a trait, 5 to an area: 43 → 53.
- `5-once-a-fight.png`: Death Burst, once a fight.
- `2014-iress-the-box.png`: a trait typed on Captain Iress Vane.
- `phone-the-box.png`: 400px wide, the questions stacked.

## 7. Small things noticed, not built

- `scripts/measure-declared-damage.mjs` section B now prints 0 for the priced legendary rows: it counts the rows tagged
  `unpriced`, which is what this change fixed.
- About one link row in eight is healing or temporary hit points (the order's section 2); the link shows there too.

## 8. Fable's read (9 December)

Built to the order and to board 11. Read the whole diff; ran my own probes on the built code
(`scratchpad/fable-review7.mjs`, not kept); the cadence figures above are Opus's and I did not re-run them.

- **The figures and notes are right on real sheets.** Azer Sentinel: "Every round: Burning Hammer 11" becomes "… 11,
  plus 10 a round from Fire Aura", 21. Two declared traits on the Pit Fiend are each named in the working line. A
  declared "(1/Day)" row that does not beat the attack rounds says "its three best rounds deal more".
- **The legendary note** reads "Not used for damage per round: Pounce adds more." on the Adult Black Dragon's Cloud of
  Insects; the Aboleth's Psychic Drain keeps the old sentence, as ordered.
- **Three skips have no test of their own**, and I checked two by hand: a declared row whose text is then an attack
  sentence stays at its figure (43 before and after); a declared area row the Multiattack is then made to "replace one
  attack with" stays at 60. The rays, the spell block and the limited menu skips are unproven; each is one guard of the
  same shape. Worth a case each the next time this spec is opened.
- **A recorded `gate` never disagrees with the name** on our sheets (24 rows on 46 recorded 2024 sheets carry one; all
  24 have it in the name), so "from its name" is true wherever the generator set a limit.
- **The page's code did not grow in the wrong place.** Built the commit before and this tree side by side: only
  `SheetEditor` (116.4 → 124.0 kB), `balance-words` (54.8 → 56.6 kB) and `generate` (+0.9 kB) changed.
- **Opus's three choices stand**: `often` stored whenever the box asked; Done in the page's burgundy like every other
  form; labelled radio groups in place of fieldsets. The owner ruled on the button the same day: "burgundy makes sense". Board 11 was redrawn to match.

## 9. The order as written (retired 11 December; it was `plans/HANDOFF-declared-damage-2026-12-09.md`)

**Work order: a row the check can't read, and what the GM says it counts as (action forms, stage 5)**

**For:** Opus, building. **From:** Fable, 9 December 2026. **Owner:** Kenji (board 11: "looks good", 9 December).
**Before this:** `plans/PROPOSAL-action-forms-2026-12-03.md` (stage 5), board 11 of the mockup
(https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36, "11 · A row the check can't read"; read it with the Artifact tool
before building, and build what it shows), and `scripts/smoke-evidence/HANDOFF-unlimited-saves-report-2026-12-07.md`
(how the damage read was last widened, and its method: figures pinned first, only named sheets may move).

### 1. The problem

Damage per round is read off the rows. A row with damage the read cannot fit (a trait that burns everything near it,
a save with unusual wording, a swallow) is left out, and the editor says so in a note and stops. The GM can see the
figure is low and can do nothing about it.

Stage 5 lets the GM say what such a row counts as: how much damage, to one target or an area, and how often. The page
never guesses it from the words.

Riding along: the note on a legendary action that is not the strongest one says "the check does not price a legendary
action like this". That is false; it is priced, and another one adds more (section 7).

### 2. What was measured first

`node --import ./scripts/alias-loader.mjs scripts/measure-declared-damage.mjs` (new, in the repo).

| | Sheets | Rows that get the link | In Traits / Actions / Bonus Actions | Legendary rows with the wrong note |
|---|---|---|---|---|
| SRD 2024 | 329 | 52 on 43 sheets | 15 / 28 / 9 | 18 priced and weaker, 1 priced at nothing (Aboleth: Psychic Drain) |
| SRD 2014 | 327 | 76 on 69 sheets | 36 / 40 / 0 | 21, 0 |
| Recorded sheets | 80 | 49 on 36 sheets | 22 / 22 / 5 | 2, 0 |

- Rows in Reactions with dice the check does not count: **0** in all three. No link there.
- About one link row in eight has dice that are not damage (SRD 2024: 6 of 52; recorded: 8 of 49): healing and
  temporary hit points, such as the Frost Giant's War Cry. The link shows there too and the GM ignores it. Telling
  them apart would take a word rule, so the page does not try.
- Two real rows to build against: Azer Sentinel (2024, CR 2, damage per round 11), trait Fire Aura, "takes 5 (1d10)
  Fire damage", not counted today. Balor (2024, 49), trait Fire Aura, 13 (3d8), not counted today.

### 3. What the board shows (five panels, all in the sheet editor, under the row)

1. **The link.** A row the check does not count keeps a note and gains a link beside it: "Say what it counts as".
2. **The box.** The link opens a box under the row's text box, in place of the note. It holds:
   - **Counts as** `[ 21 ]` "damage to": a number box.
   - **Who it hits**: two buttons side by side, "One target" and "An area". Real radio inputs drawn as buttons, as the
     spell block form's "how often" row is. Never a select.
   - **How often**: when the row's name carries a limit (`gateOf(row)`: "Recharge 5-6", "2/Day"), the limit as plain
     text with "from its name" after it, and no buttons. When it does not, two buttons: "Every round" and "Once a fight".
   - One help line (section 6).
   - The balance line the row forms already show (damage per round before → after, typical, verdict), and **Cancel**
     and **Done** at the right, as on every other form.
3. **After Done.** The note becomes "You said this counts as **21 damage to an area** (42), on its Recharge 5-6." with
   two links, "Change" and "Stop counting it". The row's usual note follows on the next line ("Damage per round uses
   this in 1 of its 3 rounds: 42 (two targets).").
4. **A row with no limit in its name** (a trait): the same box with the two How often buttons, "Every round" chosen.
5. **"Once a fight" chosen**: the help line changes.

Nothing else is drawn, so nothing else is built: no per-day picker, no Recharge picker (a limit goes in the row's
name, as now), no target count.

### 4. What is stored

One property on the row, beside `fields`, `once` and `id`:

```js
row.declared = { damage: 21, area: true, often: 'once' }  // often: 'round' | 'once', kept only when the GM chose it
```

- `damage`: a whole number, 1 or more. `area`: true or false.
- `often` is used only while the row's name carries no limit. Absent means every round.
- It lives on the row object, so renaming the row or typing in its text keeps it. Re-roll replaces the row
  (`rowFromReroll`), so a re-rolled row has none. Removing the row removes it.
- It must survive save and reload in both editions, and reach the balance check on a 2014 sheet (through
  `fromLegacyModel`, as `fields` and `inline` do).
- The generator never writes it (that is stage 6).

### 5. How a declared row is counted

The damage read (`reskin/damage-read.mjs`, with `format-2024/spell-damage.mjs`) counts it. An area is twice the
damage, as everywhere else.

| The row | Counted as | The same as today's |
|---|---|---|
| A limit in its name, any section | a limited ability: one of the three best rounds, as often as the limit allows | a row `novasOf` lists (its gate from the name, `avg` = the damage, `area`) |
| No limit, "Once a fight", any section | the same, once | a once-a-fight trigger, which prices as "1/Day" |
| No limit, "Every round", in Actions | a round the monster can take instead, in each of the three | `unlimited.alone` |
| No limit, "Every round", in Traits or Bonus Actions | added to every round | `unlimited.bonus` |

**A declared row is counted by what the GM said and by nothing else.** Every other read in the damage read (the attack
rows, the text saves, the aura read, the rays, "replace one attack with", "and uses", the legendary read) skips a row
that carries `declared`. Otherwise a later edit to its text, or to the Multiattack, counts it twice.

**The text is not read to fill in "how often".** A declared row whose text says "the first time it is Bloodied" is
every round until the GM presses "Once a fight". Do not point `TEXT_GATE` or any other pattern at a declared row.

Where the link is offered: the row's tag is `not-counted` with reason `unpriced`, and it sits in Traits, Actions or
Bonus Actions. A row with `declared` shows the "You said" line and never the link.

### 6. The words

Build these as written; they are the board's. No test asserts on them.

- The note on a row with the link: "Not counted in damage per round: the check can't read this row." (This replaces
  "the check does not price a trait like this" for rows in the three sections. Other sections keep today's sentence.)
- The link: "Say what it counts as".
- The help line is two parts.
  - First, what the row's text holds: "Its text says 21 (6d6)." with every figure in the text as printed, joined by
    commas. Left out when the text holds none.
  - Then one of:
    - a limit in the name: `An area counts two targets, as the check does everywhere. Change "Recharge 5-6" in the name and this follows.`
    - Every round: "A trait's or a bonus action's damage is added on top of the round; an action's is a round the monster can take instead."
    - Once a fight: "Once a fight counts as one of its three best rounds, as a Recharge does."
- The declared line: "You said this counts as **N damage to one target**, every round." or "**N damage to an area**
  (2N), …". It ends "on its Recharge 5-6." (the limit as the name has it), "every round." or "once a fight."
- A declared row added to every round gets a new part in `damagePartsOf`, `added`, worded like the legendary one:
  "Adds 10 to every round of damage (two targets)." The working line under the damage figure names it by the row:
  ", plus 10 a round from Fire Aura".
- A declared row that is a round instead, or limited, gets the existing `ability` note. One that the three best rounds
  leave out gets the existing "its three best rounds deal more".

### 7. The legendary note

In `damagePartsOf`, a legendary row with dice that is not the one counted is tagged `unpriced`. Make `sustainedOf`
hand back every legendary option it priced (an addition to what it returns, nothing else changes), and tag a row that
priced above nothing with a new reason, `weaker-legendary`, naming the one counted: "Not used for damage per round:
Tail Attack adds more." A row that priced at nothing (one in the SRD: the 2024 Aboleth's Psychic Drain) keeps today's
sentence. No link on legendary rows.

### 8. How the box behaves

- The starting values. The number: the first figure in the row's text (what `avgOf` reads), or what is stored when
  changing. Who it hits: "One target", or what is stored. How often: "Every round", or what is stored.
- Done is disabled until the number is a whole number of 1 or more. Done stores `declared` on the row in the editor's
  state; the bar's Save writes the sheet, as for every other edit.
- "Stop counting it" removes `declared` at once. "Change" opens the box with what is stored.
- One form is open at a time, and this box is one of them: while it is open the rest of the editor waits (as with the
  row panels), Escape is Cancel, the bar's Save applies it when it can and otherwise keeps focus in the box, and
  leaving the sheet with a changed box asks first. After Done or Cancel, focus goes back to the link or to "Change".
- It works with the keyboard alone, and at phone width (400px) the box wraps without the page scrolling sideways.
- Styling: read `parchment.md` first; tokens only; the two-button groups are the control the spell block form already
  has.

Suggested test ids: `declare-<sec>-<i>` (the link), `declare-box`, `declare-damage`, `declare-who-one`,
`declare-who-area`, `declare-often-round`, `declare-often-once`, `declare-gate` (the limit shown from the name),
`declare-done`, `declare-cancel`, `declared-<sec>-<i>` (the line), `declare-change-<sec>-<i>`,
`declare-stop-<sec>-<i>`.

### 9. Where

A suggestion; move it if the code says otherwise.

- `reskin/damage-read.mjs`: one small helper for "this row is declared, and this is its value and limit"; the reads
  skip declared rows; `novasOf` lists a limited one; `unlimitedSavesOf` (or a list beside it) carries "alone" and
  "added" ones.
- `format-2024/spell-damage.mjs`: `bestThreeRounds` adds the "added" rows to every round as it does bonus saves;
  `damagePartsOf` gains `added` and `weaker-legendary`.
- `components/balance-words.mjs`: the notes of section 6 and 7.
- New `format-2024/declare-edit.mjs`, pure, like `save-edit.mjs`: the box's state, whether it can be stored, a preview
  (the sheet with the declaration in place, for the balance line), apply and remove.
- A small component for the box, and the wiring in `SheetEditor.vue`.

### 10. Tests

Write the "before" figures first: damage per round for every SRD 2024 sheet, SRD 2014 sheet and recorded sheet, saved
as a fixture (`dpr-before-declared-2026-12-09.json`), as the last three orders did.

Unit, `format-2024/__tests__/declared-damage.spec.js`:

1. **No stored sheet moves.** After the build every figure equals the fixture. No sheet carries `declared`.
2. **A declared row prices as a form-made save does.** On a pinned sheet, a freehand row with
   `declared {damage, area}` gives the same damage per round as the same sheet with a Save-form row of that damage and
   area in its place, for: a row with "(Recharge 5-6)" in its name; one with "(2/Day)"; one in Actions with no limit;
   one in Bonus Actions with no limit. In both editions, where the edition has the section.
3. **A trait every round is added on top.** Azer Sentinel (2024) with Fire Aura declared 5, an area: 11 becomes 21.
4. **Once a fight** equals the same row with "(1/Day)" in its name and no `often`.
5. **The name leads.** The same declared row renamed from "(Recharge 5-6)" to "(2/Day)" to no limit gives three
   different figures, each equal to its case in test 2.
6. **Counted once.** A declared trait whose text is then changed to wording the aura read counts ("A creature that
   starts its turn within 5 feet…") keeps its figure. A declared action the Multiattack is then made to use keeps its
   figure.
7. **The text does not set how often.** A declared row with "the first time it is Bloodied in a fight" in its text and
   no `often` prices as every round.
8. **2014.** A 2014 sheet (Captain Iress Vane) with a declared row moves as test 2 says, read through the page's own
   path.
9. **The legendary note.** No legendary row that prices above nothing is tagged `unpriced` in either SRD (2024: 18
   become `weaker-legendary` and 1 stays; 2014: 21 and 0). The counts come from running it, and must match section 2.

End to end, `tests/lifecycle/statblock-declared-damage.spec.js`, on a 2024 sheet and on Captain Iress Vane, with a
row the check does not count (seeded in the fixture, or typed):

10. The link opens the box; Done is disabled with the number cleared. Choose "An area", press Done: the declared line
    is there, the link is gone, and the sheet's damage per round is the figure the box's balance line showed. Save,
    reload: the stored row has `declared` with that damage and `area: true`; in edit mode it shows the declared line.
11. "Stop counting it": the link is back and damage per round is what it was. Save, reload: no `declared` on the row.
12. Cancel and Escape store nothing, and focus returns to the link.
13. A row with a limit in its name shows no How often buttons; a row without shows two, and "Once a fight" is stored
    as `often: 'once'`.
14. The bar's Save with the box open: applied and saved when the number is good; with the number cleared nothing is
    stored and focus stays in the box.
15. At 400px wide the box is in view and the page does not scroll sideways.

For each test that proves a behaviour, the mutation proof as before: run its filter unmutated first and print the
counts, then remove the subject and see it go red.

Then the cadence: the Jest run, `npm run build`, `npm run test:e2e:mocked`, and both replays (GM 39 of 39, canary 38
of 38, exact: the generator's sheets carry no `declared`).

### 11. Left out, with the numbers

- **Reactions**: 0 rows with dice the check does not count, in 736 sheets.
- **Legendary rows**: already priced; no link.
- **A row with no dice in its text** ("takes 5 Fire damage") has no note today, so no link. At most 18 rows in SRD
  2024, 17 in 2014, 1 recorded, and most of those are attacks the check already reads.
- **Healing and temporary hit points** get the link too (section 2).
- **The generator** does not fill `declared`. Stage 6.

### 12. Stop and report instead of building on

- Any stored sheet's figure moves, or a replay is not exact.
- Test 2's equality fails for a reason that is not a bug in the new code. That would mean this order misreads how
  rounds are chosen.
- `declared` cannot ride a 2014 sheet through save, reload and the check without changing the stored 2014 shape beyond
  adding the property.
- Making the box one of the editor's forms (one open at a time, Escape, the bar's Save) fights the editor's panel
  code. Say how, and propose.
- Anything that seems to need a pattern over the row's words to decide what it counts as. The number in the help line
  is a printed figure, shown as a hint; nothing else comes from the text.

### 13. Report

`scripts/smoke-evidence/HANDOFF-declared-damage-report-2026-12-09.md`: what was built, the test and replay counts, the
mutation proofs, anything from section 12, and pictures saved beside it: each of the board's five panels as built
(2024), the box on a 2014 sheet, and the box at 400px. Do not commit; the owner asks Fable to review first.
