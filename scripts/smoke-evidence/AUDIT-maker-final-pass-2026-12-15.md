# Audit: the final pass before the maker's release

**From:** Fable, 15 December 2026. **For:** Kenji, and Opus for the two fixes. Covers what was built after my last audit:
commits `7c675eb6` (both SRD data orders, the three row-form notes), `ac7db06f` (ten re-recorded sheets), `18826c29`
(creature templates in 2014 rules) and `6530c59b` (the catalog's layout).

## Verdict

**Sound, with one fix to make before release and one small one.** Nothing found that would wreck a table. The page
tells the truth except in the one case below. Nothing built earlier is broken: Opus's last full run is green and I
re-ran the checks that matter by a different route.

## What I checked, and how

| What | How (not Opus's own tests) | Result |
|---|---|---|
| The 2024 data | `scripts/srd-check/compare-2024.mjs` on the committed file against the SRD 5.2.1 PDF | 330 of 330 monsters found; every remaining difference is one the order said to leave (languages "None" 130, gear 11, Archmage XP, one print slip, the 7 swarms, two rows) |
| Rows print has that we lack | `extra-rows-2024.mjs` | Only the false positives the README names; Coven Magic and Ink Cloud are gone from the list |
| The 2014 data | `compare-2014.mjs` against the SRD 5.1 PDF | 315 of 317 found (the other two are the Drow and Deep Gnome, printed under other names); only the four lines the PDF reader misreads and six rows where the PDF has a typo |
| Two-size and Tiny monsters in the engine | all 61 through the 2014 shape, the linter, a CR change, the hit-dice writer | nothing throws; hit dice fall back to d8 for "Medium or Small"; the editor's size box is free text. One wrinkle (finding 2) |
| The ten re-recorded sheets | the checker and the balance check on the old tape's sheet and the new | 0 new FAILs on all ten; the same balance verdicts; the same row counts. Yx'theral has its four daily spells back |
| The saved-sheet name fix | a GM's rename replayed against it | finding 1 |
| 2014 reactions | the 2014 editor's sections | the 2014 editor folds reactions into traits, as the card shows them; consistent |

I did not re-read the sixteen hand-written 2014 sentences line by line here; I read them as they were written and
they are SRD 5.1 idiom. Kenji should still read the table in the templates report: it is his page's words.

## Finding 1 (fix before release): a template row's limit lives in two places

The recharge now prints in the name ("Area Nova (Recharge 5-6)"), which fixed the real bug. But the hidden field that
caused it (`gate` on the row) is still saved, and it still wins:

- A GM deletes "(Recharge 5-6)" from the name to make the action usable every turn. The check still counts it as a
  recharge (the brute at CR 20 reads 143 either way), so the page says less than the sheet now does.
- On the next load, the library's fix writes "(Recharge 5-6)" back into the name. The GM's edit is undone.

Measured: with the field dropped and the name carrying the limit, the check reads the same on **720 of 720** template
sheets. So the name can be the only place. Order: `plans/HANDOFF-maker-final-fixes-order-2026-12-15.md`, item 1.

## Finding 2 (small): a two-size monster's 2014 line

SRD 5.1 never prints two sizes. A 2024 sheet whose size is "Medium or Small" turned to 2014 gets the line "Medium or
Small humanoid, neutral", which reads back as size Medium, type "Or Small Humanoid". It reaches a GM only by flipping
a 2024-only printed monster (Pirate, Tough, Vampire Familiar) to 2014. Before the data fix the same sheet said
"Small", which was also wrong. Item 2 of the same order.

## Left for Kenji (not defects)

- The swarms: print's "Medium Swarm of Tiny Beasts" against our "Medium" and "Beast". Opus proposed, did not build.
- A template's "[condition] until the end of its next turn" reads oddly when the GM picks Prone, in both editions
  (prone does not end by itself). It is the 2024 template's own wording, older than this work.
- Eight SRD spell blocks no longer open in the spell form (their lists carry print's notes). Reported by Opus.
- Wording placeholders: the legendary-name refusal, the "To cast" label.
- Your manual smoke, and retiring the built orders in `plans/`.
