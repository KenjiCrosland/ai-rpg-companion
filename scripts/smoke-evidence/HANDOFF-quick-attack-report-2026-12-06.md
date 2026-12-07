# Report: a quick attack inside the Multiattack form (Opus, 6 December)

Work order: `plans/HANDOFF-quick-attack-2026-12-06.md`, retired 6 December after Fable's read (in git history; commit `24aaebd5`). **Built. No stop rule tripped.**
Pictures: `scripts/smoke-evidence/quick-attack-2026-12-06/` (`board3-beside-built.png`: board 3, the built form while
filling in a quick attack, and after Add it; `phone-quick-attack.png`).

## 1. What a GM gets

- Every line's attack list in the Multiattack form ends with **"New attack…"**. Choosing it opens a small panel under
  the line: Name, dice (number and die, d4 to d12, with the flat number shown as it works out: "+ 8 (Strength)"), and
  Damage type. A line under it says what the attack will be ("A melee attack, +14 to hit, reach 5 ft., 12 damage") or
  why it cannot be added yet. **Add it**, or **Pick an existing attack** to go back.
- **Add it** makes the attack inside the form only: the line points at it, it is in every line's list and in the "replace
  one attack with" list, the head sentence names it, and the balance line counts it.
- **While a line is on "New attack…" it counts nothing**: the head says "Pick an attack for each line, or add the new
  one", there is no balance line, and Done waits. (The first build let the line keep counting its old attack; the
  first picture caught it.)
- **Done** puts each quick attack the routine still uses at the end of Actions, as a real attack row, in the order made;
  one nothing points at is dropped. **Cancel** leaves nothing.
- **A sheet with no attack to pick** opens the Multiattack form with its line already on a new attack. The "There are no
  attacks on this sheet" message is gone.
- Switching to Write it by hand and back keeps the quick attacks made (the panel holds them).

## 2. How the ids stay true

One function makes the sheet for both the form's preview and Done (`applyMultiattackWithQuick` in
`format-2024/attack-edit.mjs`). The form's lists are read off the sheet with every quick attack added in order, from the
same `addQuickAttacks`. When every quick attack is used, each keeps the id the form showed; when one is dropped, the
routine's pointers are moved to the ids the used ones get. Tested on sheets with and without ids.

## 3. Departures from board 3

As the order's section 5 (a damage type is asked for; no "finish this attack" mark; the panel in place; board 8's look;
d4 to d12), and:
- **"Pick an existing attack"** to back out of a new attack (board 3 has no way back but the line's ✕). It is not shown on
  a sheet with no attack to pick.
- **A summary line** under the quick attack's fields says what it will be, in place of board 3's fixed note.

## 4. Numbers

- Unit: **6,937 passed**, 26 skipped, 342 suites (8 new).
- `npm run build`: clean (the editor chunk 77.9 kB, 23.9 kB gzipped).
- `npm run test:e2e:mocked`: **171 passed** (3 new).
- No replay: nothing here touches generation.

## 5. Tests

- `format-2024/__tests__/quick-attack.spec.js` (8): tests 1 to 5 of the order, test 1 on the Pit Fiend and Captain
  Iress Vane, each with and without row ids.
- `tests/lifecycle/statblock-quick-attack.spec.js` (3): tests 6 to 8.

**Proven by removing the subject** (each went red): Done adding no quick attack (unit 6 red, end to end red); unused
quick attacks kept (unit red); no quick attack on a sheet with none (end to end red); a line on "New attack…" still
counting its old attack (end to end red).

## 6. The owner's change the same day: existing attacks are edited directly

The owner, with a screenshot of an attack row showing its sentence and Edit: "It doesn't feel right not to be able to
edit this directly. Let's add a button for new attack, but if we are editing we just directly edit?" and "The new action
or attack produces the form but only then."

Built:
- **An existing attack is a row like any other again**: its name box, its text box, Re-roll and ✕, and the "Built on"
  select that moves its numbers with the score. No Edit, no form.
- **The Attack form opens only from "+ Add attack"** (and a quick attack inside the Multiattack form). After Done the new
  attack is a row like the others.
- **A form-made attack keeps its fields until its text is typed in**; then the fields are dropped and the text is the
  truth again (it is priced by reading it, as every other row). Until then it has no Re-roll (the owner's ruling) and
  follows score and CR changes from its fields.
- **The Multiattack is unchanged**: its sentence, Edit and the form. See section 7.
- The leave question now also counts a half-filled new attack (its name typed, no type yet) as a change.

Tests rewritten: the Attack form spec's tests on existing rows now cover a new attack (Escape, test 7, test 8, test 11)
and direct editing (test 10: a row's text box, no Edit, no Re-roll on a form-made row, typing drops its fields; proven
twice by mutation). `statblock-edit-help.spec.js` and `statblock-multiattack-form.spec.js` are back to the versions
before the Attack form (the "Built on" select on the sheet, renaming in the name box). Unit 6,937 passed; build clean;
`npm run test:e2e:mocked` 171 passed.

## 7. For the owner: the Multiattack

The Multiattack still opens its form from Edit. Making it direct-edit like the attacks would cost one thing measured in
stage 1: **a Multiattack is priced right only when it carries fields**, and a generated one gets them only by being saved
through the form (the recorded Pit Fiend reads 43 damage per round from its sentence and 113 from its fields). With
direct editing, an existing Multiattack would never get them. Two ways:
- **keep its form** (as now): it is the one row that points at other rows;
- **edit it directly** and accept the sentence reader's price, or give it fields another way (read on open, as attacks
  are read today).

**Ruled 6 December: keep its form** ("go with your rec"). The Multiattack is the one existing row that opens a form;
every other existing row is edited directly.

## 8. The tests the order asked for (kept here; the order is retired)

No test reads wording we wrote. Each new test is proven by removing its subject.

**Unit**
1. On a 2024 and a 2014 pinned sheet, each with no ids and again after a form has given it ids: a routine with one
   quick attack, applied, leaves one new attack row at the end of Actions with fields and an id, and the Multiattack's
   line points at that row.
2. The sheet the form previews and the sheet after Done have the same rows, ids and sentences.
3. A quick attack nothing points at is not added. Two quick attacks, both used, are both added, in the order made.
4. A quick attack cannot be added without a name or a type, or with a name already on the sheet or already used by
   another quick attack.
5. On a sheet with no attack rows, a routine built only from quick attacks applies, and the page prices it (the
   count times the new attack's average).

**End to end** (mocked; the Pit Fiend and Captain Iress Vane)
6. Pick "New attack…", fill it, Add it, Done, save, reload: the stored sheet has the new attack with fields, the
   Multiattack's fields point at its id, and the panel's balance line moved when it was added.
7. Add a quick attack, then Cancel: nothing is stored and the sheet has no new row.
8. A sheet with every attack removed opens the Multiattack form on a quick attack; building one and pressing Done
   leaves a Multiattack and one attack.
9. The existing Multiattack, Attack form and sheet editor tests stay green.

## 9. Fable's read (6 December)

Read the diff and the pictures; ran the four unit files (48 passed) and the four browser test files this build
touched (32 passed). Nothing to fix before the next order. Two leftovers for the next order to clear, neither a fault:
`nameWithStop` in `SheetEditor.vue` is no longer used, and `AttackPanel.vue` still carries the path for an
existing row (`index`, `text`, `startHand`, `canRemove`, `selfRow`), which nothing reaches now.
