# Order: the maker, paste a stat block (M2)

**For:** Opus, building. **From:** Fable, 13 December 2026. **Owner's word:** "Patterns only but maybe you can search
sites for common formats so we have most of our bases covered", then "yes" to the eight fixes below (13 December).
**Plan:** `plans/PLAN-statblock-maker-2026-12-11.md`, M2. **Measured first:**
`scripts/smoke-evidence/MAKER-paste-formats-measured-2026-12-13.md` (read it before starting).
**Not committed; commit on Kenji's word.**

## 0. What this builds, and what it does not

The maker's second start: a GM pastes a stat block, sees what was read, and opens it as a saved sheet with the balance
check showing. **No AI on the maker** (Kenji, 13 December): the reader is the existing parser
(`src/tools/statblock-converter/statblock-text-parser.mjs`), improved by patterns and by reading the formatting a paste
carries. The "Have AI read it" button on the mockup is **not built**. The converter page keeps its own AI step
unchanged.

The parser reads **layout**, never what a GM meant. If a fix seems to need a rule about wording (which words make a
name, which make a sentence), stop and report: section 2.6 is the route for that case.

## 1. Order of work

| Part | What | Touches |
|---|---|---|
| **A** | The measurement, made repeatable offline | `scripts/measure-maker-paste.mjs` only |
| **B** | The eight reading fixes | the parser, one small new module, two readers in the balance check |
| **C** | The paste start on the maker's page | `src/tools/statblock-maker/` |

One report per part in `scripts/smoke-evidence/`; the cadence after each; stop for Kenji's word before each commit.

## 2. Part A: make the measurement repeatable

Fable's measurement fetched live pages, which a test cannot do and the repo must not hold (some of that text is not
SRD text). Rebuild it from our own SRD data: for each layout below, a small function in `scripts/measure-maker-paste.mjs`
writes an SRD monster **in that site's layout**, and the script parses it and compares it with the data it came from,
as the script already does for its three sources. The layouts, each described in the measurement note with a sample of
its lines:

1. D&D Beyond, 2024 free rules: "AC 17 Initiative +7 (17)"; "HP 150 (20d10 + 40)"; the score table with tabs and the
   ABILITY / SCORE / MOD / SAVE header before each half; "CR 10 (XP 5,900, or 7,200 in lair; PB +4)"; blank lines
   between lines; **the name in capitals**; attacks written "Melee Attack Roll: +4, reach 5 ft. Hit: 6 (1d8 + 2)
   Slashing damage."; spell groups each on a line of their own ("At Will: …", "1/Day Each: …").
2. D&D Beyond, 2014 monster page: each score on two lines ("STR" then "11 (+0)"); a "Proficiency Bonus +7" line; a
   "Traits" heading; the Spellcasting trait with each spell level on its own line.
3. The printed 2014 block with a tab table of scores (aidedd, dandwiki, 5esrd).
4. 5e.d20srd.org: "Armor class", "Hit points"; scores as "19(+4)".
5. Roll20: the attribute list, and damage with no average ("Hit: (2d8 + 4) bludgeoning damage").
6. open5e: a label on one line and its value on the next; an ability's name and its text in separate paragraphs.
   **Measured only, not fixed in this order.**
7. Homebrewery markdown, three kinds: what our own 2014 export writes, what our own 2024 export writes (call the
   exporters with the objects the export buttons pass them, `StatblockExports.vue`), and the older blockquote form
   (`> ## Name`, `> - **Armor Class** 11`).
8. Hand-typed homebrew: an invented monster of ours, written with the quirks the note lists (a colon after the name,
   a name in sentence case, no space after the full stop, the limit written into the name, damage with no average,
   "12 (2d8+4)" with no spaces).

Print one table: per layout, blocks, read in full, numbers right, rows right, damage per round the same. **Run it
before any fix and put that table in Part A's report**: it is the "before".

## 3. Part B: the eight fixes

**The rule for every fix:** no block that parses correctly today may parse differently afterwards. Part A's table and
the script's three existing sources are the gate: for each fix, name the blocks it changed and show that every change
is the intended one. A fix that cannot meet that is reported, not shipped.

1. **2014 spell lists stay in the Spellcasting row.** The lines under a 2014 Spellcasting or Innate Spellcasting trait
   ("Cantrips (at will): …", "1st level (4 slots): …", "At will: …", "3/day each: …") belong to that row, joined as the
   print has them, until the next row or section. Measured loss today: the Lich reads 31 damage a round for 96, the
   Mage 4 for 61. This is the largest fix; do it first.
2. **Homebrewery markdown reads** (layout 7, all three kinds): the frame lines, `**Label** :: value`, the blockquote
   marks, the markdown score table, `***Name.*** text`, `### Actions`, the `:` spacer lines. Target: every SRD monster
   our own exporters write reads back with the same name, AC, hit points, CR, scores and rows.
3. **Labels in any letter case** ("Armor class", "Hit points", "ACTIONS").
4. **A name written all in capitals is shown in ordinary case.** Only when the name line has no lower-case letter.
   Use the SRD's own spelling when the name is an SRD monster's (print names, a closed fact, from the data files);
   otherwise capitalise each word. The GM can change it in the editor.
5. **The SRD's renamed spells are priced.** D&D Beyond prints "Melf's Acid Arrow"; the SRD and our spell table have
   "Acid Arrow". Add a closed table of those print names in the balance check's spell lookup (not in the parser: the
   sheet keeps the name the GM pasted). Every entry must point at a spell that is in `src/data/srd-spells.json`, held
   by a unit test. Do not strip possessives by rule; list the names. Measure first: no SRD or recorded sheet may move.
6. **Ability names are read from the paste's formatting, where it has any.** New module, no Vue: from the formatted
   copy a browser puts on the clipboard (`text/html`), take the text of every paragraph's opening bold or bold-italic
   run as a declared ability name (its trailing full stop or colon dropped), and pass the list to the parser as hints:
   `parseStatblockText(text, { names })`. A line that opens with a hinted name starts a row with exactly that name,
   whatever its capitals or punctuation; the parser's own judgement of what is a name applies only where there is no
   hint. The pasted text itself is never rewritten. No hints (text typed, or pasted from a plain editor): today's
   behaviour. Measured on 14 homebrew pages: the page marked more abilities than the patterns found on 12.
7. **What was read is said in counts, never "in full" from the top of the block.** The parser's result gains what the
   paste screen needs to say it truthfully: the rows read per section, and, when hints were given, the hinted names no
   row was made for. Keep `ok` and `missing` as they are for the converter.
8. **Damage written as dice with no average is priced at the dice's average.** "Hit: (2d8 + 4) bludgeoning damage",
   "Hit: 1d4+4 piercing damage", and "12 (2d8+4)" with no spaces. This is in the balance check's damage read, not the
   parser (`avgOf` in `reskin/damage-read.mjs` and the row reader in `format-2024/row-fields.mjs` both want a printed
   average today). **Measure first** with a script: how many of the SRD's sheets and the recorded sheets read a
   different damage per round with the change. The expected answer is none; if any move, stop and report them before
   building. Both generator replays after this one (it is shared with the generator's checker).

Also look at, and report the cause of, each single-row miss the note lists for D&D Beyond 2024 (the Dryad's and the
Flesh Golem's lost trait, the Adult Gold Dragon's lost breath weapon, the "Success" line read as a row on the Ghost)
and the 2014 Lich's lost legendary action. Fix those whose cause is layout; report any that is not.

**Not in this order:** open5e's label-above-value layout; 5e.tools and PDF text (Kenji is to paste a sample of each).

## 4. Part C: the paste start on the maker's page

Boards: `project/Maker.dc.html` (the paste box and its two results) and `project/MakerSheet.dc.html` (the pasted sheet)
on https://claude.ai/artifact/A6PaUt7hreHA99XdUR6t3g. Build what they draw, with these departures, all ruled or
following from the measurement:

- **No "Have AI read it".** When something was not read, the choices are two: fix the text, or open it and fill it in
  by hand ("Open in editor and fill it in").
- **"Read:" with counts, not "Read in full".** For example "Read: name, AC, HP, ability scores, CR, 2 traits, 4
  actions". When the formatting marked names that no row was made for, name them on a second line so the GM can see
  the loss before opening.
- The starts on the built page are Blank sheet, Paste a stat block, Pick a creature template (no "Official monster").
  Blank sheet stays "Coming next": it is not this order.

Behaviour:

1. "Paste a stat block" is enabled. Selected, it shows the box. Pasting or typing parses as the text changes; a paste
   keeps its formatted copy's names (fix 6) for as long as the box holds that paste, and they are dropped when the box
   is cleared.
2. "Detected: 2014 rules" or "2024 rules", from the parser.
3. **Open in editor** saves the sheet to the shared library in the folder the GM is in, selects it, and shows it with
   the balance check's details open, as the board draws (view mode, not the editor). A 2014 block is saved in the
   page's 2014 shape, a 2024 block in the 2024 shape, as the parser returns them. Nothing is converted.
4. The sheet stores `origin: { kind: 'paste', edition, text }` (the text as pasted). Above the sheet bar: "Pasted · 2014
   rules" and **"View the pasted text"**, which opens the stored text read-only under that line. (The board's link
   goes back to the paste box; a read-only view cannot make a second copy of the sheet by accident. Say so in the
   report so Kenji can overrule it.)
5. A paste with no name is stored as "Unnamed monster", so other tools can list it (the audit's finding 3.1; Kenji has
   not yet ruled on the wording for template sheets, and this follows the same recommendation).
6. No Regenerate, Re-roll, Convert, "Use in encounter" or "Create NPC" on it: the maker's switches already cover a
   pasted sheet (`plans/HANDOFF-maker-stands-apart-order-2026-12-13.md`, if built first; if not, the first three).

## 5. Tests

Behaviour on the finished sheet; none on wording we wrote. Fixtures are written by our own code from SRD data in each
layout (Part A's functions) or are invented monsters of ours; **no text captured from a site goes into the repo**.

Unit:
- every layout of Part A reads to its target (state the target per layout in the report, from the "after" table);
- the three existing sources of `measure-maker-paste.mjs` parse exactly as before, block for block, apart from the
  blocks each fix names;
- hints: a row is made for every hinted name present at a line's start; with no hints the result is today's; a hint
  that matches no line is reported as unread;
- the renamed spells table: every entry's SRD name is in the spell data;
- dice with no average: the three written forms price at the dice's average, and a printed average still wins.

End to end (mocked suite; **no request to `/api/ai/` in any of them**, asserted):
- a 2014 caster pasted as D&D Beyond's 2014 page lays it out: opens as a saved sheet whose damage per round equals the
  same monster's from our data;
- a hand-typed homebrew block pasted with a formatted copy (dispatch a paste event carrying `text/plain` and
  `text/html`): every bold name becomes a row; the same text with no formatted copy says which abilities it read;
- our own Homebrewery export pasted back: the same name, AC, hit points and rows;
- reload: the sheet is still there, "View the pasted text" shows what was pasted; the daily generation count did not
  move.

Mutation proofs (each filter unmutated first, with counts): the spell lines leaving the row again; hints ignored; the
renamed-spell table emptied; the no-average read switched off; "Open in editor" not saving `origin`.

Cadence: `npx jest src/tools/statblock-generator src/tools/statblock-maker src/tools/statblock-converter src/util src/components src/parchment src/composables src/data --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`; both replays after fixes 5 and 8 (the GM forty 39 of 39, the canary forty
38 of 38).

## 6. Stop and report, do not improvise, if

- a fix changes a block that parses correctly today;
- fix 5 or fix 8 moves any SRD or recorded sheet;
- a miss can only be closed by a rule about wording;
- the converter's own tests need editing for anything but an improved read;
- a control is needed that neither board shows.
