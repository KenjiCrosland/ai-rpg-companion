# Report: three fixes from the audits of the maker, and the template origin CRs

**For:** Fable, auditing; then Kenji. **From:** Opus, 13 December 2026. **Order:**
`plans/HANDOFF-maker-audit-fixes-order-2026-12-13.md`. Plus one fix Kenji asked for while it was being built (section 4).
Not committed.

## 1. The phone's tool menu on the maker

`GeneratorLayout.vue`: the bottom bar's tool `<select>` now follows the same `toolNav` switch as the top menu. With it
gone, the bar's Menu button sits at the right, where it was (`margin-left: auto`).

Test (`maker-stands-apart.spec.js`, at 400 px): the maker shows no tool select in the bottom bar and no visible select
listing the tools; its Menu button brings the library on screen; the generator at the same width still shows its menu.
The dev-only page switcher's button covers the bar's corner in dev, so the test hides it (production has no switcher).
Mutation proof: the select ignoring the switch, red.

## 2. A declared name ends at its first full stop or colon

`paste-names.mjs`: a bold run "Vicious Greatsword. Melee Attack Roll:" declares "Vicious Greatsword". And
`statblock-text-parser.mjs`: a declared name that is exactly one of the parser's own section headings is not reported as
unread.

Tests (`paste-fixes.spec.js`): the run gives the name; the Bog Lantern with that greatsword, its run bolded that way and
parsed with its names, has nothing unread and is priced above 0, equal to its plain read; bolded "Traits"/"Actions" are
not unread. Mutation proofs, each red: the cut removed; the heading check removed.

On the 14 captured real homebrew pages (Fable's script): page 04 reads 22 damage a round again (0 before), and no
other page changes, as Fable measured.

## 3. A template's sheet arrives with a working name

- `template-sheet.mjs`: `workingNameOf(lineId)`, "Unnamed " plus the card's name, or the family's name on a family's
  own plain line ("Unnamed Brute"); `sheetFromTemplate` uses it. 24 lines, 24 names. `isPlaceholderSheetName(sheet)`:
  the name is the one it arrived with, or that name plus the number the page added.
- `StatblockMaker.vue`: a second sheet of the same name in the same folder takes the next number ("Unnamed Grappler 2").
  Only for a template's sheet; a pasted or generated sheet keeps its name.
- The tag: `PlaceholderTag.vue` takes no row for the sheet's name; `SheetEditor.vue` shows a page's `nameTag` beside the
  name box (the name box and the tag share a line). The editor learns nothing about templates; the generator provides
  no tag, so it is unchanged.

Tests: unit, 24 different names, none blank, the same at CR 1, 5 and 20; the tag on arrival and with a number, gone once
renamed. End to end: the reload test reads the sidebar against the saved name; the same template opened twice in one
folder saves two sheets with two names; the tag is there on arrival, goes when the GM types a name, and the typed name is
saved. Mutation proofs, each red: the name left blank (2 unit, 3 end to end); the numbering removed (1 end to end); the
tag ignoring a rename (1 unit, 1 end to end).

**Checked against the other tools.** The encounter tool's library reader (`loadCustomMonsters`), run on a folder with
two grapplers and a dragon from templates: `["Unnamed Grappler", "Unnamed Grappler 2", "Unnamed Dragon"]`. The same
reader on two nameless sheets, as before this fix: `["Unnamed Monster"]`, the second one dropped. The NPC tool's stat
block search (`StatblockFuzzySearch.vue`) removes duplicates by folder and name in the same way; read, not run.

## 4. Kenji's catch: "built from Tarrasque (adjusted +2 CR from original CR 17)"

The Tarrasque is CR 30. The card printed the template's own CR as the "original CR": every template is a design written
*after* a published monster, at a CR of its own. Checked all 53 named origins against our SRD data. 36 name one published monster, and five of those printed a wrong
original CR: Tarrasque (template CR 17, published 30), Kraken (17 against 23), Doppelganger (2 against 3), Phase Spider
(5 against 3) and Guard Captain (5 against 4). The other 17 blend two or more monsters ("Scout and Spy", "the
wyrmlings"), which have no one published CR. (Count corrected by Fable's audit; this report first said "15 differ".)

Fix (`template-catalog.mjs`, `builtFromOf(origin, cr)`): when the origin is exactly one published monster (its exact
name in `srd52-monsters.json`, print's own fact), the adjustment and "original CR" are against that monster's published
CR. A blend names no adjustment. Now: "CR 19 template built from Tarrasque (adjusted -11 CR from original CR 30)",
"CR 30 template built from Tarrasque", "CR 5 template built from Phase Spider (adjusted +2 CR from original CR 3)",
"CR 1 template built from Scout and Spy". The template's own CR stays on the sheet's `origin` record, unchanged.

Tests: every card at CR 1, 5, 17, 19 and 30 names the published CR of a single-monster origin, and no "original CR"
for a blend; the Tarrasque case pinned (the numbers read from our SRD data). Proofs, each red: the old builder (3
failing); no adjustment ever (2 failing).

**For Kenji:** the blends now read "built from Scout and Spy" with no adjustment at any CR. If you want those to say
something about scale too, that is wording for you.

## 5. Cadence

Jest (the usual subset) **7,273 passed**, 358 suites; build clean; `npm run test:e2e:mocked` **237 passed** (234
before, plus these 3). No generation code touched; no replay run.

## 6. The fix from Fable's audit: the name box on a phone (order, section 5)

`SheetEditor.vue`: the name line wraps (`flex-wrap: wrap`) and the name box asks for 24rem (`flex: 1 1 24rem`). At
400 px the box is 294 px wide, the full width of the fields under it, with the tag on the line below; at 1440 px the box
is 568 px with the tag beside it, as before. The generator shows no tag, so its name box is unchanged.

Test (`maker-template-sheet.spec.js`, at 400 px): the name box is as wide as the size field, and the tag sits under it
and is visible. Mutation proof: the wrap removed, red. Build clean; the four maker end-to-end specs, **20 passed**.

## 7. The asking width (order, section 5b)

`SheetEditor.vue`: the name box asks for 36rem (was 24rem). Fable's sweep, rerun on the built value at every 10 px
from 320 to 1440: "Unnamed Grappler" and "Unnamed Regenerator" are never cut off while the tag is beside them, and at
1440 px the tag is beside the name. Under 430 px the longest name is still cut at the line's full width, which is the
title size and not the tag (not in the order).

Test (`maker-template-sheet.spec.js`, the regenerator's sheet at 500, 820 and 880 px): the tag is under the box, or
the name fits. Mutation proof: 24rem back, red. Build clean; the four maker end-to-end specs, **21 passed**.
