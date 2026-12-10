# Work order: the Details link says what it will do

**For:** Opus, building. **From:** Fable, 9 December 2026. **Owner:** Kenji ("shouldn't the wording of the details link
change whether details are visible or not?", 9 December). Small; no board needed, it is one word on two existing links.

## 1. The problem

The sheet bar (`components/SheetBar.vue`) has two links that both read "Details", and both are toggles:

- **Viewing a sheet** (`check-details-toggle`): opens and closes the full balance check under the bar (`detailsOpen`).
- **Editing a sheet** (`strip-details`): on a wide screen it opens and closes the Balance check panel beside the sheet
  (`onStripDetails` in `StatblockGenerator.vue` flips `panelOpen`). On a phone (768px and under) it opens a layer that
  has its own way back, so there it only ever opens.

Neither changes its word, so with the details showing the link still says "Details".

## 2. The change

- Closed: **Details**. Open: **Hide details**.
- Viewing: follows `detailsOpen`.
- Editing, wide screen: follows whether the panel beside the sheet is showing. `SheetBar` does not know that today;
  pass it down (the page has `checkInSidebar`). Give the link `aria-expanded` to match, as the viewing link has.
- Editing, phone: stays "Details" (the layer covers the link, and closes with its own button).

## 3. Tests

In `tests/lifecycle/statblock-edit-feedback.spec.js`, beside the tests that already press these links. No test reads
the word. Assert state: `aria-expanded` is "false" closed and "true" open on both links, through open, close and open
again; on a phone the edit link's `aria-expanded` stays "false" after the layer is closed. Mutation proof: stop passing
the panel's state down, and the edit-mode test goes red.

Then the Jest run, `npm run build`, `npm run test:e2e:mocked`. No replay: nothing the generator reads changes.

## 4. Report

A few lines in `scripts/smoke-evidence/HANDOFF-details-link-wording-report-2026-12-09.md`, with a picture of each link
open and closed. Do not commit.
