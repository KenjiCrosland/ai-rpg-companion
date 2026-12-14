# Report: the maker's blank sheet start

**For:** Fable, auditing; then Kenji. **From:** Opus, 14 December 2026. **Order:**
`plans/HANDOFF-maker-blank-sheet-order-2026-12-14.md`. Not committed.

## What changed

- `templates/blank-sheet.mjs`: `blankSheet(edition)`, the measured empty sheet (Medium, Unaligned, AC 10, 4 hit points on
  1d8, Speed 30 ft., six 10s, Passive Perception 10, CR 0, no abilities, no type), `origin: { kind: 'blank' }`. The 2014
  sheet is the same through `toLegacyModel`, its type line without the stray space ("Medium, unaligned").
- `components/BlankStart.vue`: the rules switch (the generator's `ParSwitch`, 2024 on by default) and "Start blank".
- `StatblockMaker.vue`: the card is ready ("Coming next" gone); Start blank saves the sheet in the GM's folder, selects
  it and opens the editor. The free-name rule ("Unnamed Monster", then "Unnamed Monster 2") is one function, `freeName`,
  that the template and blank starts both use. No template pieces show (they apply only to a template's sheet).

## Tests and proofs

Unit (`blank-sheet.spec.js`, 7): each edition's shape, no abilities, CR 0; saved untouched comes back identical; no
arithmetic finding and nothing flagged at CR 0; the 2014 type line. End to end (`maker-blank.spec.js`, 4, each with no
AI request and the daily count unmoved): 2024 start (nothing flagged, no template pieces, no Re-roll); 2014 stored in the
2014 shape; two starts in one folder, two names; an attack added through the form and a name, saved, found after a
reload. Mutation proofs, each red: the start not ready (4), the rules choice ignored (1), the numbering removed (2: the
blank test and the template one, since they share the rule).

By eye at 1440 and 390 px: the panel under the cards; the opened sheet, "Not flagged" at CR 0.

## Cadence

As the messy-block report: Jest subset **7,309 passed**; build clean; `npm run test:e2e:mocked` **250 passed**.
