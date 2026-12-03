# Report: a third zone on the balance check, "beyond the books" (Opus, 2 December)

Work order: `plans/HANDOFF-check-three-zones-2026-12-02.md` (Fable), from the owner's read ("75 hp is probably
doable but 22 is broken in the wrong way"). **Built as ordered. No stop rule tripped.** Page only; both forties replay
exactly (section 5).

## 1. Headline

- **The scale has three zones:**
  - typical (inside the band);
  - unusual (outside it, still averaged, with the twice-the-band rule as built);
  - beyond the books, where averaging stops: Overall reads "Unbalanced", naming the stat.
- **The lines, as ruled:**
  - hit points under a third of typical, or over two and a half times;
  - armor class more than 8 points off;
  - attack bonus or save DC more than 4 points off.
  - Not for damage per round, and never below CR 1.
- **Published monsters in zone 3** (stop rule 1: three or fewer per edition): none in 2024; in 2014 the Quasit (hit
  points, 32% of typical) and the Tarrasque (save DC 6 under). These are the two Fable predicted.
- **Generated sheets (both forties) reading unbalanced:** none (stop rule 2).

## 2. The owner's ladder

A 2014 CR 10 sheet: typical 150 hit points, armor class 2 over typical, the rest typical. Pinned as a test.

| Hit points | Defense | Overall |
|---|---|---|
| 75 | on target | on target |
| 55 | slightly under | on target |
| 40 | far under | unbalanced |
| 22 | far under | unbalanced |

## 3. What was built

- **`judge`** (`expected-values.mjs`) is still the one scoring.
  - A stat at CR 1 and up past its line gets the verdict `far-below` or `far-above` (`beyondOf`).
  - A side with one reads `far-under` or `far-over`, naming the stat.
  - Overall reads `unbalanced` and names the stat furthest out in band widths, with its direction.
  - Zones 1 and 2 are unchanged.
- **The data file** stores, per edition, the ruled lines (`beyond.lines`, `ruled: true`), the measured published
  extremes at CR 1 and up beside them, and the names in zone 3 (`published.unbalanced`).
- **The page.** The row reads "Far under (82%)" with the note "beyond any published monster at CR 1 or higher". The
  side's tile reads "Far under", and Overall reads "Unbalanced: hit points far under", as does the line on the bar.
  "How we arrived" has one line on where zone 3 starts and that damage is not judged this way yet. The 2024 card's edit
  hint says "far under typical".
- **Colour.** Destructive red is reserved for delete (`parchment.md`), so one verdict pair was added to `tokens.css`:
  `--par-color-verdict-far-bg #f1ddd6`, `--par-color-verdict-far-text #8a3424`, a muted brick red distinct from the
  amber off-band tint.
- **Overall on target**, against the stored counts:

  | | 2024 | 2014 |
  |---|---|---|
  | Overall on target | 257 of 301, unchanged | 217 of 298 |
  | Unbalanced | 0 | 2: the Quasit and the Tarrasque |

  In 2014 the Quasit and the Tarrasque moved to unbalanced; nothing else moved.
- **The twice-the-band rule still matters in 2024 between the zones.** At 2024 CR 10, 70 hit points is more than twice
  its band below typical but above a third of it, so it reads defense "under" and overall "runs soft". In 2014 the
  hit point band is wide enough that zone 3 comes first. Its test now uses the 2024 case.

## 4. Tests

- `balance-check.spec.js`, new describe (7 tests):
  - the lines by value, just inside and just past, both directions, for all four stats;
  - the limits: damage never; CR 1/2 at 15% not zone 3; CR 0 flags nothing;
  - one zone 3 stat makes Overall unbalanced however good the other side is;
  - zone 3 on both sides names the one furthest out;
  - the owner's ladder;
  - the published names per edition, pinned.
  - The page-versus-stored Overall tally test covers the rest.
- `statblock-edit-help.spec.js`, one end-to-end test: a seeded 2024 sheet edited to 30 hit points at CR 5 (a third of
  typical is 35) saves, and Details shows Overall `data-level="unbalanced"`, Defense `far-under`, and the hit point
  row `data-verdict="far-below"`.
- **Mutations, each red:** zone 3 verdicts removed; the CR 1 floor removed; the hit point line moved to a quarter; "more
  than" changed to "at" for the points lines; the furthest-out sort removed; Overall unbalanced removed; the page's
  verdict marker (end to end).

## 5. How it was judged

- Unit suite (`src/tools/statblock-generator src/util src/components`): 324 suites, 6,560 passed, 26 skipped, none failed.
- `npm run build`: clean.
- `npm run test:e2e:mocked`: 90 passed.
- **Both forties replay exactly:** GM 39 of 39, canary 38 of 38.

Screenshots (session scratchpad, `shots7/`): `pumpkin-22.png` (the recorded Pumpkin King at CR 7 with 22 hit
points: unbalanced) and `pumpkin-75.png` (75 hit points: "well under", runs a little soft).
