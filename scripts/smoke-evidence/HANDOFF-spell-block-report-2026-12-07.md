# Report: the spell block form, the SRD spell list, and the breath-menu fix (Opus, 8 December)

Work order: `plans/HANDOFF-spell-block-2026-12-07.md`, retired 8 December after Fable's read (in git history; its sections are kept in section 9 below). **Built. No stop rule tripped.**
Pictures: `scripts/smoke-evidence/spell-block-2026-12-07/` (`board5-beside-built.png`: board 5 beside the built form,
filled as the board is, the list open on "in"; `phone-spell-block.png`; `sheet-2024-pit-fiend.png` and
`sheet-2014-iress.png`: the finished row on each edition's card).

## 1. What a GM gets

- **"+ Add spell block"** in Actions, shown only while the sheet has no Spellcasting row. It opens a form in place, in the
  panel the Attack and Save forms use: the sentence at the top as it will print, the Form / Write it by hand switch,
  the balance lines, Cancel and Done. Escape is Cancel (Escape in a spell box with text in it clears the box first).
- **Casts with** Intelligence, Wisdom or Charisma, starting on the highest; under it "Spell save DC 18, +10 to hit, worked
  out: 8 + 6 + 4".
- **Groups**, board 5's layout: each group's frequency in a left column (At will, 3/Day each, 2/Day each, 1/Day each, as
  a small select), its spells beside it as chips with a note: "no damage", "9, one target", "22, an area",
  "deals damage, not priced", or "typed by hand, not counted". "+ Add a group (…)" names the frequencies left; an
  emptied group can be removed.
- **Add a spell:** type a few letters; a list under the box shows the edition's SRD spells that start with (then
  contain) them, each with "level N · its note", "already here" on one in the block, and "Use … as I typed it" last.
  Arrow keys and Enter choose; Enter on text with no option chosen adds the SRD spelling of an SRD spell, or the text as
  typed.
- **Balance lines:** damage per round before → after, and "N spells not counted: …" naming every spell in the block the
  check does not count.
- **After Done** it is a row like the others: name box, text box, ✕, no Re-roll; typing in it drops its fields; the
  button is gone while the row is there.

## 2. The SRD spell list

`src/data/srd-spells.json` (341 spells: 319 in 2014, 339 in 2024), built by `scripts/build-srd-spells.mjs` from the
API's answers saved in `scripts/srd-source/srd-api-spells-2014.json` and `-2024.json` (fetched 8 December with a
generic client name; the folder's README says where from, when, and the licence). `--check` rebuilds and compares; a
unit test runs it.

**The API's damage blocks have gaps both ways**, which the order assumed they did not ("each spell's own page says
whether it deals damage"):
- 2024 gives **no damage block** to Magic Missile, Disintegrate, Finger of Death, Chromatic Orb, Dragon's Breath and
  Sorcerous Burst; 2014 gives none to Spirit Guardians or Contagion.
- 2024 gives one for a **mishap or a side effect**: Teleport, Geas, Web (the webbing burning), Power Word Kill.

So the rule is: the price table wins (priced → deals damage; its no-damage list → no damage); else a damage block in
**either** edition; else **11 hand corrections**, each quoting the sentence of the saved SRD description that shows the
spell deals damage (the build refuses a correction whose sentence is not there): Chromatic Orb, Dragon's Breath,
Sorcerous Burst, Forbiddance, Glyph of Warding, Conjure Elemental, Conjure Fey, and four summons whose creature attacks
(Summon Dragon, Giant Insect, Animate Objects, Find Steed). Buffs to the caster's own attacks (Alter Self,
Enlarge/Reduce, Conjure Minor Elementals) stay "no damage", as the table already has Divine Favor. I did not classify by
the word "damage" in a description: it appears in Invisibility and Charm Person as what ends them.

**SRD spells that deal damage and have no figure** (the order: report, do not price): **49 in 2014, 61 in 2024.**
2024: Acid Splash, Animate Objects, Arcane Hand, Arcane Sword, Befuddlement, Black Tentacles, Blade Barrier, Call
Lightning, Chill Touch, Chromatic Orb, Circle of Death, Conjure Animals, Conjure Celestial, Conjure Elemental, Conjure
Fey, Conjure Woodland Beings, Contact Other Plane, Delayed Blast Fireball, Dissonant Whispers, Divine Smite, Dragon's
Breath, Earthquake, Eldritch Blast, Ensnaring Strike, Faithful Hound, Find Steed, Fire Storm, Flame Blade, Flaming
Sphere, Forbiddance, Freezing Sphere, Giant Insect, Glyph of Warding, Heat Metal, Hellish Rebuke, Hex, Hunter's Mark,
Incendiary Cloud, Meld into Stone, Meteor Swarm, Phantasmal Force, Poison Spray, Prismatic Spray, Prismatic Wall,
Searing Smite, Shining Smite, Sorcerous Burst, Spike Growth, Starry Wisp, Storm of Vengeance, Summon Dragon, Sunbeam,
Sunburst, Symbol, Tsunami, Vicious Mockery, Wall of Ice, Wall of Thorns, Weird, Wind Wall, Wish. (2014's 49 are the
same less the 2024-only ones, plus Branding Smite and Feeblemind; `node scripts/build-srd-spells.mjs` prints both.)
Two of these hurt only the caster, from the API's mishap block: **Meld into Stone and Contact Other Plane**. They are
candidates for the price table's no-damage list, the owner's call.

## 3. The check

- **An SRD spell that deals no damage is no longer listed as "not counted".** "2/Day Each: Hold Person, Shadow Lash, Web"
  on the Pit Fiend lists Shadow Lash only. **No damage figure moved**: every SRD 2024 monster and every recorded sheet
  reads what it read before (test 7, against a fixture written first). The caveat flag does not depend on the list.
- **The breath menu:** an option of a limited "uses one of the following" menu is no longer counted as usable every
  round. One finder (`menuOptionsAt` in `reskin/damage-read.mjs`) serves both reads. The Adult Red Dragon rewritten as
  a menu reads 130, as printed (it read 172).

## 4. Departures from the order

- **The SRD list's "deals damage" rule** (section 2): the API alone is wrong both ways, so the rule takes either
  edition's block, the price table, and 11 hand corrections with quotes.
- **2014's groups go on their own lines.** Our 2014 sheets put the "At will" group on the opening line ("…(spell save DC
  13): - **At will:** …"), and the check does not price a group there (it reads a group only on a line of its own), so
  the generated 2014 Adult Red Dragon's at-will Scorching Ray is not counted today. The form writes every group on its
  own line in both editions, with 2014's lower-case labels ("At will", "1/day each"). The generator's 2014 layout is not
  touched; it is noted here for the generator's work.
- **A block not in the form's exact shape stays text** (the reader returns nothing for it). Eight of print's 48
  Spellcasting rows happen to be written exactly as the form writes them (alphabetical, with the bonus to hit and "no
  Material components") and now read and write back exactly; the corpus test's counts moved by those 8 with a dated note
  (read 649 → 657, exact 536 → 544). Nothing in the product acts on those fields: every caller of the reader filters by
  kind.
- **Two tests updated:** the spell table test that expected Mage Hand to be listed as not counted (it is an SRD spell
  that deals no damage), and the corpus counts above.
- **The picker is the form's own** (a small accessible combobox), not the chip input: the chip input uses the browser's
  plain suggestion list, which cannot show board 5's notes.
- **"Innate Spellcasting"** also hides the button (one block per sheet), though only print 2014 uses that name.
- **The panel head** shows a block's lines one to a line without their "- " marks (the shared panel now keeps line
  breaks; the other forms' sentences have none).

## 5. Numbers

- Unit: **7,044 passed**, 26 skipped, 345 suites (18 new in `format-2024/__tests__/spell-block.spec.js`).
- `npm run build`: clean (the editor chunk 105.9 kB, 31.8 kB gzipped; the spell list is in it and in the check's chunk).
- `npm run test:e2e:mocked`: **191 passed** (8 new in `tests/lifecycle/statblock-spell-block.spec.js`).
- Replays: **GM 39 of 39, canary 38 of 38, exact.**

## 6. Tests, and what removing each subject turned red

Each filter was first run unmutated and matched its tests (counts printed); then:

| Removed | Went red |
|---|---|
| the price table winning in the list | unit 1 |
| the reader reading 2014's labels (reader alone) | unit 2 (2014 cases) |
| the reader keeping every group | unit 2 |
| proficiency in the bonus to hit | unit 3 |
| a new block going last | unit 4 (both editions) |
| each group on its own line | unit 5 (Iress) |
| the SRD list consulted for no-damage spells | unit 6 |
| (a figure moving: a no-damage spell priced) | unit 7 |
| menu options skipped | unit 8 |
| Enter on an arrowed option | e2e 9 (both editions) |
| the not-counted line | e2e 10 |
| the button hidden on a sheet with a block | e2e 11 |
| the sheet's Save stopping on an empty block | e2e 12 |
| typing dropping the block's fields | e2e 13 |
| a half-built block counting as a change | e2e 14 |
| the picker fitting a phone; the add box's label | e2e 15 (each) |

A first mutation of test 2 changed the writer and the reader together and stayed green (a round trip still matched);
it did not take out the test's subject. The two reader-only mutations above replace it.

## 8. Fable's read (8 December)

Committed as `fb6c2eba`. The tests passed on Fable's run (80 unit, 20 browser). Every chip checked against the check,
each of the 341 SRD spells and one made-up name alone in a block: all agree on the Pit Fiend (2024); on Captain Iress
Vane (2014) eight 2024-only SRD spells show "typed by hand, not counted" while the check prices them (Ice Knife). The
owner on the built form: "looks jumbled", "not intuitive"; the per-group dropdown and "+ Add a group" (which made 1/Day
take three steps) came from the order's wording, not board 5. Board 10 redraws adding spells; the owner chose option A.
Both were then built (`d2a7b89c`; report `scripts/smoke-evidence/HANDOFF-spell-block-layout-report-2026-12-08.md`).

## 9. The order, as written (retired)

### The order's section 1: What the GM gets

**"+ Add spell block"** in Actions, shown only while the sheet has no Spellcasting row (the owner, 3 December: a spell
block is added once). It opens a form in place, in the same panel as the Attack and Save forms. The GM picks the
ability the monster casts with, then builds groups of spells (At will, 1/Day each, 2/Day each, 3/Day each) by typing a
few letters and choosing from the SRD's spells; each spell shows whether it deals damage and how much. The sentence is
written for them as print writes it, with the spell save DC and the bonus to hit worked out. Done puts a row named
Spellcasting at the end of Actions.

**The form is for a NEW spell block only.** After Done the row is edited directly like every other row: a name box and
a text box, no Re-roll, and typing in its text drops its fields. The check goes on reading a Spellcasting row from its
text, as it does today.

### The order's section 2: What was measured first

`node --import ./scripts/alias-loader.mjs scripts/measure-spell-rows.mjs "$PWD"` (new, in the repo).

| | SRD 2024 | SRD 2014 | Our recorded sheets |
|---|---|---|---|
| Spellcasting rows | 48, all in Actions | 36, all in Traits | 10, all in Actions |
| Line labels | "At Will" 48, "N/Day Each" 52, nothing else | "At will", "N/day each", and spell-slot lines | "At Will" / "N/Day Each" (2014 sheets: "At will" / "N/day each") |
| Ability | Charisma 30, Wisdom 11, Intelligence 7 | Charisma 20, Wisdom 8, Intelligence 8 | |
| Opening sentence | "The X casts one of the following spells, requiring no Material components and using ABILITY as the spellcasting ability (spell save DC N[, +N to hit with spell attacks]):" with "requiring no Material components" on 36 of 48; the rest differ only in that phrase | several, by caster kind | the 2024 sentence, in both editions |

- **One sentence serves both editions.** Our 2014 sheets already write the 2024 sentence in Actions, with 2014's lower-case
  labels. The form writes what our sheets write.
- **The page's spell table is small:** 35 priced spells and 13 it knows deal no damage (`src/data/spell-damage.json`).
  SRD 2024's monsters name 99 different spells and the table knows 30. The form's "type a few letters" needs the whole
  list: **the SRD API (`https://www.dnd5eapi.co/api/2014/spells` and `/api/2024/spells`) lists 319 and 339 spells**, each
  with its level; each spell's own page says whether it deals damage. The existing table was read from the same place.
- **What a typed spell block reads today** (the pinned Pit Fiend, 43 as saved; Charisma 24, so DC 21 and +13):

| Lines typed by hand | Damage per round | Listed as not counted |
|---|---|---|
| At Will: Fireball | 56 | none |
| At Will: Detect Magic · 1/Day Each: Cone of Cold, Fireball | 57 | none |
| 2/Day Each: Hold Person, Shadow Lash, Web | 43 | Hold Person, Shadow Lash |

  The last row is a fault: **Hold Person is an SRD spell that deals no damage, and the check lists it beside a made-up
  spell as "not counted"**, because its list of no-damage spells has only 13 names. Section 6.
- Captain Iress Vane (2014, 63 as saved) with "At will: Fireball" and "1/day each: Cone of Cold" reads 66.

### The order's section 3: The form, checked against board 5 line by line

| Board 5 | This order |
|---|---|
| **Casts with**: Intelligence, Wisdom, Charisma, each with its modifier | The same three (print uses no others). Starts on the highest of the three. |
| **"Spell save DC 13, +5 to hit, worked out"** | The same: DC 8 + proficiency + modifier; to hit, proficiency + modifier. |
| **Groups**: At will · 2/Day each · 1/Day | At will, 1/Day each, 2/Day each, 3/Day each. **Every per-day group is "each"**, as all 52 of print's are; board 5's lone "1/Day" is written "1/Day Each". A new form starts with one empty At will group. |
| **A chip per spell**, with a small note: "no damage", "9, one target", "22, an area", "typed by hand, not counted" | The same four, and a fifth: **"deals damage, not priced"** for an SRD spell that deals damage and has no figure in the table yet (it is not counted, and the panel says so). |
| **Add a spell**: type, and a list offers matches with "level 1 · 11, one target", "already here", and "Use 'in' as I typed it" | The same. Matches come from the edition's SRD list. Arrow keys and Enter choose, as the resistances chips do; Enter on text with no match uses it as typed. A spell already in the block is shown and cannot be added twice. |
| **+ Add a group (3/Day each…)** | The same; it offers the frequencies not yet used, and goes when all four are. An emptied group can be removed. |
| **As it will print**: "**Spellcasting.** The stalker casts one of the following spells, requiring no Material components and using Wisdom as the spellcasting ability (spell save DC 13, +5 to hit with spell attacks):" then one line per group, the spells in alphabetical order | The panel's head. The same sentence, always with the bonus to hit (print states it on 13 of 48 and leaves it out on 35; the board has it, and it is never wrong). Lines are stored as SRD 2024 stores them ("- **At Will:** *Detect Magic*, *Fear*") on a 2024 sheet, and as our 2014 sheets store them on a 2014 sheet. |
| **Damage per round 34 → 37** and **"1 spell not counted: Shadow Lash"** | Both, in the panel's balance area. The second line names every spell in the block the check does not count. |
| **Remove spell block · Cancel · Save spell block** | The panel's Cancel and Done. No Remove on a new row. |

The look is the built editor's (board 8), in the row panel, as the Save form. The Form / Write it by hand switch is the
panel's own.

### The order's section 4: The SRD spell list, as a data file

`src/data/srd-spells.json`, built by a script from the SRD API and nothing else (the owner approved the list on 4
December: "names and numbers from the SRD only").

- **Keep what was fetched.** Save the API's answers in `scripts/srd-source/` (one file per edition), with a line in that
  folder's README saying where and when they came from and the licence (SRD 5.1 and SRD 5.2.1, CC BY 4.0). The build
  script reads those files, never the network, so the data file can be rebuilt and checked. Fetch with a generic client
  name and no personal details.
- **Each spell:** its name, its level, the editions it is in, and whether the SRD says it deals damage.
- **Prices stay where they are,** in `spell-damage.json`, with its hand-made corrections. That table wins: a spell it
  prices is priced; a spell on its no-damage list is "no damage" whatever the API says (it lists Spiritual Weapon there
  on purpose).
- **Report, do not price:** how many SRD spells deal damage and have no figure in the table, by edition, with their
  names. Pricing them is a separate job the owner decides on.

### The order's section 5: The fields and the sentence

A new kind beside attack, save and Multiattack (`row-fields.mjs`):
`{ kind: 'spellcasting', ability: 'INT' | 'WIS' | 'CHA', groups: [{ uses: 0 | 1 | 2 | 3, spells: [names] }] }`
(`uses: 0` is at will). The writer works the DC and the bonus to hit out from the sheet, so a form-made block follows a
score or CR change as a form-made attack and save do. **The reader reads back exactly what the writer writes** in each
edition (for the by-hand switch); it is not asked to read print's other openings, and a row it does not read stays text.
A row with these fields is priced from its text, by the read the page already has (`spellUses`): no second pricing path.

A block with no spell in it cannot be written. A name on the sheet already taken by another row named Spellcasting
cannot happen (the button is not shown).

### The order's section 6: The check: an SRD spell that deals no damage is not "not counted"

With the list in hand, a name the price table does not know is looked up there: an SRD spell that deals no damage is
treated as the 13 no-damage names are today, and is no longer listed. Only a spell that deals damage with no figure, or
a name the SRD does not have, is listed as not counted. On the Pit Fiend row of section 2, "2/Day Each: Hold Person,
Shadow Lash, Web" must list **Shadow Lash only**.

**No damage figure may move**: this changes which names are listed, never what is priced.

### The order's section 7: The breath-menu fix (from the unlimited-saves report, section 7)

A Recharge row that "uses one of the following", with its options as rows of their own below it and no Recharge on
them, has each damaging option counted as usable every round. The Adult Red Dragon rewritten that way reads 172 where
it reads 130 as printed.

**Fix:** an option of a limited menu is not an unlimited save. `novasOf` already finds a menu's options (the rows under
a limited parent whose text says "one of the following" and holds no dice); `unlimitedSavesOf` skips those same rows.
One finder, used by both. No sheet in the data has the shape, so no figure in the data moves.

### The order's section 8: Tests

No test reads wording we wrote. Every new test is proven by taking its subject out; **run each filter on unchanged code
first and see it match tests**, with the counts printed.

**Unit**
1. The data file: 319 spells for 2014 and 339 for 2024; rebuilding it from the saved API files reproduces it exactly;
   every spell the price table names is in the list, or the report says which is not and why.
2. Fields written and read back to the same fields, in both editions: one group and four, one spell and many.
3. The DC and the bonus to hit in the sentence are the sheet's (the Pit Fiend on Charisma: 21 and +13), and move when
   the score does.
4. Done adds one row named Spellcasting at the end of Actions, with an id and its fields; the sheet the panel previews
   and the sheet after Done are the same.
5. A form-made block reads what the same lines read typed by hand: on the Pit Fiend, 56 and 57 for the first two rows
   of section 2's table; on Captain Iress Vane, 66.
6. "2/Day Each: Hold Person, Shadow Lash, Web" on the Pit Fiend lists Shadow Lash only as not counted.
7. Damage per round is unchanged for every SRD 2024 monster and every recorded sheet (the fixture method of the
   unlimited-saves order: write the figures first, on the code as it is).
8. The breath menu: the Adult Red Dragon rewritten as a menu reads 130, as it does printed.

**End to end** (mocked; the Pit Fiend and Captain Iress Vane)
9. Both editions: "+ Add spell block", type two letters, arrow down, Enter; add a second group; Done; save; reload: the
   stored row has spellcasting fields and the sentence the panel showed, and the panel's damage line had moved.
10. A spell typed that the SRD does not have becomes a chip, and the panel names it as not counted.
11. With a Spellcasting row on the sheet there is no "+ Add spell block".
12. Cancel and Escape leave no row and return focus to the button; the sheet's Save with an empty block open stores
    nothing and keeps focus in the panel.
13. After Done the row has a text box and no Re-roll; typing in it and saving stores a row without fields.
14. Leaving the sheet with a half-built block asks first.
15. At 400 wide the panel has no sideways scroll and every control is inside it; every control has an accessible name.

**Replays:** both forties, GM 39 of 39 and canary 38 of 38 (the damage read is touched). No `src/` edits while one runs.

Then the usual: `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`.

### The order's section 9: Stop and report instead of building on

- The SRD API cannot be reached, or its counts are not 319 and 339: say what it gave; do not fill the list from memory.
- Any damage figure in the data moves (test 7), or either replay stops matching.
- A part seems to need a word list or a pattern that decides what the GM meant. Looking a typed name up in the SRD's own
  list is not that; guessing a spell from a misspelling is.

