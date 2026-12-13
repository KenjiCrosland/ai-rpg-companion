# Order: the maker, start from a creature template (M3)

**For:** Opus, building. **From:** Fable, 13 December 2026. **Owner's word:** the boards are approved ("I really like
it", then "ok go", 13 December). **Plan:** `plans/PLAN-statblock-maker-2026-12-11.md`, part M3.
**Not committed; commit on Kenji's word.**

**The boards (build what they draw):** https://claude.ai/artifact/A6PaUt7hreHA99XdUR6t3g, read with the Artifact tool:
`project/MakerCatalog.dc.html` (the catalog) and `project/MakerBody.dc.html` (a template opened in the editor).
**The brief:** https://claude.ai/artifact/Q36KL1xF6x4XRN4Myvu3nm, sections "Body catalog" and "Copy deck › Body catalog".
Where the boards and the brief differ, the boards win; section 8 lists every difference.

## 0. What this builds, in one paragraph

A GM on the maker page picks **"Pick a creature template"**, sets a CR, and sees 24 cards, each already scaled to that
CR with its real numbers. "Open in editor" builds a sheet with **no model call**, saves it to the shared library and
opens it in the sheet editor. The sheet arrives with placeholder row names, a few **blanks** (a damage type, a
condition, a thrown object, spells) the GM fills from pickers, and an empty **signature slot** that says how much
damage fits at this CR. The page word is **"creature template"** (the owner, 13 December); never "body" or
"archetype" on the page.

## 1. Order of work, and what waits on what

| Part | What | Needs |
|---|---|---|
| **1** | The pure modules: a template as a saved sheet, the catalog's card data, the blanks, "what fits" | nothing; can be built now |
| **2** | The catalog screen on the maker page | M1's maker page (`plans/PLAN-statblock-maker-2026-12-11.md`, M1; not built yet) |
| **3** | The opened sheet: the note, the blanks panel and in-row pickers, the signature slot, no AI buttons | M1's page; touches `SheetEditor.vue` |

M1's remainder comes first (the generator onto `useStatblockLibrary`, the shared workspace, the empty maker page). If
Kenji says "go opus" before M1 is done, build M1, then Part 1, 2, 3. Part 1 may be built before M1 if that is
convenient: it needs no page. One report per part in `scripts/smoke-evidence/`, the cadence after each part, and stop
for Kenji's word before each commit.

## 2. Measured before this order (re-run it; do not trust this table from memory)

`node --import ./scripts/alias-loader.mjs scripts/measure-maker-templates.mjs` (a prototype, to measure with; once
Part 1 exists, point this script at the product module and delete its own copy of the builder).

| Fact | Number |
|---|---|
| Templates in the engine; reached by 24 lines × CR 1 to 30 | 93; all 93 |
| Sheets the page's balance check reads | 720 of 720 |
| Arithmetic findings if the sheet keeps the template's own hit points and hit dice | hit dice 620, spell DC 13 |
| …with hit points pinned to the hit dice (as the generator does at `reskin/generate.mjs:9802`) | hit dice 0, spell DC 13 |
| Blanks outside the signature slot, by kind | damage type 1,631 · second damage type 709 · condition 116 · thrown object 60 · at-will spells 106 · daily spells 106 |
| Blanks per sheet | 1 to 7, median 4 |
| Rows with a second damage type; of those with no one-type twin (`text_noRider`) | 679; 0 |
| A blank stored as a bracket label reads the same in the balance check as the engine's token | 720 of 720 |
| Damage per round outside the band | 8 of 720, all the warden (CR 6 to 9, 11, 12, 15, 16), all below. By design: it is a guardian with `dpr_scale` under 1. Leave it; the card says so (section 4.3) |
| The CR 5 grappler | AC 14, HP 97 (13d8 + 39), damage 34 against a typical 34, band top 48.28 |
| What fits its signature slot, by trial with the page's own check | 14 more every round · 77 on a Recharge to one creature · 38 to each creature in an area |

Also checked by hand:
- **The generator can't build these sheets** (`generateReskin` refuses placeholder names on purpose). Use `pickDonor`
  and `scaleDonor` (`reskin/scale.mjs`) directly. **Do not import `reskin/generate.mjs` into the maker's bundle.**
- **`{save_stat}` appears only inside the signature slot row**, which is dropped. So there are six blank kinds, not seven.
- **The page's row reader does not read a row while it holds a blank** (it is not a damage type yet). The balance
  check still prices it from the sentence. Once filled, most rows read; the ones that don't are the reader's known
  gaps on generated sheets too (not this order's work).
- **The template's Spellcasting row is not one the editor's spell form reads**: it has no "+N to hit with spell
  attacks", and on 13 sheets its DC is not the named ability's. Section 3.4 fixes both in the builder.
- **The editor's Re-roll and "Re-roll all / Generate" are model calls** (`SheetEditor.vue`, `rerollRow`, `rerollAll`).
- **The Add attack form opens at 1d6 and the Add save form at 2d6** (`newAttackFields`, `newSaveState`), whatever the CR.

## 3. Part 1: the pure modules

New folder `src/tools/statblock-maker/templates/` (the maker's folder; M1 fills the rest of it). Plain modules, no
Vue, no model call, nothing imported from `reskin/generate.mjs`.

### 3.1 `sheetFromTemplate(lineId, cr)` → a saved 2024 sheet

The shape the generator saves (see the object built at `reskin/generate.mjs:6672`, and `scripts/measure-maker-templates.mjs`
for a working prototype):

- **From the template:** `ac`, `speed`, `stats`, `saves` (the six modifiers, proficiency added for the template's
  save abilities), `skills`, `pb`, `cr`, `cr_str`, `xp`, `challenge_rating` (the same string the generator stamps),
  `initiative_bonus`, `initiative_score`, `format: '2024'`.
- **Hit points:** `hp_formula = hpFormulaFor(scaled.hp, 'Medium', CON modifier)` and `hp` = that formula's average,
  rounded down. This is the generator's own step. The sheet must arrive with **no arithmetic finding**.
- **Identity fields the template does not carry:** `name: ''`, `size: 'Medium'`, `type: ''`, `alignment: 'Unaligned'`,
  `senses: 'Passive Perception N'` (10 + the Perception bonus in `skills`, else 10 + WIS modifier, as the generator
  computes it), `languages: 'None'`. The board shows the name and type as empty fields with placeholders.
- **Rows:** every row of the scaled template except the signature slot (`wildcard_slot`), keeping `name`, `text`, and
  `gate` where present, each with a stable row id (`ensureRowIds`). Do not carry the engine's other row keys
  (`imposes`, `rules`, `engine`, `engulf_engine`, `attacksPerRound`, `gated_on`, `text_noRider`) onto the saved row.
  "Legendary Action Uses: 3" stays a row, as on generated sheets.
- **Blanks** are stored in the row's text as bracket labels, exactly these six:
  `{damage_type}` → `[damage type]`, `{damage_type_2}` → `[second damage type]`, `{condition_minor}` → `[condition]`,
  `{projectile}` → `[thrown object]`, `{spell_at_will}` → `[at-will spells]`, `{spell_daily}` → `[daily spells]`.
  What the GM sees in the text box is what is stored, and an unfilled blank exports as readable words. Finding a
  blank is finding one of these six literal labels; that is a closed list we wrote, not a word rule about what a GM
  meant. A GM who types over a label by hand has filled it.
- **`origin`** on the sheet: `{ kind: 'template', line, template, authored_cr, scaled_cr, per_hit, slot: 'open', note: 'open' }`
  (`per_hit` is `scaled.per_hit`; `slot` and `note` are what the editor reads to show the signature slot and the
  "About this template" note). It must survive an edit and a save, a reload, a move to a folder, and export/import
  through the data manager. Check each; `update()` in `useStatblockLibrary` only deletes `other_edition`.
- **Deterministic:** the same line and CR give the same sheet, byte for byte, every time.

### 3.2 The one-type twin of a second damage type

Every row with `[second damage type]` has a twin sentence in the template (`text_noRider`: one damage type, bigger
dice, the same total). The module exposes `oneTypeTextOf(sheet, rowId)`: rebuild the sheet from `origin.line` and
`origin.scaled_cr` (it is deterministic and instant), find the row with that id, and return its twin with the same
bracket labels, or null. Return null as well when the stored row's text is no longer its arrival text with labels
filled from the page's closed damage-type list (`DAMAGE_TYPES` in `row-fields.mjs`): the GM has edited the sentence,
and replacing it would lose their words. No twin text is stored on the sheet.

### 3.3 The blanks

`blanksOf(sheet)` → for each kind still present, the places left (`{ section, rowId, count }`). The panel counts
**what is left**: the board's "2 blanks left to fill", and per kind "N places". The board's "2 places, 1 filled"
needs the arrival sheet to compare with, rebuilt as in 3.2: show "filled" only while that rebuild still has the same
row ids, otherwise just the places left.

`fillBlank(sheet, { kind, value, rowId? })` → a new sheet with that label replaced in one row, or in every row when
no `rowId` is given ("Use for every blank"). Values by kind:

| Kind | Control | Values |
|---|---|---|
| damage type | select | the page's `DAMAGE_TYPES` (13) |
| second damage type | select | "No second type", then the 13. "No second type" swaps the row to its one-type twin (3.2), keeping a main damage type already picked. Not offered when 3.2 returns null |
| condition | select | Prone, Poisoned, Deafened, Frightened: the generator's `CONDITION_MENUS.condition_minor`. Author the four in the maker's module and add a unit test that the list equals the generator's (the test may import `reskin/generate.mjs`; the module may not) |
| thrown object | text box | free text, written into the sentence as typed ("a boulder", "its spear") |
| at-will spells, daily spells | "Choose spells" | opens the editor's existing spell form for this row (3.4) |

### 3.4 The Spellcasting row arrives in the page's own form

For a template with Spellcasting, write the row's lead with the page's own writer (`spellcastingLead` in
`row-fields.mjs`), on the highest of the creature's Intelligence, Wisdom and Charisma, so the DC and the spell attack
bonus are that ability's (this removes the 13 spell DC findings). Below it, the two list lines with their labels:
`- **At Will:** [at-will spells]` and `- **1/Day Each:** [daily spells]`. "Choose spells" opens the spell form
(`spell-edit.mjs`, panel kind `spell`) with that ability chosen and no spells; Done replaces the row with what the form
writes. This is the one place a form opens on a row that already exists; it is a blank being filled, not an edit.
**If the spell form cannot be opened this way without changing how it behaves on the generator page, stop and report
before changing it.**

### 3.5 The catalog's card data

`catalogAt(cr)` → 24 entries in `LINES` order, each computed **from the built sheet itself**, so a card can never
disagree with what opens:

- `id`, `family`, `style`, `jobs` (from `shelfFor` in `route.mjs`, which returns the lines that do each job; the
  brief says Artillery is the hurler, the archer and the three casters, and Controller the grappler, the hurler and
  the three casters. Read what `shelfFor` returns and use that; do not retype the lists),
- `ac`, `hp`, and damage per round from `balanceCheck` on the built sheet,
- the composition line, a plain function of the template's `ac_offset`, `hp_scale` and `dpr_scale`: "AC 2 below
  baseline, about 10% more hit points" (omit a part under 5%; "Baseline AC" when the offset is 0; the warden reads
  "about 20% less damage"),
- the kit line, a plain function of the built sheet's rows: each row's placeholder name, with the conditions it
  imposes from the template's `imposes` field, and its section when it is not an action ("Swallow as a bonus
  action"), ending "one signature slot for you to write". The board's kit lines were hand-written to show the
  intent; the function's wording may differ. Put all 24 at CR 5 in the report for Fable to read,
- the scaling badge, only when `authored_cr` differs from the CR ("Scaled up from CR 3", "Scaled down from CR 13").

**Labels renamed by the owner, 13 December (after the build):** "Think of" is **"Plays like"** (published monsters that play like the whole line, the same at every CR) and the origin line is **"Built from …"** (the stat block this CR's sheet was copied from; it changes with the CR). Then, the same day: the line reads **"CR 5 template built from Hill Giant"**, or when the template was scaled **"CR 5 template built from Spirit Naga (adjusted -3 CR from original CR 8)"** (the CR the GM picked first, the template's own CR last; the owner's correction); an original design reads **"CR 5 template, original design"**, with no adjustment (`builtFromOf` in `template-catalog.mjs`), on the card, the sheet's note and the line above the sheet bar; the card's separate scaling badge is gone (the same fact twice). The origins are stored as what follows "built from" ("Hill Giant", "an original design"); the old "Shaped like …" / "Original design" wording below and in section 9 is that of the first build.

**Authored copy, one file** (`template-copy.mjs`), never derived from ability text:

- Per line (24): the GM-facing line, "Plays like" examples, and a `tags` list for search ("grapples", "flies",
  "ranged", "swallows", "spells", "breath", …). The lines and examples are in section 9; write the tags.
- Per family (5): the family line, section 9. Swarm, Ooze and Dragon have one template each and no family line.
- Per template (93, keyed by the template's id): the origin. For the 53 with a `cite`, a short GM-worded "Shaped like
  …" line written by hand from the `cite` note (do not parse `cite`; it is an engineer's note); for the 40 marked
  `invented`, "Original design". A unit test: every template id has an entry, "Original design" exactly where
  `invented` is set. The 24 used at CR 5 are on the board; write the other 69 in the same voice and list all 93 in
  the report for Fable to read. **Do not edit `donors.mjs`.**

### 3.6 What fits in the signature slot

`whatFits(sheet, edition)` → `{ everyRound, recharge, rechargeArea }`: the largest whole number of damage that keeps
the sheet's damage per round **inside the band** when added as a declared row (`row.declared`, stage 5), found by
trial with the page's own `balanceCheck`:

- `everyRound`: a Bonus Actions row, `{ damage: x, area: false, often: 'round' }`.
- `recharge`: an Actions row named with "(Recharge 5-6)", `{ damage: x, area: false }`.
- `rechargeArea`: the same with `area: true` (the figure is per creature).

Use a binary search; the verdict is monotonic in x. All three are 0 when the sheet already reads over. Never work the
figure out from the band by arithmetic: the check's own read is the only source. Measure how long one call takes on
the CR 20 dragon and put it in the report; if it is over about 30 ms, the editor computes it when the slot opens and
after an edit settles, not on every keystroke.

### 3.7 Part 1 tests (behaviour on the finished sheet; none on copy we wrote)

1. All 24 × CR 1 to 30 build; the balance check reads each; **no arithmetic finding on any**.
2. No engine token (`{…}`) is left anywhere on any sheet; no row is the signature slot; every row has an id.
3. Deterministic: two builds are deep-equal.
4. Filling every blank on every sheet (each damage type picker to a type, the condition, a thrown object) leaves the
   five balance-check values unchanged, and leaves no bracket label outside the Spellcasting row.
5. "No second type" on every row that offers it: no `[second damage type]` left in that row, a main type picked
   before is kept, and the sheet's damage per round stays inside the band wherever it was inside before.
6. After a hand edit to a row's sentence, `oneTypeTextOf` returns null for it.
7. `whatFits`: for the 24 at CR 1, 5, 10 and 17, a declared row at each returned figure keeps damage per round
   inside the band and at the figure plus one does not; all three are 0 on a sheet made to read over.
8. The Spellcasting row of every template that has one, once its two lists are filled through the form's own
   writer, is read back by `readRow`, and the sheet has no spell DC finding.
9. `catalogAt(5)`: 24 entries; each card's AC, hit points and damage equal the built sheet's; the jobs match `shelfFor`.
10. `origin` survives `update()`, a storage round trip through `writeLibrary` and `load`, and a folder move.

Mutation proofs (run each filter unmutated first and print its counts): the hit point pin removed → test 1 red;
the slot row kept → test 2 red; a token left unlabelled → test 2 red; the twin swapped without carrying the main
type → test 5 red; `whatFits` returning the figure plus one → test 7 red.

## 4. Part 2: the catalog screen (board `MakerCatalog.dc.html`)

On the maker page's first screen, the third start is **"Pick a creature template"** (replacing the older mockup's
"Official monster"). Selected, it shows the panel the board draws:

1. **Challenge rating**: a select listing every CR from 1 to 30, opening at 5. Changing it rebuilds every card.
2. **Search** (placeholder "Grapples, flies, ranged"): a plain case-insensitive match of the typed text against each
   card's own shown text and its authored tags. No synonyms, no word table.
3. **Chips**: All 24, one per family, then "By job": Artillery, Controller. One chip active at a time.
4. The note under the chips, as the board words it (templates are scaled to the CR, any CR from 1 to 30 works, they
   are written in the 2024 rules, instant and free).
5. **24 cards** grouped under family headings with the family line, each as the board draws it: name, scaling badge,
   line, "Plays like", the three numbers, the composition, the kit, "Built from", **Open in editor**.
6. **Open in editor**: `sheetFromTemplate`, save it to the shared library in the current folder (through
   `useStatblockLibrary`), select it, and open it in edit mode with the balance check showing. The library row shows
   the placeholder the page uses for a sheet with no name yet (decide one wording with M1's blank-sheet start and use
   the same in both).

Templates are 2024 rules only in this build. Leave the first screen's rules choice as M1 and M2 built it; when it is
on 2014, the template start still opens a 2024 sheet and the note says so. Do not convert (converting spends a
generation today).

End-to-end tests (Playwright, mocked suite; **the page must make no request to `/api/ai/*` in any of them**, asserted):
pick the template start, change the CR and see a card's numbers change to the built sheet's; filter by a family chip
and by Controller and count the cards; search "grapples"; open the grappler at CR 5 and find a saved sheet in the
library with AC 14 and 97 hit points; reload and it is still there; the daily generation count did not move.

## 5. Part 3: the opened sheet (board `MakerBody.dc.html`)

All of this is on the **maker page only** and only for a sheet whose `origin.kind` is `'template'`, except 5.5.
A generated sheet opened on the maker page, and every sheet on the generator page, look exactly as they do today.

1. **The origin line** above the sheet bar: "From a creature template · Brute, grappler · CR 5", with the scaling
   badge when it applies.
2. **"About this template"** note, dismissible (✕ sets `origin.note` to closed, for good): the line, the composition,
   the kit, and the placeholder reminder, as the board words them.
3. **The blanks panel** above the editor, shown while any blank is left: the count, then one line per kind with its
   control and **"Use for every blank"** (section 3.3). Under the damage lines, the board's sentence that the template
   asks for two kinds of damage and any other can be typed in. When no blank is left, the panel goes.
4. **In each row that holds a blank**, under its text box: "Blanks in this row" and a picker per blank. Picking
   writes into the row's sentence at once; the text box shows it; the balance check does not move (test 4).
   A row's name that is still the template's shows the **"placeholder name"** tag; it goes when the name differs
   from the arrival name (compare with the rebuilt arrival sheet by row id, as in 3.2).
5. **No AI buttons on the maker page**: the editor's Re-roll, "Re-roll all" and "Generate" are hidden, by the same
   prop M1 adds to hide Regenerate on the cards (one prop, named for what it means, such as `ai: false`). The
   generator page is unchanged. (The owner, 11 December: the maker is not an AI tool; "Draft this for me" is M4.)
6. **The CR control stays** as the editor has it (it moves proficiency and initiative, with its toast). Under it, for
   a template sheet: "To rescale it, pick the template again at another CR."
7. **The signature slot**, a dashed box after the last row of Actions, shown in edit mode while `origin.slot` is open:
   - the heading and the first line, as the board words them;
   - **"What fits at CR N"**: the three figures from `whatFits` on the live draft, updated as the GM edits, and the
     sentence that an ability with no damage doesn't change the check. When all three are 0, say the sheet already
     reads at the top of its band for damage, and that a signature dealing damage will push it over;
   - **"Three questions if you're stuck"**, as the board words them;
   - **+ Write it**: adds an empty freehand row in Actions and puts the cursor in its name;
   - **+ Add attack**: opens the Attack form in place, starting at dice whose average is nearest the template's
     `origin.per_hit` (`attackDamageDiceFor(per_hit, the ability's modifier)`), everything else as the form opens today;
   - **+ Add save**: opens the Save form in place, starting as a Recharge 5-6 area save with damage dice nearest
     `rechargeArea` (`saveDamageDiceFor`); when that figure is 0, as the form opens today;
   - **✕** leaves the slot out. Adding a row through any of the three buttons, or ✕, closes the slot for good
     (`origin.slot` closed on save). Cancelling a form leaves it open.
   The slot is not a row: it is never in `sections`, never exported, never counted by the balance check, and not
   shown outside edit mode.
8. **View mode** (not editing): an unfilled blank shows in the sentence as its bracket label; the sheet bar says how
   many blanks are left and "Edit" opens the editor. Exports print the label as it is.

Changes to `SheetEditor.vue` must leave the generator's behaviour untouched: every existing end-to-end test passes
unchanged, and that is the gate.

End-to-end tests (mocked suite, no AI request in any): open the grappler at CR 5; the panel says 2 blanks; "Use for
every blank" with Fire fills both places of the damage type and the panel says 1; "No second type" on the attack
leaves one damage in its sentence and the panel goes; the balance check's damage read is inside the band before and
after; rename "Melee Attack" and the Multiattack follows (Part C2 already does this; assert it here) and the
placeholder tag goes; the slot shows 14 / 77 / 38 on arrival (read the three figures from the page and compare them
with `whatFits` run in the test, not with numbers typed into the test); "+ Add save" opens the Save form with a
Recharge 5-6 gate; Done adds the row, the slot is gone, the damage read is still inside the band; save, reload, edit
again: the slot stays gone and the note stays dismissed; no Re-roll button anywhere in the editor; on the generator
page a generated sheet still shows Re-roll. A caster at CR 5: "Choose spells" opens the spell form, two spells in
each list, Done, and the row reads as the form writes it. Two sheets, an unsaved edit on one, select the other:
the unsaved-changes guard, as on the generator (the bug of 3 December).

Mutation proofs: the maker's AI prop ignored → the Re-roll test red; the slot written into `sections` → the export
test red; `origin.slot` not saved → the reload test red.

## 6. Cadence and stop points

- After each part: `npx jest src/tools/statblock-generator src/tools/statblock-maker src/util src/components src/parchment src/composables --maxWorkers=2 --silent`,
  `npm run build`, `npm run test:e2e:mocked`. Part 1 touches no generation code; if any file under `reskin/` or
  `format-2024/` changes after all, run both replays (the GM forty 39 of 39, the canary forty 38 of 38).
- Read `parchment.md` before styling; tokens only. The boards' colours are the mockup's; use the system's tokens.
- **Stop and report, do not improvise, if:** a sheet cannot be made free of arithmetic findings; the spell form
  cannot take the template's row (3.4); `origin` is lost somewhere in the library (3.1); the editor change needs a
  generator test edited; or a control is needed that neither board shows.
- Reports: `scripts/smoke-evidence/HANDOFF-maker-templates-part-{1,2,3}-report-2026-12-…md`, each with what changed,
  the measuring script's output, the tests and mutation proofs with counts, and anything done beyond the order.

## 7. Not in this order

The ability library picker and "Draft this for me" (M4, premium); "Have AI reskin this for my concept" (no handoffs
before the first release, the owner, 11 December); templates below CR 1; 2014 template sheets; rescaling an edited
sheet; a "Judged as" control; any change to the templates, the scaling, or the generator.

## 8. Where the boards differ from the brief, on purpose

| Brief | Boards (build these) | Why |
|---|---|---|
| "Pick a body" | "Pick a creature template" | the owner, 13 December |
| No CR control on the sheet | The editor's CR control stays, with a line on rescaling | it already exists and is tested; removing it for one kind of sheet is more code, and the owner saw the board |
| "Draft this for me · uses 1 generation" on the slot | Write it, Add attack, Add save; no AI | the maker is not an AI tool in its first release (11 December) |
| Six token kinds including save ability | Six kinds, with a second damage type and no save ability | measured: the save ability sits only in the dropped slot row |
| The slot is "yours to write" and nothing else | "What fits", three questions, forms that open sized | the owner asked for help that is not a template library (13 December) |
| "Use fire for every blank" | "Use for every blank" beside the picker | one control for any choice |

Two things the owner has seen on the boards but not been asked about one by one; tell him in the Part 3 report so he
can overrule: "No second type" in the second damage picker, and the ✕ that leaves the signature slot out.

## 9. Authored copy for `template-copy.mjs`

Family lines: **Brute** "Hits hard up close and soaks damage, but is easy to hit." · **Skirmisher** "Mobile. Strikes
and moves on, with average armor and hit points." · **Lurker** "Strikes from hiding. Dangerous first, fragile once
found." · **Caster** "Magic from a distance. Fragile up close." · **Defender** "Hard to hit. Holds ground and protects
others."

| Line id | Card name | Line | Plays like | Origin of the CR 5 pick |
|---|---|---|---|---|
| brute | Plain | A plain bruiser. Big weapon or big limbs, stands and trades blows, no trick. | Ogre, Hill Giant, Minotaur | Shaped like Hill Giant |
| brute-charger | Charger | Runs prey down. A straight rush that hits hardest at the end, then gores and tramples the fallen. | Gorgon, Rhinoceros, Triceratops | Shaped like Gorgon |
| brute-grappler | Grappler | Seizes and holds. Jaws, coils, or a maw that grabs, swallows, or drags prey in. | Roper, Giant Constrictor Snake, Otyugh, Purple Worm | Shaped like Giant Crocodile's jaws with Giant Toad's swallow |
| brute-juggernaut | Juggernaut | A made thing of stone or metal. It can't be reshaped and breaks what it walks through. | Stone Golem, Iron Golem, Animated Armor | Shaped like Flesh Golem |
| brute-regenerator | Regenerator | Its wounds close as fast as they open. Only its bane stops the healing. | Troll, Hydra | Shaped like Troll |
| skirmisher | Plain | A mobile hit-and-run attacker. Darts in, darts out, and fights well in a pack. | Wolf, Gnoll, Hobgoblin | Shaped like Vampire Familiar |
| skirmisher-mounted | Mounted | A rider, or a beast carrying one. Speed and ride-down attacks that carry it past the target. | Knight on a warhorse, Centaur, Wight cavalry | Original design |
| skirmisher-skulker | Skulker | A sneak with a solid body. Hides, strikes with advantage, and vanishes. | Assassin, Doppelganger, Goblin Boss | Shaped like Phase Spider and Blink Dog |
| skirmisher-hurler | Hurler | A thrower. Boulders, spears, nets, or javelins from a creature that fights at range with its arm. | Hill Giant with rocks, Cyclops, a net-thrower | Original design |
| skirmisher-archer | Archer | A shooter. Bows, crossbows, or slings, and it keeps its distance. | Scout, Spy, a kobold sniper | Shaped like Scout and Spy |
| skirmisher-shifter | Shifter | A creature of two forms. Some attacks belong to one form only. | Werewolf, Weretiger, Doppelganger | Shaped like Werewolf and Weretiger |
| skirmisher-winged | Winged | A flyer. Dives, swooping strikes, and attacks on the wing. | Griffon, Wyvern, Peryton | Original design |
| lurker | Plain | A stalker. Hidden or invisible, one devastating opening strike, then it hides again. | Invisible Stalker, Hunter Shark, Displacer Beast | Shaped like Phase Spider |
| lurker-phantom | Phantom | An incorporeal spirit. Drifts through walls, drains the living, and can't bear the light. | Ghost, Wraith, Specter, Shadow | Shaped like Wraith |
| lurker-trap | Trap | It is the ambush. Looks harmless or holds still until prey is close, then springs. | Mimic, Piercer, a perched Gargoyle, Trapper | Shaped like Roper |
| caster | Plain | Fragile ranged magic. Bolts, blasts, and a spell list, kept at a distance. | Mage, Archmage, Flameskull | Shaped like Mage |
| caster-binder | Binder | A hexer. Curses, rays, and conditions over raw damage. It wins by taking actions away. | Green Hag, Night Hag, a witch or warlock | Shaped like Spirit Naga |
| caster-warpriest | Warpriest | An armored battle-cleric. Weapon strikes that carry holy or profane energy. | Priest, War Priest, a paladin-shaped fiend | Shaped like Priest |
| defender | Plain | A soldier or bodyguard. Shield and armor, holds the line, punishes anyone who moves past. | Knight, Guard Captain, Veteran | Shaped like Guard Captain |
| defender-leader | Leader | A commander. Its signature is what it does for allies: an aura, a parry, a captain among troops. | Hobgoblin Captain, Bandit Captain, Pirate Captain | Shaped like Hobgoblin Captain |
| defender-warden | Warden | A made or risen guardian bound to a charge. It shields something specific with its own body. | Shield Guardian, Helmed Horror, a tomb golem | Original design |
| swarm | Swarm | A mass of small creatures acting as one. It occupies space and weakens when bloodied. | Swarm of Insects, Swarm of Bats, Swarm of Ravens | Shaped like Swarm of Crawling Claws |
| ooze | Ooze | An amorphous body with no fixed shape. It corrodes or engulfs and squeezes through cracks. | Black Pudding, Gelatinous Cube, Ochre Jelly | Shaped like Black Pudding and Gelatinous Cube |
| dragon | Dragon | A true dragon. Breath weapon, flight, and frightful presence in one body. | Adult Red Dragon, Young Green Dragon, a wyrmling | Shaped like the wyrmlings |

The "Origin of the CR 5 pick" column was written by Fable from each template's `cite` at CR 5 for the board, and
checked against `cite` and `invented` on 13 December (24 of 24 agree). The other 69 templates are yours to write; the
data wins over this table if a template changes.
