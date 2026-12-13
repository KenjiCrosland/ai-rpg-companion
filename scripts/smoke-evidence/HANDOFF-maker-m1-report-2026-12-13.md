# Report: the maker, M1 (the shared workspace and the maker's own page)

**For:** Fable, auditing; then Kenji. **From:** Opus, 13 December 2026. **Plan:** `plans/PLAN-statblock-maker-2026-12-11.md`,
M1 (decision A, ruled 11 December). Not committed.

## 1. What changed

**The library and the sheet are one shared component.** `src/tools/statblock-generator/components/StatblockWorkspace.vue`
(new) holds everything a page does with saved sheets that is not making one: the library sidebar (or the balance check
beside the sheet while editing), the edition tabs and the Convert preview, the sheet bar, both cards, the phone's check
layer, linked NPCs, Use in encounter / Create NPC, the folder mover, exports, the data manager, both confirmations, and
the guard on leaving a sheet with unsaved edits. It was moved out of `StatblockGenerator.vue` by line range (scripts in
the scratchpad assembled it from the file's own lines, so the markup was not retyped), its styles with it.

- **The page owns the library** (`useStatblockLibrary`, built in M1 step 1) and passes it in; the generator's own code
  (saving a new sheet, regenerating) reads and writes the same one.
- **Slots:** `landing` (the page's first screen), `after-sheet` (the generator's Regenerate panel), `footer` (the
  premium callout). The lines above the sheet bar come in as a `notes` prop (`[{ id, text }]`): one copy of their markup.
- **`ai` (default true).** False shows no control that calls a model: no Regenerate on either card, no Re-roll, Re-roll
  all or Generate in the editor, no Convert. A sheet that already holds both printings still flips between them.
- `StatblockGenerator.vue`: 2,879 lines to 1,750. It keeps its form, generation, the Regenerate panel and the premium
  callout, and mounts the workspace. `selectMonster` stays (it fills the form, through the library's `onSelected`).
- Both cards and `SheetEditor.vue` take `ai`. The legendary note says "or generate them" only when `ai` is on.

**The maker's page** (`src/tools/statblock-maker/StatblockMaker.vue`): the workspace with `ai` false, the brief's
headline and line, three starts (Blank sheet and Paste are shown as "Coming next", the plan's M2; the creature template
start is Part 2 of the M3 order), and "+ New statblock". Registered as the plan says: `src/entries/statblock-maker.js`,
the `statblock-maker` build input in `vite.config.js`, the dev switcher (`statblock-maker`, `statblock-maker-premium`),
the tool dropdown (`src/data/tool-navigation.js`), `navigation.mjs`'s URL table, the shortcodes in
`wordpress/functions.php`, and `wordpress/rpg-companion-statblock-maker.php` (the generator's template, with the maker's
entry and a short SEO section). The sidebar shows "Unnamed monster" for a sheet with no name yet.

## 2. The gate: the generator unchanged to a visitor

After the extraction, before the maker page existed: **jest 7,154 passed; build clean; `npm run test:e2e:mocked` 218
passed, every test unchanged.** Two unit tests read code that moved and were re-pointed, with dated notes:
`StatblockGenerator.linkedNPCs.spec.js` (linked NPCs and deleting are read off the workspace) and
`duplicate-name-select.spec.js` (the folder move's identity rule is read from `useStatblockLibrary.js`).

## 3. For Kenji to decide

1. **The maker's URL.** I used `/dnd-5e-stat-block-maker/` in `navigation.mjs` and the tool dropdown; it must match
   the WordPress page slug you publish. Change both if you pick another.
2. **The SEO section** in the new template is a short draft of mine (two paragraphs). Yours to rewrite.
3. **No link to the generator** anywhere on the maker (in the app or the SEO text): the plan records that link as
   waiting on your word. The generator's page has no link to the maker either, beyond the tool dropdown.
4. **"Coming next" on two starts.** Blank sheet and Paste are visible but disabled until M2. Hide them instead if you
   would rather not show what is not built.
