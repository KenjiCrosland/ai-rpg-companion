# Order: the paste start reads 5e.tools and PDFs

**For:** Opus, building. **From:** Fable, 14 December 2026. **Kenji asked for both sources** ("let's cover 5etools and
pdf"). Still patterns only, no AI. Section 3 adds three short closed lists to the parser; **Kenji said yes to them on 14 December.** **Not committed; commit on Kenji's word.**

Read `src/tools/statblock-maker/CLAUDE.md`, and the first paste order's method: a snapshot of every block before any
change, every moved block judged against our data (`scripts/snapshot-paste-parse.mjs`, `scripts/measure-maker-paste.mjs`).
The first order is retired; its reports are `scripts/smoke-evidence/HANDOFF-maker-paste-part-{a,b,c}-report-2026-12-13.md`.

## 1. What was measured

Nothing captured from a site or a PDF is in the repo. The samples below sit in Fable's scratch folder; the fixtures
you write come from our own SRD data in each source's layout (section 4).

### 1.1 5e.tools: 12 pages (six 2024 monsters, six 2014), the stat block selected and copied

Read correctly on 12 of 12 today: the name, AC, hit points, speed, the six scores and saves, senses, gear, CR, and the
damage a round of the abilities themselves. What a copy looks like (our Ogre's numbers, the site's layout):

```
Ogre
MM'25
p231
Large Giant, Chaotic Evil
AC 11
Initiative -1 (9)
HP 68 (8d10 + 24)
Speed 40 ft.
mod
save
(mod, save twice more, one word a line)
Str
19
+4
+4
(the other five the same: a label, a score, a modifier, a save, each on its own line)
Gear Greatclub, three Javelins
Senses Darkvision 60 ft., Passive Perception 8
Languages Common, Giant
CR 2 (XP 450; PB +2)
Actions
Greatclub. Melee Attack Roll: +6, reach 5 ft. Hit: 13 (2d8 + 4) Bludgeoning damage.
(a blank line between abilities)
Habitat: Arctic, Desert, Forest
Treasure: Armaments
Source: MM'25, page 231. Referenced in (a list of books).
```

Three things go wrong:

| | What happens | How often |
|---|---|---|
| G1 | The page's foot ("Habitat:", "Treasure:", "Source:") is read as two or three abilities in the last section | 12 of 12 |
| G2 | On a legendary monster, "Lair Actions", "Regional Effects" and the insets after them ("Variant: …") are read into Legendary Actions: 22 rows for 3 on the 2014 Adult Red Dragon, 8 for 3 on the 2024 one. A "Variant:" inset alone does it too (2014 Troll, 2014 Mage) | 6 of 12 |
| G3 | A 2014 monster is saved as a 2024 sheet. 5e.tools draws every monster with the 2024 top (Initiative, the mod and save grid, "CR 2 (XP 450; PB +2)") over the 2014 rules text ("Melee Weapon Attack: +6 to hit") | 6 of 6 |

With the foot and what follows the legendary actions cut by hand, 5 of the six 2024 pages have the rows per section
our data has. The sixth is the Vampire, whose "Vampire Weakness" lists three named sub-items (not in this order).

### 1.2 PDFs: ten stat blocks from each SRD PDF (5.2.1 and 5.1), read with pdf.js, the engine in Firefox's viewer

What a copy looks like (2024):

```
Ogre
Large Giant, Chaotic Evil
AC 11 Initiative −1 (9)
HP 68 (8d10 + 24)
Speed 40 ft.
MOD SAVE MOD SAVE MOD SAVE
Str 19 +4 +4 D ex 8 −1 −1 Con 16 +3 +3
I nt 5 −3 −3 WIS 7 −2 −2 C ha 7 −2 −2
Gear Greatclub, Javelins (3)
...
Greatclub. Melee Attack Roll: +6, reach 5 ft. Hit: 13
(2d8 + 4) Bludgeoning damage.
```

Lines break where the page's column ends (median 45 characters, longest 61). Three scores share a line, and the
small-capital labels come out split ("D ex", "I nt", "C ha").

| | 2014 PDF (10) | 2024 PDF (10) |
|---|---|---|
| Reads the same as our data today (rows per section, damage, six scores) | 8 (a ninth differs only where our data is thinner) | **0** |
| All six scores read | 10 | **0** (three of six every time; the paste screen says "Couldn't read: ability scores") |
| Fake abilities from a label at a line's start | 2 ("Attack", twice, on the Vampire: "Melee Weapon" / "Attack:" split by the line) | 5 ("Hit" twice, "Success", "Failure", "Throw") |

And in the twenty blocks, 25 words are hyphenated at a line's end ("with-" / "out", "El-" / "dritch"). They read as
"with- out", and where the word is a spell's or an attack's name the balance check stops pricing it: the 2024 Lich
reads 91 damage a round for 126.

With a rough pre-pass standing in for fixes P1 and P2 below: 2024 scores 10 of 10, rows 9 of 10 (the Vampire's
sub-items), damage 9 of 10 (the Lich, which P3 is for).

## 2. The fixes

**5e.tools**
- **T1. The page's foot is not abilities.** In the rows, a line that opens "Habitat:", "Treasure:" or "Source:" ends
  the stat block; it and everything after it are dropped.
- **T2. What follows the stat block is not Legendary Actions.** A line that is "Lair Actions" or "Regional Effects",
  or that opens "Variant:", ends the rows. Nothing under it is read into a section. Each such heading found is named
  in `unread`, so the paste screen tells the GM it was there and was not read. (The sheet has no place for lair
  actions; do not invent one.)
- **T3. The rows decide the edition when the top and the rows disagree.** A block whose top is drawn the 2024 way but
  whose abilities are written in 2014's grammar ("Melee Weapon Attack: +6 to hit") is a 2014 sheet. Change
  `detectEdition` so the rows' grammar outweighs the top's layout; every block in the snapshot keeps its edition.

**PDF**
- **P1. Scores, three to a line.** A line holding several "label, score, modifier, save" groups gives each its score
  and save. A label may have a space after its first letter ("D ex") and any capitals. The six labels are the six
  abilities, nothing else. A "MOD SAVE MOD SAVE MOD SAVE" line is a header, not text.
- **P2. A label of print's at a line's start continues the row.** Print's rules text carries a small closed set of
  labels inside an ability ("Hit:", "Failure:", "Wisdom Saving Throw:", section 3). When a line opens with one, or
  when the end of the line above joined to this line's start makes one ("Wisdom Saving" / "Throw:", "Melee Weapon" /
  "Attack:"), the line belongs to the ability above. It never starts a new one.
- **P3. A word hyphenated at a line's end is joined.** When a line ends in a hyphen and the next starts with a letter,
  join them with no space. Drop the hyphen when the joined word occurs in our SRD ability text and the hyphenated form
  does not ("without", "Eldritch"); keep it otherwise ("Shape-Shift"). On the 25 measured: 24 dropped, 1 kept, all
  right. The words come from the data the parser already imports; build the set once.

## 3. The three closed lists (Kenji's yes, 14 December)

They are facts about how print and one site lay a page out, the same kind as the section headings and spell-list
labels the parser already holds. None reads what a GM meant.

1. **5e.tools' foot:** "Habitat:", "Treasure:", "Source:".
2. **What follows a stat block:** "Lair Actions", "Regional Effects", and a line opening "Variant:".
3. **Print's labels inside an ability:** "Hit", "Miss", "Hit or Miss", "Failure", "Success", "Failure or Success",
   "First Failure", "Second Failure", "Subsequent Failures", "Trigger", "Response", the six "<Ability> Saving Throw",
   and the attack openers ("Melee Attack Roll", "Ranged Attack Roll", "Melee or Ranged Attack Roll"; 2014's "Melee
   Weapon Attack", "Ranged Weapon Attack", "Melee or Ranged Weapon Attack", "Melee Spell Attack", "Ranged Spell
   Attack"). Measured: none of them is the name of an ability anywhere in either SRD.

Hold list 3 to the data with two tests: every label on it occurs in our SRD ability text, and none is an ability's
name in the 2024 or 2014 SRD. If a label fails either, stop and report; do not adjust the list to pass.

## 4. Fixtures and the table

Add layout writers to `src/tools/statblock-converter/paste-layouts.mjs`, each writing one of our SRD monsters the way
the source lays it out (section 1 shows each):
- `fiveEtools2024`, `fiveEtools2014` (the 2014 one: the 2024 top over the 2014 rows). A source tag and a page line
  under the name ("MM'25", "p231"), one cell a line for the grid, a blank line between abilities, the three foot
  lines. For a monster with legendary actions, add an invented "Lair Actions" and "Regional Effects" passage after
  them; for some, an invented "Variant:" inset. Invented text only.
- `pdf2024`, `pdf2014`: the PDF's top (section 1.2; the 2014 one is the printed layout the parser already reads), and
  every ability wrapped at 56 characters by whole words. Write the minus sign as "−". Give `pdf2024` both label
  forms: split ("D ex") and whole ("Dex"), since other viewers may not split them.
- By hand, in the spec: an invented block with a word hyphenated at three line ends (one a real hyphenated compound),
  and one with a label split across two lines.

Add the four layouts to `scripts/measure-maker-paste.mjs` and report the table before and after.

**Targets, over the whole corpus:** each new layout reads what the same monsters read in the layout it shares rows
with (`ddb2024` for the two 2024 ones, `printed2014` for the two 2014 ones): the six scores, the rows per section, the
damage a round. List every monster that differs and say why. The foot, the lair text and the insets add no row
anywhere. Every 2014 monster in `fiveEtools2014` is read as 2014.

**The existing layouts do not move.** Take the snapshot first; after, every block that reads differently is listed and
judged against our data, as in Part B of the first order. A block that got worse is a stop.

## 5. Tests and proofs

In `paste-fixes.spec.js`: the layout table's rows for the four new layouts; T1, T2 (with the headings named in
`unread`), T3, P1 (split and whole labels), P2 (a label at a line's start; a label split by the line), P3 (dropped,
kept), and the two list tests of section 3. One end-to-end case in `maker-paste.spec.js`: a `pdf2024` block pasted,
"ability scores" not among what could not be read, opened, its damage a round the published one.

Mutation proofs, each red: T1 off (the foot becomes abilities); T2 off; T3 off; P1 off; P2 off; P3 off.

## 6. Not in this order

- Named sub-items inside one ability (the Vampire's weaknesses): they read as abilities of their own, in every plain
  text source. Needs the formatted copy or a rule about wording.
- Carried from the first paste order, still not fixed on purpose: ability names joined by small words, in plain text
  (it would widen a word list); the open5e layout.
- Other PDF viewers. These samples are pdf.js. **Parked by Kenji, 14 December:** a copy from another viewer (Preview,
  Chrome, Acrobat) is not checked before release. At worst such a paste reads less well and the paste screen says what it
  could not read; wait for a real report.
- 5e.tools' own Markdown export, and its "classic" stat block setting, if it has one.

## 7. Cadence

`npx jest src/tools/statblock-generator src/tools/statblock-maker src/tools/statblock-converter src/util src/components src/parchment src/composables src/data --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`. The converter page uses this parser too: run its tests. No generation code
is touched; no replay. One report in `scripts/smoke-evidence/`, with the table before and after and every moved block.

## 8. Three fixes from the audit of the build (14 December)

Sections 1 to 7 are built and committed (`0541cd9f`; the name wrap is `09f4c435`). Audit:
`scripts/smoke-evidence/AUDIT-maker-name-wrap-and-paste-2026-12-14.md`, section 2. All three are small. Not committed;
commit on Kenji's word.

**8.1 P3 joins only into a word we know.** In `joinWrappedWords`: when neither the joined word nor the hyphenated
form is in the SRD's ability text, leave both lines untouched (today the lines are joined with the hyphen kept). The
parser turns a dash into a hyphen first, so "Languages—" above "Challenge 2 (450 XP)" is glued into one line and the
paste loses its CR. Tests, in `paste-fixes.spec.js`: our Ogre in `printed2014` with its Languages line written
"Languages—" (and again "Skills—") reads its CR, as it did before P3; the three P3 cases still pass. Mutation proof:
the guard removed, red.

**8.2 T3 does not decide when the block carries a Treasure line.** In `detectEdition`: the `rows2014 && !rows2024`
return applies only when the text has no Treasure line (the same pattern the function already scores). D&D Beyond
shows 2025 monsters with 2014-style attack lines in one view; the pinned Knight keeps 2024 only through its Parry.
Tests, in `statblock-text-parser.spec.js` beside the Knight: the Knight's paste with its Reactions section taken off
reads 2024; and in `paste-fixes.spec.js`, T3's test still passes (no 2014 monster in `fiveEtools2014` has a Treasure
line). Mutation proof: the Treasure condition removed, the new Knight test red.

**8.3 The name box is sized again when the fonts have loaded.** In `SheetEditor.vue`: after mount, refit once
`document.fonts.ready` resolves (guard for a browser without it). Opened before the bold font arrives, the box is
sized with the wider fallback and stays a line too tall. Test, end to end, in `statblock-sheet-editor.spec.js` or
`maker-template-sheet.spec.js`: with the font files held back two seconds (`page.route` on the font requests), open
a template at 400 px straight after the page loads; once the fonts are in, the name box is one line high (48 px).
Mutation proof: the refit removed, red.

**Not to build:** the rule the first report proposed for PDF wraps ("a line under a line that does not end a sentence
continues the ability"). Measured on the ten real 2024 PDF blocks it lowers damage right from 10 to 8 (the audit,
section 4).

Cadence as section 7. Take the paste snapshot first; no existing block may move.

