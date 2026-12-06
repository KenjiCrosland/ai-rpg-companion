# Report: the sheet editor, a single-column edit form (Opus, 6 December)

Work order: `plans/HANDOFF-sheet-editor-2026-12-06.md` (retired 6 December once built and read; `git show 0084ea59:plans/HANDOFF-sheet-editor-2026-12-06.md`). Sections 10, 11 and 12 below report the order's sections 10, 11 and 12. **Built on both cards. No stop rule tripped.**
Screenshots: `scripts/smoke-evidence/sheet-editor-2026-12-06/`.

## 1. Headline

- Press Edit and either card is replaced by one component, `components/SheetEditor.vue`: one column of labelled fields
  in print order, at most 760 px wide. Only armor class with hit points, speed with challenge rating, the six scores,
  and a row's name with Re-roll and ✕ share a line. On a phone even the pairs stack.
- Each sheet is edited in its own shape (`format-2024/sheet-edit.mjs` holds the fields per edition). The editor never
  calls `toLegacyModel` or `fromLegacyModel`.
- **All 119 sheets save back identical with no edit** (both forties, their cached other editions, the pinned sheets).
  The old cards did not: the 2024 card rewrote saves and initiative on every save, and the 2014 card rewrote the ability
  line and added empty row lists.
- The grey block of readings under the Actions heading is gone on both editions. The balance check's attack bonus,
  save DC and damage links now go to the Actions heading.
- A Multiattack on the sheet is always its sentence, Edit and ✕. The note "Read from the text…" and the text box for an
  unread one are gone. Edit opens the dialog, which has a switch: **Form** or **Write it by hand**.
- Edit-mode code: the two cards went from 2,400 lines to 1,004; with the editor (436) and its module (278), 1,718 in all.
- Found and fixed on the way: a **stage 1 bug** (section 7.1). "+ Add multiattack" on a sheet with no row ids pointed
  the new routine at the wrong row; on the dragon it read "makes two Multiattack attacks".

## 2. What the GM sees

**The editor** (`editor-2024-1440.png`, `editor-2014-1440.png`, and the two `-phone` shots):

1. Name; then size, type and alignment (2024: three fields; 2014: its one line).
2. Armor class and hit points side by side, each with its balance note under the input (2024 hit points: the number
   and its dice, one phrase). The hit point fix appears under this line when the dice do not match.
3. Speed and challenge rating side by side; the proficiency bonus under the CR.
4. The six ability scores across (three across on a phone), each with its modifier (2024: and its save) following live;
   2024 shows initiative under them.
5. The detail lines (2024: skills, vulnerabilities, resistances, immunities, gear, senses, languages; 2014: skills,
   saving throws and the four damage and condition lines only if the sheet has them, then senses and languages).
6. Each row section in print order: heading, Re-roll all (where the card had it), rows (name, Re-roll, ✕, the text box
   at full width, then the attack link, findings and tags under it), and "+ Add to …".
7. Save changes and Cancel at the foot. The bar above the sheet keeps its own Save.

**The Multiattack dialog** (`dialog-form.png`, `dialog-by-hand.png`): a Form / Write it by hand switch at the top.

- Which side opens: the form when the row has fields or the page reads it; by hand when it cannot (the Hydra's heads).
- Form → by hand: the box shows the sentence the form would write.
- By hand → form: if the page reads the typed sentence, the form is filled from it; otherwise the form is as it was.
- Saving by hand stores the text and removes `fields`; the row keeps its `id`. The by-hand side has its own balance
  line, priced from the sentence as the page reads it.
- Switching loses nothing until Save. Cancel on either side changes nothing.

## 3. The parity table (section 8)

Every thing each card's edit mode did, and where it is now. Nothing has nowhere to go.

| Before | 2024 card | 2014 card | Now |
|---|---|---|---|
| Name | input | input | Name field (`edit-name`) |
| Size, type, alignment | three inputs | one line | three fields / one field |
| Armor class, its floor, its note | number, `edit-ac`, `field-line-ac` | line, `edit-ac`, `field-line-ac` | same control, same ids, note as the field's hint |
| Hit points, dice, floor, note | number + dice, `edit-hp` | line, `edit-hp-line` | same, same ids |
| Hit point fix | `hp-finding`, `fix-hp-dice`, `fix-hp-keep` | same | same ids, under the armor class line |
| Speed | input | input | Speed field |
| Ability scores, clamp 1–30, no sign keys | in the grid, `edit-STR`… | in the table, `edit-STR`… | score grid, same ids; the 2014 grid now shows each modifier too |
| Live save and initiative | shown in the card's grid | — | under each score (save) and the grid (initiative), 2024 |
| Detail lines | 7, all shown | 6 optional + 2 | same lists, same rule |
| CR select and proficiency | `edit-cr`, `edit-pb` | `edit-cr`, `edit-pb` | same ids (`edit-cr` is now the select's wrapper) |
| Findings with no place | `unplaced-findings` | not shown | shown on both editions |
| Readings under Actions | `actions-line*` | `actions-line*` | **removed** (ruling 2); jumps go to `section-Actions` |
| Re-roll all | Traits, Actions, Legendary, when rows exist | all three, "Generate" when empty | same per edition; `reroll-section-<section>` |
| Section re-roll in progress | button shows "…" | a skeleton replaces the rows | the button shows "…" on both; the rows stay visible |
| Row: name, Re-roll, ✕, text | yes, `reroll-<section>-<i>` | yes | yes; new ids `row-name-`, `row-text-`, `row-remove-`, `reroll-` |
| Attack link, its note, its flash | `attack-ability-…`, `attack-note-…` | same | same ids |
| Row findings and the damage-dice fix | `entry-finding-…` | same | same |
| Row tags | `row-tags-…` | same | same |
| Add a row | "+ Add to <section>" | "+ Add Ability/Action/Legendary Action" | "+ Add to <section>" on both |
| Legendary note when empty, Remove all | — | yes | 2014 only, as before (`clear-Legendary Actions`) |
| Multiattack row | read/fields: sentence + Edit; unread: text box + "Build with the form"; read: "Edit the text by hand" link | same | sentence + Edit + ✕ in every state; the dialog's switch replaces the link, the text box and `ma-build` |
| Add multiattack, the ask before removing a used attack, a rename rewriting the sentence | yes | yes | same, once, in the editor |
| Save / Cancel | footer, `save-edit` | footer, `save-edit` | editor foot: `save-edit`, `cancel-edit` |
| Unsaved changes, the edit-key backstop, `live-check`, `cr-change`, `focusStat` | card | card | the editor holds the state; the card keeps the calls the page makes and the backstop |
| Premium gate on re-rolls | alert | alert | same |
| The 1/2-column toggle | stayed while editing | stayed | hidden while editing (3.2; it has no effect on the editor) |

## 4. The block under Actions (section 4)

- `actions-line` and its five lines are gone from both cards with their styles.
- The panel's and the bar's attack bonus, save DC and damage jumps focus the Actions heading (test: the feedback spec).
- The spells caveat: the panel carries it (`spells-not-counted`, asserted in the feedback spec) and the bar's damage cell
  carries `data-spells-not-counted`. Nothing was added back to the sheet.
- **A sheet with no action rows** (the dragon with every Actions row removed): both say so. The bar reads attack "none", save DC
  "none", damage "100% under", and its verdict "Not enough info"; the panel shows "—" and "None" for attack bonus and
  save DC and 0 for damage (`no-action-rows.json`, `no-action-rows.png`). Nothing needed adding.

## 5. Numbers

- Unit: `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`:
  **6,895 passed**, 26 skipped, 338 suites.
- `npm run build`: clean. The editor is its own chunk (33.2 kB, 11.5 kB gzipped); the 2024 card's chunk is 19.0 kB. A
  card that can be edited fetches the editor when it mounts; readonly cards in other tools never load it.
- `npm run test:e2e:mocked`: **146 passed** (138 before: 6 new in `statblock-sheet-editor.spec.js`, 3 new and 1 rewritten
  in the Multiattack spec).
- Replays: GM forty **39 of 39 reproduced exactly** (1 skipped), canary **38 of 38** (2 skipped). No generated sheet
  changed.
- Lines: `Statblock2024.vue` 1,075 → 486; `Statblock.vue` 1,325 → 518; new `SheetEditor.vue` 436 and
  `sheet-edit.mjs` 278. The Multiattack dialog grew 25 → 95 (the by-hand side); `multiattack-edit.mjs` 122 → 160.

## 6. Tests

**New**
- `format-2024/__tests__/sheet-edit.spec.js` (154): test 1 (119 sheets saved back identical), test 2 (each field of each
  edition writes its own value and nothing else; a score moves only its own save; the 2014 ability line), a save keeping
  expertise, initiative keeping proficiency, a CR change plus a score change, a CR change and back, the floors, the hit
  point fix on both editions, the 2014 optional lines.
- `multiattack-edit.spec.js` +4: a new Multiattack on a sheet with no ids points at the picked attacks (the stage 1 bug);
  saving by hand (keeps the id, drops the fields); a sheet with none gets one row at the top; reading a typed sentence
  gives the fields it says, with the form's ids.
- `tests/lifecycle/statblock-sheet-editor.spec.js` (6): test 4 at 1440 and 400 wide on both editions (every line and
  section heading on one left edge, no two lines overlapping, the pairs stacking on a phone); test 5 on both editions (a
  top field, a score and a row, saved and reloaded; nothing else changed).
- Multiattack spec: test 7 (a read routine opens on the form, the Hydra opens by hand; a by-hand save reaches storage
  with no fields and the same id; switching sides and cancelling changes nothing; a typed sentence the page reads fills
  the form).

**Proven by removing the subject** (each went red):

| Test | What was removed | Result |
|---|---|---|
| test 1, the 119 | a section emptied by nobody kept only when it has rows | 16 red |
| test 1 | the 2014 ability line always rewritten | 2 red |
| expertise in a save | the offset beyond the rule | 1 red |
| the stage 1 id bug | ids given before the new row goes in | 1 red |
| reading a typed sentence on a sheet with none | the copy's ids given first | 1 red |
| saving by hand | `delete row.fields` | unit 1 red, end to end 1 red |
| test 4, one column | the editor laid out as a two-column grid | 4 of 4 red (left edges 565 and 928) |
| test 5, nothing else changed | empty sections the sheet never had kept on save | 2 of 2 red |
| test 6, the jump | the damage jump sent to the name field | 1 red |

A first try at the one-column proof (`column-count: 2`) stayed green because multicol does nothing on a flex
container: the mutation was inert, not the test. The grid version above is the proof. A second inert one: making the
2024 saves recompute on every save (the old card's rule) changes nothing on an unedited sheet once each save keeps its
own offset, so that line was dead and is gone.

**Rewritten (section 6, test 8)**
- `Statblock2024.spec.js`: waits for the editor (it loads on demand); `sb24-edit-form` → `sheet-editor`; Cancel by
  `cancel-edit`; **the initiative expectation changed** (section 7.2).
- `unsaved-changes.spec.js`: waits for the editor; `edit-cr` and `attack-ability-*` read through `select` (the test id is
  on `ParSelect`'s wrapper); the ✕ by `row-remove-*`.
- `statblock-edit-feedback.spec.js`: the damage jump focuses `section-Actions` (from the bar and from the panel); the
  caster test asserts the caveat in the panel and the bar and no `actions-line`; the row-notes test reads the damage sum
  in the panel (`damage-working`).
- `statblock-edit-help.spec.js`, `statblock-edit-guard.spec.js`: `select` inside the `attack-ability-*` and `edit-cr`
  wrappers.
- `statblock-multiattack-form.spec.js`: the three-states test is now test 7; rows found by `row-*` ids; Cancel by
  `cancel-edit`.
- Every spec that presses Edit now waits for `sheet-editor` before acting (30 places): the editor loads on demand, and
  six tests had acted before it existed.

## 7. What changed besides the layout

1. **The stage 1 bug.** `applyMultiattack` inserted a new Multiattack row before giving the sheet its row ids, so every
   later row's id moved by one and the form's picks pointed one row off. Fixed by giving ids first.
2. **Saves and initiative keep their proficiency (2024).** A save follows its score and the proficiency bonus and keeps
   any amount beyond the rule; initiative follows Dexterity and keeps its proficiency. The old card set initiative to the
   Dexterity modifier on every save: the Aboleth's printed +3 (Dexterity −1, proficiency +4) became +2. Now +6 after
   Dexterity 15. The unit test that pinned +2 now expects +6.
3. **An unedited sheet saves back identical** (section 1). Derived numbers are worked out only when what they come from
   changed.
4. The 2014 editor shows each score's modifier and the findings with no place (the 2024 card already showed both).
5. Field labels in the editor are English sentence case on every sheet; a translated 2024 sheet's card kept its
   language's labels in edit mode before. Section headings are the section names.
6. A whole-section re-roll shows "…" on its button; the 2014 card's skeleton is gone.

## 8. Not done, by the order

The attack, save and spell list forms; the quick attack; declared damage on a freehand row; anything in view mode,
exports, generation or the check's arithmetic; the generator's form; the mockup. `src/tools/statblock-generator/CLAUDE.md`
now states the new rule.

## 9. For Fable and the owner

- The editor uses the form family (`ParField`, `ParInput`, `ParSelect`, `ParTextarea`) on a cream card, with
  `ParCardButton` for its buttons, as the Multiattack dialog does.
- `ParSelect` puts a test id on its wrapper, not the `<select>`; tests reach the select inside it. Changing `ParSelect`
  would touch every tool, so I did not.
- Suggested commit message:

```
statblock: the sheet editor — edit mode is one single-column form on both cards; by hand inside the Multiattack dialog

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

## 10. Section 10 built: the top of the form matches board 1 (Opus, 6 December)

Screenshots (replacing the earlier ones): `editor-top-2024.png` is the editor's top at 760 wide, to set beside board 1;
`editor-2024-1440.png`, `editor-2014-1440.png` and the two `-phone` shots are the whole page.

**What changed**
- **Header**: the name is the form's title (28 px, weight 600, burgundy, no visible label). Size, type and alignment
  sit on one italic line under it: three inputs on a 2024 sheet (the sheet stores three values), the one line on a
  2014 sheet. A 2 px burgundy rule under both.
- **One line for AC, hit points, speed and CR**, labelled as the board has them. Speed takes what is left; the line
  wraps when it cannot fit and stacks on a phone. Each balance note is still under its own input.
  - Hit point dice stay editable: the 2024 dice box sits beside the number in the hit points field; a 2014 sheet keeps
    its one line.
  - CR options read "5 (PB +3)" on both editions; the values are unchanged. The "Proficiency bonus" line under CR is gone
    (no test used it) and XP is not shown while editing.
- **Scores** in the board's tinted panel (`--par-color-callout-bg-light`, the board's exact tint), with no visible
  heading (the legend stays for screen readers). Initiative at the panel's foot on a 2024 sheet.
- **Detail lines two across**, one across on a phone. 2024: Skills, Senses; Languages, Gear; Vulnerabilities,
  Resistances; Immunities. 2014: Skills, Senses; Languages, Saving throws; then the damage and condition lines the sheet
  has. Resistances and immunities stay separate fields.
- **Sections**: the heading is the system's small burgundy label (sans, 11 px, wide tracking). A thin divider above
  every row, 12 px of padding, Re-roll (quiet) and the icon ✕ at 30 px high, a text box two rows high. The Multiattack
  row has the same padding.
- **"+ Add"**: `ParAddNewButton`, the system's dashed lapis button. It is full width by design; the editor sizes it to
  its words from outside, so "+ Add to Actions" and "+ Add multiattack" sit side by side as on the board. No change to
  the component.

**Widths, measured on the screenshots.** At 760 wide the four vitals fit one line on both editions with nothing clipped:
2024 AC 11 rem (wide enough for its note on one line), hit points 20, CR 12, speed the rest; 2014 AC 13 and hit points 15
(they are text lines), CR 12. A first try with a narrower AC wrapped its note onto two lines, and a wider 2014 AC squeezed
"30 ft., swim 30 ft., climb 30 ft." until it scrolled inside its box; both are fixed. A longer speed than that still
scrolls inside its box, as any input does. No stop rule tripped.

**Numbers**
- Unit 6,895 passed (26 skipped); build clean (the editor chunk 33.7 kB, 11.5 kB gzipped); `npm run test:e2e:mocked`
  146 passed. No replay: nothing here touches generation.
- Test 4 now also checks that AC, hit points, speed and CR share one top at 1440 wide on both editions. **Proven**: with
  the four laid out as a column, both 1440-wide tests went red. Its line count is now "at least 10" (header, the AC line,
  scores, details, and each section with its heading: a 2014 sheet has exactly 10).
- No test reads a label or a note.

Suggested commit message (the whole order, sections 1 to 10):

```
statblock: the sheet editor — edit mode is one single-column form on both cards, laid out as the mockup's board 1; by hand inside the Multiattack dialog

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```

## 11. Section 11 built: the styling pass, board 8 (Opus, 6 December)

**The picture to judge it by: `sheet-editor-2026-12-06/board8-beside-built.png`**, board 8 (rendered from its markup)
beside the built editor at 760 wide, top to the first section. The other screenshots in that folder are retaken.

**What changed**
- Fields: a full 1 px border in the deeper tan, a solid fill, 36 px high, 15 px text; labels sans 11 px weight 600;
  notes sans 12 px upright. Done in the editor's own styles; `ParInput`, `ParSelect`, `ParTextarea` and `ParField` are
  unchanged.
- The card: the stronger tan edge and a soft shadow; 22 px between the form's parts.
- Header: the name 28 px burgundy, 48 px high. **Size, type and alignment are labelled** (2014: one labelled field,
  "Size, type and alignment"). On a 2024 sheet the three suggest as the GM types, from `SIZES` and `TYPES` in
  `reskin/facts.mjs` and a new `ALIGNMENTS` beside them (the 10 distinct alignments on SRD 2024's monsters). Free text
  stays allowed.
- AC, hit points, speed and CR stay on the plain card, one line. AC is 13 rem so its note fits one line.
- The ability scores alone in a tinted panel with a 1 px edge, under a visible "Ability scores" heading. Score labels
  12 px weight 700; scores 44 px high, 20 px, weight 600, on cream; under each, "mod **+8**" and "save **+8**" on two
  centred lines, 13.5 px, the numbers bold (2014: the mod line only). Initiative in the same style.
- **Empty optional lines are hidden**, each behind its own small dashed button ("+ Gear", "+ Vulnerabilities"; on a 2014
  sheet "+ Damage resistances" and the rest). Pressing one shows the field and puts the cursor in it. A line added and
  left empty stores nothing and is not an unsaved change. A 2014 sheet can now add a line it lacked.
- Sections: serif small caps 20 px over a 2 px rule; no divider above the first row, a darker divider between rows; row
  names 16 px weight 600; "Built on" as a note with a 30 px select; the dashed "+ Add" buttons 34 px; the footer's Save
  filled burgundy beside a quiet Cancel, over a divider.

**Token map** (board 8's colours → tokens; also in the component's style comment): card edge → `--par-color-border-strong`;
field edge → `--par-color-border-deep` (exact); field fill `#F7F1E3` → `--par-color-callout-bg-light` (`#F8F2E3`); score
panel → `--par-color-callout-bg` (exact); score boxes → `--par-color-surface-card` (exact); row divider `#d9cfb8` →
`--par-color-border-strong`; panel edge `#e0d3b4` → `--par-color-callout-bg-deep`; burgundy → `--par-color-title`; lapis →
`--par-color-action-primary`; notes → `--par-color-text-secondary`; the bold score notes → `--par-color-text`. The card's
shadow is the board's value written out (the system's `--par-color-card-shadow` is fainter than the board's).

**One departure the order did not list — for Fable and the owner.** Board 8 sets the name and the headings at serif
weight 700. The design system loads Source Serif 4 at 400, 500 and 600 only (`tokens.css`: real weights, no faux
bolds), so 700 rendered as 600 for the name and as a browser-made faux bold for the headings. I set all three to 600.
In `board8-beside-built.png` the name is visibly lighter than the board's. Matching it means loading the 700 file
site-wide (one line in `App.vue` and one in `wordpress/functions.php`), a design-system change this order told me not to
make. Say if you want it.

**Found by the new tests**
- The "Built on" selects had no accessible name: `ParSelect` puts attributes on its wrapper, so the `aria-label` never
  reached the select (the old cards wrapped it in a label). They are wrapped in a label again.

**Numbers**
- Unit 6,894 passed (26 skipped): one fewer than before, because the per-field test now covers only the lines a pinned
  sheet shows when opened. Test 1 (119 sheets saved back identical) holds.
- Build clean (the editor chunk 35.2 kB, 11.9 kB gzipped). `npm run test:e2e:mocked`: **152 passed** (6 new).

**New tests, each proven by removing its subject**
| Test | Removed | Result |
|---|---|---|
| unit: a line added and left empty stores no key, and is no change | the deletion in `finishEdit` | red |
| unit: a line added and filled is stored | (the same field write as test 2) | green both ways, by design |
| e2e: every input, select and text box has a name | (it failed on the unlabelled "Built on" selects before the fix) | red, then green |
| e2e: a hidden line's button shows the field and focuses it | the focus call | 2 of 2 red |
| e2e: nothing on the AC line is cut off or wrapped at 760 | AC back to 8 rem | red |

The AC test first stayed green with the narrow field: it counted a note's boxes, and a block reports one box however
many lines it wraps to. It now compares the note's height with one line. A second instance of an inert check caught by
the mutation run.

## 12. Section 12 built: the last three gaps (Opus, 6 December)

`sheet-editor-2026-12-06/board8-beside-built.png` is retaken: the built editor now matches board 8 in weight and
borders.

1. **Text boxes**: two rows, as asked. `ParTextarea`'s `min-height: 8rem` is set to 0 in the editor's own rule;
   `ParTextarea` is unchanged.
2. **Buttons at rest, as board 8 draws them** (in the editor only; `ParCardButton` is unchanged, and its hover states
   still apply): "Re-roll all" and "Generate" outlined burgundy (`--par-color-title`); a row's "Re-roll" and the
   footer's Cancel on the deeper tan (`--par-color-border-deep`) in secondary text, matching the ✕.
3. **Source Serif 4 at weight 700 is loaded** (the owner: "yes load the bold weight"), roman and italic, in
   `src/App.vue` and `wordpress/functions.php`. The weight lists in `tokens.css`, `App.vue`'s comment and
   `parchment.md` say 700 now. The editor's name and both heading styles are back at 700, as board 8 has them.
   - **Site-wide effect**: every tool page loads one more font file, and the 39 `.vue` files that ask for bold serif
     (the printed 2024 card's name and section titles among them) now get the real bold in place of a browser-made one.
   - **The live site picks this up only when `functions.php` is deployed.** Until then, production keeps the faux bold.

**Numbers**: unit 6,894 passed (26 skipped); build clean; `npm run test:e2e:mocked` 152 passed. No new tests: these
changes are appearance only.

Suggested commit message:

```
statblock: the sheet editor's last styling gaps — two-row text boxes, board 8's button borders; Source Serif 4 loaded at 700

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
```
