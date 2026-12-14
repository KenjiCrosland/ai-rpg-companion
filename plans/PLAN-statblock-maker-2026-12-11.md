# Plan: the stat block maker (start from an archetype, or paste a block)

**For:** Kenji, then Fable (review on 13 December), then Opus building. **From:** Opus, 11 December 2026, at the
owner's ask: "maybe we get started on the maker? Separate tool, separate route. let's plan it out building it from
archetype or pasting an existing block; day after tomorrow we can go over the results with fable."
**Read first:** the owner's brief, "Statblock generator and maker: presentation and transparency brief" (1 December,
https://claude.ai/artifact/Q36KL1xF6x4XRN4Myvu3nm), sections "Maker page", "Body catalog", "The shared sheet and the
balance check", "Copy deck › Maker", "Build order and scope"; and the page mockups
(https://claude.ai/artifact/A6PaUt7hreHA99XdUR6t3g: `project/Maker.dc.html`, `project/MakerSheet.dc.html`).

## 1. What the maker is (from the brief)

A second page for a GM who already has a stat block or wants to build one without AI. They start one of two ways,
land on the same sheet the generator produces, and see the balance check as they edit. Building, checking and
exporting are instant and free with no daily limit. AI is offered only where it helps: reading a paste the parser
can't, or drafting an ability.

- **Paste a stat block** (the brief's Release 2): paste text, see what was read, open it in the editor.
- **Start from an archetype** (the brief's "body catalog", Release 3): pick a role and style at a CR; the body opens in
  the editor, already scaled, with its blanks for the GM to fill.
- (The brief also has a **blank sheet** start; it is nearly free once the page exists. Included unless you say no.)

**Separate tool, separate route** (the owner, today): its own tool folder, its own page id and WordPress template,
its own URL. It shares the saved library (`monsters` in localStorage), the sheet, the editor, the balance check and
the exports with the generator. The generation pipeline does not change.

## 2. What already exists (checked today)

| The maker needs | Exists | Where |
|---|---|---|
| The sheet, the sheet bar, the editor with every row form | yes | `components/Statblock2024.vue`, `SheetBar.vue`, `SheetEditor.vue` (built 3 to 11 December) |
| The five-stat balance check, against SRD medians and the card, both editions, with "not enough info yet" | yes | `format-2024/balance-check.mjs`, `BalanceDetails.vue` |
| A CR control in edit mode that moves proficiency and initiative | yes | `sheet-edit.mjs` `changeCr`, with a toast |
| One-click arithmetic fixes, jump from a finding to its row | yes | the sheet bar and the editor |
| A paste parser that reads clean text, detects the edition and lists what it couldn't read | yes | `statblock-converter/statblock-text-parser.mjs` `parseStatblockText` |
| An AI read for a paste the parser can't read | yes | the same file, `buildStatblockParsePrompt` / `modelFromLLMParse`, used by the converter page |
| The 24 archetype bodies, and the code that picks and scales a template to a CR | yes | `reskin/route.mjs` `LINES`, `reskin/scale.mjs` `pickDonor` / `scaleDonor` |
| A sheet built from a scaled body with no model call, its blanks left for the GM | **not yet** | the generator fills a body's blanks from the concept with model calls |
| A page that shows the library and the sheet without the generator's form | **not yet** | all of it is inline in `StatblockGenerator.vue` (2,897 lines) |

## 3. The decision this plan needs: how the two pages share the library and the sheet

The generator page holds the library sidebar (folders, rename, move, delete, the data manager), the sheet with its
bar, the balance panel beside it, edit mode, the CR toast and the exports, all in one 2,897-line file. The maker
needs all of that and none of the generation form.

- **A. Extract a shared workspace** (recommended). Move the library and the sheet out of `StatblockGenerator.vue`
  into components both pages mount; each page keeps only its own first screen. The cleanest result, but it touches
  the generator's largest file, so it is done in its own part, with the generator's end-to-end tests as the gate.
- B. A mode on the generator page. Less code moved, but the maker is not a separate tool and the generator file grows.
- C. Copy the parts into a new page. Fastest to start, and two copies of the library to keep in step. Not recommended.

## 4. The parts, in order

Each part: the cadence (unit tests, build, end-to-end, both replays when generation code is touched), a report in
`scripts/smoke-evidence/`, a row in `scripts/smoke-evidence/AUDIT-stage-6-and-maker-2026-12-13.md`, and a commit on Kenji's word.

**M0. Measure (no product code).** Three answers before building:
1. *The paste parser on real blocks*: render every SRD 2014 and 2024 monster as plain text, parse it back, and
   compare. How many read in full; what is missed, by field. (The brief's own test.)
2. *An archetype body with no model call*: for each of the 24 bodies at CR 1, 5, 10 and 15, scale it and build a
   sheet with its blanks left blank. Does the balance check read it? Which blanks remain (damage type, save ability,
   condition, projectile, spells, and the identity fields), how many per sheet? Where in the engine does that sheet
   come from today, and what is missing to make it without the model?
3. *The shared workspace*: list what `StatblockGenerator.vue` owns, line ranges by responsibility, and what each
   part reads from the generator's state. This is the map for M1.

**M1. The maker page, empty, and the shared workspace.** Measured in M0.3 (`scripts/smoke-evidence/MAKER-m0-measured-2026-12-11.md`):
the extraction is a library composable (one writer for `monsters` that keeps the count fields, select, move, delete,
the deep link) and a workspace component (sidebar library, sheet area, sheet bar, balance panel, phone layer, exports,
the unsaved-changes guard) that both pages mount. The generator passes its generation state in; the maker passes
none. The cards get a prop to hide Regenerate. Done in two commits: the extraction with the generator unchanged to a
visitor, then the maker page on top. The new tool folder (`src/tools/statblock-maker/`), its
entry, its page ids (`statblock-maker`, `statblock-maker-premium`), its WordPress templates (the brief's title,
headline, description and plain line), the dev switcher, and the tool dropdown and cross-links on both pages. The
library and the sheet extracted (decision A), the generator unchanged to a visitor. The page opens on the library
and the first screen of `Maker.dc.html`, the starts not yet wired. Gate: every generator end-to-end test passes
unchanged.

**M1 built 13 December** (Opus): `scripts/smoke-evidence/HANDOFF-maker-m1-report-2026-12-13.md`. The generator's 218 end-to-end tests passed unchanged after the extraction. Four points wait on Kenji there (the URL, the SEO text, no generator link, the two "Coming next" starts).

**M2 has its order (13 December): the paste order of 13 December (retired, built and audited; reports `scripts/smoke-evidence/HANDOFF-maker-paste-part-{a,b,c}-report-2026-12-13.md`; its follow-on is `plans/HANDOFF-maker-paste-5etools-pdf-order-2026-12-14.md`).** It replaces the paragraph below where they differ: no AI read on the maker (the owner, 13 December), eight reading fixes chosen from a measurement of real sites, and "Read:" with counts in place of "Read in full". The M0 note that a rendered page loses its CR line was a test artefact; the real D&D Beyond page reads on all 328.

**M2. Paste a stat block.** As `Maker.dc.html` draws it: the paste box, "Detected: 2014 rules", what was read in
full, Open in editor; when something was not read, the three choices (fix the text, fill it in the editor, have AI
read it). The parser transcribes and never corrects. Lands on the sheet with the balance check open, as
`MakerSheet.dc.html` draws it, Regenerate hidden. Tests: the parser round trip from M0 as a unit test; end to end,
paste, open, edit, save, reload.

**M3. Start from an archetype.** **Boards drawn 13 December by Fable, waiting on the owner**: on the mockup canvas
(https://claude.ai/artifact/A6PaUt7hreHA99XdUR6t3g), `project/MakerCatalog.dc.html` (the catalog, all 24 bodies with
their real numbers at CR 5) and `project/MakerBody.dc.html` (the Brute grappler opened in the editor: the "About this
body" note, the blanks panel, a blank picked in its row, the empty signature slot). Choices on them for the owner to
overrule: the family line beside each heading is new wording; "Shaped like …" needs a GM-worded origin authored per
template (the code has engineer notes only); the sheet keeps the editor's CR control with a line saying to pick the
body again to rescale it; the signature slot offers Write it, Add attack and Add save, and no AI draft (that is M4).
**The owner on the boards (13 December):** "I really like it"; a starting point is called a **creature template** on the page, not a body or an archetype (the boards now say so). Three answers drawn onto the boards the same day: the CR control lists every CR from 1 to 30 (all 24 templates build at each; measured); the two damage blanks are what a template carries (a main type and the type of its extra damage), with a line saying any other damage can be typed in; the signature slot gains help that uses no template and no AI: a "what fits at this CR" line computed from the balance check (how much more damage every round, or how big one Recharge hit, before the check reads over), three plain questions, and Add attack / Add save opening at numbers that fit the CR. He said "ok go" the same day; the order is the creature templates order of 13 December (retired, built and audited; reports `scripts/smoke-evidence/HANDOFF-maker-templates-part-1-report-2026-12-13.md` and `…-parts-2-3-report-…`) (three parts; Part 1 needs no page, Parts 2 and 3 need M1). The boards were corrected from measurement before the order was written: no AI Re-roll on a maker row, hit points as the page will show them (pinned to the hit dice), the real "what fits" figures (14, 77, 38 on the CR 5 grappler), "No second type" in the second damage picker, a ✕ on the signature slot, and a line that templates are in the 2024 rules.
What was true before the boards: **Needs a board first**: the brief says the catalog is not drawn yet, and the
mockup's first screen still shows the older "Official monster" card. Fable draws it on the 13th, from the brief's
"Layout" and "What each card says". Then: the CR control (from CR 1), search, a chip per family plus Artillery and
Controller, 24 cards each with its body line, "think of" monsters, composition and origin; opening a card builds the
sheet with no model call (M0.2's answer), its blanks as visible fill-ins with a picker and "set all", the origin
stored on the sheet, and the signature slot empty for the GM.

**M4. Later, not in this plan:** the ability library picker (premium), "Draft this for me" on an empty slot, the
"Have AI reskin this for my concept" handoff to the generator, bodies below CR 1, a "Judged as" control.

**M0 is done** (11 December): `scripts/smoke-evidence/MAKER-m0-measured-2026-12-11.md`. In short, the paste parser
reads clean text very well and needs work on rendered-page pastes and 2014 spell lists; an archetype body becomes a
checkable sheet with no model call for all 96 tries, but not through the generator (it refuses placeholder names on
purpose); and the extraction is real work, mostly because selecting a sheet writes the generation form.

## 4b. Free and premium (the brief's split; the owner asked, 11 December)

- **Free, no daily limit:** paste, blank, the archetype catalog, building, the balance check, exports, and the AI
  read of a messy paste. M1 to M3 are all free.
- **The freemium step is the ability library** (M4, shipped with or after the catalog): on any ability slot, write
  it, pick from the library, or have AI draft it. The ~24 basic shapes (`reskin/library.mjs`) are free; the full
  305-entry library (`src/data/ability-library.json`, 42 categories, source creature named, packages, search by
  effect) is for patrons. "Draft this for me" uses one generation (5 a day free, unlimited for patrons).
- **Already a patron perk:** library backup and sync.
- **Later, possibly paid:** rescaling a pasted sheet to a new CR (if it needs a model call); batch rescaling an
  encounter to a party's level.
- The brief's open items for the library: which of the two libraries is maintained, GM-facing names for the 42
  categories, and pricing a picked ability onto a sheet the engine did not build (not yet tried).

## 5. Kenji's answers (11 December)

1. **Shared data, two separate pages.** "they should share the same data … the maker is not an ai tool and maybe we
   don't do cross pollination until after the first release. generator is an enhancement to maker. I think we want two
   separate pages for seo purpose." So: decision A (one shared library and workspace), two pages with their own URLs
   and templates, and **no handoffs between maker and generator in the first release** (no "Have AI reskin this", no
   "Open in the generator" links beyond the plain cross-link the brief's copy has; Kenji to confirm that link).
2. **Blank sheet is in**, as the third start.
3. **The AI read of a messy paste is capped at 20 a day**, free, and does not use a generation.
4. **Premium as the brief says**: M1 to M3 free; the ability library is the paid step, with the catalog.

## 5b. The questions as they were asked

1. **Decision A** (extract a shared workspace) or another.
2. **Blank sheet**: in or out of the first version.
3. **The AI read of a messy paste**: the brief says free and not a generation. Keep that, and add the brief's
   suggested quiet daily ceiling on it?
4. **Premium**: is anything in M1 to M3 premium-only, or is all of it free as the brief says?

Opus can start M0 at once: it changes no code and answers the questions M1 to M3 rest on.
