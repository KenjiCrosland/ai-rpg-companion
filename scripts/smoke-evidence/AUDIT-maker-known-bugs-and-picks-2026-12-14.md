# Audit: the known-bugs fixes and the picks

**For:** Kenji; then Opus for the fix order. **From:** Fable, 14 December 2026. **Audited:** `0744001d` (the
known-bugs order) and `8a9d9102` (pick it, don't type it; built from the board on Kenji's "as drawn"). Reports:
`HANDOFF-maker-known-bugs-report-2026-12-14.md`, `HANDOFF-maker-picks-report-2026-12-14.md`.

**Verdict.** The bug fixes are sound; nothing to fix. The picks are sound in what they store, with **one gap worth
fixing before release** (free text can no longer be added to three lines) and three small ones. Fix order:
`plans/HANDOFF-maker-picks-fixes-order-2026-12-14.md`.

My probes: `scratchpad/audit3/logic.mjs` (the edit functions on pasted, template, blank and SRD sheets) and
`scratchpad/audit3/ui.cjs` (the maker page in a browser). Numbers below are from their output.

## 1. The known-bugs fixes: sound

- **Opus's one departure is right.** The order said to move skills in `derive2024`. The Skills and Senses fields show
  the edit copy, so that would have stored a number the field did not show. Moving them when the score changes keeps
  the field and the stored sheet the same.
- Typing path checked: DEX typed as "2", then "20", then back to 18 returns the sheet exactly as opened, in both
  editions. The move depends only on where the score ends up.
- The five speed lines and the Spy's skill match the PDF lines Opus quotes. Nothing in the generator reads a speed
  line for "Fly" or "Climb" in a way the corrected Swarm of Insects line changes, and both replays are exact.

## 2. The picks: what holds

| Checked | Result |
|---|---|
| Save buttons on sheets pasted from 5e.tools 2024, a PDF 2024, a template, and both blanks | Press, let go and press again all right; pressed twice is the sheet as opened, and no "unsaved changes" |
| Every skill removed | Passive Perception falls back to 10 plus the WIS modifier, both editions |
| A 2024 line pasted with a comma before Passive Perception | A sense added keeps the comma |
| "Stealth +7 (+9 in dim light)", "Deception +5; Insight +4" | Kept whole, as text |
| A saved sheet reopened and cancelled untouched | Closes with no prompt |
| Every control on a chip and each save button | Has a name; Escape with text in the box clears the box and leaves the editor open |
| Typed saving throws (the board's words allowed one) | Not built, and not needed: of print's 1,974 saves, 268 are the modifier plus PB and none is anything else |

## 3. Findings

### 3.1 Free text can no longer be added to Skills, Senses or Speed (fix before release)

Until today these were text lines and took anything. Now Enter adds only what the list offers. Typed on a blank
sheet, each followed by Enter:

| Typed | What happened | After Save |
|---|---|---|
| "Thieves' Tools +5" in Skills | Nothing; the text sits in the box | Not on the sheet |
| "Devil's Sight 120 ft." in Senses | Nothing | Not on the sheet |
| "40 ft. (wolf form only)" in Speed | Nothing | Not on the sheet |

So a GM cannot build print's own Werewolf ("30 ft., 40 ft. (wolf form only)"), give a monster a tool proficiency, or
write a homebrew sense. And text left in the box is dropped at Save with no word, where the older chip boxes
(resistances, immunities) add what is in the box when the GM leaves it. A sheet that **arrives** with such text keeps
it and can edit it; it is only adding that is closed.

### 3.2 A number box can show something the sheet does not hold (small)

Type "abc" in a range, or empty it, and press Enter: the box keeps "abc" (or stays empty) while the sheet keeps the
old number. Same for a skill's number emptied. The stored sheet is right; the box is wrong until something else
redraws it.

### 3.3 A screen reader hears "STRsave +0" (small)

The save button's hidden ability name runs into the word "save" (the names my probe read: "STRsave +0", "DEXsave
+2"). It needs the space.

### 3.4 While a score box is empty, the lines jump (small, and it goes away)

Empty the DEX box mid-edit: Stealth shows −3 as if DEX were 1, and the DEX save button shows pressed. Type a number
and everything returns. It comes from an older disagreement (an empty box counts as 1 for the modifier and as 10 for
the save) that the new controls make visible.

## 4. Notes, no action asked

- A 2024 sheet with no `saves` object at all gets dead save buttons. No start or generator makes such a sheet.
- A speed line with no walking speed ("Fly 60 ft.") shows no Walk chip, and gets "30 ft." put in front when a mode is
  added.
- The round-trip test pins the count 1,764. It will fail when a recorded sheet is added to the fixtures; that is a
  count to update then, not a bug.
- The gate order was written before the picks. Updated today: its saving throw steps use the buttons, its lines are
  built by picking, and its Part 3 (the 2024 saving throw gap) is closed by this build.
