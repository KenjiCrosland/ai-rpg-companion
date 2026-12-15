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

## 5. The four fixes (`e912a8eb`): sound, with one small thing left

Report: `HANDOFF-maker-picks-fixes-report-2026-12-14.md`. Probe: `scratchpad/audit3/ui2.cjs`.

| Checked in the browser | Result |
|---|---|
| "Thieves' Tools +5", "Devil's Sight 120 ft.", "Climb or Fly 20 ft. (GM's choice)" typed with Enter, at 1440 and at 400 wide | Each becomes a chip; no sideways scroll; no chip past its box |
| A kept text retyped into a chip's shape ("ste" to "Stealth +2") | Becomes the Stealth chip, proficient |
| DEX 18, Stealth picked, DEX save pressed; then the DEX box emptied | Nothing moves (Stealth +6, save +6, still pressed) |
| DEX 14 typed | Stealth +4, save +4 |
| The DEX box emptied and left | The box becomes 1, the older rule, and the lines follow it |
| Cancel with text still in a box | The editor closes; nothing is stored |

**Item 3 was my mistake, and Opus caught it.** I read the save button's `textContent` ("STRsave +0") and called it
what a screen reader hears. The accessible name was "STR save +0" all along. Opus's mutation did not go red for that
reason, and the report says so plainly. Nothing was wrong; the explicit space is harmless.

**One small thing left: a long kept text is cut off in its box.** Print's Swarm of Insects opens with "Climb or Fly
20 ft. (GM's choice)" as kept text, and the box shows only the start of it (measured: the text is wider than its
box at 1440 and at 400). It is stored whole and can be scrolled inside the box, but the board says kept text is
shown. The box should be as wide as its text, wrapping inside the line. On a phone the kept-text box is 26 px tall;
36 would match the chip's buttons. Both go to Opus at the start of the gate build (the gate order, section 1).

**As ordered, and worth knowing:** half-typed text left in a box becomes a kept chip. Type "ste" and click away, and
the Skills line holds "ste" as a dashed text chip (it stays visible, and retyping it "Stealth +2" turns it into the
chip). That is what my order asked for and what the older chip boxes do. Kenji's to change if it bothers him at the
table; I would leave it.

## 6. The restyle and the tooltip (`6c686449`): sound, with one small thing

Kenji's notes on the live page (the pills too prominent; no sign the save could be clicked; the note under Skills
that named two numbers without saying why), built by Opus. Probe: `scratchpad/audit3/ui3.cjs`.

**Rerun by me on the committed code**, because Opus ran the full suites before the last two changes: jest
`Tests: 26 skipped, 9222 passed, 9248 total`; e2e mocked `261 passed (4.5m)`.

| Checked in the browser | Result |
|---|---|
| A save off the rules, above its modifier (DEX +12) | Ticked, marked; Space unticks it to the modifier (+4), Space again makes it proficient (+7) |
| A save off the rules, below its modifier (CON +1 at CON 14) | Unticked, marked; a click makes it proficient (+5) |
| Found by role and name | "DEX save +7", "expertise in Stealth", "hover": one each (read from the accessibility tree this time) |
| The tooltip on Stealth +11 | Shown on hover; none on the two skills that are on the rules |
| Expertise ticked from an off-rule +11 | +10; unticked, +7 |
| Saved | `saves` DEX 7, CON 5; "Stealth +7"; "Fly 60 ft. (hover)" |

**One small thing: on a 2024 sheet with no `saves` at all, the box ticks and the save does not change.** I noted
this sheet shape in section 4 as a dead button. As a checkbox it is worse: the box shows a tick the sheet does not
have ("☑ WIS save +0"). No start and no generator makes such a sheet, but the library can import any file. The fix
is that ticking a save on such a sheet gives it its saves. Added to the gate order, section 1.1.

**A note, no action asked.** The tooltip's sentence is in the accessibility tree even when it is not shown (the
design system's tooltip hides by opacity), and the number also carries it as its description, so a screen reader
reading through the chip can meet the sentence twice. That is how `ParTooltip` behaves everywhere it is used; if it
is ever worth changing, it is a change to the tooltip, not to this chip.
