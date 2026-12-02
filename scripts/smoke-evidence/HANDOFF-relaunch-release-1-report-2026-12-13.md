# Report: the generator relaunch, Release 1 (Opus, 13 December)

Work order: `plans/HANDOFF-generator-relaunch-release-1-2026-12-13.md` (Fable), from the owner's maker
brief and the owner's two page mockups. **All four parts are built. No stop rule tripped.** This is page
work: no sheet changed, and both forties replay exactly (section 7). The screenshots are listed in
section 8.

**Superseded in part (2 December).** The pooled bands in sections 2a, 2b, 2d and 11 (`published-bands.*`, the
middle 80% over CR ±1) were replaced the same day by per-CR expected values:
`MEASURE-balance-expected-values-2026-12-02.md` in this folder is the current account of what the check
compares against. Sections 3 to 10 stand.

## 1. Headline

- **The check line.** Every finished sheet now says "Checked against published CR lo–hi monsters: …".
  The comparison is the middle 80% of published monsters of the sheet's own edition.
- **Official monsters clean on all four stats** (hit points, armor class, attack bonus, save DC):
  2024 251 of 329, 2014 239 of 327. The order measured 248 and 238; the difference is the pooling rule
  (section 2b). No official monster has an arithmetic finding.
- **Generated sheets clean on all four stats:** 2024 32 of 44, 2014 24 of 33, across both forties' recorded
  sheets. Two 2014 sheets carry a real arithmetic error (section 2d).
- **The first screen** has the new headline, the "AI writes the monster / A rules engine does the math"
  line, "Add details" closed, the counter under the button, and one price line. At 1408 by 679 the
  Generate button is on the first screen (its box runs from 642 to 680, so its bottom pixel is cut).
- **The sheet bar** holds the check, Use in encounter, an Export menu and Edit, as its own panel above
  the card. The card's footer keeps Move to folder, Create NPC, Regenerate and Delete.
- **Loading messages on both editions.** The 2014 view showed none before; it now shows the same
  steps, plus "Rewording for the 2014 rules…".

## 2. Part A: the check line

### 2a. What was built

- `format-2024/published-bands.mjs` with `scripts/build-published-bands.mjs` writes
  `src/data/published-bands.json`, one entry per CR per edition:
  - p10 to p90 by nearest rank;
  - pooled over CR ±1, widened until the pool holds at least 20 monsters;
  - 2024 from `srd52-monsters.json`, 2014 from the 2014 print set.
  - Each entry keeps its CR range, its pool size and the monsters' names (shown under "See which").
- `format-2024/balance-check.mjs`: `balanceCheck(sheet, { edition })`. It is pure, and gives each of the
  four stats a verdict of in, below, above, unknown or none, plus the arithmetic findings. A 2014 sheet
  is read through `fromLegacyModel` and judged against the 2014 bands.
- **It reuses the linter's readers.** `lint.mjs` now exports `maxAttackBonusOf` and `saveDcsOf`, and its
  own band rules call the same readers, so the check and the linter cannot read a sheet differently.
- `Statblock2024.vue`'s edit-mode hints now come from `balanceCheck`, so the hint under an edited value
  and the line on the bar agree.

### 2b. The bands, per edition

Each edition has its own bands, as the owner asked. At the top of the scale the pools widen because
print is thin there:
- 2024: CR 20 pools CR 16–24, and CR 28 and 30 pool CR 17–30.
- 2014: likewise.

Widening a pool moves the clean share by a few monsters against the order's figures (+3 and +1 above).

### 2c. The arithmetic rules (the list the order asked for)

The check's arithmetic group is these lint rules and no others:
`hp-formula`, `damage-dice`, `pb`, `xp`, `saves`, `initiative`, `spell-dc-ability`,
`save-dc-unsupported`.

Each is pure arithmetic or a stated fact checked against the sheet's own numbers. A test fails if any of
them stops existing in the linter. On both official corpora they find nothing.

### 2d. What it reads on the generated sheets

| | Clean on all four stats | Arithmetic findings |
|---|---|---|
| Official 2024 | 251 of 329 | 0 |
| Official 2014 | 239 of 327 | 0 |
| Generated 2024 (both forties) | 32 of 44 | 0 |
| Generated 2014 (both forties) | 24 of 33 | 2 |

The two are real: Captain Iress Vane ("HP listed 110 but formula 15d8 + 45 averages 112") and Meshrin.

### 2e. Two things found while building

1. **The save-DC reader missed the engine's own form.** "Saving Throw:* DC 17" (an italic marker
   between the words) was not read: 21 DCs on the forties went unread. The fix is in the shared reader,
   so the linter's own DC rule reads them too. Both forties still replay exactly, and the bands file did
   not change: print never uses that form.
2. **A sheet with no attack roll or no save is not "unknown".** For a sheet that has rows but no attack
   roll, or no save, the verdict is `none` and the chip reads "none on this sheet". `unknown` is kept for
   a stat the reader could not read. No recorded forty sheet returns `unknown` for a stat it plainly has
   (stop rule 2 holds).

## 3. Part D: loading messages, both editions

- **The engine now sends the steps it really takes.**
  - "writing" is sent before the naming call, so "Writing abilities…" is no longer skipped.
  - "asks" is sent once, before the sort call or the credit-check call, and only when there is
    something to check.
- **The page shows them.**
  - "Reading your idea…" at the start.
  - "Rewording for the 2014 rules…" before the edition conversion.
  - The 2014 view now shows the stage line above its skeleton.
- Every message is a step the code takes. There is no timed or rotating filler.

**Live, one generation each** ("a heron that guards a drowned archive", premium page, dev server):

| Message | 2024 shows at | 2014 shows at |
|---|---|---|
| Reading your idea… | 1.0 s | 0.5 s |
| Writing abilities… | 5.8 s | 5.8 s |
| Checking it against what you asked for… | 27.6 s | 21.1 s |
| Checking our work… | 28.7 s | 23.3 s |
| Rewording for the 2014 rules… | — | 27.5 s |
| Sheet shown | 31.9 s | 29.9 s |

"Locking the numbers…" (the chassis) is set and replaced within a single 150 ms poll, so no visitor sees
it. "Writing abilities…" carries most of the wait (about 20 s).

Tests (`the-page-is-told-each-step.spec.js`):
- the stages arrive in order: chassis, writing, asks, audit;
- no "asks" is sent when there is nothing to check.

**The question the order asked: could the 2014 skeleton cheaply show the chassis numbers? Not built.**
- The numbers already arrive. The 2024 view shows them through `chassis-preview` and then the draft card.
- The 2014 path builds a 2024 sheet and converts it last, so its draft is a 2024 sheet. The blurred
  preview already turns one into the 2014 shape with `toLegacyModel`.
- So the cost is one read-only mode on `Statblock.vue`, which has none today, fed
  `toLegacyModel(draft)`. Until the conversion runs, the draft's wording would be in 2024 style.
- That is a small afternoon, not a line.

## 4. Part B: the first screen

- New h1, tagline, and the "who does what" line with two icons. The exports line is kept.
- "Add details" (closed by default) holds the description and the spellcaster box. It opens on its own
  when a saved sheet with a description, or a caster, is loaded.
- **The counter**, under the button, comes from a new pure `quotaLine()` in `can-generate-statblock.mjs`.
  Its states are: N of 5 left, zero with its reset time, private window, unreadable, and premium. It
  reads the quota through the existing `readQuota`; nothing about how the quota is stored or spent
  changed (stop rule 4 holds). It refreshes on mount and after each generation.
- **One price callout** for free visitors, shown when nothing is generating.
- A sidebar note for free visitors only: "Saved in this browser only. Patrons can back up to a file."
  It is true as written: backup is premium-only, and premium syncs, so patrons don't see the note.
- The PHP templates were read: nothing in them contradicts the new page, so they are unchanged.

## 5. Part C: the sheet bar

- `components/SheetBar.vue`, in both editions' branches, between the tab row and the card:
  - the check line with its icon;
  - Details, which opens the four chips (tinted in band / off band / neutral with new parchment
    tokens), the arithmetic note, "Advisory only…", and the source with "See which";
  - Use in encounter;
  - an Export menu: the three copy actions, the Roll20 extension link, and How to import, which opens the
    export panel and scrolls to its help;
  - Edit, hidden while editing.
- **The copy code is shared.** `useStatblockExport.mjs` now drives both the menu and the existing export
  panel, so they cannot copy different text. The menu shows "Copied" in place, stays open, and closes on
  Escape or when focus leaves it.
- **The footers were trimmed.** Edit, Use in encounter and Export left both cards' footers, so each
  action is in one place. The cards expose `startEdit` and `isEditing` for the bar.
- New tokens in `parchment/tokens.css`: the six `--par-color-verdict-*` colours.

## 6. Tests

- `balance-check.spec.js` (12):
  - the bands file rebuilds byte-identical;
  - integrity per CR;
  - verdicts below, in and above;
  - `unknown` and `none`;
  - 2014 against its own bands;
  - both official corpora at the measured counts with zero arithmetic findings;
  - every arithmetic rule exists in the linter;
  - the recorded forties run without an error.
  - Six mutations, each red.
- `can-generate-statblock.spec.js`: five new tests, one per counter state.
- `the-page-is-told-each-step.spec.js` (2).
- `Statblock2024.spec.js`: Edit now goes through `startEdit()`, since the button moved to the bar. The
  band-hint test was rewritten: the Aboleth has no hint, and AC 25 gives one hint, which follows the
  published check, not the old linter bands. Saving still works.
- `tests/lifecycle/statblock-relaunch.spec.js` (5, Playwright, mocked):
  - a generation with details closed;
  - a typed description reaches the request;
  - the Export menu copies the same text as the panel;
  - Edit from the bar opens edit mode;
  - Details shows the four chips and the source names.
- No test asserts on copy.

**Already broken before this order, not fixed here.** The mocked e2e 2014 fixture has no `attributes`,
so `statblockToMarkdown` throws on it in both the panel and the menu. The export test uses a real
recorded sheet instead.

**The smoke harness was updated.** `scripts/smoke-statblock.mjs` filled the description box, which now
sits behind "Add details", and every replay stalled on the first sheet that had one. It now opens
"Add details" first. No sheet changed.

## 7. How it was judged

- **Both forties replay exactly:** GM 39 of 39, canary 38 of 38 (strict replay, on the final code).
- Unit suite (`src/tools/statblock-generator src/util src/components`): 322 suites, 6,499 passed,
  26 skipped, none failed.
- `npm run build`: clean.
- `npm run test:e2e:mocked`: 87 passed.

## 8. Screenshots

**The screenshots were taken with production CSS.** The dev SPA (`main.js`) never loads
`parchment/tokens.css`; only the production entry (`entries/base.js`) does. On the dev server every
`--par-*` token resolves to nothing, so the sheet bar shows no panel and the Export menu is see-through.
That gap was already there and affects every parchment component in dev. The screenshot script injected
the two sheets the production entry loads.

Two fixes came out of the screenshots:
- the Export menu was widened from 28 to 32 rem, because "Copy as Markdown · Homebrewery" wrapped;
- the label and its note were put in one span.

In the scratchpad of this session (`…/scratchpad/shots/`; not committed, since images do not belong in
the evidence folder):

| File | Shows |
|---|---|
| `01-first-screen-1408x679.png` | the first screen; Generate is on it |
| `02-first-screen-phone.png` | phone width (400 px); Generate is below the fold |
| `03a-counter-4-of-5.png` | after one generation |
| `03b-counter-zero.png` | zero, with the reset time and the price |
| `04-counter-private.png` | a private window |
| `05-sheet-2024-bar.png` | a finished 2024 sheet with the bar |
| `06-details-2024.png` | Details on a clean sheet |
| `07-export-menu.png` | the Export menu |
| `08-sheet-2014-details-arithmetic.png` | a 2014 sheet, Details open, one arithmetic finding |
| `09-edit-mode-hint.png` | edit mode, AC set to 25: the hint reads above the typical 12 to 18 |
| `10-sheet-phone.png` | a finished sheet at phone width |
| `live-2014-*.png`, `live-2024-*.png` | each live loading message |

**Two notes for the owner's read:**
1. At phone width the check line wraps into three lines (the icon, the sentence, then Details). It is
   readable, but it is not the mockup.
2. On the dev server a sidebar drawer opened at desktop width stays open after a resize to phone width,
   because visibility is decided once, at mount. That was already the case.

## 9. Not in this order, carried

- The legendary-action damage price (proposed, not ruled).
- Release 2 and 3 of the maker brief.
- The generator fixes parked in section 6 of `HANDOFF-damage-names-report-2026-12-13.md`.
- An ally or summon template.
- The 2014 skeleton's numbers (section 3).

## 10. After the owner's read (2 December)

1. **The Export menu showed the card through it.** That was the dev-server gap in section 8: on dev, the
   menu's background token was empty. The dev page (`src/main.js`) now loads `parchment/tokens.css` and
   `texture.css`, as the production entries do, so dev matches production for every parchment surface.
   With the tokens loaded, the menu sits above the card.
2. **Edit no longer disappears.** While the card is editing, the bar's button reads "Save changes" and
   saves through the card's own save. Both cards now expose `saveEdit`. The card's own Cancel stays.
   The e2e test now edits AC to 19, saves from the bar, and finds 19 in storage. It goes red when the
   page's `@save` wiring is removed.
3. **The "Saved in this browser only" note is gone**, with its CSS.
4. **Details follows the mockup's structure:**
   - "Arithmetic — facts": each finding in its own tinted box with a bold label ("Hit points.").
   - "Balance — judgments against published monsters": a table of Stat, This sheet, Expected at CR N
     (the published range) and Verdict (In band, ▲ Above, ▼ Below, None on this sheet).
   - The footnote: "Advisory only…", the edition, and See which.

   **Not built, because the order puts it in Release 2:** the "Judged as" control, damage per round,
   "Set to N" and "Go to row", and the Defense / Offense summary line.

No generation code changed, so the forties were not replayed again.

## 11. Centred bars instead of verdicts (2 December, the owner with Fable)

**The answer to Fable's band question: where each band's centre and width come from.** There is one set
of numbers on the page, and only one: `src/data/published-bands.json`.
- The low and high ends are the 10th and 90th percentile, by nearest rank, of the published monsters at
  the CR and one CR either side. The pool widens until it holds at least 20 monsters.
- "Typical" is the median of the same pool (new this round).
- The engine's own chassis numbers and the linter's bands are not shown to a visitor, so they cannot mix
  with these.

**The armor class case is print, not a bug.** At 2024 CR 10 the pool is CR 9–11, 21 monsters, with these
armor classes:

| AC | 14 | 15 | 16 | 17 | 18 |
|---|---|---|---|---|---|
| Monsters | 2 | 1 | 2 | 8 | 8 |

None is above 18. So typical is 17 (not 18 as the mockup assumed), the usual range is 15 to 18, and AC 19
really is higher than every published monster at that CR, while AC 15 is not lower than all of them.
Hit points skew upward, as Fable expected (CR 10: 138 / 178 / 220).

**What changed:**
- **Data:** the bands carry `typical`. Only 4 of 271 bands have a median equal to one end (2024 armor class
  twice and save DC once, at the high end; 2014 save DC once, at the low end).
- **Function:** `balanceCheck` gives each judged stat a `position` and an `offset`, through `positionOf`
  and `offsetOf`.
  - Typical is the centre (0.5). Each half is scaled on its own: low end to typical is the left half,
    typical to high end the right half.
  - A value past the band sits at the edge.
  - The offset is a percent of typical for hit points, and points for the rest.
- **Display:** Details shows one row per stat: the value, a bar with a centre tick and a dot, and the
  offset in words ("6% under typical", "1 over typical", "Typical"). A stat outside the usual range gets
  an amber dot and a second line, "outside the usual 71 to 127". The verdict chips and the table are gone.
- **The check line** no longer says "in band". It reads "close to typical", or it names the stats out of
  range ("hit points low, armor class high").
- **The card's edit hint** now says "the usual 12 to 18", because "typical" means the median now.

**Not built: the Defense, Offense and Overall boxes.** The brief says to calibrate them on the SRD before
deciding where "a little soft" starts, and to hold Overall until damage per round can be read. Where those
words start is the owner's call.

**Tests:**
- Each band's low end ≤ typical ≤ high end.
- `positionOf` on the CR 10 armor class band: 15 → 0, 16 → 0.25, 17 → 0.5, 18 → 1, 19 → 1. A band
  with no room above typical still centres typical.
- `offsetOf` gives a percent for hit points and points for the rest.
- A sheet's stat carries its position and offset, and a stat with nothing to judge carries neither.
- A single linear scale (the uncentred bar) turns two tests red.
