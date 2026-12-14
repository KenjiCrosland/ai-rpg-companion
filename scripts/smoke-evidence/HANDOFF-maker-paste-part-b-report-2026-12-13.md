# Report: the maker's paste order, Part B (the eight fixes)

**For:** Fable, auditing; then Kenji. **From:** Opus, 13 December 2026. **Order:**
`plans/HANDOFF-maker-paste-order-2026-12-13.md`, section 3. Before: `HANDOFF-maker-paste-part-a-report-2026-12-13.md`.
Not committed.

## 1. What changed

- **`statblock-converter/statblock-text-parser.mjs`**
  - Fix 1: a spell list's own line ("Cantrips (at will): …", "1st level (4 slots): …", "At will: …", "3/day each: …")
    stays in the row above it, on a line of its own (`SPELL_TIER_LINE`, print's labels). A spell-list label is now
    recognised only before a colon, so "Cantrip. The lich casts a cantrip." is a legendary action again (the 2014
    Lich's lost action the order named; the old parser lost it too).
  - Fix 2: Homebrewery markdown (both our exports and the blockquote form) is read as plain lines, only when the paste
    carries Homebrewery's own marks (`fromHomebrewery`). Homebrewery writes a minus as "--1"; that reads as -1.
  - Fix 3: "Armor class", "Hit points", "challenge" in any letter case.
  - Fix 4: a name with no lower-case letter takes the SRD's spelling when it is an SRD monster's (the 2024 data's
    names, already in the bundle), else each word capitalised.
  - Fix 6: `parseStatblockText(text, { names })`: a line opening with a declared name starts a row with exactly that
    name; the patterns judge only where no name was declared.
  - Fix 7: the result gains `read` (rows per section) and `unread` (declared names no row was made for; a name that
    opens a line above the first section, a label such as AC, is not counted). `ok` and `missing` are unchanged for
    the converter.
- **`statblock-converter/paste-names.mjs`** (new, fix 6): `namesFromHtml(html)`, the text of each paragraph's opening
  bold run in a paste's formatted copy.
- **`format-2024/spell-damage.mjs`** (fix 5): `SRD_NAME_OF_PRINT_NAME`, 17 printed names the SRD renamed ("Melf's Acid
  Arrow" → "Acid Arrow"), used by the spell lookups; either apostrophe reads.
- **`reskin/damage-read.mjs` and `spell-damage.mjs`** (fix 8): `withAverages`, and the balance check's working copy of
  a sheet (`readRowsView`) gets it: dice followed by one of the thirteen damage types and "damage" are given print's
  average and spacing. A printed average is never changed; the sheet itself is never rewritten.

**Measured before building fixes 5 and 8:** the tests that pin every SRD sheet's and every recorded sheet's damage per
round (4,830 in `format-2024` and `reskin/__tests__`) pass unchanged with each. No sheet moved.

## 2. After (`scripts/measure-maker-paste.mjs`)

```
| Layout | Blocks | Read in full | Name right | AC, HP, CR, scores right | Rows right | Damage per round the same |
|---|---|---|---|---|---|---|
| D&D Beyond, 2024 free rules | 329 | 329 | 329 | 329 | 324 | 326 |
| D&D Beyond, 2014 monster page | 327 | 326 | 327 | 327 | 322 | 322 |
| Printed 2014, tab table (aidedd, dandwiki, 5esrd) | 327 | 326 | 327 | 327 | 321 | 322 |
| 5e.d20srd.org | 327 | 326 | 327 | 327 | 321 | 322 |
| Roll20, no damage averages | 327 | 326 | 327 | 327 | 321 | 318 |
| open5e 2024 (measured, not fixed) | 329 | 320 | 329 | 329 | 50 | 6 |
| Homebrewery, our 2014 export | 327 | 326 | 327 | 327 | 318 | 322 |
| Homebrewery, our 2024 export | 329 | 329 | 329 | 329 | 324 | 326 |
| Homebrewery, blockquote form (2014) | 327 | 326 | 327 | 327 | 318 | 322 |

Hand-typed homebrew, plain text: rows right on 0 of 3
  Bog Lantern {"Actions":1} (a GM counts {"Traits":3,"Actions":2})
  Rustjaw Hound {"Bonus Actions":1,"Actions":2} (a GM counts {"Traits":2,"Actions":2,"Bonus Actions":1})
  Choir of Ash {"Actions":2,"Legendary Actions":2} (a GM counts {"Traits":2,"Actions":2,"Legendary Actions":2})

Hand-typed homebrew, pasted with its formatted copy: rows right on 3 of 3
  Bog Lantern {"Traits":3,"Actions":2}
  Rustjaw Hound {"Traits":2,"Bonus Actions":1,"Actions":2}
  Choir of Ash {"Traits":2,"Actions":2,"Legendary Actions":2}
```

The three original sources: 134 blocks read differently, every one a spellcaster (fix 1). Each was set against our
data: **21 read closer to it** (the 2014 Lich 31 → 96 damage a round, the Mage 4 → 61, the Archmage 4 → 72; the
Lich's traits and legendary actions now right), **113 read the same rows and damage**, the only change each spell list
on a line of its own. None reads further from our data. The list is
`statblock-converter/__tests__/fixtures/paste-parse-moves-2026-12-13.json`.

## 3. Not fixed, and why

- **A name joined by a small word**, typed with no formatting ("Speak with Beasts and Plants", "Aversion to Fire",
  "Tentacle Attack or Fling"): the parser's own judgement of a name allows six small words (`of`, `the`, `and`, …).
  Closing these means widening that list, which the owner's rule forbids. Pasted from a web page, the formatted copy
  names them (fix 6), which is the route the order gives. 3 blocks on the D&D Beyond layouts.
- **Sub-items printed inside one ability** (the Sphinx of Valor's three Roars, the Vampire's weaknesses): in plain text
  they look like abilities, and nothing in the layout says otherwise. 3 blocks.
- **Two names in our own 2014 data end in a full stop** ("Claw.", "Bite.": the Allosaurus and the swarms). A quirk of
  our data, not of any site.
- **open5e** is measured only, as ordered (rows right on 50 of 329).
- The order's single-row misses seen on the live D&D Beyond page (the Dryad's and the Flesh Golem's trait, the Adult
  Gold Dragon's breath weapon, the Ghost's "Success" line): the first two are the small-word case above; the other
  two do not occur in our layout of those monsters, so they come from that page's own text, which is not in the repo.

## 4. Tests

`statblock-converter/__tests__/paste-fixes.spec.js` (24) with `paste-corpus.mjs` (the blocks, shared with the snapshot
script `scripts/snapshot-paste-parse.mjs`) and the fingerprint snapshot taken before any fix
(`fixtures/paste-parse-before-2026-12-13.json`): each layout reads to its "after" count; the original sources move
exactly the listed blocks; the Lich, Mage and Archmage read our data's damage on three 2014 layouts; "Cantrip." is a
legendary action; the homebrew blocks read a GM's count with their formatted copy and today's read with none; an
unmatched declared name is unread and a top-of-block label is not; only opening bold is a name; every renamed spell
exists; printed names price as the SRD spell; dice with no average price at the average, a printed average wins, and
dice that are not damage are untouched; a name in capitals. The converter's own tests (23) pass unchanged.

Mutation proofs (each filter run alone; every file restored):

| Subject removed | Result |
|---|---|
| spell lines leaving the row again | RED (3) |
| declared names ignored | RED (2) |
| the renamed-spell table emptied | RED (1) |
| the no-average read switched off | RED (1) |
| Homebrewery not unmarked | RED (3) |
| labels case-sensitive again | RED (1) |

Jest: **7,267 passed**. Build clean. Replays: section 5.

## 5. Replays (fixes 5 and 8 are in code the generator shares)

GM forty **39 of 39** reproduced exactly (1 skipped); canary forty **38 of 38** exactly (2 skipped).
