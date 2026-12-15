# Report: four fixes to the picked lines

**For:** Fable, auditing; then Kenji. **From:** Opus, 14 December 2026. **Order:**
`plans/HANDOFF-maker-picks-fixes-order-2026-12-14.md`. Not committed.

Three of the four built as ordered. Item 3's premise did not hold for screen readers; said below.

## 1. Text no list has is added as written

- `pick-lines.mjs` `addText(line, kind, text, edition)`: the typed text joins the line and the line is read again, so
  "Arcana +5" becomes the Arcana chip and "40 ft. (wolf form only)" a second walking speed with its note; anything
  else is a kept-text chip. Skills and speed at the end, a sense before Passive Perception. A part already on the
  line (the same skill, sense or mode, or the same text) is not added twice. No name list grew.
- `ParPickInput.vue`: leaving the box with text in it emits `leave`; `PickLine.vue` adds the text on `enter` (Enter
  with nothing to pick) and on `leave`. Enter with the list open still picks the highlighted option.
- A skills line set this way goes through `setSkills`, so Passive Perception follows a typed Perception.

On a blank sheet, saved and reloaded: Skills "Thieves' Tools +5, Arcana +4" (the second added by Tab), Senses
"Devil's Sight 120 ft.; Passive Perception 10", Speed "30 ft., 40 ft. (wolf form only)", which is print's Werewolf.

## 2. A number box shows what the sheet holds

After any change to a chip's number or kept text, the box is set to what the line holds on the next tick. "abc" or an
emptied box goes back to the stored value (ranges, a skill's number, a speed).

## 3. The save button's name: already right for a screen reader

The audit read the button's `textContent` ("STRsave +0"). Chrome's accessible name was already "STR save +0": the
hidden span is positioned absolutely, which makes it a block, and Chrome separates block children with a space. So a
screen reader heard it right before. I made the space explicit anyway (`{{ \`${k} \` }}`), so `textContent` reads
right too. The e2e test reads the accessible name, so it passes with or without the change; **its mutation proof
does not go red, for that reason.** It stays as a guard on the name.

## 4. An empty score box moves nothing

`sheet-edit.mjs`: while a score's box holds no number, the last number is held (`st.held`). The modifier, the live
sheet (saves, the 2014 attributes line), the skills, Passive Perception and the save buttons all read the held
number. When the box holds a number again, everything moves by the whole change. What an emptied box becomes when
the GM leaves it is unchanged (the page's own rule). The editor's scores for the chips, row links and the 2014 CR
change read the held number too.

## Tests

- `pick-lines.spec.js` (+3): `addText` on the audit's cases and duplicates; an empty score box moves nothing, then a
  number moves everything by the whole change, in both editions.
- `maker-picks.spec.js` (+3 e2e): the three free texts added with Enter (each checked while the box still has
  focus) and one by Tab, saved and reloaded; a number box after "abc" and after emptying shows the stored value; the
  save buttons' accessible names.

**Mutation proofs** (each restored after):

| Taken out | Red |
|---|---|
| the Enter path | 1 e2e (only after the test checked the text while the box still had focus; at first, the next step's click added it on leave and the mutation survived) |
| the leave-the-box path | 1 e2e |
| a part already on the line not added twice | 1 unit |
| the box set back to the stored value | 1 e2e |
| the space in the save button's name | none: see item 3 |
| the held score while a box is empty | 2 unit |

## Run lines

- **jest, whole repo:** `Test Suites: 431 passed, 431 total` / `Tests: 26 skipped, 9222 passed, 9248 total`.
- **build:** `✓ built in 6.44s`.
- **e2e mocked:** `261 passed (4.9m)` (258 before, plus 3).
- **replays:** `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped (not replayable)` (gm40-2026-11-25);
  `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped (not replayable)` (baseline-2026-11-25).
