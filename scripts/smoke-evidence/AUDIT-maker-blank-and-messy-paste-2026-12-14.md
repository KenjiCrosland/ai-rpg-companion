# Audit: the blank sheet start, the messy-paste fixes, and what print says about initiative

**For:** Kenji; then Opus for the fix list. **From:** Fable, 14 December 2026. **Audited:** commits `4339f72e` (blank
sheet) and `0eb89122` (paste and fix buttons), built by Opus to `plans/HANDOFF-maker-blank-sheet-order-2026-12-14.md`
and `plans/HANDOFF-maker-paste-messy-block-order-2026-12-14.md`. **Reports read:** `HANDOFF-maker-blank-sheet-report-…`,
`HANDOFF-maker-paste-messy-block-report-…`. Kenji also asked for the online sources to be checked for initiative
(section 3).

## Verdict

**Sound, with one fix and one data correction, both about initiative.** Opus's two departures from my order were
right, and one of them corrects a mistake of mine (the details panel applies fixes in view mode; it never sent the GM
to the editor).

## 1. What I checked myself

| Check | Result |
|---|---|
| Every unit test in the repo | 9,173 passed |
| The whole end-to-end suite | 251 passed (Opus reported 250; one test more ran in mine) |
| My real copies | PDF 9 of 10 and 8 of 10, 5e.tools 11 of 12: unchanged. Initiative read as printed on all ten real 2024 PDF blocks |
| Yesterday's 14 real homebrew pages | damage unchanged; one page (Kenji's own block) now names its mythic action as not read, as ordered |
| The dash cases, the Knight without its Parry | still right |
| A sheet opened and saved untouched, over every sheet the paste reader makes (5,160) | identical every time, so a fix from the details changes only what was asked |
| A real Invisible Stalker and Gray Ooze, pasted from the official PDF | **each raises an initiative finding, and the button offers to change a correct number** (finding 2.1) |
| Our SRD data's initiative against the official PDF, all 328 | **30 differ** (section 3) |

## 2. Finding to fix

### 2.1 The initiative rule does not know Advantage

The check's one initiative rule is "the score is 10 plus the bonus". The SRD says more (5.2.1, page 184): "If you have
Advantage on Initiative rolls, increase your Initiative score by 5." Two printed monsters use it: **Gray Ooze −2 (13)**
and **Invisible Stalker +7 (22)**. Pasted from D&D Beyond or the PDF, each now raises a finding, and the button I ordered
("Set the initiative score to 17") would make an official monster wrong.

**Fix:** the rule accepts a score of 10 plus the bonus, or 15 plus the bonus. The button shows only for a score that is
neither, and its label says what it sets.

## 3. Initiative, from the sources (Kenji's ask)

**Sources:** the official SRD 5.2.1 PDF (downloaded from D&D Beyond's own server; every stat block's Initiative line
read by script, 332 blocks); 5e.tools' 2024 pages (seven captured: all agree with the PDF); the copy of the SRD in
`scripts/srd-source/oldmanumby-monsters-A-Z.md` (agrees with the PDF on 230 of 232).

**The rule, in the SRD's words** (page 254): "A monster's Initiative modifier is typically equal to its Dexterity
modifier, but some monsters have additional modifiers, such as Proficiency Bonus, applied to that number." Kenji was
right: it does not have to match DEX.

**What print does, counted on the PDF's own numbers** (328 monsters of ours found by name):

| The initiative bonus is | Monsters |
|---|---|
| the DEX modifier | 218 |
| the DEX modifier plus PB | 73 |
| the DEX modifier plus twice PB | 36 |
| none of those (the Archmage: +7 on DEX +2, PB +4) | 1 |

And the score is 10 plus the bonus on 330 of 332, 15 plus the bonus on the two above. (The counts I gave earlier today,
"219 / 76 / 9 / 25", were taken from our data and were wrong; these are print's.)

**Our data (`src/data/srd52-monsters.json`) is wrong on 30 monsters.** It was built from a source that dropped the
doubled proficiency bonus. Every adult and ancient dragon, the Kraken, Lich, Mummy Lord, Vampire, both sphinxes, the
Aboleth and Archmage, and the two Advantage scores:

| Monster | Print (SRD 5.2.1) | Our data |
|---|---|---|
| Aboleth | +7 (17) | +3 (13) |
| Adult Black Dragon | +12 (22) | +6 (16) |
| Adult Blue Dragon | +10 (20) | +4 (14) |
| Adult Brass Dragon | +10 (20) | +4 (14) |
| Adult Bronze Dragon | +10 (20) | +4 (14) |
| Adult Copper Dragon | +11 (21) | +5 (15) |
| Adult Gold Dragon | +14 (24) | +6 (16) |
| Adult Green Dragon | +11 (21) | +5 (15) |
| Adult Red Dragon | +12 (22) | +4 (14) |
| Adult Silver Dragon | +10 (20) | +4 (14) |
| Adult White Dragon | +10 (20) | +4 (14) |
| Ancient Black Dragon | +16 (26) | +6 (16) |
| Ancient Blue Dragon | +14 (24) | +4 (14) |
| Ancient Brass Dragon | +12 (22) | +4 (14) |
| Ancient Bronze Dragon | +14 (24) | +4 (14) |
| Ancient Copper Dragon | +15 (25) | +5 (15) |
| Ancient Gold Dragon | +16 (26) | +6 (16) |
| Ancient Green Dragon | +15 (25) | +5 (15) |
| Ancient Red Dragon | +14 (24) | +4 (14) |
| Ancient Silver Dragon | +14 (24) | +4 (14) |
| Ancient White Dragon | +12 (22) | +4 (14) |
| Archmage | +7 (17) | +6 (16) |
| Gray Ooze | -2 (13) | -2 (8) |
| Invisible Stalker | +7 (22) | +7 (17) |
| Kraken | +14 (24) | +4 (14) |
| Lich | +17 (27) | +7 (17) |
| Mummy Lord | +10 (20) | +4 (14) |
| Sphinx of Lore | +10 (20) | +6 (16) |
| Sphinx of Valor | +12 (22) | +4 (14) |
| Vampire | +14 (24) | +8 (18) |

**What the wrong data reaches:** test fixtures only (the layout writers print it; the paste tests compare against it).
The generator does not read it. No page shows it.

## 4. Notes, no action in this order

- **4.1 The generator gives every monster its plain DEX modifier** (`reskin/generate.mjs`, `format-2024/generate.mjs`):
  a generated adult dragon acts on +0 where print's acts on +10 to +14. A third of print's monsters add PB once or
  twice. That is generation, outside the maker, and Kenji's to weigh; it is why the data error was never seen.
- **4.2 `reskin/checker.mjs` flags an initiative that is not DEX or DEX plus PB.** Print has 36 with twice PB. Review
  tooling only.
- **4.3 Opus's departures, both right.** A 2024 save is derived on every read, so the fix is held beside the draft and
  the derivation honours it; and the details panel applies fixes in view mode (my order said otherwise).
- **4.4 Unplaced text on official monsters** (the Flesh Golem's "Aversion to Fire", the Kraken's "Tentacle Attack or
  Fling") is now named on the paste screen. Reading those names would widen the name pattern's small-word list; left.

## 5. Audit of the initiative work (commit `36a7a6c5`), the same day

**Sound. Nothing left in that order.** Checked myself on the committed code, each suite run on its own (two run
together is what hung Opus's unit run):

| Check | Result |
|---|---|
| Both generator replays (the change touches the generator's linter and its print data) | 39 of 39 and 38 of 38, exactly |
| Every unit test in the repo | 9,180 passed |
| The whole end-to-end suite | 251 passed |
| The data commit | 58 lines, every one an `initiative_` line; nothing else in the file moved |
| Our data against every Initiative line of the SRD 5.2.1 PDF | 329 of 329 the same (the Will-o'-Wisp matched by hand: the PDF spells it with a curly apostrophe) |
| A real Invisible Stalker and Gray Ooze, pasted from the PDF | no initiative finding (each raised one before) |

Notes, no action:
- **Four tests elsewhere held the Aboleth's old +3 (13)**; they now hold print's +7 (17). Right: a test that pins a
  number from our data should move when the data is corrected from print, and the snapshot changed on that one line.
- **The phone-width name test was a race Opus found and fixed** (it measured while the box was still refitting for its
  font). The fix waits for the font and measures in one frame, and Opus re-proved it red with the wrap removed.
- **The finding's sentence still says "passive score 10 + bonus"** when a score is wrong. True for the fix it offers;
  it does not mention Advantage. Wording, Kenji's if he wants it.
- Still open, outside the maker (section 4): the generator's own initiative is always the plain DEX modifier.
