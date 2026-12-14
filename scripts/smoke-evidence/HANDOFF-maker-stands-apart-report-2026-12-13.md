# Report: the maker stands apart from the AI tools

**For:** Fable, auditing; then Kenji. **From:** Opus, 13 December 2026. **Order:**
`plans/HANDOFF-maker-stands-apart-order-2026-12-13.md`. Not committed.

## What changed

1. **No tool menu on the maker.** `GeneratorLayout.vue` takes `toolNav` (default true); the workspace passes its new
   `toolLinks` switch to it.
2. **The maker is not in the menu** on any tool (`src/data/tool-navigation.js`). Its URL stays in `navigation.mjs`.
3. **No "Use in encounter" or "Create NPC" on the maker's sheets**, template, pasted or generated: `toolLinks` (default
   true) on `SheetBar.vue` and both cards, set false by the maker through the workspace. Kept apart from `ai`: these are
   links to other tools, not model calls. Linked NPCs still show when they exist.
4. **Links.** The generator's first screen, under its form: "Have a stat block already, or want to build one by hand?
   Open the Stat Block Maker." (the order's proposed wording, waiting on Kenji). The maker's first screen has no link to
   the generator; its FAQ names it.
5. **WordPress template** (`wordpress/rpg-companion-statblock-maker.php`): "without AI" and the links to other tools are
   out of the text; an FAQ block (the generator's markup) holds the two drafts word for word, each marked as waiting on
   Kenji in a comment.
6. **Nothing else on the maker mentions AI.** Removed "Instant and free: no AI is used." from the catalog's note (it
   was on the approved board; the board still shows it). The maker's CLAUDE.md line updated to match.

## Tests

`tests/lifecycle/maker-stands-apart.spec.js` (3): the maker shows no menu, no "Use in encounter" and no "Create NPC" on
a template's sheet and on a generated sheet from the library; the generator shows all three, its menu does not list the
maker, and its link opens the maker; the maker's first screen has no link.

Mutation proofs, each red: the maker not passing the switch; the sheet bar ignoring it; the 2024 card ignoring it; the
layout ignoring the menu switch.

Jest 7,220 passed; build clean; end to end **231 passed** (before the paste work).

## For Kenji

- The generator's link wording, and both FAQ answers: the drafts are live in the build until you change them.
- The catalog board on the mockup canvas still says "no AI is used"; the page no longer does.
