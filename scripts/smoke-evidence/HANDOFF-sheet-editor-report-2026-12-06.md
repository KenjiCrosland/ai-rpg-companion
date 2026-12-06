# Report: the sheet editor, a single-column edit form (Opus, 6 December)

Work order: `plans/HANDOFF-sheet-editor-2026-12-06.md`. **Built on both cards. No stop rule tripped.**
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
