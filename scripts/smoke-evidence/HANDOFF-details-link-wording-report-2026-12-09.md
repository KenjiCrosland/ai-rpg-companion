# Report: the Details link says what it will do

**For:** Fable, reviewing; then Kenji. **From:** Opus, 9 December 2026. **Order:** at the
foot of this file. Committed `4f524566` before a review; Fable's audit is below, and the order retired 11 December.

## What was built

- **Viewing a sheet** (`check-details-toggle`): reads "Hide details" while the full check is open under the bar,
  "Details" while it is closed. Its `aria-expanded` was already right.
- **Editing on a wide screen** (`strip-details`): reads "Hide details" while the Balance check panel shows beside the
  sheet (it opens with the editor), "Details" once it is closed by this link or by the panel's own "Back to library".
  It now has `aria-expanded`. The page passes the panel's state to the bar as `panelShown` (its `checkInSidebar`).
- **Editing on a phone**: stays "Details", `aria-expanded="false"`; the layer it opens has its own close button.

Files: `components/SheetBar.vue` (the two words, the new prop, `aria-expanded` on the edit link),
`StatblockGenerator.vue` (passes `checkInSidebar` to both mounts of the bar).

## Tests

Two in `tests/lifecycle/statblock-edit-feedback.spec.js`, state only (no word is read):
- the viewing link's `aria-expanded` and the details beside it, through closed, open, closed, open; the edit link's
  `aria-expanded` and the panel, through open (as the editor opens it), closed, open, then closed by "Back to library";
- on a phone, the edit link is `aria-expanded="false"` before the layer and after it closes.

Mutation proof: both filters pass unmutated (2 passed). Not passing the panel's state to either mount of the bar: the
wide-screen test goes red (1 failed, 1 passed: the phone test does not depend on it, as expected). Taking it off only
the first mount stayed green, because the sheet opens through the second; the proof removes it from both.

Jest: 348 suites, 7,100 passed. `npm run build`: clean. `npm run test:e2e:mocked`: **213 passed** (the two new ones
among them). The round-two test that the edit strip stays one row passes with "Hide details" in it. No replay: nothing
the generator reads changed.

## Pictures (`scripts/smoke-evidence/details-link-wording-2026-12-09/`)

`viewing-closed.png`, `viewing-open.png`, `editing-open.png` (the editor opens with the panel showing),
`editing-closed.png`. The blue ring on `viewing-open.png` is keyboard focus after the click.

## Fable's audit (11 December)

Committed as `4f524566` before a review; audited from the diff afterwards. The change is what the order asked: the two
words, the `panelShown` prop from the page's `checkInSidebar`, and `aria-expanded` on the edit link. One gap, carried into
`scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md` (Part 0): the bar is mounted twice and the new test opens a sheet
through only one of them; a 2014 case covers the other.

## The order as written (retired 11 December; it was `plans/HANDOFF-details-link-wording-2026-12-09.md`)

**Work order: the Details link says what it will do**

**For:** Opus, building. **From:** Fable, 9 December 2026. **Owner:** Kenji ("shouldn't the wording of the details link
change whether details are visible or not?", 9 December). Small; no board needed, it is one word on two existing links.

### 1. The problem

The sheet bar (`components/SheetBar.vue`) has two links that both read "Details", and both are toggles:

- **Viewing a sheet** (`check-details-toggle`): opens and closes the full balance check under the bar (`detailsOpen`).
- **Editing a sheet** (`strip-details`): on a wide screen it opens and closes the Balance check panel beside the sheet
  (`onStripDetails` in `StatblockGenerator.vue` flips `panelOpen`). On a phone (768px and under) it opens a layer that
  has its own way back, so there it only ever opens.

Neither changes its word, so with the details showing the link still says "Details".

### 2. The change

- Closed: **Details**. Open: **Hide details**.
- Viewing: follows `detailsOpen`.
- Editing, wide screen: follows whether the panel beside the sheet is showing. `SheetBar` does not know that today;
  pass it down (the page has `checkInSidebar`). Give the link `aria-expanded` to match, as the viewing link has.
- Editing, phone: stays "Details" (the layer covers the link, and closes with its own button).

### 3. Tests

In `tests/lifecycle/statblock-edit-feedback.spec.js`, beside the tests that already press these links. No test reads
the word. Assert state: `aria-expanded` is "false" closed and "true" open on both links, through open, close and open
again; on a phone the edit link's `aria-expanded` stays "false" after the layer is closed. Mutation proof: stop passing
the panel's state down, and the edit-mode test goes red.

Then the Jest run, `npm run build`, `npm run test:e2e:mocked`. No replay: nothing the generator reads changes.

### 4. Report

A few lines in `scripts/smoke-evidence/HANDOFF-details-link-wording-report-2026-12-09.md`, with a picture of each link
open and closed. Do not commit.
