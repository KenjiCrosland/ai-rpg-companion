# Report: the maker's creature templates, Parts 2 and 3 (the catalog and the opened sheet)

**For:** Fable, auditing; then Kenji. **From:** Opus, 13 December 2026. **Order:**
`plans/HANDOFF-maker-creature-templates-order-2026-12-13.md`, sections 4 and 5. Built on Part 1
(`HANDOFF-maker-templates-part-1-report-2026-12-13.md`) and M1 (`HANDOFF-maker-m1-report-2026-12-13.md`). Not committed.

## 1. Part 2: the catalog (`src/tools/statblock-maker/components/TemplateCatalog.vue`)

As board `MakerCatalog.dc.html` draws it: CR 1 to 30 (opens at 5), the search, one chip at a time (All 24, the eight
families, then Artillery and Controller), the note, and 24 cards under family headings with their numbers, composition,
kit, origin and scaling badge. Search is a plain match of the typed words against what a card shows and its authored
tags. **Open in editor** builds the sheet (`sheetFromTemplate`), saves it to the shared library in the folder the GM is
in, selects it by identity and opens it in the editor with the balance check beside it.

## 2. Part 3: the opened sheet

**How it reaches the editor.** The maker page provides `sheetEditorExtras` (Vue `provide`); `SheetEditor.vue` injects it
and shows the maker's pieces only on a sheet whose `origin.kind` is `'template'`. The generator provides nothing, so its
editor is unchanged. The editor gained one small API for those pieces (`extrasApi`: add a row, open the Attack or Save
form with starting values, open the spell form on an existing Spellcasting row), the Save form an optional `initial`,
and the CR field an optional line under it.

Pieces (`src/tools/statblock-maker/components/`):
- **Above the sheet bar** (the workspace's `notes`): "From a creature template · Brute, grappler · CR 5", with the
  scaling badge; outside the editor, "N blanks left to fill. Edit the sheet to fill them."
- **`TemplateEditorTop.vue`**: "About this template" (dismiss sets `origin.note`, kept on save) and the blanks panel:
  the count, one line per kind with "Use for every blank", and the board's sentence about the two damage types.
- **`TemplateRowBlanks.vue`** under each row with a blank: a picker per blank; "Choose spells" on the Spellcasting row.
  **`BlankPicker.vue`**: a select for a closed choice, a box for a thrown object.
- **`PlaceholderTag.vue`** beside a row name still the template's.
- **`SignatureSlot.vue`** after Actions: the figures from `whatFits` on the live sheet (worked out again 0.4 s after an
  edit settles), the three questions, + Write it, + Add attack (dice nearest the template's per-hit damage), + Add save
  (a Recharge 5-6 save with dice nearest the area figure), and ✕. A row added from the slot, or ✕, closes it
  (`origin.slot`, kept on save; Cancel on a form leaves it open). It is never a row: not in `sections`, not exported.
- Under CR: "To rescale it, pick the template again at another CR."
- **The spell form on the template's row.** "Choose spells" opens the existing spell block form on a copy of the sheet
  without that row; Done puts the new row where the old one stood. This is the one place a form opens on a row that
  already exists (the order allows it: a blank being filled). The generator never reaches this path.

## 3. Choices made where the order left room

1. **The blanks count is places, not kinds.** The grappler arrives with 3 (two damage-type places, one second type);
   the board's "2 blanks" showed the sheet after one place was filled. The order's end-to-end line "the panel says 2"
   was written from the board; the test asserts 3, then 1, then the panel gone.
2. **"What fits" means "before the check reads over"** (the board's words), so a sheet below its band has room up to
   the top of it. See the Part 1 report.
3. **"No second type" in the panel's "Use for every blank"** swaps every row that has a one-type version.

## 4. Tests

End to end, both specs mocked, and each asserts **no request reached `/api/ai/`**:
- `tests/lifecycle/maker-templates.spec.js` (3): chips, a job chip and search; changing the CR rebuilds the cards and the
  opened sheet has the card's AC and hit points, saved with its origin, the daily count fields unchanged; still there
  after a reload.
- `tests/lifecycle/maker-template-sheet.spec.js` (7): the grappler's blanks (3, "Use for every blank" Fire gives 1,
  "No second type" leaves "16 (3d8 + 3) Fire damage" with escape DC 14 and the panel goes, damage inside the band
  before and after); a rename follows into the Multiattack and the placeholder tag goes; the slot shows 14 / 77 / 38,
  "+ Add save" opens on Recharge 5-6, Done adds the row and the slot is gone after save and reload; the note stays
  dismissed and no "Signature" text is ever in the saved sections; on a CR 17 dragon, no Re-roll, no Regenerate, no
  edition tabs; the caster's "Choose spells" writes one Spellcasting row in the form's own words; and the same sheet
  opened on the generator still offers Re-roll.

Mutation proofs (each run alone, every file restored after, the specs green again after):

| Subject removed | Test | Result |
|---|---|---|
| the maker's `ai` false (set to true) | nothing that calls a model | RED |
| the slot row dropped from the built sheet | never written into the sheet | RED |
| the slot closed when a row is added | gone, for good | RED |
| "Use for every blank" filling every row (one row only) | the blanks fill from the panel | RED |
| the spell form replacing the row (appends instead) | Choose spells | RED |

Totals after all three parts and M1: jest **7,219 passed** (355 suites), build clean, end to end: section 5.

## 5. End to end, the whole mocked suite

`npm run test:e2e:mocked`: **228 passed** (5.0 minutes): the 218 that were there before, unchanged, and the maker's 10.
