# Report: stage 6, Part C2 (a rename follows into the Multiattack)

**For:** Fable, auditing; then Kenji. **From:** Opus, 11 December 2026. **Order:**
`scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md`, section 11, Part C2 ("ok keep going", 11 December). Not committed.

## 1. What changed

`components/SheetEditor.vue` only: `followRename`, called from the watch that already rewrote rows with fields after a
rename. When a row is renamed in the editor and the Multiattack has no fields:

1. the Multiattack is read on the sheet **as it was before the rename** (the edit copy with the old names);
2. it goes on only when the page reads it **and** writes its sentence back exactly (`previewMultiattack` against the
   sentence), **and** it names a renamed row (in a line, its "replace" or its "and uses");
3. then the edit copy gets row ids and the Multiattack those fields (`applyMultiattack`), and the existing rewrite
   writes its sentence with the new name. It is saved like any other edit.

Anything else leaves the sentence alone. The edit copy gets ids only when the Multiattack takes its fields, so opening
and saving a sheet, or renaming a row the Multiattack does not name, stores exactly what was there. No control changes:
the Multiattack has Edit, not Re-roll.

**Left out, as ordered:** a legendary action that names the attack ("makes one Rend attack") is not rewritten. On the
80 recorded sheets there are **6** such rows, on 6 sheets.

## 2. Which Multiattacks follow (the pinned sheets)

| Sheet | Read | Written back exactly | Follows a rename |
|---|---|---|---|
| Pit Fiend (2024) | yes | yes | yes |
| Young Black Dragon (2024) | yes | yes | yes, by the read (not tested end to end) |
| Ancient Gold Dragon (2014) | yes | yes | yes ("one with its bite" → "one with its fang") |
| Captain Iress Vane (2014) | yes | no (the page lower-cases "Rapier, Kick, or Pistol") | no |
| Madame Zolga (2014) | yes | no | no, by the read (not tested end to end) |
| Hydra (2014) | no ("as many Bite attacks as it has heads") | | no |

## 3. Tests

New, `tests/lifecycle/statblock-rename-follows.spec.js` (4):

1. Pit Fiend: Fiery Mace renamed Hellfire Mace; the Multiattack says "one Hellfire Mace attack"; damage per round stays
   113; saved and reloaded, the stored sentence is the old one with the new name.
2. Ancient Gold Dragon (2014): Bite renamed Fang; the stored sentence reads "one with its fang".
3. Captain Iress Vane (2014): Rapier renamed Saber; the Multiattack's sentence is unchanged and it has no fields.
4. Opening and saving the Pit Fiend stores exactly the sheet it opened; renaming Fear Aura (not named by the
   Multiattack) leaves the Multiattack exactly as it was.

Mutation proofs (each filter unmutated first, all PASS): the rename not followed, RED (tests 1 and 2); no check that it
writes back exactly, RED (test 3); no check that it names the renamed row, RED (test 4); ids given to the edit copy
before the checks, RED (test 4).

Jest: 350 suites, **7,123 passed**. Build clean. `npm run test:e2e:mocked`: **218 passed** (the 4 new ones among them). Replays: GM forty **39 of 39** exactly, canary forty **38 of 38** exactly (nothing the generator runs changed).
