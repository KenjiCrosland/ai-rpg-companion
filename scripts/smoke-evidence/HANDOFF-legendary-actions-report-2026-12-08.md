# Report: new legendary actions by form (Opus, 8 December)

Work order: `plans/HANDOFF-legendary-actions-2026-12-08.md`, retired 8 December after Fable's read (in git history; its sections are kept in section 9 below). **Built. No stop rule tripped.**
Pictures: `scripts/smoke-evidence/legendary-actions-2026-12-08/` (`board7-beside-built.png`: board 7 beside the built
form on each edition; `save-form-in-legendary-2024.png`; `phone-use-attack.png`; `sheet-2024-pit-fiend.png` and
`sheet-2014-iress.png`: the finished row on each edition's card).

## 1. What a GM gets

- **"+ Use an attack"** in Legendary Actions (shown when the sheet has an attack). A form in place: **Which attack** (the
  sheet's attacks with their damage), **Name** (empty, required), **Before the attack (optional)**, and the edition's
  own limit: **Costs** 1, 2 or 3 "of its 3 uses a round" on a 2014 sheet, **Once a round** on a 2024 sheet. The sentence
  is written as the form changes ("The pit fiend moves up to half its Speed, and it makes one Fiery Mace attack."). The
  balance area shows damage per round before → after and how the check counts this action ("Counted 3 times a round:
  129." or "Counted once a round: 43."; when another legendary action deals more, it says which).
- **"+ Add save"** in Legendary Actions opens the Save form there; "How often" gives way to the edition's limit.
- **After Done** the row is edited directly: name box, text box, ✕, no Re-roll; typing in it drops its fields.
- **Removing an attack a legendary action uses asks first**, naming the legendary action; "yes" removes both, "no"
  changes nothing. The Multiattack's own message is unchanged; the two sentences join when both apply.
- **Renaming the attack** rewrites the legendary action's sentence.

## 2. The numbers (the order's section 5), from the form's own functions

| | Pit Fiend (2024, 43 as saved) | Captain Iress Vane (2014, 63 as saved) |
|---|---|---|
| Use an attack (Fiery Mace; Rapier) | **172** | **126** |
| …once a round / costing 2 | **86** | **84** |
| A 6d6 save | **106** | **126** |
| …once a round / costing 2 | **64** | **84** |

**No figure moved on any sheet in the data** (test 7, against a fixture written first). Both forties replay exactly.

## 3. Fixes made on the way

- **The cost is read from the name, for every row** (`costOf` in `reskin/damage-read.mjs`): a fields row used to read a
  stored `row.cost`, so a form-made "Lunge (Costs 2 Actions)" with no stored number read as cost 1 (Iress: 126 where it
  is 84). The forms store no `row.cost` (`applyAttack` clears it).
- **"Once a round" on a 2024 save is written as print writes it,** under its own label: "… *Success:* Half damage.
  *Failure or Success*: The pit fiend can't take this action again until the start of its next turn." All 19 of SRD
  2024's once-a-round legendary saves use that label; the writer used to put the sentence straight after the success
  clause. The reader takes the label off with the sentence and the writer puts it back, so print's own rows read and
  write back as before (the 151 pinned save sentences and the corpus counts are unchanged). Found in the pictures.
- **The Save form's preview and Done dropped "once a round"** (a 2024 save read 106 where it is 64); they pass it now.
- **A new row in a 2014 sheet's Legendary Actions** went nowhere: `attack-edit.mjs` placed new rows in Actions only. It
  now places them in the page sheet's own list for each section.

## 4. Departures from the order and the boards

- **The "counted" line's words** are the form's ("Counted 3 times a round: 129."), not board 7's longer note.
- **The Save form's Costs select** reads "1 use / 2 uses / 3 uses" (the "use an attack" form's has a note beside it).
- **One unused line removed** from `SavePanel.vue` (a 2014 row list nothing read).

## 5. Numbers

- Unit: **7,072 passed**, 26 skipped, 346 suites (26 new in `format-2024/__tests__/legendary-actions.spec.js`).
- `npm run build`: clean.
- `npm run test:e2e:mocked`: **204 passed** (10 new in `tests/lifecycle/statblock-legendary-actions.spec.js`).
- Replays: **GM 39 of 39, canary 38 of 38, exact.**

## 6. Tests, and what removing each subject turned red

Each filter was first run unmutated and matched its tests (counts printed); then:

| Removed | Went red |
|---|---|
| the reader's words before the attack | unit 1 (2 cases) |
| the 2024 save's "*Failure or Success*:" label, written | unit 1b |
| the same label, read | unit 1b |
| a new legendary row's own list on a 2014 sheet | unit 2 |
| "once a round" carried by the form | unit 3 (2 cases) |
| the cost from the name (back to a stored number) | unit 4 |
| the name check | unit 5 |
| a legendary action removed with its attack | unit 6 (both editions) |
| (a figure moving: a text row's uses ignored) | unit 7 |
| Done storing fields | e2e 8 (both editions) |
| each edition's own limit | e2e 9 |
| "How often" hidden in Legendary Actions | e2e 10 (both editions) |
| the button hidden with no attack | e2e 11 |
| a rename rewriting the legendary sentence | e2e 12 |
| asking before removing the attack | e2e 13 |
| a half-filled form counting as a change | e2e 14 |
| the name box's label | e2e 15 |

Two first mutations proved nothing and were replaced: one missed its anchor (nothing changed), and one changed the
fields branch of the legendary read, which no stored sheet uses, so test 7 could not see it; the text branch replaced it.

## 7. Not done, as the order says

2014's legendary attacks written as text are still not counted (the order's section 9, for the owner): on Captain Iress
Vane a form-made "use an attack" row reads 126, and the same row typed by hand reads 63.

## 8. Fable's read (8 December)

Committed as `ad93349b`. Tests on Fable's run: 164 unit, 38 browser (the legendary, Save and Multiattack forms).
Probed on sheets that already have legendary actions: a "use an attack" row added to the recorded Brass Tyrant and
Hollow King leaves the figure where it was and the panel says which existing action deals more; on the 2014 Ancient Gold
Dragon the figure rises 106 → 152 and the new row is counted three times a round. After the "once a round" wording fix,
all 18 of SRD 2024's once-a-round legendary rows the reader reads still write back as printed.

The owner said yes (8 December) to counting 2014's legendary attacks written as text (section 7 above; the order's
section 9): built the same day (`222a6cac`; `scripts/smoke-evidence/HANDOFF-2014-legendary-attacks-report-2026-12-08.md`).

## 9. The order, as written (retired; the tests cite its section 7 by number)

### The order's section 1: What the GM gets

In the Legendary Actions section, beside "+ Add to Legendary Actions", two buttons:

- **"+ Use an attack"**: a small form in place. Pick one of the monster's attacks, give the action a name, optionally
  say what it does first ("moves up to half its Speed, and it"), and say what limits it. The sentence is written for
  them: "The wyrm moves up to half its Speed, and it makes one Rend attack."
- **"+ Add save"**: the Save form, as built, opened in this section.

Both are for a NEW row only. After Done the row is edited directly like every other: name box, text box, ✕, no
Re-roll, and typing in its text drops its fields.

Nothing changes in Reactions (section 6 says why).

### The order's section 2: What was measured first

`node --import ./scripts/alias-loader.mjs scripts/measure-reaction-legendary-rows.mjs "$PWD"` (new, in the repo).

| | SRD 2024 | SRD 2014 | Our recorded sheets |
|---|---|---|---|
| Legendary rows | 82 on 30 monsters | 93 on 30 | 8 on 3 (2024), 11 on 4 (2014) |
| Read as "use an attack" | 25 | 23 | 3 and 3 |
| Read as a save | 20 | 0 (27 are saves the 2014 reader cannot fit) | 3 and 0 |
| Neither (move, teleport, detect) | 30 | 40 | 2 and 5 |
| **Costs more than one use** | **0 of 82** | **37 of 93** (2 uses: 31; 3 uses: 6) | 0 and 1 |
| **"Can't take this action again until the start of its next turn"** | **18 of 82** | **0 of 93** | 0 and 0 |
| Uses a round | 3 on every sheet | 3 on every sheet | 3 on every sheet |

- **The two editions limit a legendary action differently.** 2024 never prints a cost and uses "once a round"; 2014
  never prints "once a round" and uses costs. Board 7 shows both controls together; each edition's form gets its own.
- **"Use an attack" rows almost always say something first:** 22 of SRD 2024's 25 ("moves up to half its Speed, and
  it", "can teleport up to 30 feet to an unoccupied space it can see, and it"). And **the action's name is never the
  attack's name**: 27 of 27 (Pounce, Lash, Tail Swipe).
- Print always says "makes one": no row makes two.
- **Reactions:** 22 rows in SRD 2024; none is an attack-roll row, 3 mention a save inside a sentence, 1 has damage
  dice. Our 2024 sheets: 12 rows, none with dice. On a 2014 sheet a reaction is a Traits row named "Parry (Reaction)";
  the 2014 editor has no Reactions section.

**What the check reads today** (pinned sheets; a legendary action's damage is added to every round, its best option as
often as three uses allow):

| A new legendary row | Pit Fiend (2024, 43 as saved) | Captain Iress Vane (2014, 63 as saved) |
|---|---|---|
| Uses its first attack once (Fiery Mace; Rapier) | 172 | 126 |
| …once a round | 86 | 84 |
| …costs 2 | 86 | 84 |
| A 6d6 save | 106 | 126 |
| …once a round, or costs 2 | 64 | 84 |

**A fault found by probing, fixed here:** a row with fields takes its cost from a stored number (`row.cost`), while a
row of text takes it from its name ("(Costs 2 Actions)"). With "Costs 2" in the name and no stored number, a form-made
row reads as cost 1 (Iress: 126 where it should be 84). Section 4.

### The order's section 3: The "Use an attack" form, checked against board 7 line by line

| Board 7 | This order |
|---|---|
| A dialog titled "Legendary action: use an attack", with a close ✕ | The row panel, in place at the end of the section (board 9), as the Attack and Save forms. |
| **How many** (a number) | **Left out.** Print says "makes one" on every row. The form writes one attack. |
| **Which attack**: the sheet's attacks, each with its damage ("Rend · 17 damage"), and "New attack…" | The same list, in the Multiattack form's wording, **without "New attack…"**: a legendary action uses an attack the monster has. On a sheet with no attack the button is not shown. |
| **Name**, pre-filled with the attack's name | **Name**, empty, required, and not another row's name: print never names the action after the attack. |
| **Before the attack (optional)**, with the board's placeholder | The same. |
| **Costs** N "of its 3 uses a round" | **On a 2014 sheet only**: 1, 2 or 3, starting at 1. Written into the name as print does, "Tail Swipe (Costs 2 Actions)". |
| **Once a round** (a checkbox) | **On a 2024 sheet only.** Writes print's sentence after the attack: "The wyrm can't take this action again until the start of its next turn." |
| **As it will print**, and its note | The panel's head, updating as the form changes. |
| **Damage per round 51 → 102**, and "Counted three times a round: 3 uses, each costing 1. Tick 'Once a round' and it counts once." | The panel's balance line, and the board's "counted N times a round" line under it, saying how many times this action is counted. |
| **Cancel / Save legendary action** | The panel's Cancel and Done. No Remove on a new row. The Form / Write it by hand switch is the panel's own. |

Board 6 differs from what is built in three ways, all settled by earlier rulings: its rows show Edit buttons (existing
rows are edited directly); its notes under each row are the row notes the editor already shows; its "Uses a round"
field is not built (section 6).

Test ids: `add-use-attack-Legendary Actions`, `add-save-Legendary Actions`; in the form `use-attack-row` (the select),
`use-attack-name`, `use-attack-before`, `use-attack-cost` (2014), `use-attack-once` (2024); the panel's own with the
prefix `use-attack`. The Save form in this section: `save-cost` (2014) and `save-once` (2024) in place of `save-often`.

### The order's section 4: The fields, the name, and the read

Stage 0 already defines everything stored: `{ kind: 'use-attack', count: 1, row: <the attack's id>, before }` on the
row, `once: true` beside it, and the writer and reader for both editions. This order adds no field.

- **The cost lives in the name, and only there,** as a Recharge does: "(Costs 2 Actions)". The read takes a row's cost
  from its name whether the row has fields or not, so a rename changes the price and nothing can disagree. Do not store
  `row.cost` from the forms. (Today a fields row reads `row.cost`; that is the fault in section 2.)
- **"Once a round" is `row.once`**; the writer already appends print's sentence for it.
- **The Save form in Legendary Actions** stores the save fields it stores anywhere. In this section "How often" is not
  shown (no legendary row in print has a Recharge or a per-day limit); in its place sits the edition's limit: Costs
  (2014) or Once a round (2024).
- A rename of the attack rewrites the legendary action's sentence, as it does a Multiattack's (the editor rewrites
  every row with fields).
- **Removing an attack a legendary action uses asks first,** as removing one the Multiattack uses does, naming the
  legendary action. Confirming removes the attack and that legendary action with it (its sentence would name an attack
  that is gone). "No" changes nothing.
- On a 2014 page sheet the legendary rows are `legendary_actions`; `attack-edit.mjs` places new rows in Actions only
  today.

### The order's section 5: What the panel's numbers must be

Section 2's table, by the form: on the Pit Fiend, "+ Use an attack" on Fiery Mace reads 172, and 86 with Once a round;
on Captain Iress Vane, Rapier reads 126, and 84 with Costs 2; a 6d6 save added in the section reads 106 and 64 on the
Pit Fiend, 126 and 84 on Iress. No figure on any sheet in the data may move: only the pinned "cost in the name" case
changes (126 → 84), and no sheet in the data has a fields row.

### The order's section 6: Not built, with the numbers (the owner can overrule any of these)

- **Forms in Reactions.** Board 6 gives Reactions "+ Add attack" and "+ Add save". None of print's 22 reactions is an
  attack row and none of ours deals damage; damage per round does not count reactions. A form there would write
  sentences print does not have and the check does not read. Reactions stay plain rows.
- **A "Uses a round" field.** Every sheet in the data has 3, the read assumes 3, and the 2014 card prints "3". No sheet
  stores another number.
- **"New attack…" inside the form**, and **a choice of attacks** ("makes one Claw or Tail attack": 2 of print's 27).

### The order's section 7: Tests

No test reads wording we wrote. Each new test is proven by taking its subject out; **run each filter on unchanged code
first and see it match tests**, counts printed; a mutation must break the one thing the test checks.

**Write the "before" fixture first, on the code as it is:** damage per round for every SRD 2024 monster and every
recorded sheet (the method of `format-2024/__tests__/unlimited-saves.spec.js`).

**Unit**
1. Both editions: a form's row written and read back to the same fields, with and without words before the attack,
   with Once a round (2024) and with each cost (2014).
2. Done adds one row at the end of Legendary Actions with an id and its fields, in both page shapes; the sheet the
   panel previews and the sheet after Done are the same.
3. The numbers of section 5, each by the form's own functions.
4. The cost is the name's: a fields row named "(Costs 2 Actions)" with no stored cost reads as cost 2; renaming the cost
   away reads as cost 1.
5. A form cannot be written with no name, a name another row has, or no attack chosen.
6. Removing an attack a legendary action points at: the pointer is found; confirming removes both rows.
7. Damage per round is unchanged for every SRD 2024 monster and every recorded sheet.

**End to end** (mocked; the Pit Fiend and Captain Iress Vane)
8. Both editions: "+ Use an attack", choose an attack, name it, add words before it, Done, save, reload: the stored row
   has use-attack fields pointing at that attack and the sentence the panel showed, and the panel's damage line moved.
9. 2024: ticking Once a round lowers the panel's damage line (172 → 86) and the stored sentence ends with print's
   sentence. 2014: Costs 2 lowers it (126 → 84) and the stored name carries the cost.
10. "+ Add save" in Legendary Actions: the row lands in that section with save fields; the form shows the edition's
    limit and no "How often".
11. A sheet with no attack has no "+ Use an attack".
12. Renaming the attack in the editor rewrites the legendary action's stored sentence.
13. Removing the attack asks first; "no" changes nothing; "yes" removes both.
14. After Done the row has a text box and no Re-roll; typing in it stores a row without fields. Cancel and Escape leave
    no row and return focus to the button. The sheet's Save with an unfinished form stores nothing and keeps focus.
    Leaving the sheet with a half-filled form asks first.
15. At 400 wide the panel has no sideways scroll and every control is inside it; every control has an accessible name.

**Replays** (the damage read changes in section 4): both forties, GM 39 of 39 and canary 38 of 38. No `src/` edits while
one runs.

Then: `npx jest src/tools/statblock-generator src/util src/components src/parchment --maxWorkers=2 --silent`,
`npm run build`, `npm run test:e2e:mocked`.

### The order's section 8: Stop and report instead of building on

- Any damage figure in the data moves (test 7), or either replay stops matching.
- You find yourself adding a control boards 6 and 7 do not show and section 3 does not name. Ask instead.
- A part seems to need a pattern on a sentence to decide what a row is. Which rows are attacks is the reader's answer.

### The order's section 9: Not in this order: 2014's legendary attacks are not counted (the owner's decision)

Found while measuring. On a 2014 sheet, a legendary action written as text, "The dragon makes a tail attack.", is not
counted in damage per round: the text read looks for 2024's capital letter and "one". **23 of SRD 2014's 30 legendary
monsters are undercounted** (every dragon: Wing Attack 13 is counted where Tail Attack three times is 45), and one
recorded sheet (the Ancient Gold Dragon: 17 where it should be 57 a round). So on a 2014 sheet a form-made "use an
attack" row is counted (126 on Iress), and the same row falls to 63 if its sentence is typed in.

Fixing it means pricing those rows by the reader, which reads them already. It would raise the damage figure of 23
published 2014 monsters and one recorded sheet, and the generator's checker shares the read, so a recorded forty may
stop replaying. That is a change to the 2014 check's numbers, for the owner to order on its own. **Do not fix it here.**
Put the pinned Iress case in the report so the gap is on record.

