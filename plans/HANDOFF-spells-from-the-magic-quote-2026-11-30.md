# Work order: a spell is named only where the GM's words are about magic

Fable to Opus, 30 November 2026. Branch `statblock-enhancments-part-2`. A small follow-up to the
typed-change round (report: `scripts/smoke-evidence/HANDOFF-typed-changes-2026-11-30.md`, accepted).
The owner has said go.

## 1. The problem

Last round, spells the GM names started going onto a printed caster's spell list. The reader that
finds them, `spellsNamedIn`, matches an SRD spell's name anywhere in what the GM typed. Several
spells are ordinary words. Opus flagged the risk in its report; this is the measurement.

Across the 80 inputs of both forties the reader finds a spell name in five:

| Sheet | The GM typed | Read as | Right? |
|---|---|---|---|
| GM s28 Madame Zolga | "casts hold person and mirror image" | Hold Person, Mirror Image | yes |
| GM s24 ice elemental | "cone of cold breath recharge 5-6" | Cone of Cold | no, it is a breath weapon |
| GM s25 Grumm | "3/day he can heal another troll 2d8" | Heal | no |
| GM s30 wyvern rider | "lance and shield" | Shield | no |
| Canary s23 Vashka | "fights from a shield wall" | Shield | no |

None of the four wrong ones sits on a printed spellcaster, so no sheet is wrong today. A troll
shaman seated on print's Priest would be given the 6th-level Heal spell.

## 2. The fix, from an answer the engine already holds

The route call already answers `casts`: whether the GM's words describe worked magic, with the
GM's own words quoted. `chooseLine` in `route.mjs` already validates that quote against the typed
text (`evidenceIn`). Measured on the same 80 tapes (10 answer yes; 9 of those with a quote that is
the GM's own words):

| Sheet | The route call's `casts` | Spells named inside that quote |
|---|---|---|
| s28 Madame Zolga | yes, "casts hold person and mirror image" | Hold Person, Mirror Image |
| s24 ice elemental | no | none |
| s25 Grumm | yes, "troll shaman" | none |
| s30 wyvern rider | no | none |
| s23 Vashka | no | none |

Five of five right. **The rule: a spell counts as named by the GM only when its name is inside the
route call's validated `casts` quote.** The call judges which words are about magic; the code
checks the quote is the GM's and matches a closed list of names inside it. No new call, no prompt
change.

## 3. The build

1. **`route.mjs`: `routeCastsQuote(parsed, text)`.** Returns the `casts.because` string when the
   call answered `yes` and the quote passes the same `evidenceIn` check `chooseLine` uses, else
   `null`. One definition: `chooseLine` calls it too, the way it now calls `routeCreatureType`.
   An answer that is only "implied by the kind" with a quote that is not the GM's words returns
   `null`.
2. **`StatblockGenerator.vue`:** pass it to `generateReskin` as `options.castsQuote`, beside the
   other route answers.
3. **`generate.mjs`: one reader for "the spells the GM named".** `spellsNamedIn(castsQuote)`, and
   nothing when there is no quote. Both users take it:
   - Part D, at the print-canon Spellcasting site, in place of `spellsNamedIn(userConcept)`.
   - `buildLedger`, which today asks `spellsNamedIn` of each clause's text. A clause's wanted
     spells become the ones that are both in the clause and in the quote.
4. **No route answer means no named spells.** The exception does not happen. Do not fall back to
   reading the whole typed text.

## 4. Tests, each seen red with its subject removed

1. `routeCastsQuote`: yes with the GM's words returns the quote; `no` returns null; yes with a
   quote that is not in the typed text returns null.
2. Through the pipeline, on print's Mage: with the quote "casts hold person and mirror image" both
   spells join the list (the existing s28 test, now passing the quote).
3. Through the pipeline, on print's Priest: "troll shaman. 3/day he can heal another troll 2d8"
   with the quote "troll shaman" adds no Heal. This is the test that must be red on today's code.
4. Through the pipeline, on print's Mage: "a mage with a lance and shield" with no quote adds no
   Shield.
5. The ledger: a clause holding "shield" with no quote is not read as asking for a spell.

## 5. What must not move

No prompt changes, so no tape should miss and nothing is re-recorded.

- Both strict replays reproduce exactly **with the committed tapes untouched**.
- Compared Block by Block against this round's two blocks files: every sheet identical.
- Both scoreboards unchanged: GM forty 61 asks, 28 answered, 7 mismatch, 26 open; canary 39, 26,
  4, 9. Facts 8 of 8 on each.

**Stop and report at the top if** any sheet, any ledger entry or any tape changes; or if the
route call's quote is not reachable where `generateReskin` is called without a new call or a
prompt change.

## 6. What to report

A short report in `scripts/smoke-evidence/HANDOFF-spells-from-the-magic-quote-2026-11-30.md`:
suite and both replays, each test seen red, the Block-by-Block result, both scoreboards, the
commits. If no sheet changes, no new blocks files are needed: say so, and the files of
29 November stay as the latest.

## 7. Still parked

Carried from the last work order, unchanged: the Mimic that is "a whole house" and the other size
cases; the spider's Web Walker; the dragon's header immunities; the pixie; s07's dwarf; the facts
call; the armour reader taking a victim's armour as the creature's own; the whole-batch recorder
bug; the two lint rules that misread good sheets. New from last round:

- **Madame Zolga's spell request reads "never written" on the scoreboard** though both spells are
  on her sheet. It waits for the round that fixes how rows are tied to requests.
- **A very short quote is refused by the engine's quote rule.** If the small call quotes only
  "no webs", the removal does not happen. Not seen in 135 probe rolls; watch for it in the third
  forty.
