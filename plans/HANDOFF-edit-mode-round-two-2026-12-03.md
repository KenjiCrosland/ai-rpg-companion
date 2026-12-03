# Work order: a compact balance check, the edit strip, no negative numbers, a CR control (Fable to Opus, 3 December)

**The owner answered the four decisions on 3 December (section 6). One question is still open there, about two
buttons; do not start until he says go.** Page work only: no generation number
changes, and both forties must replay exactly. Do this before `HANDOFF-generator-to-the-cards-2026-12-02.md`.

From the owner's read of the edit-mode round (3 December, with a screenshot of the side panel at CR 12):

> "there should be no negative values in number fields. The sidebar isn't making use of the space efficiently I
> shouldn't have to scroll to see all the attributes. Also there is a readability piece here where everything looks
> jumbled and messy. Open to other displaymodes that don't require a sliding bar"

and his yes to a CR control in edit mode ("we can't change CR in the edit? that seems odd"). Then, on the strip above
the sheet while editing (a screenshot at CR 12):

> "I don't like the layout here: too much trapped white space. no differentiation between the various indicators."

and on the CR control: "yes, with a toast. sometimes we are lowering or increasing cr to see if the numbers match that
different cr".

Read first: `components/BalanceDetails.vue`, `components/balance-words.mjs`, the edit-mode sections of
`src/components/Statblock2024.vue` and `src/components/Statblock.vue`, `format-2024/edit-help.mjs`,
`scripts/smoke-evidence/HANDOFF-edit-mode-feedback-report-2026-12-03.md`, and `parchment.md` before styling.

## 1. What Fable found in the code (3 December, at `974e2597`)

1. **The side panel is tall because each stat takes four lines.** Label and value, "typical N", the slider, the
   offset: about 105 px a stat, 525 px for five, under about 250 px of headings, legend and source note. The three
   verdict tiles (Defense, Offense, Overall) come last, so the headline is the part that scrolls off.
2. **It reads as jumbled** because one column mixes four kinds of text at the same weight: link-styled stat labels,
   dotted-underline terms, wrapped notes, and the numbers. The answer ("how does this sheet sit?") has no fixed place.
3. **Negative numbers: the first fix covered ability scores only.** On the 2024 card, armor class and hit points are
   number inputs with no floor (`Statblock2024.vue`, lines 38 and 47). Save clamps them to 1 (lines 396 and 397), but
   until then the field shows the negative and the live check judges it. On the 2014 card, armor class, hit points
   and proficiency bonus are free text lines.
4. **CR in edit mode is different on each card, and wrong on both.**
   - 2024: locked, with the note "CR, PB, and initiative are engine-owned; use Regenerate to change them."
   - 2014: CR is already a dropdown and proficiency bonus is a free text box, and nothing follows either. A GM can
     save CR 12 with proficiency +2 and every attack bonus unchanged.
5. **The strip while editing is two rows with a hole in it.** Row one is the verdict, five offsets and Details; row two
   is three buttons pushed right, so the bottom left of the bar is empty. The five offsets are the same grey text in a
   line, with nothing to tell one from the next. "Use in encounter" and "Export" act on the **saved** sheet
   (`props.monster`), so while editing they export something other than what is on screen.
6. **A toast exists:** `useToast` in `StatblockGenerator.vue`.
7. **What already exists to build on:** `pbFor` (`chassis/chassis.mjs`); `src/data/cr-to-xp.json`; `inferAbilities`
   and `relinkText` (`edit-help.mjs`), which move an attack row when its ability score changes; the 2024 card's saves,
   which are already derived from scores, proficiencies and `pb` (`Statblock2024.vue`, line 387); `SAVE_DC_RXS`
   (`lint.mjs`), the two forms a save DC is written in.

## 2. Part A: the full check as a compact table

One component, `BalanceDetails.vue`. The slider goes. Top to bottom (the numbers are the recorded Iress Vane's, 2014
CR 9; the Defense and Offense words are illustrative):

```
 Balance check                          Back to library
 ──────────────────────────────────────────────────────
 OVERALL  On target
 Defense  On target          Offense  Slightly over
 ──────────────────────────────────────────────────────
 (an arithmetic finding, when there is one, with its fix)
 ──────────────────────────────────────────────────────
                    This sheet   Typical
 Hit points            110         135     19% under
 Armor class            17          16     1 over
 Attack bonus           +7          +8     1 under
 Save DC                17          15     2 over
 Damage per round       63          45     40% over
 ──────────────────────────────────────────────────────
 No arithmetic errors.
 Only 8 SRD monsters exist at CR 9, so typical uses a
 formula.  How we arrived at these numbers
```

- **The verdict first.** Overall as the headline, Defense and Offense beside each other under it. The tiles keep
  their levels and tones.
- **One row a stat, four columns:** the stat, this sheet, typical, the reading. Numbers right-aligned in tabular
  figures. Use a real table (`<table>` with column headers) so a screen reader reads "Hit points, this sheet 110,
  typical 135, 19% under".
- **Only the reading is tinted,** and only outside the band (the existing off and far tones). "Beyond any SRD monster"
  stays as the note on a far reading.
- **The usual range replaces the slider's information.** It goes in the tooltip on the typical number ("usually 81 to
  190 at this CR") and stays in "How we arrived". No second line under a row.
- **"Best three rounds"** shows under the damage row only when a spell or limited ability is among them, as now.
- **Arithmetic:** a finding shows above the table with its fix, because it is an error. With none, "No arithmetic
  errors." is one quiet line under the table.
- **The source note and "How we arrived"** go last, one or two lines. Opened, the list may scroll; that is on demand.
- **While editing,** the stat names are still the jump buttons, styled as plain row labels with an underline on hover
  and focus, not as blue links.
- **The legend line** ("typical / this sheet") goes with the slider.
- Remove the track's markup and CSS. Leave `position` in the `balanceCheck` result; nothing else changes there.
- Every test id the component has now stays (`check-${key}` with its `data-verdict`, `badge-*` with `data-level`,
  `check-jump-*`, `check-arithmetic`, `bar-fix-*`, `check-source`, `check-how`, `damage-working`, `check-cr0`).

**The bar it must clear:** in the side panel at 1,440 × 900 and at 1,280 × 720, with "How we arrived" closed, the
whole check shows without scrolling: three verdicts, five rows, one arithmetic finding with its fix, and the damage
working. It shows everywhere the full check shows: the side panel, the phone layer, and under the bar in read mode
(the owner's answer 1).

## 3. Part B: no number field takes a negative

- Every number field in edit mode on both cards holds its floor **as the GM types or on leaving the field**, the way
  ability scores do (`clampScore`): armor class at least 1, hit points at least 1. The live check never judges a value
  below the floor.
- The 2014 card's armor class and hit points are text lines ("17 (splint)", "110 (15d8 + 45)"). The leading number
  holds the same floors; the rest of the line is the GM's. A minus inside a dice formula ("3d8 - 3") is legal and
  stays.
- Proficiency bonus stops being typed at all (Part C).
- List every numeric field you find in the report, with its floor, so none is missed a third time.

## 4. Part C: a CR control in edit mode, both cards

- **The control.** A CR dropdown where the card shows CR while editing (0, 1/8, 1/4, 1/2, 1 to 30). The 2024 card's
  "engine-owned" note goes. On the 2014 card the existing dropdown stays and the proficiency bonus box becomes a
  derived, read-only value.
- **What follows a CR change, and only this:**
  - proficiency bonus (`pbFor`) and XP (`cr-to-xp.json`);
  - saving throws the sheet is proficient in;
  - skills: each bonus is its ability's modifier plus one or two times proficiency (the 18 skills and their
    abilities are a closed table). A skill bonus that fits neither stays as typed;
  - every attack row's attack bonus, by the change in proficiency. Extend `relinkText` or add a sibling; a bonus a
    row carries beyond its ability (a +1 weapon) is kept, as now;
  - every save DC written in the forms `SAVE_DC_RXS` reads, by the change in proficiency. A Spellcasting row's "spell
    save DC" and "+N to hit with spell attacks" move the same way.
- **What does not follow:** hit points, armor class, damage dice, ability scores. Those are the GM's. The live check
  then judges the sheet at the new CR, which is the point: the strip and the panel answer "what would this need at
  CR 9?"
- **Say what moved, in a toast** (the owner's answer; use the page's `useToast`): the new CR, proficiency from and
  to, and how many attack bonuses and save DCs moved. When proficiency does not change (CR 5 to 6), the toast says
  nothing on the sheet moved and the check now compares against the new CR.
- **Why it matters to him:** he changes CR up or down to see whether the sheet's numbers suit a different CR. So the
  change must be cheap to try and to undo, and the strip and the panel must re-judge at once.
- **Round trip.** Changing CR and changing it back returns the edit copy exactly as it was.
- **Saved fields.** 2024: `cr`, `cr_str`, `xp`, `pb`, `saves`, and the rows' text. 2014: `challenge_rating` (it
  carries the XP), `proficiency_bonus`, the saving throw and skill lines, and the rows' text. The cached other edition
  is dropped on save, as for any edit.
- **A row the readers cannot place** (an "escape DC", a DC in prose) is left alone and not counted in the note. Do not
  add forms to find more.

## 5. Part D: the strip while editing

One row, and each indicator its own cell (the numbers are the owner's screenshot):

```
 CR 12      │ HP        │ AC       │ ATTACK   │ SAVE DC     │ DAMAGE     │
 On target  │ 4% under  │ 2 under  │ 2 under  │ on typical  │ 10% under  │  Details      [ Save changes ]
```

- **One row.** The verdict, the five indicators, Details, then the buttons at the right, on the same line. No second
  row and no empty corner at 1,280 px and up with the side panel open.
- **Each indicator is a cell:** a small label on top (HP, AC, Attack, Save DC, Damage), the reading under it, a thin
  divider between cells. The whole cell is the jump button it is today.
- **Only a cell outside the band is tinted** (the existing off and far tones). Inside the band the reading is plain
  text; the label and the dividers are what tell the cells apart.
- **The verdict is its own leading cell:** "CR 12" as the label, the overall word under it, heavier, in its tone.
- **The buttons:** see the open question in section 6. If "Use in encounter" and "Export" hide while editing, the row
  ends in Save changes. If they stay, all three sit at the right of the same row where it fits, and wrap to a second
  row only where it does not.
- **Fixed height,** two lines of text. On a phone: the verdict cell, Details and Save on the first line; the five
  cells in the sideways-scrolling lane on the second, as now.
- Read mode's bar is not part of this.
- Test ids stay (`check-strip`, `strip-verdict` with `data-level`, `strip-${key}` with `data-verdict`,
  `strip-details`, `strip-offsets`).

## 6. The owner's answers (3 December), and one open question

1. **Where the compact table shows:** yes, everywhere the full check shows.
2. **What a CR change moves:** yes as written, **with a toast** saying what moved.
3. **Effective armor class and hit points:** "ok let's leave it." No verdict change and no note; nothing is built.
   The measurement stays on file (`scripts/smoke-evidence/MEASURE-effective-defense-2026-12-03.md`).
4. **The test categories:** yes.

**Open:** while editing, hide "Use in encounter" and "Export"? Fable's recommendation: yes. They act on the saved
sheet, not the one on screen, and without them the strip is one clean row at every laptop width.

## 7. Tests: the categories, for the owner's yes

Return values, data and layout measurements, never the wording of a string.

1. **The check fits.** End to end at 1,440 × 900 and 1,280 × 720, on a sheet with one arithmetic finding and a
   damage working: the side panel does not scroll, and the five rows and three verdicts are inside the window.
2. **The table carries the result.** Each row shows the result's value and typical for its stat; a stat outside the
   band, beyond the books, with none on the sheet, and unreadable each carries its verdict.
3. **No negative holds.** On both cards, a negative typed into armor class or hit points never reaches the live
   check or the saved sheet.
4. **A CR change moves exactly what it should.** On a 2024 sheet and a 2014 sheet: proficiency and XP match the
   tables; each attack bonus and save DC moves by the change in proficiency; proficient saves and skills follow;
   hit points, armor class and damage dice do not move; a +1 weapon keeps its +1.
5. **Round trip.** CR up and back returns the same sheet, over every SRD monster of both editions and the recorded
   forties.
6. **The check follows.** End to end: changing CR while editing changes the strip's verdict and the typical values in
   the panel.
7. **The strip is one row.** End to end at 1,440 and 1,280 px wide with the side panel open: Save changes sits on the
   strip's own line, the bar is one row tall, and the six cells do not overlap. A cell outside the band carries its
   verdict; the phone strip holds its height before and after an edit.
8. Prove each new test by breaking the thing it names.

By hand, with screenshots in the report: the panel on a rich CR, a sparse CR and CR 0; a far-out stat; the phone
layer; the read-mode Details; the strip at 1,280, 1,440 and phone width, with one cell outside the band; a CR change
on each card with its toast.

## 8. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components --maxWorkers=2 --silent`, `npm run build`,
  `npm run test:e2e:mocked`.
- Both forties replay exactly.
- Bundle: the shared `Statblock2024` chunk before and after (96.4 kB at `974e2597`).

## 9. Stop and report instead of pressing on if

1. The check cannot fit at 1,280 × 720 without dropping something section 2 lists.
2. The round trip fails on any SRD monster or forty sheet. Report which rows and why; do not special-case them.
3. Moving a number on a CR change would need reading a row's wording beyond the forms `readAttack` and
   `SAVE_DC_RXS` already parse.
4. The 2014 card needs a rewrite to carry Part C (ship 2024 and report).
5. The strip cannot be one row at 1,280 px with the side panel open. Report the width it needs.

Order of work: D (the strip), A, B, C.

## 10. Not in this order

Changing hit points, armor class or damage to suit a new CR (a "rescale" button); "Judged as" a role; the maker page;
zone 3 for damage per round; judging on effective armor class or hit points, or a note about resistance (the owner:
"let's leave it"); the read-mode bar's layout; anything in the generator order.
