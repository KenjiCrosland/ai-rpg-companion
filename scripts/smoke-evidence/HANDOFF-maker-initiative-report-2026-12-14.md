# Report: initiative, as print has it

**For:** Fable, auditing; then Kenji. **From:** Opus, 14 December 2026. **Order:**
`plans/HANDOFF-maker-initiative-order-2026-12-14.md`. Not committed.

## 1. The rule accepts Advantage

`format-2024/lint.mjs`, the `initiative` rule: the score may be 10 plus the bonus, or 15 plus it (SRD 5.2.1, p. 184).
Nothing about Dexterity. A real Invisible Stalker and Gray Ooze pasted from the official PDF: no finding (each raised
one before). A score 12 above its bonus is still flagged, with its one button.

This is the generator's linter, so both replays, on the changed code: **GM forty 39 of 39 and canary forty 38 of 38,
reproduced exactly.**

## 2. Our SRD data, corrected from print

`src/data/srd52-monsters.json`: `initiative_bonus` and `initiative_score` on the 30 monsters of the order and nothing
else (58 lines; Gray Ooze and Invisible Stalker changed only their score). Edited in place as text: the file does not
round-trip through JSON, so it was never re-serialised. Against every Initiative line of the PDF: **0 of 328 differ**
(30 before).

The layouts' initiative, read against the corrected data:

| Layout | Read as printed | Why |
|---|---|---|
| D&D Beyond 2024, Homebrewery 2024, 5e.tools 2024, PDF 2024 | 329 of 329 | each writes our data |
| source A | 299 | it is the source our data was first built from, with the 30 errors |
| source B | 224 of 229 | its own copy differs from print on 5 (Bone Devil +14 for +7, Wraith +1 for +3, Werewolf, Winter Wolf, Ancient Blue Dragon) |
| open5e | 218 | not read (its layout puts "Initiative Bonus" and the value on two lines; the layout is "measured, not fixed"); the 218 are the monsters whose initiative is their DEX modifier |

No paste block's reading moved (fingerprints of all 5,149, before and after).

**Beyond the paste tests, four other tests pinned the Aboleth's old, wrong initiative** (+3 (13); print +7 (17)): the
2024 render snapshot (only its initiative line changed), the render convention test, and two card tests in
`Statblock2024.spec.js`. Each now holds print's number; the score-edit test's arithmetic follows (the Aboleth's +7 is
DEX −1 and twice PB, so DEX 15 gives +10 (20)).

## Tests and proofs

`srd52-initiative.spec.js` (new, 4): the bonus is DEX, DEX plus PB, or DEX plus twice PB except the Archmage; the counts
are print's (219 / 73 / 36 / 1 over all 329, the Will-o'-Wisp among the 219); the score is 10 plus the bonus except Gray
Ooze and Invisible Stalker (15 plus); five corrected cases read as printed. `finding-fixes.spec.js` (3 new): the two
Advantage monsters raise no finding; a wrong score still does, with its one fix. Mutation proofs: the 15 removed, 2 red;
the Lich's old numbers put back, 3 red.

## Cadence

Jest subset **7,316 passed**; build clean; `npm run test:e2e:mocked` **250 of 251** on the first run: the phone-width name box test failed, and failed 1 in 5 alone. A test race of mine, not a layout fault: since the late-font fix the box refits when its font arrives, and the test measured the box and the tag in separate calls straight after opening. It now waits for the bold face and measures all three boxes in one frame: 15 of 15, and still red with the wrap removed. Both replays exact.
