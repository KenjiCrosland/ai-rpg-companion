# Stat Block Maker

Build or check a D&D 5e monster stat block; nothing on it calls a model, and its page makes no claim about AI beyond one FAQ entry (`plans/HANDOFF-maker-stands-apart-order-2026-12-13.md`). Plan: `plans/PLAN-statblock-maker-2026-12-11.md`; the owner's
rulings of 11 December: it shares the generator's library (`localStorage['monsters']`), it is its own page for SEO, it
is not an AI tool, and there are no handoffs to the generator before its first release.

## Structure

- `StatblockMaker.vue`: the page. Mounts the generator's shared workspace
  (`../statblock-generator/components/StatblockWorkspace.vue`) with `:ai="false"` (no Regenerate, Re-roll or Convert),
  its own first screen in the `landing` slot, and provides `sheetEditorExtras` so the sheet editor shows the creature
  template pieces on a template's sheet.
- `components/TemplateCatalog.vue`: the creature template catalog (CR, search, chips, 24 cards).
- `components/TemplateEditorTop.vue`, `TemplateRowBlanks.vue`, `BlankPicker.vue`, `PlaceholderTag.vue`,
  `SignatureSlot.vue`: what the editor shows on a template's sheet.
- `components/BlankStart.vue` and `templates/blank-sheet.mjs`: the blank sheet start (the rules, "Start blank"; an empty CR 0
  creature in either edition's shape, `origin: { kind: 'blank' }`, named by the same free-name rule as a template's sheet).
- `components/PasteStart.vue`, `PasteOrigin.vue`: the paste start (the parser in `../statblock-converter/statblock-text-parser.mjs`, names from a paste's formatting in `paste-names.mjs`; no AI). Measure the parser with `scripts/measure-maker-paste.mjs`; its layouts are `../statblock-converter/paste-layouts.mjs` (D&D Beyond, open5e, Homebrewery, printed 2014, Roll20, 5e.tools and the SRD PDFs). The parser's three layout lists (`PAGE_FOOT`, `AFTER_THE_BLOCK`, `PRINT_LABELS`) were approved by Kenji on 14 December ("Mythic Actions" added the same day); do not add to them without his word. The small words allowed inside an ability's name (`NAME_SMALL_WORDS`) are his too: "or" was added on his ruling of 28 December (the Kraken's "Tentacle Attack or Fling"). The paste screen names text that became part of no ability (`unplaced`), so it never says more was read than was. Roll20 writes legendary actions "Name.Text" with no space and the preamble without "The"; both are read (28 December), and the Roll20 test layout writes them that way. A real paste is the fixture `../statblock-converter/__tests__/fixtures/roll20-tarrasque-2026-12-28.txt`: our hand-written layouts had passed while it failed.
- **The first screen opens on the paste card.** Once a paste reads as a monster (a name and an AC or HP) it shows the monster
  unsaved, its check then its card (`components/MonsterPreview.vue`, shared with a link's `SharedMonster.vue`), with "Save to my
  library" and "Save and edit" ("Save and fill it in" first when something was not read; both open the editor). The check
  shows "plays like CR X" (`plans/HANDOFF-checker-front-and-share-order-2026-12-27.md`,
  `plans/HANDOFF-paste-shows-the-statblock-order-2026-12-28.md`). **Share** (sheet bar, maker only): Copy as text (the stat block
  and its check, `format-2024/sheet-text.mjs`: what the card shows, light marks, no tables; the check in the page's own
  words from `balance-words.mjs`), and Copy link, which puts the sheet after `#m=1.` (deflate-raw JSON, base64url, `format-2024/share.mjs`). A link is untrusted input:
  `sanitizeSheet` rebuilds it from an allow-list, and `components/SharedMonster.vue` shows it unsaved until "Save a copy".
  Never add a key to the allow-list that could carry what a GM typed into the generator (`generation`).
- `components/SrdPicker.vue` and `templates/srd-pick.mjs`: the published-monster start (the rules, a CR, a search, one type
  chip at a time; a copy of an SRD monster opened in the editor, `origin: { kind: 'srd', edition, name }`). The search
  forgives a typo on a monster's name only (edit distance 1, or 2 for a word of seven letters or more); every other word
  must match the type, size or CR. A 2014 copy is `exact2014Printing` without its `generation` record. The page carries
  the SRD credit (`maker-srd-credit`) in the workspace's footer.
- `templates/`: plain modules, no Vue, **no model call, nothing from `reskin/generate.mjs`**.
  - `template-sheet.mjs`: `sheetFromTemplate(lineId, cr, { edition })` (a saved sheet from `pickDonor`/`scaleDonor`, in
    2024 or 2014 rules; `origin.edition` is '2014' on a 2014 one), the `origin` record, the six blank kinds stored as
    bracket labels (`[damage type]`), filling them (2014 prose in lower case), the one-type twin behind "No second
    type". Every helper reads rows in either page shape (`textOfRow`). A row's limit is in its name ("Area Nova
    (Recharge 5-6)"); the library adds it to template sheets saved before 15 December.
  - `template-2014.mjs`: a template row in 2014 rules, with no model call: hand-written 2014 sentences (SRD 5.1 idiom)
    for the rows the generator's grammar pass cannot finish, keyed by the exact 2024 sentence, else the pass itself with
    the blanks standing in as words. A new row the pass cannot finish fails the guard in
    `templates/__tests__/templates-2014.spec.js`: write its 2014 sentence there.
  - `template-catalog.mjs`: each card's numbers come from the sheet it opens.
  - `template-copy.mjs`: the authored words (family lines, card lines, "Plays like", search tags, and the 93 "Built from" origins). Never
    derive these from ability text.
  - `what-fits.mjs`: the signature slot's figures, by trial with the page's own balance check.

## Rules that stand

- A template's sheet arrives with **no arithmetic finding** (hit points pinned to the hit dice, the Spellcasting row in
  the page's own form). Test 1 in `templates/__tests__/creature-templates.spec.js` holds it for 24 lines × CR 1 to 30.
- A template's sheet is **never saved nameless**: it arrives as "Unnamed Grappler" (`workingNameOf`), a second in the
  same folder takes the lowest free name ("Unnamed Grappler 2"; a name freed by a rename is used again), and a "placeholder name" tag sits by the name box until the GM renames it (Kenji, 13 December).
- A card's "original CR" is the **named monster's published CR** (`printCrOf`, from our SRD data), never the template's own:
  a template is a design written after its origin, at a CR of its own. An origin that blends several monsters names no
  adjustment and says nothing about scale (Kenji, 13 December).
- **A maker offers every choice the rules have** (Kenji, 15 December): the template condition blank offers every condition
  but Exhaustion (levels) and Grappled (an escape DC its sentences have no place for), Prone without a duration; the save
  form every limit print uses (to 5/Day, the recharge on a rest) and every area shape; the spell form filters the SRD
  list by level and school (the sheet's edition's). Never narrow a list to keep a sheet "balanced": the balance check
  says what a choice costs.
- **Fix buttons beside an arithmetic finding** (`findingFixes` / `applyFindingFix` in `format-2024/sheet-edit.mjs`): a saving
  throw offers its modifier and its modifier plus PB; initiative only sets its score to 10 + its bonus (in 2024 the
  bonus need not be the DEX modifier, and no fix offers it); PB and XP from the CR. Never applied on their own, no "fix
  all" (Kenji, 14 December).
- **What the balance check counts on a pasted sheet, and what it names instead** (Kenji, 27 December;
  `plans/HANDOFF-balance-check-homebrew-order-2026-12-27.md`, `…/HANDOFF-check-upcast-and-audit-followups-order-2026-12-27.md`).
  Counted: bonus-action attacks and routines of the sheet's own attacks (every round, or the rounds a limit allows); every
  "Spellcasting" and "Innate Spellcasting" row; a spell at the level it is cast at (a "(level N version)" note, a slot
  spent on a lower spell); a save in Actions the Save form does not fit, read from its sentence; a row in the other
  edition's wording; a Multiattack the form's reader cannot read, priced by its parts on the page's copy only
  (`format-2024/routine-read.mjs`, 28 December: the 2014 Tarrasque's bite, claws, horns and tail, not five bites; an
  alternative in a later sentence, "Alternatively, it makes two bomb attacks", priced when it is the better; "only one of
  which can be a bite" as a bite and the best other attack). Still on the old fallback: the 2014 Medusa's "either …--…--or …". A legendary action that makes an attack with a choice ("makes one
  claw attack or tail attack") is priced the same way, at the better attack (the Tarrasque's three legendary claws). A Multiattack that "uses" a row, or
  one of several ("and uses Fling, Lightning Strike, or Swallow"), adds the best save among them, priced as the form's own
  "and uses X"; a legendary action that "uses Lightning Strike" is priced as that save (the uses-a-row order, 29 December:
  the 2024 Kraken 48 → 183). Named beside the damage figure instead of counted: a bonus-action save the form does not fit, any
  other row whose dice are damage that no read counts, and a spell with no figure. A GM's "counts as 0" takes any row
  out. **Defense is hit points and Armor Class only** (Kenji: defensive features are not weighed, because published
  monsters with them carry the same numbers); the Defense and Offense tiles' tooltips say what is not weighed, never at
  rest in the panel (the full check must fit the side panel with no scrolling, 3 December).
- Measure the check with `node --import ./scripts/alias-loader.mjs scripts/measure-check-thirdparty.mjs` (the four
  homebrew fixtures, and 1,527 third-party monsters from the Open5e API, downloaded to the git-ignored `scripts/.cache/`;
  its control is the SRD through the same converter). Every published monster's five numbers are pinned by
  `format-2024/__tests__/published-check-guard.spec.js` against a baseline written by `scripts/snapshot-published-check.mjs`;
  a move is named there, with its before and after, or the guard fails.
- The page word is **"creature template"** (the owner, 13 December), never "body" or "archetype".
- Measure with `node --import ./scripts/alias-loader.mjs scripts/measure-maker-templates.mjs`.
- End to end: `tests/lifecycle/maker-templates.spec.js`, `maker-template-sheet.spec.js`; each asserts no request reaches
  the AI proxy.
