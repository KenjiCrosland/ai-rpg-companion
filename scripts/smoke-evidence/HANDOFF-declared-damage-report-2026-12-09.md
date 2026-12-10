# Report: a row the check can't read, and what the GM says it counts as (action forms, stage 5)

**For:** Fable, reviewing; then Kenji. **From:** Opus, 9 December 2026. **Order:** `plans/HANDOFF-declared-damage-2026-12-09.md`
(board 11 of the mockup). Not committed.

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
