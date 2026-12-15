# Report: the fourth start, pick a published monster

**From:** Opus, 15 December 2026. **For:** Kenji. Builds `plans/HANDOFF-maker-published-monster-order-2026-12-15.md`.
Screenshots (1440 and 400): `scratchpad/srd-pick-1440.png`, `srd-pick-400.png`, `srd-open-1440.png`, `srd-open-400.png`.

## What a GM gets

A fourth start card, "Pick a published monster". Its panel is the template catalog's: the rules switch at the top right,
a CR dropdown and a search box, one row of type chips with counts, and a one-line note. Below it, a count ("42
monsters") and a plain list: name, size and type as printed, CR, AC, hit points, "Open in editor". The first 60 are drawn
with "Show all N" under them. "Open in editor" saves a copy to the folder the GM is in (the next free name if taken:
"Knight 2"), selects it and opens it in the editor; the line above the sheet bar says "From the SRD 5.2.1 · Owlbear".
No model call; no request.

## The search as built

- Every word must match the name, the type, the size or the CR ("huge dragon" lists the ten Huge dragons; "undead 5" the
  Vampire Spawn and the Wraith). A number or fraction matches the CR exactly ("5" is not "15").
- On the **name only**, a word of four letters or more also matches one letter off (wrong, missing, extra, or two
  swapped), two for seven letters or more: "owlbaer", "basalisk", "gargyle", "manticare" find theirs. Shorter words must
  be exact ("rab" does not find the Rat).
- With a query: the exact name first, then names starting with it, then the rest; each by CR, then name. No query: by
  CR, then name.
- **Size has no control of its own**, as Fable judged: it is searchable by typing ("huge"). Your call on the page.

**Counts:** 2024, 330 monsters over 14 types (Beast 90, Dragon 45, Monstrosity 37, Fiend 29, Humanoid 26 …) and 28 CRs;
2014, 317 over 14 types (Beast 92, Dragon 43, Humanoid 40, Monstrosity 39 …) and 28 CRs. Every monster has a type.

## Opened copies

All 647 open: a name, its rows with ids, the 2024 CR line; no file bookkeeping and no `generation` record; the balance
check reads each with **no arithmetic finding**; entering and leaving the editor with no change saves the same sheet;
all three exports run.

## Not as the order said

- **Loading on demand saves nothing.** Both SRD files are already in the 1.7 MB chunk the maker loads at page load (the
  editor, the linter and the checker import them), so a dynamic import would add a request and save no bytes. Built
  without one; the maker's entry and that chunk measured before and after in the runs below.
- **The credit's wording.** No tool names SRD 5.2.1 yet; the backpack's line is "Game content uses SRD 5.1, licensed
  under CC-BY-4.0." The maker's footer says "Game content uses SRD 5.1 and SRD 5.2.1, licensed under CC-BY-4.0." Placeholder
  wording; yours to change.

## A bug it found, fixed

**The Foundry and Markdown exports broke on an SRD 5.1 printing.** The 2014 file writes the six scores as "STR 15, DEX
16" with no modifiers; the Foundry export threw and the Markdown and plain-text exports printed "15 undefined". The
generator's own exact-name 2014 sheets (a GM typing "Knight" on 2014) took the same path. One reader now writes "15 (+2)"
for either form (`scoresWithMods`, `util/convertToMarkdown.mjs`); the data is untouched, so no recorded sheet moves. The
open-every-monster test above was red before it.

## Tests

- Unit (`templates/__tests__/srd-pick.spec.js`, 18): the search rules (four kinds of typo, short words exact, type, size
  and CR words together, nothing for a word that matches nothing, the order); the filters and their counts against the
  data, both editions; every monster of both editions opened (shape, check, editor round trip, all exports); a copy is a
  copy.
- e2e (regular suite, `tests/lifecycle/maker-published-monster.spec.js`, 3): 2024 found by a typo, a chip and a CR,
  opened, renamed, a damage type changed, saved, reloaded; 2014 opened twice ("Knight", "Knight 2"), 2014 sheets with
  Parry as a reaction; at 400 wide nothing scrolls sideways. No AI request.
- The gate: **G12**, an Owlbear (2024) and a Knight (2014) found, opened, renamed, a row changed, saved, reloaded, and
  exported three ways with no "undefined".

## The runs

| Run | Line |
|---|---|
| jest | `Test Suites: 439 passed, 439 total` / `Tests: 26 skipped, 9320 passed, 9346 total` |
| build | `built in 5.89s` |
| bundle | the maker's entry 54,594 → 61,276 bytes (the picker and the search); the shared chunk holding both SRD files 1,730,820 → 1,730,847 |
| e2e mocked | `273 passed (4.8m)` (3 new) |
| gate | `12 passed (32.3s)` (G12 new) |
| gm40 replay | `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped` |
| baseline replay | `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped` |

Nothing here touched the generator's output; the export fix reads the scores line, it does not change a sheet.
