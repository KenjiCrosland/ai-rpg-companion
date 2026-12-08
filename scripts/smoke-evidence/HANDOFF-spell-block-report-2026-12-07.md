# Report: the spell block form, the SRD spell list, and the breath-menu fix (Opus, 8 December)

Work order: `plans/HANDOFF-spell-block-2026-12-07.md`. **Built. No stop rule tripped.**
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
