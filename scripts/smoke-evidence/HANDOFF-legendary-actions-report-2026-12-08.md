# Report: new legendary actions by form (Opus, 8 December)

Work order: `plans/HANDOFF-legendary-actions-2026-12-08.md`. **Built. No stop rule tripped.**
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
