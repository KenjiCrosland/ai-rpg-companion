# Work order: a caster's damage reads under, with a caveat; two style fixes in edit mode (Fable to Opus, 3 December)

**The owner said go ("Go with a", 3 December).** Small, page only: no generation number changes, and both forties must
replay exactly. Do this before `HANDOFF-generator-to-the-cards-2026-12-02.md`.

## 1. Why

The owner raised a sheet from CR 12 to 18 with the new CR control and Offense read "not enough info":

> "what's with 'not enough info' for offense when I move things from CR 12 to 18? we seem to get that with large cr
> increases?"

The cause is one rule in `judge` (`format-2024/expected-values.mjs`, line 268). A sheet with a Spellcasting row, none
of whose spells the damage read can price, has its damage verdict removed when it reads below the band:

```js
if (key === 'dpr' && verdict === 'below' && values.spellcaster) verdict = null;
```

With no damage verdict, Offense and Overall have none either. At a sheet's own CR this is rare: 3 SRD monsters
(Couatl, Glabrezu, Gynosphinx). Raising CR lifts typical damage while the sheet's damage stays put, so these casters
drop under and the answer the GM asked for disappears. Moving every SRD monster and forty sheet to CR 18, 9 went
from a readable Offense to "not enough info"; all 9 were casters with no priced spell, and no other sheet did it.

**The owner's decision:** show the reading, with a caveat. This reverses the 2 December rule ("a caster whose damage
reads below its band says not enough info").

## 2. What to build

- **`judge` keeps the verdict.** Remove the line above. In its place the damage stat carries a flag,
  `spellsNotCounted: true`, when the sheet is such a caster (`values.spellcaster`) **and** its damage reads below
  the band. Offense and Overall are then judged like any sheet's. Nothing else in the scoring changes.
- **`balanceCheck` passes the flag through** on the damage stat, with the names of the spells the read could not
  price (`bestThreeRounds` already returns `unpriced`).
- **The page says it wherever the damage reading shows,** from one wording in `balance-words.mjs`:
  - the full check's table: one full-width line under the damage row, like the "beyond any SRD monster" line: its
    spells are not counted as damage, so it may hit harder than this;
  - the card's Actions line while editing: the same caveat after the damage reading;
  - the strip's damage cell: the reading stays short ("38% under", tinted like any cell outside the band); the caveat
    is the cell's tooltip.
- **The spells not counted, by name,** in the table line's tooltip when the list is not empty. From the read's own
  list; do not classify them.
- **The data file** (`src/data/expected-values.json`) stores the SRD's Overall tally, so rebuild it.
- **Comments and "How we arrived":** the comment above `damageOf` (line 113) describes the old rule; rewrite it.
  Add one sentence to the damage line in "How we arrived" (`BalanceDetails.vue`): a spell the table has no damage for
  counts as nothing, and the row says so.

## 2b. Two style fixes in edit mode (the owner, 3 December, with screenshots)

> "the inline text on ac/hp seems like it's floating and adds clutter. generally isn't inline info below a form
> field? The 'counted 54 a round' is pretty dark and the info almost looks like a button."

Both are in the same places this order already touches. Read `parchment.md` first; tokens only.

- **The line for armor class and hit points goes under its field,** not beside it. Today it is an inline italic run
  to the right of the input (`sb24-edit__fieldline`, `Statblock2024.vue`; `edit-fieldline`, `Statblock.vue`), and
  next to the hit point formula it reads as part of the row. Make it the system's form hint: a block under the
  input, left edge on the input's left edge (not the label's), small italic serif in the secondary ink, as
  `ParField`'s hint is. An outside-the-band line keeps its tone and its tooltip.
  - 2024: armor class shares its line with Initiative; the hint sits under the armor class input, inside its half.
    Under hit points the order is: the hint, then an arithmetic finding and its fix buttons.
  - 2014: the same, under the Armor Class and Hit Points inputs (today it sits in a column to their right).
- **A row's tags are a note, not chips.** Today each tag is a filled, rounded box in full-strength ink
  (`sb24-edit__tag`, `edit-tag`), which reads as a button. Make them one plain line under the row in the same hint
  style: no fill, no radius, secondary ink, several tags joined with " · ". "Not counted" keeps its dotted underline,
  because it has a tooltip; nothing else on the line looks pressable.
- The two then share one look, "a note under the thing it describes". The new caster caveat on the Actions line
  uses it too.
- No test reads a style. One layout check, end to end, on both cards: the armor class and hit point lines sit below
  their inputs (the line's top is at or under the input's bottom) and start at the input's left edge. Screenshots of
  both cards in the report.

## 3. What Fable measured (3 December, at `7247ddcd`)

With the rule removed, against today:

| | Today | With the change |
|---|---|---|
| 2024 SRD Overall on target | 257 | 259 |
| 2024 SRD Overall unknown | 2 | 0 |
| 2014 SRD Overall slightly under | 22 | 23 |
| 2014 SRD Overall unknown | 2 | 1 |
| Forty sheets that change | | 0 of 80 |

- Couatl (2024 CR 4): damage 11 against typical 26. Offense on target, Overall on target.
- Glabrezu (2024 CR 9): damage 32 against 60. Offense on target, Overall on target.
- Gynosphinx (2014 CR 11): damage 26 against 69. Offense slightly under, Overall slightly under.

The stored tallies and the calibration tests that pin them move by exactly these three monsters.

## 4. Tests

Return values and data, never the wording of a string. The owner approved these categories for the last two
rounds; this order adds none.

1. **The verdict is kept and flagged.** A caster with no priced spell whose damage is below the band reads `below`
   with the flag, and Offense and Overall are not null. The same sheet without the Spellcasting row reads the same
   verdict with no flag. A caster inside or above the band has no flag. A caster whose spells are priced has no flag.
   (Replace the first test of "a caster whose damage reads far under" in `balance-check.spec.js`.)
2. **The three SRD monsters,** by name, with the Overall levels in section 3; the stored tallies; the data file
   rebuilds exactly.
3. **The CR case that started this.** Over both SRDs and the forties, moved to CR 18 with `changeCr2024` /
   `changeCr2014`: no sheet whose Offense was readable at its own CR loses it.
4. **The page carries the flag.** The table's damage row and the strip's damage cell expose it (a data attribute); end
   to end, a caster raised from CR 12 to CR 18 keeps an Offense level and shows the caveat.
5. Prove each new test by breaking the thing it names.

## 5. How it is judged

- `npx jest src/tools/statblock-generator src/util src/components --maxWorkers=2 --silent`, `npm run build`,
  `npm run test:e2e:mocked`.
- Both forties replay exactly.

## 6. Stop and report instead of pressing on if

1. The SRD tallies move by anything other than the three monsters in section 3.
2. Any forty sheet's reading changes.

## 7. Not in this order

Teaching the spell table which spells deal no damage (so a pure control caster needs no caveat); pricing more spells;
the Multiattack read (generator order, 7d item 5).
