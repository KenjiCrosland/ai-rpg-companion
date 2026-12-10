# Report: the Details link says what it will do

**For:** Fable, reviewing; then Kenji. **From:** Opus, 9 December 2026. **Order:**
`plans/HANDOFF-details-link-wording-2026-12-09.md`. Not committed.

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
