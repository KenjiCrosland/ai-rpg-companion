# Report: the spell block form's layout (board 10, option A), and the chip fix (Opus, 8 December)

Work order: `plans/HANDOFF-spell-block-layout-2026-12-08.md`. **Built. No stop rule tripped.**
Pictures: `scripts/smoke-evidence/spell-block-layout-2026-12-08/` (`board10-beside-built.png`: board 10's two A panels
beside the built form in the same two states, on Captain Iress Vane; `phone-spell-block.png`: the Pit Fiend at 400 wide).

## 1. What a GM gets

- **One "Add a spell" box** in a bordered box of its own, with **"How often it can cast it" beside it as four buttons**:
  At will · 1/Day · 2/Day · 3/Day, one always chosen (a radio group: arrow keys move it). A new form starts on At will.
  The choice stays after a spell is added, so several 1/Day spells are type, Enter, type, Enter. **1/Day is one step.**
- **The help line** under them, in the board's words.
- **The spells under how often:** one row per group that has a spell, in print order, the group's name as plain text on
  the left, its chips beside it. A group appears with its first spell and goes with its last; a chip's ✕ puts focus back
  in the add box. With no spell, "No spells yet."
- **The head while empty:** the opening sentence with its DC and bonus, then "Add a spell below." in muted italic.
- **Gone:** the per-group dropdown, "+ Add a group", "Remove this group", the add box under every group.
- **On a phone:** the add box above the four buttons, which share one line; a group's name above its chips.

## 2. The chip fix

A spell the SRD has in the other edition only is noted like any SRD spell (`spellFacts` in `spell-damage.mjs` takes the
other edition's level; the price already fell back to the other edition's figure). On Captain Iress Vane the eight
2024-only spells now read as the check does: Ice Knife "12, one target", Mind Spike "13, one target", Ray of Sickness
"9, one target", Vitriolic Sphere "25, an area"; Aura of Life, Charm Monster, Elementalism and Power Word Heal "no
damage". The list under the box still offers the sheet's own edition's spells only. `spellFacts` is used by the
form alone; nothing the check or the generator reads changed, so no replay was needed (the order's section 5).

## 3. Departures from the board and the order

- **The list shows up to eight matches** (as built before); the board drew three.
- **The empty balance area is gone.** The shared row panel drew a bordered balance area whenever a form passed it a
  second line's slot, even an empty one; with no spell, the built form showed an empty box the board does not. The
  spell block and the Save form now pass their extra line only when it has something to say (the Save form had the
  same empty box before a save's DC was known).
- **Choosing how often without adding a spell is not an unsaved change** (the panel's change check reads the ability,
  the spells and the hand text, not the choice).
- **The form state** keeps `how` beside `{ ability, groups }`; the stored fields are unchanged.

## 4. Numbers

- Unit: **7,046 passed**, 26 skipped, 345 suites (2 new: `spell-block.spec.js` section 9, every chip against the check
  on both pinned sheets).
- `npm run build`: clean.
- `npm run test:e2e:mocked`: **194 passed** (`statblock-spell-block.spec.js` rewritten to the new controls: 11 tests,
  4 new).

## 5. Tests, and what removing each subject turned red

Each filter was first run unmutated and matched its tests (counts printed); then:

| Removed | Went red |
|---|---|
| the chip fix (other-edition spells "typed by hand") | unit 9 (Iress) |
| Enter on an arrowed option | e2e 9 (both editions) |
| a spell going to the group chosen | e2e L3 (one step to 1/Day) |
| the choice staying after a spell is added | e2e L4 |
| an emptied group going | e2e L5 |
| focus going back to the add box | e2e L5 |
| the four buttons one radio group | e2e L6 |
| the four buttons on one line at 400 wide | e2e L6 |
| the not-counted line | e2e 10 |
| the button hidden on a sheet with a block | e2e 11 |
| the sheet's Save stopping on an empty block | e2e 12 |
| typing dropping the block's fields | e2e 13 |
| a half-built block counting as a change | e2e 14 |
