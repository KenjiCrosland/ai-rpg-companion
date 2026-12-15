# Report: after the gate, three gaps and three small bugs

**For:** Fable, auditing; then Kenji. **From:** Opus, 15 December 2026. **Order:**
`plans/HANDOFF-maker-gate-followups-order-2026-12-15.md`. Not committed.

All four items built as ordered.

## 1. One reader of a 2014 saving throws line

`format-2024/save-line-2014.mjs` (new, no imports): `readSaveLine` takes "CON +6", "Con +6" and "Constitution +6"
(the full names tried first, so "Strength +4" is never read as STR and a stray word); `saveLineStyle` says how the
line writes an ability; `writeSaveLine` writes in that style, in print's order. Used by the editor's checkboxes and
fix buttons (`sheet-edit.mjs`), the 2014-to-2024 conversion the balance check reads (`fromLegacyModel`), and the
Improved Initiative export. The ability names were already a table in `cr-change.mjs` (`ABBR`); it is now this
module's `ABILITY_WORDS`, used by both. No new list.

On "Constitution +6, Wisdom +4" at CR 5: the checkboxes read CON and WIS ticked; "Constitution +8" is flagged and its
fix writes "Constitution +6, Wisdom +4"; DEX ticked stores "Dexterity +4, Constitution +6, Wisdom +4".

## 2. A 2014 paste names the initiative it cannot keep

`statblock-text-parser.mjs`: on a 2014 block, "Initiative +1 (11)" joins the not-placed list (section "top of the
block"), so the paste result names it. A 2024 paste keeps its initiative and names nothing new. G4 reads it on the
paste result.

## 3. The Improved Initiative export

Skills keep their whole names ("Sleight of Hand", "Animal Handling") and negative numbers; saves are read by
`readSaveLine` (any of the three forms, negatives too). **One visible change:** a save is now named as Improved
Initiative names it, "Dex", where it used to pass through as written ("DEX" from our 2014 sheets).

## 4. The gate's three gaps

- **G5** fills the signature slot with an attack through its own form (Mire Crush); the slot goes; its to-hit is
  STR plus PB at CR 5, and after the move to CR 8 it has moved with the proficiency bonus, as the card's own attack
  has.
- **G1** step 5 reads the Maw's damage after STR 16 to 20: "14 (2d8 + 5)". Step 7 reads the hit points with their
  dice in each export ("60 (8d10 + 16)", and Improved Initiative's `{"Value":60,"Notes":"8d10 + 16"}`).
- **G7, G8 and G10** end on the balance check. G10's sheets are CR 0, where the check shows its own CR 0 note instead
  of badges; the gate's reader takes that note as the check having read the sheet.

## Tests and proofs

- `format-2024/__tests__/gate-findings.spec.js` (+5): spelled-out saves read, flagged, fixed in their own words, kept
  when another is ticked; "Strength +4" and a "−1"; the Mire Warden's initiative named; a 2024 paste naming nothing.
- `src/util/convert-2024-exports.spec.js` (+2): whole skill names and negatives, both editions.
- The gate: G1, G4, G5, G7, G8, G10 changed as above.

| Taken out | Red |
|---|---|
| The full ability names in the reader | 3 unit |
| The line written in its own words | 2 unit |
| A 2014 initiative named as not placed | 1 unit, and G4 |
| Whole skill names | 2 unit |
| Negative numbers | 2 unit |

## Run lines

- **jest, whole repo:** `Test Suites: 432 passed, 432 total` / `Tests: 26 skipped, 9235 passed, 9261 total`.
- **build:** `built in 5.47s`.
- **e2e mocked:** `263 passed (4.6m)`.
- **the gate:** `10 passed (22.3s)`.
- **replays** (the 2014 conversion changed): `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped (not replayable)`
  (gm40-2026-11-25); `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped (not replayable)` (baseline-2026-11-25).
