# Stop report: the generator to the cards (Opus, 3 December)

Work order: `plans/HANDOFF-generator-to-the-cards-2026-12-02.md`. **Stopped before the re-record, on stop rules 3 and
4.** Nothing was re-recorded; the tapes are as they were. The owner said go without answering the open point in
section 9, so the save DC exception (Part E) was built as Fable recommended.

## 1. What was done

1. **The sheets the tests read are frozen** (section 0.1).
   - The end-to-end specs read Captain Iress Vane, the Young Black Dragon and Madame Zolga from
     `tests/fixtures/statblock-recorded-sheets.json`.
   - Three unit specs read sheets out of the tapes by number, besides the end-to-end ones section 0 named:
     - `what-was-not-statted-is-said` (sheets 04, 06, 20, 31);
     - `the-checker-reads-prints-forms` (01 and 14);
     - `a-heal-answer-none-stands` (the Grumm and Lady tapes, which already had quoted fallbacks).
   - Their sheets are pinned in `reskin/__tests__/fixtures/sheets/` beside the four pinned earlier, each with its
     `pinned_from`.
   - Proved by moving both tape folders aside: every pinned spec passes without them. The unit suite is green with the
     freeze alone (6,680 passed). **This part is ready to commit on its own.**
2. **The "before" is saved:** both forties' blocks and checker output (GM forty 5 of 39 failing, canary 0 of 38), and
   the budget table, in the session scratchpad (`before-cards/`). The tapes are unchanged, so a replay reproduces it.
3. **The code for Parts A, B, E and F and parked items 7d.1, 7d.2 and 7d.6 is written,** uncommitted, in the working
   tree:
   - `format-2024/business-cards.mjs` (new) holds both cards once; `cardTypical` and `cardBudget` read it. The data
     file still rebuilds exactly.
   - `cardBudget` takes the v2 card (2024) and the 2018 card (2014), with save DC 15 at CR 5 to 7.
   - Each attack row the engine builds records `ability` (the striker); it survives the 2014 conversion.
   - The checker's `dmgRead` uses `bestThreeRounds` (7d.1). Measured on print first: 300 of 329 SRD 2024 blocks and
     292 of 327 SRD 2014 read the same, and the rest read higher, never lower.
   - The engine's spell values come from `src/data/spell-damage.json` (7d.2). Only Ice Storm moves (23 → 25).
   - The FAQ sentence (7d.6) now says the generator follows the cards. **It must not ship before the budget does.**

## 2. Why it stopped

With the budget in, 27 unit tests fail. They sort into four kinds:

| Kind | Tests | Follows from the card? |
|---|---|---|
| Budget pins (`card-budgets.spec`, `budgets-2014.spec`, the canary ogre's club, a temporary-HP size) | 7 | Yes, routine |
| **Donor laws** (`donors.spec`, "authored donors obey the card") | 13 | **Stop rule 4** |
| **The scaling law** (`scale.spec`, "every pilot CR lands in the summed band") | 1 | **Stop rule 4** |
| **Print's spellcaster shapes and one pricing step** (`generate.spec`, `widen-rather-than-drop.spec`) | 6 | **Stop rule 3** |

### Donor laws (13)

- **Nine CR 5 donors' save DC is 13 and the card's is now 15** (Part E): brute-5, brute-5-charger, brute-5-grappler,
  brute-5-juggernaut, brute-5-regenerator, defender-5, lurker-5, lurker-5-phantom, lurker-5-trap. The law allows ±1.
  This one is the owner's own exception meeting the donors' authored numbers.
- **Four donors' authored damage leaves the card's band:**

  | Donor | Authored | New card | Old card |
  |---|---|---|---|
  | brute-21 (legendary) | 212 | 165 | 210 |
  | caster-12 | 108 | 78 | 90 |
  | brute-9-juggernaut | 77 | 60 | 70 |
  | lurker-2-trap | 13 | 18 | 15 |

### The scaling law (1)

`scaleDonor` should land every pilot CR in the summed band. At **CR 1/2** the skirmisher lands at 12 against the
card's 9; the band tops out at 11.25. The card raised CR 1/2 from 8 to 9, and the dice snap to the next step.

A rough probe, which does not count legendary attacks, shows the same 12 at CR 1/2 for the caster, lurker and
artillery lines. Its CR 16 and 20 figures are not reliable, so they are not reported.

### Print's shapes (6)

The card's damage per hit is lower at mid and high CRs (2024 CR 12: 90 → 78; CR 21: 165 → 132). The engine's
spell law ("a spell never out-hits the row") then demotes print's at-will spells to once a day:

- "at CR 21 Fireball sits at-will — the printed Lich shape";
- "at CR 12 Scorching Ray sits at-will";
- the upcast law at CR 21;
- the tier-inversion fix;
- the spell-attack pairing.

These encode print's casters, so deciding whether they still hold is a judgment call, not a pin. A sixth test ("leaves
a row that deals damage alone") now sees the value check price a recurring tick at half a hit (14 → 13).

## 3. What the owner or Fable needs to decide

1. **The CR 5 save DC against the donors:** either raise the nine donors' DC to 15 (that is retuning donor data, which
   the order says not to do without a ruling), or let the donor law follow the card except at Part E's CRs.
2. **The four donors whose damage left the band:** retune their authored damage to the new card, or widen what the law
   accepts for a donor that the engine rescales anyway. The engine scales every donor to the card when it builds a
   sheet, so these are authored numbers, not shipped ones; the scaling law in item 3 is the one that reaches a sheet.
3. **The CR 1/2 dice snap:** the scaling engine's own floor at small budgets. A fix belongs in `scaleDonor`, and its
   law should be re-measured at every role, not only the skirmisher.
4. **Print's spellcaster shapes under a lower damage per hit:** keep the spell law ("never out-hits the row") and let
   casters lose at-will damage spells at mid and high CR, or measure print's casters against the new card first. My
   read: print's Lich has Fireball at will at CR 21 because print's damage per hit is higher than the card's there.
   The card is a fit to the whole Monster Manual and runs under print's casters at the top.
5. **High-CR damage.** Both cards cut it hard: 2024 CR 30 from 275 to 186, 2014 CR 30 from 312 to 150. It was in the
   approved formulas; I flag it because it is what moves print's shapes above.

## 4. The budget table, before and after

| CR | 2024 before (HP / AC / atk / DC / dmg) | 2024 after | 2014 before | 2014 after |
|---|---|---|---|---|
| 0 | 3 / 14 / +4 / 11 / 2 | 3 / 13 / +2 / 9 / 1 | 3 / 13 / +3 / 13 / 1 | 3 / 13 / +4 / 11 / 1 |
| 1/2 | 24 / 14 / +4 / 11 / 8 | 24 / 14 / +4 / 11 / 9 | 21 / 13 / +3 / 13 / 7 | 21 / 13 / +4 / 11 / 8 |
| 1 | 30 / 15 / +4 / 11 / 10 | 30 / 14 / +4 / 11 / 12 | 26 / 13 / +3 / 13 / 12 | 26 / 13 / +4 / 11 / 10 |
| 2 | 45 / 15 / +5 / 12 / 15 | 45 / 15 / +5 / 12 / 18 | 45 / 13 / +3 / 13 / 18 | 45 / 14 / +5 / 12 / 15 |
| 5 | 90 / 16 / +6 / 13 / 40 | 90 / 16 / +6 / **15** / 36 | 95 / 15 / +6 / 15 / 36 | 95 / 15 / +6 / 15 / 30 |
| 8 | 135 / 17 / +8 / 15 / 60 | 135 / 17 / +8 / 15 / 54 | 136 / 16 / +7 / 16 / 54 | 136 / 16 / +8 / 15 / 40 |
| 10 | 165 / 17 / +9 / 16 / 75 | 165 / 17 / +9 / 16 / 66 | 178 / 17 / +7 / 16 / 66 | 178 / 16 / +9 / 16 / 50 |
| 13 | 210 / 18 / +10 / 17 / 100 | 210 / 18 / +10 / 17 / 84 | 184 / 18 / +8 / 18 / 84 | 184 / 17 / +10 / 17 / 65 |
| 15 | 240 / 18 / +11 / 18 / 115 | 240 / 19 / +11 / 18 / 96 | 212 / 18 / +8 / 18 / 96 | 212 / 18 / +11 / 18 / 75 |
| 17 | 270 / 19 / +12 / 19 / 130 | 270 / 20 / +12 / 19 / 108 | 256 / 19 / +10 / 19 / 108 | 256 / 19 / +12 / 19 / 85 |
| 20 | 330 / 20 / +14 / 21 / 150 | 330 / 21 / +14 / 21 / 126 | 300 / 19 / +10 / 19 / 132 | 300 / 20 / +14 / 21 / 100 |
| 24 | 515 / 21 / +16 / 23 / 200 | 515 / 22 / +16 / 23 / 150 | 487 / 19 / +11 / 21 / 204 | 487 / 21 / +16 / 23 / 120 |
| 30 | 815 / 22 / +19 / 26 / 275 | 815 / 24 / +19 / 26 / 186 | 676 / 19 / +14 / 23 / 312 | 676 / 23 / +19 / 26 / 150 |

2024 hit points and attack bonus at CR 2 and up do not move; save DC moves only at CR 5 to 7 (Part E). The legendary
figures are in the scratchpad's `budget-after.json`.

## 5. How it was judged

- With the freeze alone: unit suite green (335 suites, 6,680 passed). The end-to-end specs that read pinned sheets pass
  (37 of 37), and pass with both tape folders moved aside.
- With the budget in: 27 unit tests fail, sorted in section 2. No re-record, no replay, no `npm run test:e2e:mocked`
  run for the budget.
