# Order: what a messy homebrew paste showed

**For:** Opus, building. **From:** Fable, 14 December 2026. Kenji pasted a real D&D Beyond homebrew block (a CR 30
knight; kept in Fable's scratch folder, not in the repo) and asked what else it shows, and whether the arithmetic
findings should have fix buttons. Measured on that block as plain text, on yesterday's 14 real homebrew pages, and on
the corpus. **Parts 1 to 3 are ready; Kenji said yes to parts 4 to 6 on 14 December.** Not committed; commit on his word.

Method as the paste orders before it: snapshot every block first (`scripts/snapshot-paste-parse.mjs`), judge every
block that moves against our data, no site's text in the repo.

## 1. Initiative on the AC line is not read

D&D Beyond writes "AC 17 Initiative +7 (17)" on one line; the parser looks for Initiative at a line's start only, finds
none, and quietly uses the DEX modifier. Nothing compared initiative, so no test saw it.

| Layout | Initiative read wrong today | With Initiative read off the AC line (a pre-pass) |
|---|---|---|
| D&D Beyond 2024 | **110 of 329** (every monster whose initiative is more than its DEX modifier) | 0 |
| PDF 2024 | 110 of 329 | 0 |
| source B | 104 of 229 | 30 |
| The 14 real homebrew pages | 10 | (the pasted one read) |
| Kenji's block | read +10; pasted "+16 (26)" | +16 (26) |

No other reading moved on any block. **Build:** read "Initiative ±N (N)" wherever it stands on its line. Add the
initiative bonus and score to what the layout table compares (`scripts/measure-maker-paste.mjs`, the table test), so it
stays measured. Say why source B's 30 and the layouts that do not move (source A, open5e) read as they do.

## 2. A creature type with commas inside its brackets

"Large Humanoid (Barbarian, Half-Black Dragon, Sorcerer, Warforged, Warlock), Chaotic Good" reads as type "Humanoid
(Barbarian" and alignment "Half-Black Dragon, Sorcerer, Warforged, Warlock), Chaotic Good". The type line splits at its
first comma. **Build:** split at the first comma that is outside brackets. Test with an invented line of that shape;
the corpus must not move.

## 3. Text that became part of no ability is named on the paste screen

Today, text in the abilities that the patterns cannot place is dropped without a word: a section's text before its
first recognised name, and a whole section with no recognised name. On Kenji's block as plain text, 11 lines vanish
(the first trait, the whole Bonus Actions and Legendary Actions sections, the mythic action) and the paste screen says
everything was read. The page must tell the truth about that.

How often, by a rough count outside the parser: 0 to 3 blocks in each clean layout (of about 329), every block of
open5e (the layout marked "measured, not fixed"), 2 of the 14 real homebrew pages with their declared names.

**Build:** the parser returns the lines of the abilities that ended in no ability (it knows which it consumed; do not
re-derive them by comparing text). The paste screen names them the way it names declared names it did not read: the
first few words of each passage, and how many there are. When there are any, the button is "Open in editor and fill it
in", as for anything else not read. Tests: an invented block with a name on its own line and its text beneath, at the
top of a section and as a whole section; the clean layouts name nothing (the count per layout goes in the table test).

## 4. "Mythic Actions" (Kenji's yes, 14 December: it adds a heading to an approved list)

Print's heading since 2020, not in the SRD; the sheet has no place for mythic actions. Today the parser does not know
the heading, so what is under it falls into the section above or is dropped. **Build:** add "Mythic Actions" to
`AFTER_THE_BLOCK`, so it ends the abilities and is named as not read, as "Lair Actions" is.

## 5. A name in ornamental letters (Kenji's yes, 14 December)

The block's name is typed in Unicode's ornamental alphabet ("𝕾𝖎𝖊𝖌𝖋𝖗𝖎𝖊𝖉 …"). It is saved that way: it will not sort,
search or match by name in the other tools, and some exports will show boxes. Unicode's own compatibility form
(`normalize('NFKC')`) gives "Siegfried the draconic knight"; it leaves ordinary letters, accents and other scripts
(yesterday's runic name) as they are. **Build:** the pasted name is saved in that form; the pasted text kept on the
sheet stays as pasted.

## 6. Fix buttons for the other arithmetic findings (Kenji's yes, 14 December; he raised it)

Of 15 real homebrew blocks, **14 raise at least one arithmetic finding**: hit points against their dice 13, a damage
average against its dice 9, a saving throw 4. The editor already has one-click fixes for the first two ("Set dice to
…" / "Set hit points to …", "Set to 17"). The saving throw finding has none, nor have PB, XP or initiative.

**Build:** in the editor, beside the finding, as the two existing fixes are:
- a saving throw: two buttons, since two answers are right: "Set to +10" (the modifier) and "Set to +19 (proficient)";
- initiative: one button, "Set the score to N" (10 plus the bonus). **That is all the check asks of initiative, and all
  a button may do** (Kenji, 14 December: in 2024 initiative does not have to match DEX). Print agrees: of 329 SRD
  monsters, 219 have the DEX modifier, 76 add PB, 9 add it twice, and 25 fit none of those. Never offer the DEX
  modifier as a fix, and never raise a finding for an initiative that differs from it;
- proficiency bonus and XP: one button each, from the CR.
Never applied on its own, and no "fix all": a homebrew block may break the arithmetic on purpose, and a finding the GM
leaves stays a finding. In view mode the details keep sending the GM to the editor, as they do for the hit point and
damage findings. No fix for a spell save DC in this order (none seen in the 15).

## 7. Not in this order

- **A name on its own line with no full stop** ("Bloodied warriors aura", then its text) read as an ability from plain
  text. The formatted copy already gives these names where the author made them bold. A rule for plain text would
  collide with a PDF's wrapped lines; it needs its own measurement.
- Damage written with two dice terms ("10 (2d6 + 3+2d6)"): the average is not checked. An attack bonus that matches no
  ability (+5 on STR 30, PB +9): shown as far under typical, not as arithmetic.
- Prose inside the Speed and Senses lines: kept as the author wrote it.

## 8. Tests, proofs, cadence

Each part: a test in `paste-fixes.spec.js` (parts 1 to 5) or the editor's specs (part 6), a mutation proof that goes
red, the snapshot judged. One end-to-end case in `maker-paste.spec.js`: an invented block with the shapes of parts 1
to 3 (Initiative on the AC line above the DEX modifier, a bracketed type with commas, an ability's name alone on a
line), pasted: the screen names the unplaced text, and the opened sheet has the pasted initiative and the whole type.

`npx jest src/tools/statblock-generator src/tools/statblock-maker src/tools/statblock-converter src/util src/components src/parchment src/composables src/data --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`. No generation code; no replay. One report in `scripts/smoke-evidence/`.
