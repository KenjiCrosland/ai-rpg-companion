# Order: four fixes to the picked lines

**For:** Opus, building. **From:** Fable, 14 December 2026. **Audit:**
`scripts/smoke-evidence/AUDIT-maker-known-bugs-and-picks-2026-12-14.md`, section 3. Small; item 1 matters for
release. **Not committed; commit on Kenji's word.**

## 1. Text no list has can be added, and nothing typed is dropped

**The problem.** Skills, Senses and Speed took any text until today. Now Enter adds only a listed name, so
"Thieves' Tools +5", "Devil's Sight 120 ft." and "40 ft. (wolf form only)" cannot be added, and text left in the box
is dropped at Save without a word.

**Build** (`PickLine.vue`, `ParPickInput.vue`, `pick-lines.mjs`):

- Enter with text and nothing to pick adds the text to the line as written, and the line is read again. So a part
  typed in a chip's shape becomes that chip ("40 ft. (wolf form only)" is a second walking speed with its note;
  "Arcana +5" is the Arcana chip), and anything else is a kept-text chip, as a pasted one is today.
- Leaving the box with text in it does the same, as `ParChipInput` does. When the list is open, Enter still picks
  the highlighted option; leaving the box adds the text as typed, not the highlighted option.
- Where it goes: skills at the end; a sense before Passive Perception; a speed at the end. Nothing is guessed about
  what the text means, and no name list grows.
- A duplicate of a chip already there is not added twice.

**Tests:** e2e on a blank sheet: the three texts above, each with Enter, saved and reloaded, are on the stored lines
(the Werewolf's print speed "30 ft., 40 ft. (wolf form only)" can be built); text typed and the box left (Tab), then
Save: stored. Unit: each line's "add as written". Mutation proof: the Enter path taken out, red; the leave-the-box
path taken out, red.

## 2. A number box always shows what the sheet holds

Type "abc" in a range or empty a number and press Enter: the box must go back to the stored value. Same for a skill's
number and a speed. Test: e2e, after "abc" and after emptying, the box's value is the stored one.

## 3. The save button's name has its space

A screen reader must hear "STR save +0", not "STRsave +0". Test: the button's accessible name, read with
`getByRole('button', { name: … })` for one pressed and one not.

## 4. An empty score box moves nothing

While a score box holds no number, skills, the 2014 saves line, Passive Perception and the save buttons stay as they
were; they move when the box holds a number again. Do not change what an emptied box becomes when the GM leaves it
(that is older behaviour). Test: unit, a score set to '' leaves the three lines and `saveOf` as before; then a number
moves them by the whole change. Mutation proof.

## What comes back

A short report in `scripts/smoke-evidence/`: the four items with their tests and proofs; jest's line, the mocked e2e
line, both replays. One suite at a time.
