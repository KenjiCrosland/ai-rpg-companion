# Report: the maker's paste order, Part C (the paste start on the maker's page)

**For:** Fable, auditing; then Kenji. **From:** Opus, 13 December 2026. **Order:**
`plans/HANDOFF-maker-paste-order-2026-12-13.md`, section 4. Built on Part B. Not committed.

## What changed

- **`statblock-maker/components/PasteStart.vue`** (new): the paste box. The text is read as it changes; a paste keeps
  the names its formatted copy declared (`namesFromHtml`) until the box is cleared. It shows "Detected: 2014 rules" and
  "Read: name, AC, HP, ability scores, CR, 1 trait, 1 action" (counts, never "in full"); when something is missing,
  "Couldn't read: …. Fix the text, or open it and fill it in by hand."; when declared names made no row, "Named in what
  you pasted but not read: …". The button reads "Open in editor", or "Open in editor and fill it in" when anything was
  not read. No "Have AI read it".
- **`statblock-maker/components/PasteOrigin.vue`** (new): above a pasted sheet's bar, "Pasted · 2014 rules" and "View the
  pasted text", which shows the stored text read-only under it (a departure from the board, as the order says: the
  board's link went back to the paste box, where a second Open would make a second copy).
- **`StatblockMaker.vue`**: "Paste a stat block" enabled. Open saves the sheet as the parser read it, in its own
  edition's shape (nothing converted), with `origin: { kind: 'paste', edition, text }`, selects it, and opens the
  balance check's details (view mode, as the board draws). A sheet with no name would be "Unnamed monster"; in practice
  the parser always takes the first line as the name, so a paste is never nameless. The template start uses the same
  save helper.
- **The workspace** gained a slot above the sheet bar (`above-bar`) and `openDetails()`; **`SheetBar.vue`** exposes
  `openDetails`.

## Tests

`tests/lifecycle/maker-paste.spec.js` (3), each asserting no request reaches the AI proxy:
1. the Mage in D&D Beyond's 2014 page layout (SRD 5.1 text): "Detected: 2014 rules", read in counts, opened with the
   details showing, its Spellcasting row holding every spell level, the daily count fields unchanged;
2. an invented homebrew block pasted with its formatted copy (a real paste event with `text/plain` and `text/html`):
   2 traits and 2 actions, nothing unread; the same text typed reads fewer; opened, the traits are there by name;
3. a block in our own 2024 Homebrewery export (an invented monster): read in full, its numbers and scores right
   (Homebrewery's "--2" read as -2), and after a reload "View the pasted text" shows what was pasted.

The order's fourth case ("a paste with no name is stored as Unnamed monster") was dropped: it cannot be reached through
the page, for the reason above.

Mutation proofs, each red: the origin not saved; the declared names not taken from the paste; the paste start shown as
not ready.

By eye: the pasted Mage reads 61 damage a round, as published (it read 4 before Part B); no edition tabs, no AI or
cross-tool buttons.

Totals after the paste order and the "stands apart" order: jest **7,267 passed**; build clean; `npm run test:e2e:mocked` **234 passed** (231 plus these 3); both generator replays exact after Part B (39 of 39, 38 of 38).
