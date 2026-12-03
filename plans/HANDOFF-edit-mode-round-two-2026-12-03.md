# Work order: a compact balance check, no negative numbers, a CR control in edit mode (Fable to Opus, 3 December)

**Do not start until the owner says go; section 6 has four decisions for him.** Page work only: no generation number
changes, and both forties must replay exactly. Do this before `HANDOFF-generator-to-the-cards-2026-12-02.md`.

From the owner's read of the edit-mode round (3 December, with a screenshot of the side panel at CR 12):

> "there should be no negative values in number fields. The sidebar isn't making use of the space efficiently I
> shouldn't have to scroll to see all the attributes. Also there is a readability piece here where everything looks
> jumbled and messy. Open to other displaymodes that don't require a sliding bar"

and his yes to a CR control in edit mode ("we can't change CR in the edit? that seems odd").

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
5. **What already exists to build on:** `pbFor` (`chassis/chassis.mjs`); `src/data/cr-to-xp.json`; `inferAbilities`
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
working. Where it shows is the owner's decision 1.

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
- **Say what moved.** One line by the CR control after a change, in the style of the attack rows' note: proficiency
  from and to, and how many attack bonuses and save DCs moved.
- **Round trip.** Changing CR and changing it back returns the edit copy exactly as it was.
- **Saved fields.** 2024: `cr`, `cr_str`, `xp`, `pb`, `saves`, and the rows' text. 2014: `challenge_rating` (it
  carries the XP), `proficiency_bonus`, the saving throw and skill lines, and the rows' text. The cached other edition
  is dropped on save, as for any edit.
- **A row the readers cannot place** (an "escape DC", a DC in prose) is left alone and not counted in the note. Do not
  add forms to find more.

## 5. Part D: a note for resistance to weapons (only if decision 3 is yes)

`scripts/smoke-evidence/MEASURE-effective-defense-2026-12-03.md`: judging on the DMG's effective hit points would
call ordinary SRD monsters too tough, so the verdict stays on printed numbers. In its place, one note under the hit
points row of the full check when the sheet's own resistance or immunity field names bludgeoning, piercing and
slashing: it lasts longer against weapons than its hit points suggest, and SRD monsters with that resistance carry
about 10 to 20 percent fewer hit points than others at their CR. Matched against the three damage type names in the
sheet's declared field, nothing else. No verdict, score or tone changes.

## 6. The owner's decisions

1. **Where the compact table shows.** Fable's recommendation: everywhere the full check shows (the side panel, the
   phone layer, and under the bar in read mode), so the check reads one way and there is one layout to keep. The
   alternative is the side panel only, keeping the sliders in read mode.
2. **What a CR change moves:** proficiency, XP, proficient saves, skills, attack bonuses and save DCs; never hit
   points, armor class or damage. Fable's recommendation: yes as written.
3. **Effective armor class and hit points:** no verdict change, and the Part D note. Fable's recommendation: yes. The
   measurement is in the file named in section 5.
4. **The test categories** in section 7.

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
7. **Part D, if built:** the note shows exactly on the sheets whose field names all three types, over both SRDs
   (2024: 14 monsters at CR 1 and up; 2014: 57), and no verdict or score differs with it.
8. Prove each new test by breaking the thing it names.

By hand, with screenshots in the report: the panel on a rich CR, a sparse CR and CR 0; a far-out stat; the phone
layer; the read-mode Details; a CR change on each card.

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

Order of work: A, B, C, then D if the owner says yes.

## 10. Not in this order

Changing hit points, armor class or damage to suit a new CR (a "rescale" button); "Judged as" a role; the maker page;
zone 3 for damage per round; anything in the generator order.
