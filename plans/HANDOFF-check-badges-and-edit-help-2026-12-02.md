# Work order: the check adds up, and edit mode helps (Fable to Opus, 2 December)

**Do not start until the owner says go.** Page work only: no generation code changes, so both forties must
still replay exactly. It is independent of `HANDOFF-generator-to-the-cards-2026-12-02.md`; either can run
first. Both need the card's damage formula in the one shared copy of the card: whichever runs first adds it.

From the owner's read of the page on 2 December. He was editing a monster to see what the check does: he
raised a CR 1/4 creature to 50 hit points, got an arithmetic error on the hit dice with no way to fix it,
and noticed that changing an ability score does not move an attack's bonus. He also asked where the
mockup's Defense, Offense and Overall badges went.

Read first: `scripts/smoke-evidence/MEASURE-balance-expected-values-2026-12-02.md`,
`format-2024/balance-check.mjs`, `format-2024/expected-values.mjs`, `components/SheetBar.vue`, and
`parchment.md` before styling.

## 1. What is true today (measured 2 December)

- **Damage per round can be read now.** `dmgRead` in `reskin/checker.mjs` reads all 240 published 2024
  non-beasts without an error, and its medians match the card and the corpus table:

  | CR | `dmgRead` median | `cr-table.json` | v2 card |
  |---|---|---|---|
  | 1/4 | 6 | 6 | 6 |
  | 3 | 24 | 28 | 24 |
  | 5 | 33 | 34 | 36 |
  | 8 | 56 | 56 | 54 |
  | 10 | 69 | 71 | 66 |
  | 13 | 93 | 94 | 84 |

  At the rich CRs its spread is −38% / +42% around each CR's median. The comment in `balance-check.mjs`
  that damage cannot be read refers to the linter's reader, not this one.
- **The three badges calibrate well on a trial scoring** (section 3). On the 301 published 2024 monsters
  at CR 1/8 and up, Overall reads on target for 241, a little soft or a little hot for 55, soft for 5 and
  hot for none. Of the 143 with at least one stat outside its band, 92 read on target overall.
- **CR 0 has no "typical".** 28 published 2024 monsters, 23 of them beasts, with hit points from 1 to 13
  (median 3) and attack bonuses from +1 to +5. 2014 is the same.
- **2014 at CR 21 and up:** the 2018 card's hit points (three times damage: 360 at CR 24) run about a
  third below print (the Ancient Red Dragon has 546). With the 2024 card's hit points (515) no published
  monster there is outside on hit points; with the 2018 card 4 of 12 are. Save DC stays over on 9 of 12
  with either card: the reader takes the highest DC on the sheet, and those are legendary actions.
- **A finding's place is lost.** The linter stores an entry-scoped finding's place as `loc`
  (`{ section, entry }`) and its corrected number as `expected`. `balanceCheck` reads `f.location`, which
  never exists, and drops `expected`.
- **The 2024 card's edit mode** holds hit points and the dice formula as two separate fields
  (`edited.hp`, `edited.hp_formula`). Its ability scores recompute MOD and SAVE live. Entry text is a
  free textarea. Its hint box lists arithmetic messages together under the header.

## 2. Part A: damage per round joins the check

- A fifth stat, "Damage per round", read by `dmgRead`.
- **Typical:** the median of `dmgRead` over the CR's non-beast SRD monsters at a rich CR; the edition's
  card at a sparse one (2024: 6 + 6 × CR, the card's rows below CR 2; 2014: 1 / 3 / 5 / 8 below CR 1,
  5 + 5 × CR to CR 7, 5 × CR above). A sheet with Legendary Actions at a sparse CR is judged against 25%
  more (the owner's ruling of 2 December).
- **Width:** measured at the rich CRs like the others, as a ratio.
- Build it into `expected-values.json` through `buildExpectedValues`, so the file still rebuilds exactly.
- **Check before building:** run `dmgRead` over the 2014 corpus through the same path a 2014 page sheet
  takes (`fromLegacyModel`). Report how many it cannot read, and the medians beside the 2018 card.
- **Spellcasters.** Report how published casters read (the Lich's trial offense is −1.06, the Mage's
  −0.02). If a sheet whose damage is mostly spells reads far under, its damage row says "not enough info
  yet" instead of a number. Decide that from the sheet's own structure (a Spellcasting entry and no
  damaging attack row), never from words.

## 3. Part B: Defense, Offense, Overall

**The scoring that was trialled.** Each judged stat gets a score: 0 at typical, −1 at the band's low end,
+1 at its high end, and beyond those outside the band (the same two half-scales as the bar, not clamped).

- **Defense** = the mean of hit points and armor class.
- **Offense** = the mean of damage per round and accuracy, where accuracy is the mean of attack bonus and
  save DC, whichever the sheet has.
- **Overall** = the mean of Defense and Offense.

| Score | Defense and Offense say | Overall says |
|---|---|---|
| up to 0.5 | On target | On target |
| over 0.5 and under 1 | Slightly under / Slightly over | Runs a little soft / Runs a little hot |
| 1 and beyond | Under / Over | Runs soft / Runs hot |

A score of exactly 1 is hot: the owner's brief says a monster at the top of every band reads "runs hot". The
trial below counted exactly 1 as "a little", so the built numbers may differ by a few monsters.

**Trial result, 2024, 301 published monsters:**

| | Under | Slightly under | On target | Slightly over | Over |
|---|---|---|---|---|---|
| Defense | 8 | 48 | 213 | 29 | 3 |
| Offense | 13 | 33 | 183 | 47 | 25 |
| Overall | 5 | 28 | 241 | 27 | 0 |

Build:
- The scores and words come from `balanceCheck` as data (`{ defense, offense, overall }`, each with its
  score and a level from a closed list). The component only words them.
- Three tiles under the rows, as the owner's mockup draws them. Overall is tinted when it is not on target.
- **Re-measure both editions with the built code** and pin the tables. If Overall is on target for fewer
  than 7 in 10 published monsters in either edition, stop and report; do not move the thresholds yourself.
- **The line on the bar** uses Overall: "Balance at CR 5: on target", "runs a little hot", with the
  arithmetic count before it as now.
- A badge whose stats cannot be read says "not enough info yet". Overall needs both.

## 4. Part C: say that outside is not wrong

- When a row is outside its band, one line under the tiles: published monsters do this too, with the
  measured count. For 2024 the trial gives "143 of 301 published monsters have a stat outside typical, and
  92 of those are on target overall." Store the counts per edition in the data file at build time; the
  page prints the stored numbers.
- The same fact goes into "How we arrived at these numbers".
- Copy is reviewed by hand. No test reads it.

## 5. Part D: the two weak corners

- **CR 0.** Show the rows and offsets, flag nothing, show no badges, and say why in one line with the
  measured range ("CR 0 runs from a 1 hit point creature to a 13 hit point one, so nothing is flagged
  here"). The range comes from the data file.
- **2014 at CR 21 and up.** Hit points take the 2024 card's formula (315 + 50 per CR above 20). The source
  line and "How we arrived at these numbers" say so and why: the 2018 formula runs about a third below the
  published monsters there. Everything else stays the 2018 card. Save DC is left as it is; list it under
  known limits in the report.

## 6. Part E: edit mode helps (the 2024 card, plus the bar's fixes on both editions)

**E1. Arithmetic beside the thing it is about.**
- Fix `balanceCheck` to carry each finding's `loc` and `expected`.
- In the 2024 card's edit mode, a finding with a place shows under that entry, live as the user types. A
  hit point finding shows under the hit point line. The hint box under the header keeps only what has no
  place of its own.
- The sheet bar's Details keeps the full list.

**E2. Hit points and their dice.**
- When hit points and the dice disagree, the finding carries two one-click fixes:
  - **"Set dice to 14d6 (49 hit points)"**: the nearest number of the sheet's own die that reaches the
    typed hit points, using the current Constitution modifier. It sets the formula, and it sets hit points
    to that formula's average. The label shows the resulting hit points before the click.
  - **"Set hit points to 91"**: keep the dice, take their average (the mockup's "Set to 120").
- These appear in the card's edit mode beside the hit point line, and on the sheet bar's arithmetic fact
  in both editions. From the bar, a fix saves through the page's existing update path, like any edit.
- The die is the one already in the formula. If the formula cannot be parsed, offer nothing and keep the
  message.
- A fix is offered for `hp-formula` and `damage-dice` only: the two rules whose finding carries an
  `expected` number. Report what a fix for the other six would take; do not build them.

**E3. An attack follows its ability score.**
- In edit mode each attack row shows which ability it is built on, as a small control on the row
  (STR / DEX / CON / INT / WIS / CHA / none).
- **Where the link comes from, in this order:** what the saved sheet already records (the engine sets a
  striker stat during generation: check whether it reaches the saved sheet, and use it if it does); else
  arithmetic: the one ability whose modifier explains both the attack bonus (modifier + proficiency bonus)
  and the flat damage bonus. If two abilities explain it equally, the row is unlinked until the user picks.
  Never guess from the attack's name or words.
- **When a linked ability's score changes,** the row's attack bonus, flat damage bonus and printed average
  update with it, and a short note under the row says what changed ("+6 to +7, 16 to 17"). Nothing is
  saved until Save changes, and Cancel undoes it.
- An unlinked or "none" row is never rewritten.
- Only the numbers move: the attack bonus, the flat bonus inside the damage parentheses, and the average in
  front of them, in print's own attack form. If a row's text does not have that form, leave it and say so
  under the row.
- Save DCs are not linked in this order. Report how often a DC is explained by exactly one ability on the
  recorded sheets, so the owner can decide.

**Not on the 2014 card.** Its edit mode is the older component. Report what E1 to E3 would take there.

## 7. Tests: the categories, for the owner's approval

Return values and data; copy and layout are reviewed by hand; no test reads a string of copy.

1. **Damage data:** the file rebuilds exactly; typical damage at a rich CR equals the recomputed median; at
   a sparse CR it equals the card's value written out as a number; legendary adds 25% at a sparse CR.
2. **Scores:** a sheet on typical everywhere scores 0 and reads on target; a sheet at the top of every band
   scores +1 on both halves and reads "runs hot"; a glass cannon (high
   offense, low defense by the same amount) reads on target overall.
3. **Calibration:** both editions' published monsters through the scoring, the tables pinned.
4. **The corners:** a CR 0 sheet returns no flags and no badges; a 2014 CR 24 sheet's typical hit points are
   the 2024 card's.
5. **Findings carry their place and their number:** an `hp-formula` finding has its expected average; an
   entry-scoped finding has its section and entry.
6. **The hit point fixes, as pure functions:** given hit points, a die and a Constitution modifier, the
   dice fix returns the nearest formula and its average; the other returns the formula's average. After
   either fix the sheet has no `hp-formula` finding.
7. **The attack link, as pure functions:** inference picks the one explaining ability, and none when two
   tie; after a score change a linked row's three numbers match the new modifier and the row has no
   arithmetic finding; an unlinked row is byte-identical.
8. **End to end (Playwright, mocked or seeded):** edit hit points on a seeded 2024 sheet, click the dice
   fix, save, and the stored sheet has matching hit points and dice; raise an ability score and the stored
   attack row carries the new bonus.
9. Prove each new test by breaking the thing it names.

## 8. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components --maxWorkers=2 --silent`, `npm run build`,
  `npm run test:e2e:mocked`.
- **Both forties replay exactly.** This order may not change a sheet.
- The recorded forties' sheets through the new check: the share whose Overall is on target, per edition.
- Screenshots with the report: Details with the five rows and three tiles on an on-target sheet and on a
  hot one; a CR 0 sheet; a 2014 CR 24 sheet; edit mode with a hit point fix offered, and after it; an
  attack row before and after a score change.

## 9. Stop and report instead of pressing on if

1. Any forty sheet stops replaying exactly.
2. `dmgRead` cannot read more than a handful of 2014 sheets, or its 2014 medians sit far from the 2018 card
   at the rich CRs.
3. Overall is on target for fewer than 7 in 10 published monsters in either edition.
4. The attack link would need to read an attack's name or wording to decide its ability.
5. Importing `dmgRead` into the page pulls in something that changes generation or adds noticeably to the
   bundle. Report the size before and after.

## 10. Not in this order

"Judged as" a role; a CR control in edit mode; jump-to-row; fixes for the other six arithmetic rules; save
DCs linked to an ability; the 2014 card's edit mode; the maker page.
