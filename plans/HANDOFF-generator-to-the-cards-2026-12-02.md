# Work order: the generator builds to the cards the balance check cites (Fable to Opus, 2 December)

**Do not start until the owner says go.** This changes the numbers every generated monster is built from, so
both forties are re-recorded. The owner approved the change on 2 December ("good with all 5") and answered
the two open points the same day (section 9).

**Updated 3 December (section 0)** for a week of page work that landed after this order was written. Read section 0
before the rest: it corrects three statements below and adds one step before the re-record.

Read first: `scripts/smoke-evidence/MEASURE-balance-expected-values-2026-12-02.md` (what the check compares
against, and the measurements this order rests on), and the header of
`src/tools/statblock-generator/reskin/card-budgets.mjs`.

## 0. What changed since this order was written (Fable, 3 December)

Four page orders landed on 3 December (edit-mode feedback, round two, the edit guard, the caster caveat and row
notes). None changed a generation number. They change this order in four ways.

1. **Freeze the sheets the tests use, before re-recording.** The end-to-end specs read sheets out of the tape
   directory by file prefix: `23-` (Captain Iress Vane, 2014), `17-` (Young Black Dragon), `28-` (Madame Zolga) in
   `tests/lifecycle/statblock-edit-help.spec.js`, `statblock-edit-feedback.spec.js` and
   `statblock-edit-guard.spec.js`. A re-record puts a different monster behind each prefix, and those tests assert
   on these sheets' CR, hit points and rows. **First step of Part C:** copy the sheets those specs use into
   `tests/fixtures/` as named fixture files and point the specs at them, in a commit of its own with the suite green,
   before any tape changes.
2. **Twelve unit specs loop over the whole tape directory.** Some pin counts that follow from the sheets (the
   generated sample, tie counts, "more than 200 notes"). After the re-record, re-pin a number only where it follows
   from the new sheets, and list each one, as test rule 5 already says. The tests that must stay green **unchanged**
   on the new tapes, because they are laws and not counts: every row's amounts add up to its round
   (`row-places.spec.js`), no row in the figure is "not counted", a CR change and back returns the sheet
   (`cr-change.spec.js`), every note carries its figures (`row-notes.spec.js`).
3. **Three statements below are out of date:**
   - Section 12 says Defense, Offense, Overall and damage per round are "not built". They are built, with three
     zones, the caster caveat and edit-mode feedback.
   - Part E says the save DC band is ±1. It is ±2 by the owner's ruling of 2 December. So a card-built CR 5 monster
     (DC 13 against typical 15) would read "2 under", inside the band, not "well under". **The exception is no longer
     needed for the page to read right.** It is still what print does (proficiency rises at CR 5). See the open
     point in section 9.
   - Section 7c says the page reads "not enough info yet" for a 2014 caster. The page now prices a 2014 slot list
     (`format-2024/spell-damage.mjs`), and a caster with no priced spell reads under with "spells not counted".
4. **Section 10's test command** also needs `src/components src/parchment`.

**The owner on the risks (3 December):** re-recording is accepted; the creature templates' own laws may need
attention ("no problem we need to do this"); armor class 21 at CR 20 is fine; and on 2014's lower damage with a
higher attack bonus, "isn't this better at the table?" (Fable: yes. Against armor class 18 at CR 10, the DMG's 65 a
round at +7 lands about 33 a round and the card's 50 at +9 lands 30: about a tenth less, with fewer wasted turns and
smaller spikes, and +9 is close to print's own +10.)

## 1. Why

The balance check on the page now says what is typical at each CR
(`src/data/expected-values.json`): SRD medians where a CR has 10 or more monsters, Blog of Holding's
business card for the edition below that. The generator builds every monster from `cardBudget`, and
`cardBudget` does not match those cards. So a freshly generated monster can read "well under" before
anyone has edited it.

Measured on the recorded forties, the share of generated sheets inside the band on every stat:

| | Rich CRs | Sparse CRs |
|---|---|---|
| 2024 | 17 of 23 | 20 of 23 |
| 2014 | 16 of 20 | **5 of 14** |

## 2. What is true today (measured 2 December)

**`cardBudget` against the cards:**

| | `cardBudget` today | The card |
|---|---|---|
| 2024 damage per round | 7.5 × CR, rounded up to 5 (CR 21+: 150 + 12.5 per CR above 20) | 6 + 6 × CR at CR 2 and up; legendary monsters and young dragons 25% more |
| 2024 armor class | `floor(15 + CR/4)` at CR 1 and up | 14 + CR/3 |
| 2024 below CR 2 | AC 14 (15 at CR 1), attack +4, DC 11, damage 2 / 4 / 6 / 8 / 10 | the card's own rows (table in Part A) |
| 2014 AC, attack, DC | the DMG table (`challengeRatings.json`) | AC 13 + CR/3, attack 4 + CR/2, DC 11 + CR/2 |
| 2014 damage | the DMG table's band middle | 1 / 3 / 5 / 8 below CR 1; 5 + 5 × CR to CR 7; 5 × CR above |
| 2014 hit points | print's median (`hpAim2014`) | 3 × damage |

- The 7.5 rate is the 2024 post's first formula, which the post itself marks as replaced in v2. It equals
  the v2 legendary rate.
- **The v2 damage matches published monsters where there are enough to say.** `cr-table.json`'s corpus
  medians (`dpr_target`, source "corpus"):

  | CR | Published median | v2 card | Engine today |
  |---|---|---|---|
  | 1 | 12 | 12 | 10 |
  | 2 | 16 | 18 | 15 |
  | 3 | 28 | 24 | 25 |
  | 5 | 34 | 36 | 40 |
  | 8 | 56 | 54 | 60 |

- **The 2014 attack bonus is the big gap.** The DMG table gives +7 at CR 10 and +10 at CR 20; the 2018 card
  gives +9 and +14; print's own CR 9 median is +10. Six of the nine 2014 misses at sparse CRs are attack
  bonus or save DC.
- **After the switch, the cards agree with the check at every rich CR and stat except one:** save DC at
  CR 5 (card 13, published median 15, band ±1), in both editions. See Part E.

**The linter's band rules need no change (the brief's step 5 is dropped).** `hp-band`, `ac-band`,
`attack-band` and `dc-band` compare a sheet with its *own budget* (`chassis` in `lint.mjs`), not with what
is typical. Pointing them at typical values would "correct" a brute's extra hit points away. The reskin
pipeline also calls `lintStatblock` without a chassis (`reskin/generate.mjs`, two calls), so those rules
do not fire there at all.

**Who reads `cardBudget`:** `scale.mjs` (`scaleDonor`), `reskin/generate.mjs` (three places),
`checker.mjs` (the checker's own aim), `withinBudget`, and comments in `donors.mjs` that quote its numbers.

## 3. Part A: the 2024 budget is the v2 card

In `cardBudget` (no `edition`, or 2024):

- **Damage per round:** 6 + 6 × CR at CR 2 and up, at every CR including 21 and above. No rounding: the
  values are whole numbers. The boost for `legendary` or `dragon` stays as it is today, applied to the new
  base: 25% more, or the CR 13 to 17 shape (20% fewer hit points, 45% more damage), rounded up to 5.
- **Armor class:** `Math.round(14 + CR/3)` at CR 2 and up. This undoes the reviewer's rider that kept CR 20
  at AC 20; the owner's ruling of 2 December takes the card, so CR 20 is AC 21.
- **Below CR 2, the card's rows as the owner transcribed them:**

  | CR | AC | HP | Attack | Damage | DC |
  |---|---|---|---|---|---|
  | 0 | 13 | 3 | +2 | 1 | 9 |
  | 1/8 | 13 | 9 | +3 | 3 | 10 |
  | 1/4 | 13 | 15 | +3 | 6 | 10 |
  | 1/2 | 14 | 24 | +4 | 9 | 11 |
  | 1 | 14 | 30 | +4 | 12 | 11 |

- **Hit points, attack bonus and save DC at CR 2 and up do not change.** That includes the engine's own
  +5 hit points per CR above 17, which tracks print.
- **One copy of the card.** `format-2024/expected-values.mjs` already holds these formulas as `cardTypical`.
  `cardBudget` and `cardTypical` must not each keep a private copy: move the 2024 card's rows and formulas
  to one place both import. Damage is not in `cardTypical` today; add it there.
- Rewrite the header comment of `card-budgets.mjs` to the v2 card, with the post's link.

## 4. Part B: the 2014 budget is the 2018 card

In `cardBudget(cr, { edition: '2014' })`:

- **Armor class, attack bonus and save DC** from the 2018 card: `Math.round(13 + CR/3)`,
  `4 + floor(CR/2)`, `11 + floor(CR/2)`.
- **Damage per round** from the 2018 card: 1, 3, 5 and 8 at CR 0, 1/8, 1/4 and 1/2; 5 + 5 × CR from CR 1 to
  7; 5 × CR above. The legendary boost applies as today. **This reverses the owner's ruling of 2 October**
  (the comment above `dmgRow`: the DMG table was chosen because a CR 10 horseman sustained 38 against the
  DMG's 63 to 68). The owner ruled for the card on 2 December ("go with the card"): the card pairs lower
  damage with a higher attack bonus, and keeping the DMG's damage with the card's attack bonus would hit
  harder than either source intends. Replace the comment above `dmgRow` with this ruling.
- **Hit points stay print's median** (`hpAim2014`). It is measured print, it equals the check's typical at
  rich CRs, and the 2018 card's hit points run far below print at high CRs (CR 24: 360 against the Ancient
  Red Dragon's 546).
- The same single-copy rule as Part A.

## 5. Part C: re-record both forties

Every prompt that carries a budget number changes, so the tapes will not replay.

- Before touching the code, save the current blocks and checker output of both forties as the "before".
- Re-record `gm40` and `sweep` whole, and install the tapes under the directory names the specs already
  read (`gm40-2026-11-25`, `baseline-2026-11-25`), as earlier rounds did.
- Then both must replay exactly from the new tapes.
- Launch each recording in its own background call. Do not edit `src/` while one runs.

## 6. Part D: what to measure and report

1. **The budget table, before and after,** for both editions at CR 0, 1/8, 1/4, 1/2, 1, 2, 5, 8, 10, 13,
   15, 17, 20, 24 and 30: hit points, AC, attack, DC, damage, and the legendary damage.
2. **The generated sample** (`GENERATED_SAMPLE` in `balance-check.spec.js`), before and after. Expected:
   2014 sparse rises from 5 of 14 to at least 10 of 14; no other cell falls by more than one sheet.
3. **The checker's failing sheets** on both forties, before and after, by name. Read "before" off the saved
   run (the last report had GM forty 8, canary 0).
4. **2014 sustained damage:** each 2014 sheet's sustained damage per round and its summed damage, before and
   after, beside its CR. The owner's 2 October complaint was a CR 10 horseman sustaining 38; show what the
   same kind of sheet sustains now.
5. **Both forties' blocks files and checker files,** committed for the read. Opus reports mechanism
   numbers; the verdict on whether the sheets are better is Fable's and the owner's.

## 7. Part E: save DC 15 at CR 5, 6 and 7 (the owner, 2 December)

The card's save DC is 11 + CR/2: 13 at CR 5, 14 at CR 6 and 7. Published CR 5 monsters sit at 15 in both
editions (proficiency bonus rises to +3 at CR 5, which the card's straight line misses), and the band is
±1, so a card-built CR 5 monster would read "Well under (2)" on the page.

- **The generator builds save DC 15 at CR 5, 6 and 7, in both editions.** The owner ruled the exception for
  CR 5 and 6. Fable added CR 7 so the DC never falls as CR rises (the card is 15 again at CR 8); say so in
  the report, so the owner can take CR 7 back out.
- Every one of the three reads inside the check's band (on typical or 1 over).
- Keep it as one named exception beside the card's formula, with this reason in its comment. It is not a
  general "follow the check" rule.
- Test: the budget's save DC at CR 4 to 8 is 13, 15, 15, 15, 15 in both editions, and never falls from one
  CR to the next anywhere on the scale.

## 7b. Part F: the sheet records its attack ability (the owner's question, 2 December)

The page's edit mode lets an attack follow its ability score (built 2 December; report:
`scripts/smoke-evidence/HANDOFF-check-badges-and-edit-help-report-2026-12-02.md`, E3). Today no saved sheet says
which ability its attacks use (0 of 80 recorded sheets), though the engine sets a striker stat while it builds. The
page infers it by arithmetic (116 of 119 rows on the recorded sheets) and reads a recorded one first.

- Save it on the finished sheet, in both editions' saved shapes, as declared data: **`ability` on each attack row**
  (`'STR'` to `'CHA'`, or `'none'`), the field the page already reads and writes (`format-2024/edit-help.mjs`).
  On a 2014 sheet it sits on the `actions` / `abilities` / `legendary_actions` row object.
- It is saved from what the engine decided, never worked out afterwards from the text.
- This adds a field to every sheet, which is why it rides with this order's re-record.
- Test: on a generated sheet, each attack row's recorded ability explains its attack bonus and flat damage
  bonus by arithmetic.

## 7c. Also from the page order (2 December)

- **The 2014 spell read.** `reskin/damage-read.mjs` (moved there unchanged from `checker.mjs`) prices a 2024
  "1/Day: Fireball" line but not a 2014 spell list by slot, so the 2014 Mage reads 4 damage a round off its dagger.
  The page now says "not enough info yet" for such a caster. Pricing a 2014 slot list is a change to a read that
  generation shares; if this order touches the 2014 damage budget, consider it here, and replay before and after.
- **`ATTACK_BONUS_RX`** (`lint.mjs`) now accepts up to two asterisks after "Attack:", for an SRD 5.1 typo. Both forties
  replayed exactly after it.

## 7d. PARKED FOR THIS ORDER (the owner, 2 December: "I do want us to not forget what to do in the parked todos for generator")

The page moved ahead of the engine on these; each changes what generation reads, so each waits for this order's
re-record. Do them here, or name in the report why one was left.

1. **One damage read: the best three rounds.** The page reads damage per round as the best three rounds of a fight,
   spells included (`format-2024/spell-damage.mjs`, `bestThreeRounds`). The engine's offense read (`sustainedOf` in
   `reskin/damage-read.mjs`, used by the checker during generation) still prices one limited ability and only a 2024
   "N/Day" spell line. Make `bestThreeRounds` the one read and retire the other, so the checker and the page agree.
   Two differences to expect, both measured on 2 December:
   - **Legendary monsters read higher.** Legendary damage is added to a breath or spell round too; the old read let the
     breath replace it. 2024 adult dragons gain about 15 to 20%.
   - **2014 casters become readable.** The 2014 Mage reads 61 a round (Cone of Cold and two Fireballs) instead of 4.
2. **One spell table.** `src/data/spell-damage.json` (35 spells, per edition, from the SRD API corrected by hand) and
   the engine's `SPELL_DAMAGE_AVG` (20 spells, `reskin/damage-read.mjs`) disagree in two places: Ice Knife (12 against
   12.5) and 2024 Ice Storm (23 against 25). The engine also uses `SPELL_UPCAST` for picks. Merge to one table the
   engine and the page both read; replay to see which picks move.
3. **The sheet records each attack's ability** (Part F, 7b): the field `ability`.
4. **Known limit to look at:** a 2014 save DC at CR 21 and up reads high on published monsters, because their highest
   DC is a legendary action's.
5. **A Multiattack that names two or more different attacks is priced as the best one, times the count** (`sustainedOf`:
   "one Bite and two Claws" reads as three Bites). 65 of 329 SRD monsters in 2024 and 89 of 327 in 2014 (measured
   3 December). Price each named attack at its own damage and count. Until this lands the page tags those rows "in
   the Multiattack: counted at Bite's damage" (the `named` part in `damagePartsOf`, `format-2024/spell-damage.mjs`;
   `scripts/smoke-evidence/HANDOFF-edit-mode-feedback-report-2026-12-03.md`). When it lands, give each named attack
   its own amount on the round's rows and retire the `named` part.
   **Measured 3 December** (`scripts/smoke-evidence/HANDOFF-edit-mode-round-two-report-2026-12-03.md`, section 8): the
   shortcut is wrong in BOTH directions. 2014's "makes three attacks: one with its bite and two with its claws" reads
   as three Bites (over in 63 of 86 fixed mixes, median 1.2×); 2024's "makes one Flame Whip attack and one Lightning
   Blade attack" reads "one" as the whole count (under in 16 of 22, about half; the Balor 43 against 78). Three counts
   are not read at all: "as many … as it has heads", "uses Fire Ray twice", "seven". The owner asked (3 December)
   whether a GM's hand-written Multiattack can be priced, and suggested "a set form". Fable to plan.
6. **The FAQ** (`wordpress/rpg-companion-statblock-generator.php`, about line 358) says damage per round "comes from
   the Dungeon Master's Guide's damage bands". Make it say what this order makes true.

## 8. Tests

Return values and data, never prompt text or copy.

1. **The card, by value:** `cardBudget` at each CR in Part D's list equals the card's rows and formulas,
   written out as numbers in the test (not by calling the shared formula).
2. **One copy:** the check's typical at a sparse CR equals `cardBudget` at that CR for hit points (2024),
   AC, attack and DC. The one allowed difference: 2024 hit points at CR 18 to 20, where the engine adds 5 per
   CR above 17 (at most 5% over the card, inside the band).
3. **What must not move:** 2024 hit points, attack and DC at CR 2 and up equal today's values.
4. **The legendary boost** on the new base, including the CR 13 to 17 shape.
5. **Existing pins.** Specs that pin a budget-derived number (donor laws, scale, checker aims) will go red.
   Update a pin only where the new value follows from the card; list every pin changed and why. A test that
   fails for another reason is a stop.
6. **The generated sample and the calibration pins** in `balance-check.spec.js`, re-measured.
7. Prove each new test by breaking the thing it names.

## 9. The owner's answers (2 December)

1. **Save DC at CR 5:** make the exception ("for five and six"). Built as Part E.
2. **2014 damage:** "go with the card". Built in Part B, with no switch.

**Open since 3 December:** keep the save DC 15 exception at CR 5 to 7 (Part E)? Its stated reason is gone: with the
band at ±2 a card-built monster reads inside it without the exception. Fable's recommendation: keep it. Print's CR 5
monsters do sit at 15, the owner already ruled it, and it keeps a fresh monster on typical rather than at the band's
edge. If the owner says drop it, Part E and its test come out.

## 10. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
  `npm run build`, `npm run test:e2e:mocked`.
- Both forties replay exactly from the new tapes.
- Section 6's five reports.
- The release gate's three questions, read off the new blocks by Fable and the owner: will it wreck a
  table, does the page tell the truth, did we break anything.

## 11. Stop and report instead of pressing on if

1. A 2024 sheet at CR 2 or above changes its hit points, attack bonus or save DC budget.
2. The checker's failing count rises by more than two on either forty, or any sheet newly fails as too hot.
3. More than a handful of existing tests need a judgment call, as opposed to a pin that follows from the card.
4. A donor's own law (`dprScale`, `hp_scale`, a floor) stops holding under the new budget. Report the donor
   and the law; do not retune it.
5. Anything here seems to need a word list.
6. A test added on 3 December that section 0 calls a law goes red on the new tapes. That is a finding about the new
   sheets or the readers; report the sheet and the row.

## 12. Known limits of the check, not in this order

- **CR 0:** 8 of 28 published 2024 monsters and 16 of 48 in 2014 are inside on every stat. A percent band
  around 3 hit points is 2 to 4.
- **2014 at CR 21 and up:** 1 of 12 published monsters is inside. The 2018 card runs below print there
  (save DC is over on 9 of 12).
- **Across all CRs,** about 6 in 10 published monsters are inside on every stat (2024: 194 of 329).
- **Not built:** Defense, Offense and Overall; damage per round on the page; "Judged as" (Release 2).

## 13. Fix-ups after the stop (Fable, 4 December)

Opus stopped on stop rules 3 and 4 with 27 unit tests red
(`scripts/smoke-evidence/HANDOFF-generator-to-the-cards-STOP-2026-12-03.md`). The stop was right. Fable measured the
two judgment calls; the answers are below. **Each item marked "owner" is Fable's recommendation until the owner says
go.** Nothing here changes Parts A to F; it is what has to be true before Part C (the re-record).

### 13.0 Commit the freeze first, on its own

The pinned sheets, the six spec edits that read them, and the stop report are green without the budget. They go in as
one commit before anything below. The budget code and the FAQ sentence stay out until the unit suite is green.

### 13.1 Measured: the high-CR damage drop stands

The stop report read print as hitting harder than the card at the top. It does not. Median of a published monster's
damage (the page's best-three-rounds read) over the budget, SRD 2024 and SRD 2014:

| CR | 2024 print ÷ new card | 2024 print ÷ old budget | 2014 print ÷ new card |
|---|---|---|---|
| 1–4 | 0.89 | 0.96 | 0.96 |
| 5–8 | 0.92 | 0.84 | 1.00 |
| 9–12 | 0.93 | 0.80 | 1.00 |
| 13–16 | 1.10 | 0.93 | 0.96 |
| 17–20 | 1.03 | 0.86 | 0.97 |
| 21–30 | 1.06 | 0.82 | 0.88 |

The old 2024 budget ran 15 to 20% over print from CR 5 up. The card sits on print. No change to Parts A or B.

### 13.2 Measured: why the spellcaster tests fail

The engine lets a damage spell sit at will only if its damage is no more than one hit of the monster's attack plus 2
(`reskin/generate.mjs`, `atWillOK`). That rule fits print: of 22 at-will damage spells on SRD 2024 monsters, 21 fit
(the Adult Red Dragon's Scorching Ray, 21 beside an 18 hit, is the one that does not).

The tests fail by one point each:

| CR | Engine's caster, one hit (new card) | Spell | Rule allows up to |
|---|---|---|---|
| 12 | 18 (four attacks) | Scorching Ray, 21 | 20 |
| 21 | 25 (three attacks) | Fireball, 28 | 27 |

Print's own casters hit harder per attack than the card's share (the Lich 31, the Archmage four at 27), which is why
the old budget cleared the rule and the card does not.

**Owner: raise the margin from 2 to 4.** All 22 of print's at-will spells then fit. The spell takes the whole action
in place of the Multiattack, so a spell 4 points over one hit is still well under the round it replaces. Change that
one number. If any of the five tests needs more than the margin, stop and report it.

### 13.3 The routine pins (8 tests)

The seven budget pins and the "half a hit" step (14 to 13) follow from the card. Update them.

### 13.4 Save DC 15 at CR 5 to 7 against the donors (9 tests). Owner

Nine CR 5 donors are authored at DC 13; the budget is now 15 (Part E). **Raise the authored DC on those donors to 15**,
and on any CR 6 or 7 donor the same law catches. First confirm on one donor that the sheet's DC already comes from the
budget, so no generated sheet moves because of this edit. If one does, stop.

### 13.5 Four donors' authored damage (4 tests). Owner

brute-21 (212, card 165), caster-12 (108, card 78), brute-9-juggernaut (77, card 60), lurker-2-trap (13, card 18).
**Retune the authored dice to the new card.** The engine rescales every donor when it builds a sheet, so for each of
the four, scale it at its own CR before and after the edit and show the result is the same. If it is not, stop.

### 13.6 The CR 1/2 overshoot (1 test). This one reaches sheets

The skirmisher scaled to CR 1/2 deals 12 against a budget of 9 (the band tops out at 11.25); Opus's rough probe shows
the same for the caster, lurker and artillery lines.

1. Measure every role at CR 0, 1/8, 1/4, 1/2, 1 and 2, both editions, against the band. Report the table.
2. Find the line in `scaleDonor` that picks the dice step before changing anything, and say what it does at small
   budgets.
3. Fix it there so the chosen step is the nearest to the budget, not the next one up. If the fix needs more than
   that, or moves any CR 2+ sheet, stop and report.

### 13.7 Then carry on

With the unit suite green: `npm run build`, `npm run test:e2e:mocked`, then Part C (re-record both forties) and Part
D (the report), as written. The FAQ sentence ships in the same commit as the budget, never before it. The stop rules
in section 11 still apply.
