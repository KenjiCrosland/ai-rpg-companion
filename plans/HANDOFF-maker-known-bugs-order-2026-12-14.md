# Order: the maker's known bugs, before the release gate

**For:** Opus, building. **From:** Fable, 14 December 2026. **Kenji:** "lets fix all the bugs we know about first."
Three items, all measured today: two bugs in the sheet editor the maker and the generator share, and five bad lines
in our SRD data. Build this before
`plans/HANDOFF-maker-release-gate-order-2026-12-14.md`. **Not committed; commit on Kenji's word.**

The two editor bugs are the same kind: a number on the sheet is worked out from other numbers, and the editor changes the
source without the number following.

---

## 1. The library lists the wrong CR after a CR change

**The problem.** A 2024 sheet keeps its CR twice: as numbers (`cr`, `cr_str`, `xp`, `pb`) and as one written line
(`challenge_rating`, "5 (XP 1,800; PB +3)"). The library row and the CR sort read the line. Two writers leave the
line behind:

| What the GM does | Stored | The library row shows |
|---|---|---|
| Opens a blank 2024 sheet | `cr 0`, no line at all | "CR" with no number, until a reload |
| Opens a brute template at CR 5, sets CR 8 in the editor, saves | `cr 8`, line "5 (XP 1,800; PB +3)" | "CR 5", and it sorts as 5 |

Measured 14 Dec (`blankSheet('2024').challenge_rating` is undefined; `changeCr` then `finishEdit` on a template
gives the second row). After a reload the blank reads "CR 0", because `useStatblockLibrary.js` fills a **missing**
line on load (lines 60-68). A stale line is never refilled.

**Not broken, checked:** the balance check, the row numbers, the re-rolls and the spell block read `cr` first. The
encounter tool and the three exports convert a 2024 sheet with `toLegacyModel`, which writes the line fresh from
`cr_str`. So this is the listing and the sort, plus three readers that take the line first for a label
(`StatblockFuzzySearch.vue:208`, `statblock-enrichment.mjs:136`, `npc-generator/utils/statblock-context.mjs:196`).

**The generator has the same bug**: it is the same function (`changeCr2024`, `format-2024/cr-change.mjs:130`, sets
`cr`, `cr_str`, `xp`, `pb` and not the line). Not separately rendered on the generator page; render it there as part
of the proof.

**Root cause.** The line is derived from three numbers, and it is written in four places by four inline copies
(`generate.mjs:996` and `:1390`, `template-sheet.mjs:128`, `useStatblockLibrary.js:66`) and not at all in two
(`blank-sheet.mjs`, the editor).

**Build:**

1. One function for the 2024 line, from `cr_str`, `xp` and `pb`, used by all four copies. The output must be
   character-for-character what each copy writes now.
2. The editor keeps the line in step. `derive2024` (`format-2024/sheet-edit.mjs`) is where a 2024 sheet's derived
   numbers follow their sources; the line belongs there. That covers a CR change, the XP fix button and the PB fix
   button (both also leave the line behind today: `applyFindingFix` writes `st.draft.xp`). A sheet opened and saved
   with no change must come back byte for byte as it was, as now.
3. `blankSheet('2024')` carries the line like every other 2024 sheet.
4. A library that already holds a stale line heals on load: for a 2024 sheet the load step writes the line from the
   numbers whether or not one is there. The 2014 shape is left alone (its line is the only place its CR lives).

**Tests (behaviour on the finished sheet; none on our wording):**

- Unit: a blank 2024 sheet has the line and it reads CR 0; after `changeCr` to each of 1/8, 5 and 20 then
  `finishEdit`, the first number of the line is the new CR and its XP and PB are that CR's; the same after the XP fix
  and the PB fix; open-and-save with no change returns the same sheet.
- Unit: a stored 2024 sheet with `cr 8` and a line that says 5 lists and sorts as 8 after `load()`.
- e2e (regular suite, `maker-blank.spec.js` and `maker-template-sheet.spec.js`): the library row of a new blank
  shows 0 before any reload; a template moved from CR 5 to CR 8 lists as 8 before and after a reload. Read the row's
  number, not a sentence.
- Mutation proofs: take the line out of `derive2024`, the CR-change tests go red; take it out of `blankSheet`, the
  blank test goes red.
- This touches the generator's assembly (`generate.mjs`). Both replays must reproduce exactly: `gm40-2026-11-25`
  39 of 39 and `baseline-2026-11-25` 38 of 38.

---

## 2. Skills and Passive Perception do not follow the scores, and Passive Perception does not follow the CR

**The problem.** In the editor, a saving throw and the initiative follow a score change. Skills and Passive
Perception do not, and the balance check reads neither, so nothing warns the GM.

Measured 14 Dec on print's Assassin (2024; DEX 18, WIS 11, PB +3; "Acrobatics +7, Perception +6, Stealth +10";
"Passive Perception 16"):

| What the GM does | Saves, initiative | Skills | Passive Perception |
|---|---|---|---|
| Raises DEX and WIS by 4 | follow (DEX save +7 to +9, initiative +10 to +12) | unchanged: should be Acrobatics +9, Perception +8, Stealth +12 | still 16: should be 18 |
| Sets CR 17 (PB +3 to +6) | follow | follow ("Acrobatics +10, Perception +12, Stealth +16") | still 16: should be 22 |

**What print does** (`srd52-monsters.json`): Passive Perception is 10 plus the Perception bonus, or 10 plus the WIS
modifier with no Perception skill, on 329 of 329. A skill is its score's modifier plus PB, or plus twice PB, on 423
of 426 (157 are twice PB; the three others are Shambling Mound Stealth +3, Giant Frog Stealth +4, Panther Stealth
+6). One name in our data is in the wrong case, "Sleight of hand" on the Spy; correct it to print's "Sleight of
Hand".

**Build, 2024:**

1. A skill follows its score. In `derive2024`, when a score changed, each skill on the Skills line that belongs to
   that score (`SKILL_ABILITY`, `generate.mjs:64`, the closed table the CR change already uses) moves by the change in
   the modifier. Whatever the skill carried beyond its modifier (PB, twice PB, or a GM's own odd number) is kept, the
   same rule the saves follow. A name the table does not have is left alone. The GM's own spacing and order are kept.
2. Passive Perception follows Perception. After the skills settle, in `derive2024` and after a CR change: if the
   sheet's Passive Perception was 10 plus its Perception bonus (or 10 plus the WIS modifier) when the editor opened,
   it is that again now. If it was something else when the editor opened, leave it: the GM set it.
3. A score change and back, or a CR change and back, returns the sheet as it was (the editor already promises this).

**Build, 2014.** By the code, `derive2014` writes only the scores line, so a score change moves neither the Saving
throws line nor the Skills line nor "passive Perception". **Render it first and say what you found.** If it is so,
the three follow a score change the way a CR change already moves the two lines (`changeCr2014`), and passive
Perception follows as in 2024.

**Tests (on the finished sheet):**

- The Assassin table above, in both editions: after the two score changes, and after the CR change, the skills and
  Passive Perception are the numbers in the "should be" column; change back, the sheet is as it was.
- A skill with twice PB keeps twice PB through a score change and a CR change (print has 157; pick one).
- A sheet whose Passive Perception was off when opened keeps its number.
- A skill name the table does not have is unchanged and nothing is lost from the line.
- Every one of the 329 print sheets, opened and saved with no change, comes back as it was.
- Mutation proofs: the skill step taken out, the first test goes red; the Passive Perception step taken out, red.
- e2e (regular suite): one test on the maker, a template or a pasted Assassin, WIS raised in the editor, saved,
  reloaded: the stored Skills line and Passive Perception are the rules numbers.
- Both replays exact (this is the shared editor and the SRD data file).

---

## 3. Five speed lines in our SRD data carry a placeholder

Found 14 Dec while measuring print's speeds. In `src/data/srd52-monsters.json` the speed of Werebear, Wereboar,
Weretiger, Werewolf and Swarm of Insects holds the text "Alternate ? ft." (Werewolf: "30 ft., Alternate ? ft.";
Werebear: "30 ft., Alternate ? ft., Climb 30 ft. (bear form only)"). Print gives a second speed with a form note.

**Build:** correct the five from the official SRD 5.2.1 PDF, as the initiative order did (edit the file as text; do
not re-parse it). Then check one more thing against the PDF and report it without changing it: our data writes
senses in lower case ("darkvision 60 ft.; Passive Perception 17"), and I believe print's 2024 stat blocks capitalise
them ("Darkvision"). If print capitalises, say how many lines differ and what reads the field; Kenji decides.

Tests: no speed line in the file contains "?"; the five read as print does. Both replays exact.

---

## 4. Known, and not in this order

- **A 2024 sheet cannot be given a saving throw proficiency.** A gap, not a wrong number; Part 3 of the gate order.
  Kenji is weighing how saves and skills should be entered at all; do not build a control.
- **The check does not read skills or Passive Perception.** Fix 2 keeps them right while editing; a pasted block
  with a wrong skill still passes unflagged. A new check rule changes what the generator's sheets are flagged for, so
  it is Kenji's to ask for.
- The generator gives every monster the plain DEX modifier for initiative (print adds PB on 109 of 328). Generation,
  Kenji's to weigh.
- `reskin/checker.mjs:775` accepts DEX or DEX plus PB for initiative, not twice PB. It only reads generated sheets,
  which never have twice PB. Leave it.
- The initiative finding's sentence says "10 + bonus" though the rule also accepts 15. It matches the fix offered.
  Leave it.
- A pasted monster's named sub-items (a Vampire's weaknesses) read as separate abilities. A limit of the paste
  reader, on the paste result for the GM to see.

## What comes back

A report in `scripts/smoke-evidence/`: what the 2014 render showed; the tests and their mutation proofs; jest's run
line, the mocked e2e run line, both replays. Run jest and Playwright one at a time.
