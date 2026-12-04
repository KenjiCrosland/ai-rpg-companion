# Report: a caster's damage reads under, with a caveat; two style fixes in edit mode (Opus, 3 December)

Work order: `plans/HANDOFF-caster-damage-caveat-2026-12-03.md` (Fable, from the owner's "Go with a" and his style
notes; retired with this report). **Built as ordered. No stop rule tripped.** Page only: both forties replay exactly,
and no forty sheet's reading changes (section 5).

## 1. Headline

- **A caster's damage keeps its reading.** A sheet with a Spellcasting row, none of whose spells the damage read
  prices, used to read "not enough info" when its damage fell under typical, and so did Offense and Overall. Now the
  damage reads under like any sheet's, with "Spells not counted as damage, so it may hit harder than this." The
  owner's case: the SRD Deva raised from CR 10 to CR 18 now reads damage 56% under and Offense "Under", where it read
  "not enough info".
- **The notes under armor class and hit points sit under their inputs,** on the input's left edge, in the form hint's
  style. They were an inline run to the right of the field.
- **A row's tags are a plain note,** not filled chips: one line under the row, secondary ink, joined with " · "; only
  "not counted" is underlined, because it has a tooltip.

## 2. What was built

- `judge` (`format-2024/expected-values.mjs`): the rule that removed the verdict is gone. The damage stat carries
  `spellsNotCounted: true` when the sheet is such a caster and its damage reads below the band. Nothing else in the
  scoring changed.
- `balanceCheck` passes the flag through, with `unpricedSpells`: the spells the read could not price, from its own
  list.
- One wording, `SPELLS_NOT_COUNTED` (`balance-words.mjs`), shown:
  - in the full check, a line under the damage row; its tooltip names the spells not counted;
  - on both cards' Actions line while editing;
  - as the tooltip on the strip's damage cell (the reading stays short and tinted).
- "How we arrived" says a spell the table has no damage for counts as nothing, and that the row says so.
- The comment above `damageOf` describes the new rule.
- **The notes under fields:** on the 2024 card the input and its note share a small column; armor class keeps its
  half of the line beside Initiative. On the 2014 card the input and note share one growing column in the property
  row. Labels line up with the input's text, not the middle of the column.
- **The tags:** the same note style on both cards, separators in the markup (hidden from screen readers).

## 3. Data

`src/data/expected-values.json` rebuilt (`scripts/build-expected-values.mjs`). Every change is one of the three
monsters in the order:

| | Before | After |
|---|---|---|
| 2024 SRD Overall on target | 257 | 259 |
| 2024 SRD Overall unknown | 2 | 0 |
| 2024 SRD Offense on target | 221 | 223 |
| 2024 SRD with a stat outside typical | 112 | 113 |
| 2014 SRD Overall slightly under | 22 | 23 |
| 2014 SRD Overall unknown | 2 | 1 |
| 2014 SRD with a stat outside typical | 144 | 145 |

Couatl and Glabrezu (2024) read Offense and Overall on target; Gynosphinx (2014) reads both slightly under. The
calibration pin "all stats inside" moved by one per edition (217 → 216, 183 → 182): a caster reading under now counts
as outside.

## 4. Tests

- **`balance-check.spec.js`** (the first caster test replaced; three added):
  - a caster with no priced spell, reading under, keeps `below` with the flag, and Offense and Overall are judged;
    without the Spellcasting row the same verdict has no flag;
  - no flag on a caster inside or above the band, nor on one whose spells are priced (the 2014 Mage);
  - the flag carries the unpriced spells by name;
  - the three SRD monsters with their Overall levels;
  - the calibration pins and the data file's rebuild test (both unchanged in method).
- **`cr-change.spec.js`** (one added): moved to CR 18, no sheet of either SRD or the forties whose Offense was
  readable at its own CR loses it.
- **`statblock-edit-feedback.spec.js`** (three added):
  - the Deva raised from CR 10 to CR 18 keeps an Offense level; the table row, the strip cell and the Actions line
    carry the flag; back at CR 10 the flag is gone;
  - on each card, the armor class and hit point notes sit under their inputs, on the input's left edge.
- **Mutations, each red in the test that names it:** the old rule back; the verdict kept but never flagged; the flag
  not passed to the page; the table's caveat line removed; the Actions line caveat removed; each card's note set
  beside its field again.

## 5. How it was judged

- Unit suite (`src/tools/statblock-generator src/util src/components src/parchment`): 334 suites, 6,672 passed, 26
  skipped, none failed.
- `npm run build`: clean. The shared `Statblock2024` chunk is 105.3 kB (104.0 kB before).
- `npm run test:e2e:mocked`: 122 passed (119 before, 3 added).
- **Both forties replay exactly:** GM 39 of 39, canary 38 of 38 (the same skips as before).
- **No forty sheet's reading changes:** none of the 80 forty sheets carries the new flag.

Screenshots, in `/private/tmp/claude-501/-Users-kenjicrosland-Projects-ai-rpg-companion/81630fb7-abdb-409b-8d7b-eb8330b0e950/scratchpad/shots10/`:
`a-2024-fields.png` and `b-2014-fields.png` (the notes under fields and the tag lines), `c-deva-18.png` (the caveat in
the panel and on the Actions line, Offense "Under").
