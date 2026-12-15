# Order: a fourth start, "pick a published monster"

**For:** Opus, building. **From:** Fable, 15 December 2026. **Kenji:** "we want the capability to reskin an srd monster in
this release… fourth path, fuzzy search and filter by type? CR, type, size etc?" **Commit on Kenji's word.**

## What it is

A fourth start card on the maker's first screen, beside blank, paste and template: the GM finds an SRD monster by name,
opens a copy, and reworks it in the editor that already exists (rename it, swap damage types, rewrite rows) with the
balance check beside it. No model call. No new editor feature.

It is its own start, not part of the template catalog: a printed monster has one CR, real row names, no blanks and no
signature slot, so none of the catalog's pieces apply to it.

## The screen (built to the template catalog's pattern; no new board)

There is no board for this. Build it from the template catalog's own controls, in the same places, so nothing new is
drawn; Kenji judges it on the running page.

- **The rules switch**, top right, as on the catalog. 2024 lists the 330 monsters of `srd52-monsters.json`; 2014 the 317
  of `srd-monsters.json` (283 names are in both, 47 only in 2024, 34 only in 2014).
- **Search**, one box. Every word typed must match something the row shows: the name, the type, the size, or the CR
  ("huge dragon", "undead 5"). On the **name only**, a word also matches when it is a near miss: one letter wrong,
  missing, extra or swapped (two for a word of seven letters or more), so "owlbaer" and "basalisk" find theirs. Names
  are a closed list; this is matching a typo against them, not reading meaning. Exact and starts-with matches list
  first. No library: a small edit-distance function, with tests.
- **Challenge rating**: a dropdown, "Any" first, then the CRs the edition's file has, in order (0, 1/8, 1/4, 1/2, 1…).
- **Type chips**, one at a time, "All N" first, then the fourteen creature types (`TYPES`, `reskin/facts.mjs`) that the
  edition has monsters of, each with its count. A swarm counts under its creatures' type (2024 `type`; 2014 the type
  word of the line, read once from our own data).
- **No size control.** Size is searchable by typing it; a fourth control is more than a GM needs to find one of 330.
  (Kenji asked "size etc?": my judgement is no; say so in the report so he can overrule on the page.)
- **The results**: plain rows, not cards. Each row: the name, CR, the size and type as printed, AC and hit points, and
  an "Open in editor" button. Sorted by CR, then name. A count above ("42 monsters"). Every match is listed; if the
  full list is slow to draw at 400 wide, show the first 60 with "Show all N" and say what you measured. No damage
  figure on the rows (the check on 330 sheets at once is not worth the wait); the sheet shows it once opened.
- 400 wide: the controls stack as the catalog's do; a row wraps to two lines; nothing scrolls sideways.

## Opening one

- **2024**: the file's entry as a sheet: its fields and sections, without the file's own bookkeeping (`source_file`,
  `flags`, `derived`), with the CR line (`crLine2024`) and row ids. Its size stays as printed ("Medium or Small").
- **2014**: `exact2014Printing(name)` (`reskin/print-2014.mjs`: the 5.1 block, its reactions shown as the 2014 card
  shows them), **without** its `generation` record: this sheet was not generated. Check that nothing on the workspace
  then treats it as a generator's sheet.
- `origin: { kind: 'srd', edition, name }`. A line above the sheet bar says where it came from, as a template's does
  ("From the SRD 5.2.1 · Owlbear"). No "placeholder name" tag: the name is a real one.
- The name is the printed name; taken in the folder, it takes the next free number ("Owlbear 2"), by the rule
  templates and blanks already use (other tools tell sheets apart by name and folder).
- It is saved to the library, selected, and **opened in the editor**, as a template is: the GM came to change it.
- **The data loads when this start is chosen**, not with the page (the 2014 file is 634 KB, the 2024 one larger).
  Report the maker's bundle size before and after.

## The SRD's attribution

The page will now show SRD monsters word for word, and the maker page has no attribution line. The chase tracker's
footer (`src/tools/chase-tracker/components/ToolFooter.vue`) and the backpack carry one. Put the same statement on the
maker page, naming both documents (SRD 5.1 and SRD 5.2.1, CC BY 4.0). Use the wording those tools already use; do not
write a new one.

## Not in this order

- Changing a printed monster's CR beyond what the editor does today (it moves the proficiency numbers only). "Make it
  CR 9" is the generator's job.
- Published monsters inside the template catalog's search.
- The eight SRD spell blocks whose lists carry print's notes open as text, as they do now.

## Tests

- Unit, the search: each rule above on names from the data (a typo of one letter, of two on a long name, a swapped
  pair; a type word; a size word; a CR; two words together; a word that matches nothing lists nothing); the CR and type
  filters with their counts equal to the data's; the order of results.
- Unit, **every monster of both editions** opened: the sheet has a name, a CR line and its rows; the balance check
  reads it with **no arithmetic finding** (the check's own spec already holds this for the raw data: hold it for the
  opened sheet); entering and leaving the editor with no change saves the same sheet; all three exports run. No
  bookkeeping field and no `generation` on any.
- e2e (regular suite): the start chosen; a name typed with a typo; a type chip; a CR; one opened; renamed, one damage
  type changed in a row, saved, reloaded: the library holds the changed copy with `origin.kind` "srd"; the same in 2014;
  a second copy of the same monster takes the next free name; at 400 wide nothing scrolls sideways. No request reaches
  the AI proxy in any of them.
- The gate: one new journey, a published monster in each edition reskinned and exported; say its number.
- Mutation proofs: the near-miss rule taken out (the typo test red); the bookkeeping strip taken out; the on-demand load
  put back to a page-load import (the bundle check red, if you add one; else report the sizes).
- No test asserts a sentence we wrote.

## What comes back

A report: the screen at 1440 and 400 (screenshots), the search rules as built, the bundle sizes, the counts per type
and CR, the proofs; jest, the mocked e2e line, the gate's line, both replays (nothing here should touch the generator;
say so if it did).
