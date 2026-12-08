# Work order: the spell block form's layout (board 10, option A), and a chip fix

**For:** Opus, building. **From:** Fable, 8 December 2026. **Owner:** Kenji ("go with A", 8 December).
**Mockup:** board 10 ("Spell block: adding spells, two ways"), **option A, both of its panels**, on
`https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36`. Read its markup before building. **Where this order and the board
differ and the order does not say so, the board wins.** Option B on the same board is not built.
**Before this:** `scripts/smoke-evidence/HANDOFF-spell-block-report-2026-12-07.md` (what is built), and section 4 below
for a chip fault Fable's read found.

## 1. The problem

The owner opened the built form and said it "looks jumbled" and is "not intuitive". Each group carried its frequency as
a dropdown that did not read as a choice, and "+ Add a group (3/Day each, 2/Day each, 1/Day each)" added 3/Day first, so
a 1/Day spell took three steps. Both controls came from the first order's wording; no board showed them. This order
replaces them with what board 10 shows. Only the form's layout and wording change: the fields, the sentence, the SRD
list and the check stay as built.

## 2. The form, as board 10 (A) draws it

Top to bottom inside the panel:

1. **Casts with** and the worked-out line: unchanged.
2. **One add box, in a bordered box of its own:**
   - **"Add a spell"**: one text box for the whole block (placeholder as on the board). The list under it, the arrow
     keys, Enter and "use it as I typed it" work as built.
   - **"How often it can cast it"** beside it: **four buttons side by side, one always chosen: At will · 1/Day · 2/Day ·
     3/Day** (a radio group; the chosen one filled). A new form starts on At will. A spell is added to the group
     chosen. **The choice stays** after a spell is added, so several 1/Day spells are type, Enter, type, Enter.
   - **One line of help** under the two, as on the board.
3. **The spells, under how often:** one row for each group that has a spell, in the order it prints (At will, 3/Day
   each, 2/Day each, 1/Day each): the group's name as plain text on the left ("2/Day each"), its chips beside it. A
   group appears with its first spell and goes with its last. A chip's ✕ removes it and puts focus back in the add box.
   With no spell yet, the board's "No spells yet." stands in their place.
4. The balance lines, Cancel and Done: unchanged.

**The panel's head while the block is empty:** the opening sentence with its DC and bonus, then the board's "Add a spell
below." in the muted italic (today the head shows only the reason). Done waits, as now.

**Gone:** the per-group dropdown, "+ Add a group", "Remove this group", and the add box under every group.

**Not built, and the owner knows:** moving a spell between groups. It is removed and added again.

**On a phone** the add box and the four buttons stack; the four buttons stay on one line; a group's name sits above its
chips.

**Wording** is the board's: the placeholder, the help line, "No spells yet.", "Add a spell below.", "already added" in
the list, and the typed option's note. No test reads any of it.

Switching to Write it by hand and back keeps the spells and the choice of how often, as now.

Test ids (the old per-group ones go): `spell-add`, `spell-how-0`, `spell-how-1`, `spell-how-2`, `spell-how-3` (the
radio inputs), `spell-option-<k>`, `spell-option-typed`, `spell-group-<uses>`, `spell-chip-<uses>-<i>` (with
`data-note`), `spell-chip-remove-<uses>-<i>`, `spell-empty`; the panel's own stay.

## 3. What does not change

`row-fields.mjs` (the fields, writer and reader), `src/data/srd-spells.json`, the price table, the damage read, the
editor's button and its rules. A form state may stay `{ ability, groups }` with the choice of how often beside it; the
fields Done stores are the same.

## 4. The chip fix (found in Fable's read of the first build)

Fable checked every chip against the check: each of the 341 SRD spells and one made-up name, alone in a block. On the
Pit Fiend (2024) all agree. **On Captain Iress Vane (2014) eight disagree**: spells the SRD has for 2024 only (Aura of
Life, Charm Monster, Elementalism, Ice Knife, Mind Spike, Power Word Heal, Ray of Sickness, Vitriolic Sphere) show
"typed by hand, not counted" on their chip, while the check treats them as the SRD spells they are and prices Ice
Knife. The chip is wrong; no number is.

**Fix:** a chip says what the check does. A spell the SRD has in the other edition only is noted like any SRD spell (no
damage; its figure and one target or an area; or deals damage, not priced). The list under the box still offers the
sheet's own edition's spells only; this is for a name typed in full.

## 5. Tests

No test reads wording we wrote. Each new or changed test is proven by taking its subject out; **run each filter on
unchanged code first and see it match tests**, counts printed. A mutation must break the one thing the test checks
(the spell block report, section 6: a mutation that changed writer and reader together proved nothing).

**Unit**
1. For every SRD spell and one made-up name, each alone in a block, on both pinned sheets: the chip says "counted"
   exactly when the check does not list the spell as not counted, and a chip with no figure leaves damage per round
   where it was. (Today: 0 disagree on the Pit Fiend, 8 on Captain Iress Vane.)
2. The existing spell block unit tests stay green, test 7 (no damage figure moves) among them.

**End to end** (mocked; the Pit Fiend and Captain Iress Vane): the eight tests of
`tests/lifecycle/statblock-spell-block.spec.js` rewritten to the new controls, keeping what each checks, and:
3. **One step to 1/Day:** choose 1/Day, type a spell, Enter: after Done and Save the stored block has one group with
   uses 1.
4. **The choice stays:** with 2/Day chosen, two spells added one after the other are both in the 2/Day group, and 2/Day
   is still chosen.
5. A group's row is there only while it has a spell: removing its last chip removes the row, and focus is in the add box.
6. The four buttons are one radio group with a name; arrow keys move the choice; every control in the panel has an
   accessible name; at 400 wide nothing scrolls sideways and the four buttons are on one line.

Then: `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`. **No replay is needed** while nothing changes outside the form, its panel
and the function that words a chip; if anything else in `spell-damage.mjs` or the damage read changes, replay both
forties (GM 39 of 39, canary 38 of 38).

## 6. Stop and report instead of building on

- Any damage figure in the data moves (unit test 7 of the spell block file).
- The board cannot be built as drawn at 400 wide: say what does not fit, with a picture, before changing the design.
- You find yourself adding a control board 10 (A) does not show. Ask instead: that is how the last layout went wrong.

## 7. Report

`scripts/smoke-evidence/HANDOFF-spell-block-layout-report-2026-12-08.md`, with pictures in
`scripts/smoke-evidence/spell-block-layout-2026-12-08/`: board 10's two A panels beside the built form in the same two
states (just opened; a few spells in with the list open), and the form at phone width. Say every departure from the
board, the test numbers, and what each mutation turned red.
