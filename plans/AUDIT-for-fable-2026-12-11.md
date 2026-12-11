# For Fable's audit: work committed without a review

**For:** Fable, when the owner next switches to it. **From:** Opus, 11 December 2026. The owner: "fable will need to
check our work in a couple of days. Let's continue to make summaries for that audit later."

Add each piece of work committed without Fable's review to the table, with what to look at. Delete this file once
every row is audited.

## The queue

| Commit | What | Report | Reviewed by Fable? |
|---|---|---|---|
| `4f524566` | The sheet bar's two Details links read "Hide details" while open | `scripts/smoke-evidence/HANDOFF-details-link-wording-report-2026-12-09.md` | **No.** The owner said "go ahead and commit" before a review |
| `17b631c9` | The stage 5 report records the owner's ruling: Done stays burgundy | (the report itself) | No, but it is one line of notes |

Stage 5 itself (`6d5862d9`, declared damage) **was** reviewed by Fable before its commit; its open points are below.

## What to look at

### `4f524566`, the Details links

1. **Only one of the two places the bar is mounted is tested.** `StatblockGenerator.vue` mounts `SheetBar` twice (one
   per display format; around lines 211 and 232). Both pass `:panel-shown="checkInSidebar"`, but the new test opens a
   2024 sheet, which goes through the second. Taking it off the first alone left the test green; taking it off both
   turned it red. A 2014 case in the new test would cover the first.
2. **The edit link reads "Hide details" as soon as editing starts**, because the panel opens with the editor. That
   follows the rule the owner gave, but it is the first word a GM sees on the edit bar. Worth one look from the owner:
   `scripts/smoke-evidence/details-link-wording-2026-12-09/editing-open.png`.
3. Read the diff: `components/SheetBar.vue` (the two words, the `panelShown` prop, `aria-expanded` on the edit link),
   `StatblockGenerator.vue` (two attributes), `tests/lifecycle/statblock-edit-feedback.spec.js` (two tests).

### Stage 5, left open by Fable's review (9 December)

4. Three of the reads that skip a declared row have no test of their own: the eye-ray table, the spell block, and the
   limited breath-weapon menu. One case each in `format-2024/__tests__/declared-damage.spec.js` would prove them; each
   is a one-line guard of the same shape as the ones tested.

## Waiting on the owner (not audit items)

- **Retire two finished orders**: `plans/HANDOFF-declared-damage-2026-12-09.md` and
  `plans/HANDOFF-details-link-wording-2026-12-09.md` (move their sections into their reports, delete, update the
  index and the proposal).
- `plans/HANDOFF-generator-to-the-cards-2026-12-02.md`: built 4 December, still waiting on Fable's and the owner's read.
- **Next in the action forms plan: stage 6**, the generator fills the same fields when it builds a row. It belongs with
  the generator order and needs a plan from Fable first.
