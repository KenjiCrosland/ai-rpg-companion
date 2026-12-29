# Report: "and uses X, Y or Z", and a legendary action that uses a save

**For:** Fable's audit, then Kenji. **Order:** `plans/HANDOFF-uses-a-row-order-2026-12-28.md`. **Built by:** Opus, 29
December 2026, in the small hours. Kenji pre-approved moves that land on their text's own sum ("yes pre-approved").

## For the top: one template card's Overall moves

**2024, CR 4, lurker-phantom: Overall "on target" → "runs a little soft".** Its own numbers do not move (damage 28).
The 2024 CR 4 damage typical rises 26 → 28 with the Succubus's move. The card's damage read "8% over" and now reads
exactly typical, so nothing offsets its defense (hit points 52 for 75, AC 12 for 15: Defense "under"). Overall score
−0.49 → −0.53, past the −0.5 line. No other card of the 1,584 (24 lines × 33 CRs × 2 editions) changes any level.
**Kenji accepted it the same night ("accept the card").**

## The moves (published guard, all named)

Every move is a 2024 monster's damage per round, and each lands on its text's own sum. Nothing in SRD 5.1 moves.

| Monster | Before | After | By its text |
|---|---|---|---|
| Kraken | 48, below | 183, in | 2 Tentacles × 24 + Fling 18 at two targets (36); legendary Storm Bolt, 3 × Lightning Strike 33 = 99 |
| Succubus | 16, below | 29, in | Fiendish Touch 16 + Draining Kiss 13 (Charm deals no damage) |
| Glabrezu | 32, below | 47, in | 2 Pincers × 16 + Pummel 15 (Spellcasting deals none) |
| Aboleth | 60 | 70 | 2 Tentacles × 12 + Consume Memories 10 (Dominate Mind is 2/Day); legendary 3 Lashes × 12 = 36 |
| Erinyes | 72 | 86 | 3 Withering Swords × 24 + Entangling Rope 14 ("and can use") |
| Mummy Lord | 122 | 130 | Multiattack: Rotting Fist or Channel Negative Energy 25 + Dreadful Glare 25 ("and it uses"); best three rounds Insect Plague 66 · 50 · 50, plus 75 legendary |

**The Kraken's three options**, as the check's existing save pricing values them: Fling 18 × 2 = 36 (an area: "the
creature thrown and each creature in the destination space", counted at two targets like every area save), Lightning
Strike 33, Swallow 23. Fling is taken. Fable's order estimated 48 + 33 + 99 = 180; the check's area rule gives 3 more.

**Legendary actions that did not change the figure:** the Mummy Lord's Glare (once a round, 25) is weaker than three
Channel Negative Energy attacks (75), and the Aboleth's Psychic Drain (3 × Consume Memories 10 = 30) is weaker than three
Lashes (36). Both are now priced and named as weaker, not as unpriced.

## What was built

All of it is on the page's copy (`readRowsView`, `format-2024/spell-damage.mjs`). The form's reader, `sustainedOf`,
`unlimitedSavesOf`, `routineFromSentence`, the linter and the generator's reads are not changed.

1. **`usedRowsForPricing`** (`format-2024/routine-read.mjs`). It reads the routine sentence's "and uses …", "and can use
   …" or ", and it uses …" up to the sentence's end or a following "and makes". The names are split on ", " and " or ";
   "either" first and "if available" last are dropped. Every name must be one row's own name, or the clause is not read.
   Only "and": "or uses Holy Burst twice" is an alternative routine, and "uses Reel," between two attack parts is a step
   of the routine.
2. **In `readRowsView`**, when the pricing read gave the Multiattack lines, each named row is set in turn as the copy's
   `also`, the form's own "and uses X". It is priced by `unlimitedSavesOf` exactly as a form-read "and uses Constrict" is
   today, and the best is kept. A row with no damage, a Recharge or a per-day limit is worth nothing there, so it is
   never the one kept. No pricing rule was copied.
3. **`legendaryUsedRowForPricing`** names the one row in Actions after "uses" or "uses its", whole, up to "and", a comma
   or the full stop. In `readRowsView`, a legendary action with no fields that makes no attack gets that row's save
   fields on the copy, when the row is a save the reader read, has damage, and has no limit (in its name, or "the first
   time …" in its text). Its cost and "can't take this action again" apply as to every legendary action.

## Proof

- **By name** (`routine-read.spec.js`): the six Multiattack rounds and three legendary figures, each sum written out
  by hand from the rows' own figures.
- **Fail safe** (synthetic sheets):
  - A choice naming a row not on the sheet, a save with no damage, and a limited save each leave the attacks alone (36).
  - A legendary "uses X" where X is a save with no damage, a limited save, a save limited by its own text, an attack, or
    a row not on the sheet gets no fields on the copy.
  - "or uses X twice" and "uses Reel," are not read as uses.
- **The form is untouched:** `readRow` on the six Multiattacks and on Storm Bolt still returns no fields, and the saved
  sheet is byte-identical after a check.
- **Mutation:** each of the 15 rules, taken out alone, turns its test red:
  - the uses read;
  - best, not first; best, not last;
  - "if available"; "either"; "can use"; "it uses";
  - only "and";
  - every name a row;
  - the legendary read; its damage check; its gate check; its text-gate check; its once a round;
  - a legendary name matched whole.
- **Published guard:** the six moves named, before and after.
- **Typical and bands:** `src/data/expected-values.json` rebuilt.
  - 2024 CR 4 damage typical 26 → 28. No width moves.
  - 2024 SRD counts: offense slightly-over 44 → 43, slightly-under 23 → 25, under 4 → 3; overall slightly-under 22 → 23,
    under 5 → 4; plays like exact 180 → 181; with an outside number 105 → 104, of those on target 74 → 73.
- **Pins moved by the new typical**, each with its reason in the test:
  - the 2024 Owlbear's copy reads "offense CR 4" for "offense CR 5" (its damage, 28, unchanged);
  - the Couatl's Offense reads slightly under again (Overall on target holds);
  - the Glabrezu no longer carries the "caster reading under" caveat;
  - 2024 calibration allInside 225 → 226;
  - the legendary note counts 18 weaker and 1 unpriced (17 and 2): the Aboleth's Psychic Drain is now priced.
- **Older guards:** `fixtures/uses-order-moves-2026-12-28.json` added to `LATER_ORDERS`.
- **Third-party:** 0 of 1,527 move; the verdicts stay in 997, below 300, above 230. The control is the same before and
  after (314 of 317). Thirteen third-party Multiattacks say "and uses", and two legendary actions use a damaging action;
  none is reached. Each fails safe on wording these reads do not take:
  - no "makes" ("Three Bites and can use Curse of the Grave or Fearsome Howl if available");
  - ", if it is available";
  - a 2014 save the reader has no fields for.

  So the hand-check of ten moved monsters has nothing to check.

## Runs

- `npx jest --maxWorkers=2 --silent` (under a 2,400-second alarm): 446 suites, 9,498 passed, 26 skipped; no jest left
  running afterwards.
- `npm run build`: passed. The maker entry is 64.66 kB (21.98 kB gzipped).
- `caffeinate -dims npm run test:e2e:mocked`: 286 passed.
- `caffeinate -dims npm run test:e2e:gate`: 12 passed.
- Replays: `gm40-2026-11-25` "REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped (not replayable)"; `baseline-2026-11-25`
  "REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped (not replayable)".
- `src/tools/statblock-maker/CLAUDE.md`, the line on what the balance check counts, gains this read. The only `src/`
  edit made after the jest run, and it is documentation.

## Fable's audit (29 December)

Read the diff: the choice reuses the form's own `also` and the existing save pricing, with no rule copied. Own probes,
none of which found a fault:
- **The page's words.** The Kraken reads "on target, plays like its CR"; Lightning Strike and Swallow are tagged as the
  weaker choices, not as unread. The check takes 27 ms on the Kraken.
- **Pasted.** The six monsters pasted in the five 2024 layouts read the source's figure in four. "open5e 2024" is the
  known unsupported layout. The PDF layout's Mummy Lord reads 125 for 130: its spell list has no italics, so Insect
  Plague is not priced there (it read 100 for 122 before this build).
- **Other wordings** on synthetic sheets: ", and it can use X or Y", "uses its X", a lower-case name, three options, an
  area save at two targets, a sentence after the routine, "uses X twice" (fails safe), a legendary cost in its name, and
  nonsense ("uses Multiattack", empty text) without a throw.

Seen and left: the 2014 Lich's legendary "uses its Paralyzing Touch" names an ATTACK row, which neither legendary read
prices (the attack read wants "makes"). Not a regression; for the next list.

## Not done, as the order says

Section 5's list stays open: mixed legendary options (2024 Lich), the roar that deals damage on its third use, the
Stirge's blood drain, the ", or 3 (1d6) … if" split, "makes 1d4 attacks", and "replace one attack with a use of" a
single-target save.
