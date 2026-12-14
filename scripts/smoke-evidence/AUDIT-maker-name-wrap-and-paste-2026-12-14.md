# Audit: the name that wraps, the reworded link, and the 5e.tools and PDF paste

**For:** Kenji; then Opus for the fix list. **From:** Fable, 14 December 2026. **Audited:** commits `09f4c435` (name
wrap, link) and `0541cd9f` (paste), built by Opus to `plans/HANDOFF-maker-name-wrap-and-switch-order-2026-12-14.md` and
`plans/HANDOFF-maker-paste-5etools-pdf-order-2026-12-14.md`. **Reports read:** `HANDOFF-maker-name-wrap-report-…`,
`HANDOFF-maker-paste-5etools-pdf-report-…`.

## Verdict

**Sound, with three small fixes.** Both orders were built as written, and Opus caught and reported the places where
my order was wrong (the Wererat, the Knight, four monsters with nothing to tell their edition by). Two of the three
fixes below are holes in my own order's design that only showed on cases neither of us had in the corpus.

## 1. What I checked myself

| Check | Result |
|---|---|
| Every unit test in the repo | 9,149 passed |
| The layout table, run again | as reported: 5e.tools 2024 324 / 326, 5e.tools 2014 321 / 322, PDF 2024 294 / 310, PDF 2014 313 / 308 |
| My 20 real PDF blocks | 9 of 10 (2024) and 8 of 10 (2014), as reported |
| My 12 real 5e.tools pages | 11 of 12, as reported |
| Yesterday's 14 real homebrew pages | damage unchanged on all 14; one page now reads as 2014 (note 3.1) |
| A dash at a line's end above another label | **the paste loses its CR** (finding 2.1) |
| The Knight paste without its Parry | **reads 2014; it read 2024 yesterday** (finding 2.2) |
| The name box opened before the bold font has loaded | **one line too tall until the next keystroke** (finding 2.3) |
| The name box by eye, fonts loaded, 400 and 1440 px | right |
| Opus's proposed rule for PDF wraps | **refused: it makes the real PDFs worse** (section 4) |

## 2. Findings to fix

### 2.1 A dash at a line's end glues two lines together

P3 joins a line that ends in a hyphen to the next. The parser turns every dash into a hyphen first, so a line such as
"Languages—" (a dash, no space before it) above "Challenge 2 (450 XP)" becomes one line, and the paste says "Couldn't
read: CR". Yesterday's parser read it. No layout in the corpus writes the dash without a space, so nothing caught it;
people type it both ways.

**Fix:** join only when the result is a word we know: the joined word, or the hyphenated form, is in the SRD's ability
text. Otherwise leave both lines as they are. All 25 measured hyphens are one or the other, so the 25 stay right.

### 2.2 A 2025 monster with attack lines only is read as 2014

T3 lets rows in 2014 grammar decide. D&D Beyond shows 2025 monsters with 2014-style attack lines in one of its views:
the pinned Knight paste. The Knight keeps its 2024 reading only because its Parry is written the 2024 way. Take the
Parry away (any 2025 monster with attacks only) and the same paste reads 2014; yesterday it read 2024.

What tells the two apart, in every sample I have: **a Treasure line.** All six 2024 5e.tools pages and the Knight carry
one; none of the six 2014 5e.tools pages and none of the 14 homebrew pages does.

**Fix:** rows in 2014 grammar do not decide when the block carries a Treasure line (the mark `detectEdition` already
counts); such a block is left to the score, as before today.

### 2.3 The name box can be measured before its font arrives

The box is sized when the editor opens. Opened within a moment of the page loading (the maker, a quick click on a
template), the bold web font has not arrived, the fallback font is wider, and the box is sized for two lines. The font
then arrives, the name fits one line, and the box stays a line too tall until the next keystroke or resize. Nothing is
hidden; it looks wrong. Measured: 82 px for "Unnamed Grappler" at 400 px, where 48 is right.

**Fix:** size the box again when the page's fonts have finished loading (`document.fonts.ready`).

## 3. Notes, no action

- **3.1 A homebrew page on D&D Beyond's 2024 form, written in 2014 wording, is now a 2014 sheet** (1 of the 14 real
  pages). I think that is right: D&D Beyond gives every homebrew monster the new form, so the form says nothing about
  the author's edition and the wording is the only evidence. Kenji's to overrule.
- **3.2 The three labels Opus flagged stay.** "First Failure" and "Second Failure" are print's labels (our data writes
  them in italics without the colon); "Miss" occurs only inside "Hit or Miss" and is harmless on its own. My order's
  test ("occurs in our SRD text") was loosely worded; Opus read it the sensible way and said so.
- **3.3 Four 2014 monsters with no attack or save text** (Frog, Sea Horse, Shrieker, Gold Dragon Wyrmling) keep the
  edition the 5e.tools top shows. Nothing in their text can tell. Agreed.
- **3.4 A section pasted after "Lair Actions" would be dropped without being named.** Print never orders a block that
  way; not seen.
- **3.5 The Vampire's named weaknesses** read as abilities in every plain-text source, as before.

## 4. Refused: "a line under a line that does not end a sentence continues the ability"

Opus proposed it for the PDF layouts' residue, and did not build it. Measured as a rough pre-pass:

| | Rows right | Damage right |
|---|---|---|
| The synthetic PDF 2024 layout (of 295 blocks it would apply to) | 260 → 289 | 276 → 286 |
| **The ten real 2024 PDF blocks**, as committed | 9 | **10** |
| The ten real blocks with the rule, a spell-list line kept on its own line | 8 | **8** (the Adult Red Dragon reads 462 damage a round) |

On real copies a row's last line often ends without a full stop (a spell list, a legendary action's cost), so the rule
glues real abilities together. The synthetic layout wraps at a flat 56 characters and overstates the problem; the real
copies read 9 of 10 without it. **Do not build it.**

## 5. Audit of the three fixes (commit `82a9fd37`), the same day

**Sound. Nothing left in that order.** Checked myself on the committed code:

| Check | Result |
|---|---|
| Every unit test in the repo | 9,153 passed |
| "Languages—", "Skills—" above the Challenge line | the CR is read (lost before the fix) |
| The Knight's paste without its Parry | 2024 (2014 before the fix) |
| Every existing paste block against the snapshot taken before the fixes (5,149) | none moved |
| The real copies | PDF 9 of 10 and 8 of 10, 5e.tools 11 of 12, homebrew damage on 14 pages: all unchanged |
| The name box with the fonts held back 2.5 seconds, five widths | settles at the right height every time (48 px where the name fits one line) |
| The editor opened and closed three times | same height each time, no error |

Opus's one change beyond the order (the SRD word list takes digits, so "15-" / "foot" still joins to "15-foot") is
right: without it the guard I ordered made four blocks' text worse.
