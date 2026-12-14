# Report: the paste start reads 5e.tools and PDFs

**For:** Fable, auditing; then Kenji. **From:** Opus, 14 December 2026. **Order:**
`plans/HANDOFF-maker-paste-5etools-pdf-order-2026-12-14.md` (the three lists: Kenji's yes, 14 December). Not committed.
No site's or PDF's text is in the repo; the fixtures are written from our own SRD data.

## What changed (`statblock-text-parser.mjs`)

- **The three closed lists**, exported and commented as layout facts: `PAGE_FOOT` (Habitat:, Treasure:, Source:),
  `AFTER_THE_BLOCK` (Lair Actions, Regional Effects, Variant: …), `PRINT_LABELS` (the 25 labels of section 3).
- **T1, T2.** After the first section heading, a foot line or an after-the-block heading ends the rows. The headings
  found after the block are added to `unread`, so the paste screen names them.
- **T3.** `detectEdition`: rows written only in 2014 grammar ("to hit", "Weapon Attack:", "must succeed on a DC") make a
  2014 sheet; rows only in 2024 grammar ("Attack Roll:", "Trigger:", "Saving Throw: DC", "Failure:") a 2024 sheet; rows
  in both, or neither, are left to the existing score. The "both" case is a pinned real paste: D&D Beyond's 2025
  Knight (2014-style attack lines, a 2024 Parry), which my first version broke; the existing test caught it.
- **P1.** A score label may have a space after its first letter ("D ex").
- **P2.** A line that opens with a print label, or whose opening completes a label begun at the end of the line above
  ("Wisdom Saving" / "Throw:"), continues the ability above. **Not after a name standing alone on its line**
  ("Hand Crossbow (Humanoid or Hybrid Form Only)." then "Ranged Attack Roll: …"): source B and open5e lay abilities
  out that way, and without this exception the Wererat lost a row (the one block that got worse in my first pass). "A
  name standing alone" uses the parser's own name shape (at most six words, each capitalised or one of its existing
  small words), now one helper shared with the pattern that reads names; my first, looser version took "Rest, it is
  subjected to the following effect." for a name.
- **P3.** A word hyphenated at a line's end is joined, the hyphen dropped when the joined word is in the 2024 SRD's
  ability text and the hyphenated form is not. The 2024 text alone decides the 25 measured cases right (25 of 25).

## Fixtures (`paste-layouts.mjs`, `paste-corpus.mjs`, `scripts/measure-maker-paste.mjs`)

`fiveEtools2024`, `fiveEtools2014`, `pdf2024` (labels split on every other monster, whole on the rest), `pdf2014`,
each over our own data, with invented lair text, regional effects and "Variant:" insets on 5e.tools. All four are in the
corpus and the measuring table.

## The table, after (the targets are the layouts each shares rows with)

| Layout | Blocks | Name | AC, HP, CR, scores | Rows right | Damage the same | Its reference |
|---|---|---|---|---|---|---|
| 5e.tools, 2024 | 329 | 329 | 329 | **324** | **326** | D&D Beyond 2024: 324, 326 |
| 5e.tools, 2014 | 327 | 327 | 327 | **321** | **322** | printed 2014: 321, 322 |
| PDF, SRD 5.2 | 329 | 329 | 329 | 294 | 310 | D&D Beyond 2024: 324, 326 |
| PDF, SRD 5.1 | 327 | 327 | 327 | 313 | 308 | printed 2014: 321, 322 |

**5e.tools reads exactly what its reference reads** on all 329 and 327 (compared monster by monster).

**The PDFs' residue, short of target (one cause in most):** the column wrap starts a line with a phrase shaped like a
name and a full stop ("Line. Failure: 60 (11d10) …" after "…5-foot-wide", "Fly Speed.", "Scorching Ray.", "Charisma
(spell save DC 17)."). The patterns read it as a new ability. 31 of the 37 extra rows on the 2024 PDF layout sit under a
line that ends mid-sentence. Not fixed: no part of the order covers it. **Proposal for Fable:** in a paste whose rows are
wrapped (a PDF's lines are at most about 60 characters), a line under a line that does not end a sentence continues the
ability. A layout rule on punctuation, like the name cut; it would need its own measurement on the other layouts.

**On the real copies** (Fable's samples, outside the repo): the 20 real PDF blocks read **9 of 10** (2024; 0 before) and
**8 of 10** (2014; the Vampire's damage, 0 before, now right; Bandit Captain differs only where our data lacks its
Parry). The 12 real 5e.tools pages read **11 of 12** the same as our data (the twelfth is the Vampire, below), each with
its edition right, the lair text and insets named as not read. The real wraps fell less often on name-shaped phrases
than mine at a flat 56 characters.

## Existing layouts

Snapshot of all 3,837 blocks taken before any change. **15 moved, every one closer to our data, none worse**, all in
source B: a label at a line's start ("Hit:", "Failure:", "Success:") no longer makes an ability of its own (Aboleth,
Air Elemental, Centaur Trooper, Cloaker, Couatl, Ghost, Gibbering Mouther, Gnoll Warrior, Gorgon, Incubus, Manticore,
Priest Acolyte, Priest, Scout, Treant). Listed in `fixtures/paste-parse-moves-2026-12-14.json`; the moved-blocks test
reads both days' lists. The rows of the existing layouts in the table are unchanged.

## Departures from the order

- **T3 for 4 monsters.** The Frog, Sea Horse and Shrieker have only traits, with no attack or save written out, and the
  Gold Dragon Wyrmling has no abilities in our 2014 data: nothing in their text tells the editions apart, so they keep the
  edition the 5e.tools top shows (2024). The test holds every other 2014 monster to 2014 and names these four. Reading
  5e.tools' source tag ("MM'14") would fix them and would be a new word rule; not done.
- **List 3's test reads words, not label marks.** Every label's words occur in our SRD text. But "Miss" occurs only inside
  "Hit or Miss", and our 2024 data writes "First Failure" and "Second Failure" as italic labels with no colon. The list
  is as ordered; whether those three belong is Fable's or Kenji's call. None is an ability's name in either SRD.
- **Named sub-items** (the Vampire's weaknesses) still read as abilities, in every source: not in this order.

## Tests and proofs

`paste-fixes.spec.js`: the table's four new rows; T1; T2 (the headings named in `unread`, no lair row); T3; P1 split and
whole; P2 (a label at a line start; one split by the line); P3 (dropped and kept); the two list tests. One end-to-end
case in `maker-paste.spec.js`: the 2024 Mage in the PDF layout (split labels, a "Hit:" line, a hyphenated word) reads
every score, opens with its three actions, and its damage a round is 61, as published. Mutation proofs, each red: T1
off, T2 off, T3 off, P1 off, P2 off, P3 off.

## Cadence

Jest subset **7,285 passed**; build clean; converter tests 61 passed (the converter page uses this parser too);
`npm run test:e2e:mocked` **244 passed**. No generation code touched; no replay.
