# Report: balance feedback where the GM edits (Opus, 3 December)

Work order: `plans/HANDOFF-edit-mode-feedback-2026-12-03.md` (Fable, from the owner's brief "Balance check in edit
mode: inline feedback, strip, and side panel"; retired with this report). The owner said yes to all four decisions.
**Built on both cards. One stop rule came close (4, the strip's fixed height on a phone); section 4 says how it was
met.** Page only: both forties replay exactly (section 7).

## 1. Headline

- **While editing, the check moves to where the GM is working.**
  - A line beside armor class and hit points: "typical 105 · 13% under".
  - A line at the top of the Actions section: attack bonus, save DC, damage per round, and the best three rounds when
    a spell or limited ability is among them.
  - A tag under each row naming its part in a number, for example "sets attack bonus and 2 others", "counted: 2 × 17 a
    round, in every round of three", or "in the Multiattack: counted at Hand Crossbow's damage".
  - A strip pinned above the sheet: the overall verdict, five offsets that jump to their field, and Details.
  - The full check in the library sidebar's place, with "Back to library"; on a phone, a layer over the sheet.
- **One live result.** The bar used to read the saved sheet, so it could say "on target" above a sheet being edited
  into something broken. Now the strip, the field lines, the tags and the full check all read the card's live check.
  In read mode the bar reads the saved sheet, as before.
- **Zone 3 is now true as the page states it.** No SRD monster at CR 1 or higher is past any line in either edition
  (hit points under 30% of typical; save DC more than 6 under or more than 4 over). The owner's ladder still holds:
  40 and 22 hit points at 2014 CR 10 read unbalanced.
- **"SRD monsters"** everywhere the page means our own data, with the SRD count (329 and 327) in a tooltip.

## 2. The owner's decisions, as built

1. **Zone 3 lines.** `BEYOND` in `expected-values.mjs`. The Quasit and the Tarrasque left zone 3, so 2014 Overall on
   target went from 217 to 219 of the stored count. 2024 is unchanged at 257.
2. **The full check in the library's place while editing.** No new column, so the brief's ~1,700 px breakpoint never
   arises. Checked at 1,024, 1,280 and 1,440 px with the panel open; phones (768 px and below) get the layer. Open or
   closed is remembered for the session (sessionStorage).
3. **The tag on an attack the Multiattack names but the read did not price:** "in the Multiattack: counted at X's
   damage". Fixing the read is item 5 of the generator order's section 7d, which now names the `named` part to retire.
4. **The test categories:** section 6.

## 3. What was built

- **Readers say which row (Part B).**
  - `attackBonusRowsOf` and `saveDcRowsOf` (`lint.mjs`) return the value with every row holding it, in sheet order.
    The existing readers are untouched.
  - `bestThreeRounds` (`spell-damage.mjs`): each round carries its rows and their amounts.
  - `damagePartsOf` turns that into each row's part: multiattack, priced, named, rays, aura, replace, legendary,
    ability or spells. A damaging row outside the figure is not counted, with its reason: weaker (it lost to the best
    three), weaker attack (the routine was priced on a stronger attack), or unpriced.
  - `sustainedOf` (`reskin/damage-read.mjs`, shared with generation) gained fields naming the aura, named and replace
    rows and the legendary row. No existing field changed; the replays prove it.
- **SRD 2024 parts, measured:** multiattack 176, priced 325, named 76, ability 65, spells 6, legendary 27. Not
  counted: unpriced 82, weaker 10, weaker attack 18.
- **The words, one copy** (`components/balance-words.mjs`): the strip, the full check, the field lines and the tags
  all word a stat through it.
- **The full check is its own component** (`components/BalanceDetails.vue`). Read mode looks as before. While editing,
  its row labels jump to the field.
- **The strip** (`SheetBar.vue`) and the panel and layer (`StatblockGenerator.vue`). A change of verdict is announced
  politely; a keystroke is not.
- **Both cards** (`Statblock2024.vue`, `Statblock.vue`): field lines with the "SRD monsters do this too" tooltip on an
  outside-the-band marker, the Actions line, row tags and `focusStat`. The old `bandHints` box is retired; an
  arithmetic finding with no row of its own shows in a small line under the header. Nothing was 2024-only.
- **Wording (Part A).** `published` became `srd` in the code and the data file, and the full count is stored. The PHP
  FAQ's two sentences about our data say "SRD monsters".

## 4. Where this differs from the order

- **The strip on a phone does not wrap; its offsets scroll.** The order asked for two wrapped lines at a fixed height
  (stop rule 4). Measured at 360 and 400 px, a far-out verdict ("CR 5 · unbalanced: hit points far under") plus five
  offsets needs three lines, and Details ended up behind the buttons. Even a laptop can't fit the worst case on one
  line. So the strip is now:
  - the verdict and Details, always fully shown;
  - between them, a lane of offsets that scrolls sideways when it runs out of room.

  On a phone the verdict and Details are line one and the lane is line two. Measured at 360, 400, 768, 1,024, 1,280 and
  1,440 px, before and after an edit to 20 hit points: the strip held 86 px on phones and 44 px above, and the verdict
  and Details stayed inside it every time.
- **The order's save DC tie counts (52 and 41) are 37 and 32 with the new reader.** The difference is the
  Spellcasting row's "spell save DC" (and one skill check DC). The save DC stat has never read those, so the row that
  "sets save DC" doesn't either. Attack bonus ties match the order: 71 and 143.
- **A sheet that deals no damage reads damage 0, judged as 0**, not "not enough info". It has no attack or save, so
  attack bonus and save DC do read "not enough info". Zero damage is a fact about the sheet, so I kept it.
- **"Best three rounds" is shown only when a spell or limited ability is among the three.** Three attack rounds said
  nothing the row tags don't already say, as in the full check.

## 5. Left as it is

- **The PHP FAQ sentence** that damage follows "the Dungeon Master's Guide's damage bands" describes the generator;
  it is item 6 of the generator order's section 7d.
- **Pricing each attack a Multiattack names:** generator order 7d, item 5.

## 6. Tests

- **`format-2024/__tests__/row-places.spec.js`** (new, 10 tests), over both SRDs and the forties:
  1. attack bonus rows hold the bonus, save DC rows hold the DC, and each place is a row on the sheet; each round's row
     amounts add up to the round, and the rounds to the damage;
  2. tied rows come back in sheet order, a second read is identical, and the tie counts are pinned;
  3. a sheet with no attacks or saves has no places and no tags;
  4. no row in the damage figure is tagged "not counted".
- **`tests/lifecycle/statblock-edit-feedback.spec.js`** (new, 4 end-to-end tests):
  - on 2024 and 2014, one edit moves the strip, the field line and the panel together while the read-mode bar is gone,
    and undoing it puts them back;
  - jumps from the strip and from the panel land focus; Back to library and Details toggle the panel;
  - on a phone, the layer opens and closing it returns focus to Details.
- **Updated:**
  - `balance-check.spec.js`: the zone 3 lines by value; no SRD monster in zone 3, with the full count stored.
  - `Statblock2024.spec.js`: the field line, the live-check emit, and null after save.
  - `statblock-edit-help.spec.js`: a comment.
- **Mutations, each red in the test that names it:**
  - unit: rows holding any bonus, not the top; tied rows reversed; an attack row's amount dropping the count; a sheet
    with no value pointing at rows; attack rows skipped from the figure (so tagged not counted);
  - end to end: the bar reading the saved sheet while editing; a jump doing nothing; closing the layer keeping focus.

## 7. How it was judged

- Unit suite (`src/tools/statblock-generator src/util src/components`): 325 suites, 6,570 passed, 26 skipped, none
  failed.
- `npm run build`: clean.
- `npm run test:e2e:mocked`: 94 passed.
- **Both forties replay exactly:** GM 39 of 39, canary 38 of 38 (the same skips as before).
- **Bundle:** the shared `Statblock2024` chunk is 82.0 kB at `2c35f1aa` and 96.4 kB now (gzip 23.3 to 27.6 kB). The
  order's 73 kB was an earlier commit. A source-map diff puts the growth in the two cards' new pieces, the words module
  and `damagePartsOf`; the panel, strip and layer are not in this chunk.

Screenshots, in `/private/tmp/claude-501/-Users-kenjicrosland-Projects-ai-rpg-companion/81630fb7-abdb-409b-8d7b-eb8330b0e950/scratchpad/shots8/`:
- `a-2024-edit-1440.png`: rich CR, editing.
- `b-2024-edit-hp40.png`: hit points edited to 40; the strip, the field line and the panel move together.
- `c-2024-jump-actions.png`: jump to the Actions line.
- `d-2014-actions.png`: sparse CR (Iress, CR 9).
- `g-cr0-edit.png`: CR 0, nothing flagged.
- `strip-360.png` to `strip-1440.png`: the strip at six widths with an unbalanced verdict.
- `e-phone-strip.png` and `f-phone-layer.png`: phone.
