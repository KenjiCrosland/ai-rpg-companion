# Work order: the spell block form (a new Spellcasting row), and the breath-menu fix

**For:** Opus, building. **From:** Fable, 7 December 2026. **Owner:** Kenji.
**Mockup:** board 5 ("Spell block") of `https://claude.ai/artifact/KKqNhPDkQuyXYCBjXBwH36`. Read its markup before
building; section 3 lists every place this order differs from it and why. Where the two differ and this order does not
say so, the board wins.
**Before this:** `scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md` (the Save form: the pattern for a form
that makes a new row) and `scripts/smoke-evidence/HANDOFF-unlimited-saves-report-2026-12-07.md` (section 7: the gap
section 7 of this order closes).

## 1. What the GM gets

**"+ Add spell block"** in Actions, shown only while the sheet has no Spellcasting row (the owner, 3 December: a spell
block is added once). It opens a form in place, in the same panel as the Attack and Save forms. The GM picks the
ability the monster casts with, then builds groups of spells (At will, 1/Day each, 2/Day each, 3/Day each) by typing a
few letters and choosing from the SRD's spells; each spell shows whether it deals damage and how much. The sentence is
written for them as print writes it, with the spell save DC and the bonus to hit worked out. Done puts a row named
Spellcasting at the end of Actions.

**The form is for a NEW spell block only.** After Done the row is edited directly like every other row: a name box and
a text box, no Re-roll, and typing in its text drops its fields. The check goes on reading a Spellcasting row from its
text, as it does today.

## 2. What was measured first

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

## 3. The form, checked against board 5 line by line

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

## 4. The SRD spell list, as a data file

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

## 5. The fields and the sentence

A new kind beside attack, save and Multiattack (`row-fields.mjs`):
`{ kind: 'spellcasting', ability: 'INT' | 'WIS' | 'CHA', groups: [{ uses: 0 | 1 | 2 | 3, spells: [names] }] }`
(`uses: 0` is at will). The writer works the DC and the bonus to hit out from the sheet, so a form-made block follows a
score or CR change as a form-made attack and save do. **The reader reads back exactly what the writer writes** in each
edition (for the by-hand switch); it is not asked to read print's other openings, and a row it does not read stays text.
A row with these fields is priced from its text, by the read the page already has (`spellUses`): no second pricing path.

A block with no spell in it cannot be written. A name on the sheet already taken by another row named Spellcasting
cannot happen (the button is not shown).

## 6. The check: an SRD spell that deals no damage is not "not counted"

With the list in hand, a name the price table does not know is looked up there: an SRD spell that deals no damage is
treated as the 13 no-damage names are today, and is no longer listed. Only a spell that deals damage with no figure, or
a name the SRD does not have, is listed as not counted. On the Pit Fiend row of section 2, "2/Day Each: Hold Person,
Shadow Lash, Web" must list **Shadow Lash only**.

**No damage figure may move**: this changes which names are listed, never what is priced.

## 7. The breath-menu fix (from the unlimited-saves report, section 7)

A Recharge row that "uses one of the following", with its options as rows of their own below it and no Recharge on
them, has each damaging option counted as usable every round. The Adult Red Dragon rewritten that way reads 172 where
it reads 130 as printed.

**Fix:** an option of a limited menu is not an unlimited save. `novasOf` already finds a menu's options (the rows under
a limited parent whose text says "one of the following" and holds no dice); `unlimitedSavesOf` skips those same rows.
One finder, used by both. No sheet in the data has the shape, so no figure in the data moves.

## 8. Tests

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

## 9. Stop and report instead of building on

- The SRD API cannot be reached, or its counts are not 319 and 339: say what it gave; do not fill the list from memory.
- Any damage figure in the data moves (test 7), or either replay stops matching.
- A part seems to need a word list or a pattern that decides what the GM meant. Looking a typed name up in the SRD's own
  list is not that; guessing a spell from a misspelling is.

## 10. Report

`scripts/smoke-evidence/HANDOFF-spell-block-report-2026-12-07.md`, with pictures in
`scripts/smoke-evidence/spell-block-2026-12-07/`: board 5 beside the built form, the form at phone width, and the
finished row on each edition's card. Say what a GM gets, every departure, the count and names of SRD damage spells with
no figure, the test numbers, what each mutation turned red, and the replay lines.
