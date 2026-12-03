# Report: a compact balance check, the edit strip, no negative numbers, a CR control (Opus, 3 December)

Work order: `plans/HANDOFF-edit-mode-round-two-2026-12-03.md` (Fable, from the owner's read of the edit-mode round;
retired with this report). The owner answered all five questions and said go. **Built on both cards. No stop rule
tripped.** Page only: both forties replay exactly (section 7).

## 1. Headline

- **The strip while editing is one row of labelled cells.** CR and the verdict, then HP, AC, Attack, Save DC and
  Damage, each a small label over its reading, with thin dividers. Details and Save changes sit at the end of the same
  row. "Use in encounter" and Export hide while editing. Only a cell outside the band is tinted. The bar is 48 px tall
  at 1,280 and 1,440 px with the side panel open.
- **The full check is a table with the verdict first.** Overall across the top, then Defense and Offense side by side,
  then an arithmetic error with its fix if there is one, then one row a stat: this sheet, typical, the reading. The
  slider is gone; the usual range is the tooltip on each typical number. It fits the side panel without scrolling at
  1,440 × 900 and at 1,280 × 720, with an arithmetic error, a far-out row and the damage working all showing.
- **No number field takes a negative.** Armor class and hit points hold at 1 as the GM types, on both cards; number
  inputs refuse a minus sign at the keyboard; the live check never judges a value below the floor.
- **CR can be changed while editing, on both cards.** It moves proficiency, XP, proficient saves, skills, every attack
  bonus and every save DC by the change in proficiency, and nothing else. A toast says what moved. Changing back returns
  the sheet exactly.

## 2. What was built

- **Part D, the strip** (`components/SheetBar.vue`, `balance-words.mjs`). Cell labels are the parchment small
  uppercase label (11 px, 0.12em, lapis: the bar is chrome). A cell's reading is the strip's own wording ("4% under",
  "far 87% under", "on typical", "none"). The verdict cell reads the level alone ("Unbalanced"); the full sentence is
  its tooltip, the screen reader's announcement and the panel's Overall. On a phone: the verdict cell, Details and
  Save on the first line, the five cells in a sideways-scrolling lane on the second, held at 94 px.
- **Part A, the table** (`components/BalanceDetails.vue`). A real `<table>` with column headers and a hidden caption.
  Numbers in tabular figures. In the 340 px side panel and on a phone the stat names are the strip's short names (HP,
  AC, Attack, Save DC, Damage) with the full name read to a screen reader, so every row stays on one line. A far-out
  row's "beyond any SRD monster" note is its own full-width line under the row. While editing, the stat names are
  the jump buttons, plain text with an underline on hover and focus.
- **Part B, the floors** (`format-2024/edit-help.mjs`: `FLOOR`, `holdFloor`, `floorLeading`, `blockSignKeys`). The
  2024 card applies them where both the live check and Save read the edit copy (`deriveFromScores`). The 2014 card
  floors the leading number of its armor class and hit point lines as the GM types, in its live check and on Save.
- **Part C, the CR change** (`format-2024/cr-change.mjs`, new). One pure function per edition. Numbers move by the
  change in proficiency, in the forms the readers already parse: `ATTACK_BONUS_RX` (with a sign, so a bonus moved
  below zero can move back), `SAVE_DC_RXS`, and print's Spellcasting header ("spell save DC N", "+N to hit with spell
  attacks", the form `SPELL_DC_RES` in `lint.mjs` already reads). Skills use the closed skill table
  (`SKILL_ABILITY`, now exported from `format-2024/generate.mjs`, which the cards already load).
- **The toast** (`StatblockGenerator.vue`, words in `balance-words.mjs`): the new CR, proficiency from and to, and how
  many attack bonuses, save DCs, skills and saving throws moved; when proficiency does not change, that nothing on the
  sheet moved. One toast at a time, so flipping CR up and down does not stack them.

## 3. Every number field, with its floor

| Card | Field | Kind | Floor |
|---|---|---|---|
| 2024 | Armor class | number input | 1; minus refused |
| 2024 | Hit points | number input | 1; minus refused |
| 2024 | STR … CHA | number inputs | 1 to 30 (`clampScore`); minus refused |
| 2024 | HP formula | text | none: a minus inside the dice is legal |
| 2024 | CR | dropdown (new) | the table's CRs only |
| 2024 | Proficiency bonus | shown, derived from CR | never typed |
| 2014 | Armor class | text line, "17 (splint)" | the leading number at least 1 |
| 2014 | Hit points | text line, "110 (15d8 + 45)" | the leading number at least 1; the dice are the GM's |
| 2014 | STR … CHA | number inputs | 1 to 30; minus refused |
| 2014 | CR | dropdown | the table's CRs only |
| 2014 | Proficiency bonus | shown, derived from CR (was a free text box) | never typed |
| both | Saving throw and skill lines | text | none: a save or skill can be negative ("STR -1") |

## 4. Where this differs from the order, or adds to it

- **The table's readings use the strip's words** ("53% over", "far 85% under") rather than the card lines' "Well over
  (53%)". In the 340 px panel the longer form wrapped to three lines. The strip and the table now read the same; the
  lines beside the fields keep the longer form.
- **The narrow table uses short stat names** (HP, AC, Attack, Save DC, Damage). "Damage per round" took half the
  panel's width and pushed every reading onto two lines. Read mode's wide table keeps the full names.
- **The "SRD monsters do this too" line at the foot of the full check is gone.** It repeated the "Outside is not
  wrong" line in "How we arrived" and the tooltip on the card's field lines.
- **"How the bar's ends were set"** in "How we arrived" now reads "The usual range (the tooltip on each typical
  number)".
- **The CR list was in the wrong order on the 2024 card** (JavaScript lists "1" to "30" before "1/8"); a test caught
  it and the list is sorted by value.
- **Going back to the sheet's own CR restores its own CR, XP and proficiency fields as written.** A hand-edited 2014
  sheet may carry a proficiency that disagrees with its CR; going back keeps it, as the round trip requires.
- **A big CR drop can move a small attack bonus below zero** (it is written "-1" and moves back exactly). The page's
  attack reader reads "+N" only, so such a sheet reads attack bonus "not enough info" until CR goes back up.

## 5. Tests

- **`format-2024/__tests__/cr-change.spec.js`** (new, 10):
  - 4: on the 2024 and 2014 Mage, proficiency and XP match the tables; every attack bonus and save DC moves by the
    change; proficient saves and skills follow; hit points, armor class, damage dice and scores do not move; a +1
    weapon keeps its +1; an escape DC and a DC in prose are left alone; a skill that fits neither stays; with no
    change in proficiency nothing moves.
  - 5: the round trip to four CRs and back over every SRD monster of both editions and the recorded forties; two
    changes in a row and back; every CR has a proficiency and XP; the CR list runs lowest first.
- **`__tests__/BalanceDetails.spec.js`** (new, 7), category 2: in the wide and narrow table, every row's value,
  typical and verdict (as data and as the printed number) match the result, over sheets that reach inside, outside,
  beyond the books and none on the sheet; an unreadable CR renders with no verdicts; the tiles carry the levels; an
  arithmetic error shows above the table.
- **`tests/lifecycle/statblock-edit-feedback.spec.js`** (9 added), categories 1, 3, 6 and 7:
  - the full check fits the side panel at 1,440 × 900 and 1,280 × 720 with an arithmetic error, a far-out row and the
    damage working;
  - 2024: a negative typed or filled never reaches the live check or the saved sheet, and a minus is refused;
  - 2014: the leading numbers hold at 1 and a minus inside the dice stays;
  - on each card, a CR change re-judges the strip and the panel at once, shows one toast, and changing back returns
    every row as it was;
  - the strip is one row at 1,440 and 1,280 px with the panel open (Save inside the strip, the bar under 80 px, six
    cells side by side, the two read-mode buttons absent), and the phone strip holds its height.
- **Mutations, each red in the test that names it:** attack bonuses not moved; skills reclassified on every change
  (no memory); the sheet's own CR fields not restored on return; the CR list unsorted; the table printing typical as
  this sheet's value; a row showing another stat's verdict; the floor removed from the live check; the minus key not
  refused; the 2014 line keeping its negative; the CR change doing nothing; the read-mode buttons kept while editing;
  the full check spaced out past the panel.

## 6. Measured

- **The panel**, with an arithmetic error, a far-out row and the damage working, and "How we arrived" closed:
  overflow 0 px at 1,440 × 900 and 1,280 × 720, on a 2024 sheet (the recorded Young Black Dragon at 20 hit points)
  and a 2014 caster (the recorded Madame Zolga, three spell rounds).
- **The strip**: 48 px tall at 1,280 and 1,440 px; Save changes inside it; no sideways scroll on the four sheets
  measured (Tobias, Iress, the Young Black Dragon, Madame Zolga), including with a far-out cell. Narrower than about
  1,200 px with the panel open, the five cells scroll sideways rather than wrap. Phone: 94 px before and after an
  edit.

## 7. How it was judged

- Unit suite (`src/tools/statblock-generator src/util src/components`): 327 suites, 6,587 passed, 26 skipped, none
  failed.
- `npm run build`: clean.
- `npm run test:e2e:mocked`: 103 passed (94 before, 9 added).
- **Both forties replay exactly:** GM 39 of 39, canary 38 of 38 (the same skips as before).
- **Bundle:** the shared `Statblock2024` chunk is 96.4 kB at `974e2597` and 103.5 kB now (gzip 27.6 to 30.4 kB). The
  new `cr-change.mjs` is the one module added to the chunk; the chassis and its tables were already in a shared chunk.

Screenshots, in `/private/tmp/claude-501/-Users-kenjicrosland-Projects-ai-rpg-companion/81630fb7-abdb-409b-8d7b-eb8330b0e950/scratchpad/shots9/`:
- `final-rich-cr5.png` (rich CR, Tobias at CR 5), `iress-1280.png` (sparse CR, 2014 CR 9), `final-cr0.png` (CR 0).
- `panel-dragon-1280.png` and `panel-zolga-1280.png`: a far-out stat, an arithmetic error and the damage working at
  1,280 × 720; `panel-*-1440.png` the same at 1,440 × 900.
- `tobias-1280-hp20.png`, `tobias-1440-hp20.png`, `tobias-400-hp20.png`: the strip with one cell outside the band.
- `phone-layer.png`, `readmode-zolga.png` (read-mode Details).
- `crchange-cr24.png`, `crchange-cr14.png`: a CR change on each card with its toast.

## 8. Found on the way: how the damage read prices a Multiattack (for the generator order, 7d item 5)

The owner asked whether the damage read understands every way a Multiattack is written. Measured over every
Multiattack in both SRDs and the forties (`sustainedOf`, `reskin/damage-read.mjs`, unchanged):

| Wording | 2024 SRD | 2014 SRD | Forties | How the read does |
|---|---|---|---|---|
| One attack with a count ("makes three Rend attacks") | 114 | 45 | 43 | exact |
| A choice ("using Scimitar or Pistol in any combination") | 40 | 3 | 28 | right: best × count, the creature picks |
| A fixed mix ("one with its bite and two with its claws") | 22 | 86 | 2 | wrong (below) |
| Names no attack row ("makes two melee attacks") | 0 | 7 | 0 | best × count, may overcount |
| A count it cannot read | 1 | 5 | 1 | priced as one attack |

- **A fixed mix is wrong in both directions.** 2014 writes "makes three attacks: one with its bite and two with its
  claws", which the read prices as three Bites: over in 63 of the 86 (median 1.2×; the Adult Black Dragon reads 63
  against 47). 2024 writes "makes one Flame Whip attack and one Lightning Blade attack", where the read takes "one"
  as the whole count: under in 16 of the 22 (median about half; the Balor reads 43 against 78). The generator order's
  item 5 describes only the over side.
- **The counts it cannot read:** "makes as many Bite attacks as it has heads" (the Hydra), "uses Fire Ray twice"
  (the Flameskull), and "seven" (the Marilith; the count words stop at six).
- **Generated sheets mostly avoid the problem:** 71 of the 75 forty sheets with a Multiattack use one attack with a
  count, or a choice. A Multiattack the GM writes by hand is where the read is weakest.
- The probe (scratchpad, `multi-probe.mjs`) prices a fixed mix by each count and the attack named right after it, and
  leaves anything with "or" unsure (4 in 2024, 15 in 2014).
