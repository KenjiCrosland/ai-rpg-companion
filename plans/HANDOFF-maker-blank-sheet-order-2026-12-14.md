# Order: the maker's blank sheet start

**For:** Opus, building. **From:** Fable, 14 December 2026. The third start on the maker's first screen, marked "Coming
next" today (`StatblockMaker.vue`, the `blank` start, `ready: false`). No AI. **Not committed; commit on Kenji's word.**

## 1. Measured first (nothing built)

An empty sheet built by hand (name, Medium, AC 10, 4 hit points on 1d8, Speed 30 ft., six scores of 10, no abilities),
in the 2024 shape and, through `toLegacyModel`, the 2014 shape:

| | 2024 | 2014 |
|---|---|---|
| Opens in the editor, and saved untouched comes back identical (`openEdit` / `finishEdit`) | yes | yes |
| Arithmetic findings | 0 | 0 |
| Markdown export | writes | writes |
| In the browser: the card, the editor, "+ Add attack" opens its form, Save with nothing changed | all work, no page error, no AI request | the same |
| The balance check **at CR 0** | hit points, armor class and damage all "in"; the bar reads "not flagged at CR 0" | the same |
| The balance check at CR 1 | hit points far below, damage below | the same |

So an empty sheet is a CR 0 creature that reads on target, and the editor already offers every way to add to it.
**One wrinkle:** with no creature type, `toLegacyModel` writes the 2014 line "Medium , unaligned" (a space before the
comma).

The owner's board for this screen (canvas, "Maker: first screen") draws the card with a "Start blank" button and a
choice of 2014 or 2024 rules.

## 2. Build

- **The start.** "Blank sheet" becomes ready. Choosing it shows, under the three cards where the paste box and the
  catalog show, one small panel: the rules choice (2024 or 2014; the system's two-option switch, as the generator's
  form uses; 2024 first) and a "Start blank" button. Nothing else on it.
- **The sheet.** Saved to the library in the folder the GM is in, selected, and opened in the editor, as a template's
  is. Its values are the measured ones: Medium, Unaligned, AC 10, 4 hit points (1d8), Speed 30 ft., six scores of 10,
  Passive Perception 10, **CR 0**, no abilities, and no creature type (the GM's to say). `origin: { kind: 'blank' }`.
  The 2014 sheet is the same sheet in the 2014 shape; its type line has no stray space ("Medium, unaligned").
- **Its name.** "Unnamed Monster"; a second in the same folder takes the next free name ("Unnamed Monster 2"), by the
  rule template sheets follow. Move that rule to one place both starts use. No "placeholder name" tag: it is not a
  template's sheet, and the editor's template pieces do not show on it.
- **A plain module**, no Vue, beside the templates' (`blank-sheet.mjs`): `blankSheet(edition)`. No model call, nothing
  from `reskin/generate.mjs`.
- The first screen's line under the heading already names the blank sheet; the card's "Coming next" goes.

## 3. Tests

Unit: `blankSheet('2024')` and `blankSheet('2014')` each open and save back identical through `openEdit` /
`finishEdit`; the balance check raises no arithmetic finding on either and flags nothing at CR 0; each is in its own
edition's shape (`editionOf`).

End to end (`tests/lifecycle/maker-blank.spec.js`), each asserting no request reaches the AI proxy and the daily
generation count does not move:
- Start blank at 2024: a sheet is saved, selected and open in the editor; the stored sheet has no abilities and CR 0;
  the bar flags nothing;
- the same at 2014, stored in the 2014 shape;
- two blank starts in one folder save two sheets with two names;
- on a blank sheet, add an attack through the form, name the monster, save, reload: the name and the attack are there;
- the editor shows none of the template pieces (no blanks panel, no signature slot, no placeholder tag) and no Re-roll.

Mutation proofs, each red: the start left not ready; the rules choice ignored (2014 asked, 2024 saved); the numbering
removed.

By eye, at 1440 px and 390 px: the panel, the open editor in both editions.

## 4. Cadence

`npx jest src/tools/statblock-generator src/tools/statblock-maker src/tools/statblock-converter src/util src/components src/parchment src/composables src/data --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`. No generation code is touched; no replay. One report in
`scripts/smoke-evidence/`. Update `src/tools/statblock-maker/CLAUDE.md`.

## 5. Not in this order

A creature type picked on the start panel; a CR picked on the start panel (the editor's CR field does it, and the
check follows); an "official monster" start (the board's third card, replaced by creature templates).
