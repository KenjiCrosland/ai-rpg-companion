# Work order: a third zone on the balance check, "beyond the books" (Fable to Opus, 2 December)

**The owner said yes on 2 December. Start when he says go.** Page only and small: no generation code changes,
so both forties must still replay exactly. Do this before `HANDOFF-generator-to-the-cards-2026-12-02.md`.

## 1. Why

The owner lowered a CR 10 Pumpkin King from 165 hit points to 22 and the check called its defense "slightly
under". The first fix (a stat beyond twice its band sets its side alone, commit `975bbe0e`) catches 22, but the
scale is still one line: "a bit under" and "absurdly under" are the same kind of verdict, a little further along.
His words: "the rating of under vs over seems too linear? 75 hp is probably doable but 22 is broken in the wrong
way."

So the scale gets three zones that differ in kind:

1. **Typical:** inside the band. Unchanged.
2. **Unusual:** outside the band, but published monsters live there. Unchanged: still averaged, and the
   twice-the-band rule (`sideOf`, `FAR_OUT`) stays as built.
3. **Beyond the books:** further than any published monster. Averaging stops and Overall reads "Unbalanced",
   naming the stat. A good stat elsewhere cannot rescue it.

## 2. What is true today (measured 2 December, CR 1 and up)

The most extreme published monsters, against typical for their own CR and edition (`fable-tails2.mjs` in the
session scratchpad; re-measure with the built code):

| Stat | 2024 (223 monsters) | 2014 (217 monsters) |
|---|---|---|
| Hit points, lowest | 60% of typical (Animated Rug, Ghost, Will-o'-Wisp) | 32% (Quasit), 35% (Mage), 37% (Lich) |
| Hit points, highest | 189% (Ogre Zombie) | 236% (Giant Octopus), 205% (Giant Hyena) |
| Armor class | 8 under (Black Pudding) to 6 over | 7 under to 6 over |
| Attack bonus | 3 under to 4 over | 4 under to 4 over |
| Save DC | 2 under to 4 over | 6 under (Tarrasque only; next is 3) to 3 over |

**The zone 3 lines the owner approved:**

| Stat | Zone 3 |
|---|---|
| Hit points | under a third of typical, or over two and a half times |
| Armor class | more than 8 points from typical |
| Attack bonus | more than 4 points from typical |
| Save DC | more than 4 points from typical |
| Damage per round | never (below) |

Published monsters those lines catch, by this measurement: none in 2024; two in 2014 (the Quasit's hit points at
32%, the Tarrasque's save DC).

**Two limits, both approved:**
- **Damage per round has no zone 3 yet.** The damage read still misreads a few published monsters (the Hydra reads
  19% of typical, the 2014 Giant Scorpion 450%), so "Unbalanced" on damage would be wrong too often.
- **Zone 3 applies at CR 1 and up.** Below that the numbers are too small for a share to mean much: a published
  Sprite has 2 hit points against a typical 13 (15%).

**The owner's sheet, as it should read** (2014, CR 10, typical 150 hit points, armor class 2 over typical, the
rest typical):

| Hit points | Share of typical | Defense | Overall |
|---|---|---|---|
| 75 | 50% | on target | on target |
| 55 | 37% | slightly under | on target |
| 40 | 27% | far under | unbalanced |
| 22 | 15% | far under | unbalanced |

## 3. Build

All of it in `judge` (`format-2024/expected-values.mjs`), so the build and the page still share one scoring.

- **The lines are data.** Store them per edition in `expected-values.json` as ruled values (the owner, 2 December),
  with the measured published extremes at CR 1 and up beside them as a record, the way the ruled ±2 width keeps its
  measured ±1.
- **A stat's verdict gains two values:** far below and far above, alongside below and above. Only at CR 1 and up,
  never for damage, never at CR 0.
- **A side with a zone 3 stat reads far under or far over.** If its two stats are in zone 3 in opposite directions,
  take the one further out in band widths.
- **Overall reads unbalanced** when any stat is in zone 3, and carries which stat and which direction (the furthest
  out, if several). It is a level in the closed list, not a score on the soft-to-hot line.
- **Zones 1 and 2 are untouched:** the mean, and the twice-the-band rule as built.
- **The build stores** how many published monsters land in zone 3, per edition, and their names.
- **On the page** (copy is reviewed by hand):
  - the row says the stat is far under or far over, and that no published monster at CR 1 or higher is this far;
  - its side's tile says far under or far over;
  - Overall says "Unbalanced" and names the stat ("hit points far under");
  - the line on the bar does the same;
  - "How we arrived at these numbers" gets one line: where zone 3 starts for each stat, that it is the edge of what
    published monsters do, and that damage is not judged this way yet;
  - the 2024 card's edit hint says "far under typical" for a zone 3 stat.
- **Colour:** read `parchment.md` first. Zone 3 must look different from the amber "well under", using tokens only.
  If no existing token fits, add one verdict pair to `tokens.css` and say so in the report.
- The page reads the level from data (`data-level`), as the tiles already do.

## 4. Tests: the categories (the owner approved the approach on 2 December)

Return values and data; no test reads copy.

1. **The lines, by value:** for each of the four stats, a value just inside its line is not zone 3 and one just
   past it is, in both directions. Written as numbers in the test.
2. **The limits:** a damage value at any distance is never zone 3; a CR 1/2 sheet at 15% of typical hit points is
   not zone 3; a CR 0 sheet flags nothing, as before.
3. **Overall:** a sheet with one zone 3 stat reads unbalanced and names it, even when its other side is as good as
   it can be without leaving its band; with zone 3 stats on both sides it names the furthest out.
4. **The owner's ladder:** the four rows of the table in section 2, pinned.
5. **Published monsters:** the count and names in zone 3 per edition, pinned, and equal between the page's
   `balanceCheck` and the stored counts. The Overall on-target counts of zones 1 and 2 do not change except for
   monsters that moved to unbalanced; name them.
6. **End to end:** one seeded sheet edited to a zone 3 hit point value shows Overall with the unbalanced level
   (`data-level`), and saving still works.
7. Prove each new test by breaking the thing it names.

## 5. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components --maxWorkers=2 --silent`, `npm run build`,
  `npm run test:e2e:mocked`.
- Both forties replay exactly.
- The recorded forties' sheets through the check: how many read unbalanced, by name. Expected: none, or very few.
- Screenshots: the recorded Pumpkin King at 22 hit points (unbalanced) and at 75 (not).

## 6. Stop and report instead of pressing on if

1. More than three published monsters per edition land in zone 3.
2. Any generated sheet in the forties reads unbalanced and, read by hand, is not: paste its row.
3. Any forty sheet stops replaying exactly.
4. Zone 3 seems to need a rule that reads a row's words.

## 7. Not in this order

Zone 3 for damage per round (it waits for a damage read that no longer misreads published monsters; the generator
order's section 7d is where that read is unified); anything in generation.
