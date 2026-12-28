# Work order: a Multiattack is the sum of its parts

**From:** Fable, 28 December 2026. **For:** Opus. Kenji's yes of the same evening ("let's fix"). **He posts the maker
to Reddit tomorrow morning, so this is the night's one job.** If time runs short, section 6 says what to cut.

## The problem

On some published monsters the balance check prices the whole Multiattack as its strongest attack, repeated.

| Monster | The Multiattack says | By its text | The check says |
|---|---|---|---|
| Tarrasque (2014) | one bite, two claws, one horns, one tail | 148 | 180 |
| Tyrannosaurus Rex (2014) | one bite, one tail | 53 | 66 |
| Wyvern (2014) | one bite, one stinger | 46 | 70 |
| Purple Worm (2014) | one bite, one stinger | 83 | 44 |
| Roper (2014) | four tendrils (no damage), one bite | 22 | 88 |
| **Tarrasque (2024)** | one Bite, three of Claw or Tail | 120 | **36** |

The Tarrasque and the T-Rex are the first monsters a sceptical thread will paste. Pasted homebrew written the same way
gets the same misread.

## The cause, traced

1. The page prices a Multiattack by its lines when the row has `fields` (`sustainedOf`, `reskin/damage-read.mjs`, the
   `multi.fields.kind === 'multiattack'` branch: `linesOf`).
2. On a published or pasted sheet the fields come from `readRowsView` (`format-2024/spell-damage.mjs`), which calls
   `readRow` on a copy. For a Multiattack that is `readMultiattack` (`format-2024/row-fields.mjs`).
3. `readMultiattack` is **the form's reader**. It is strict on purpose: the editor's Multiattack form writes the
   sentence back from the fields, so it reads only sentences it can write back whole. It returns `unread` for:
   - a sentence after the routine ("While flying, it can use its claws in place of one other attack.");
   - a sentence before it it does not know ("The nalfeshnee uses Horror Nimbus if it can. It then makes …");
   - a part in other words ("one to constrict");
   - a row whose name is longer than the word ("stinger" for the row "Tail Stinger");
   - an alternative ("or it makes two Hurl Flame attacks").
4. With no fields, `sustainedOf` falls to `routineFromSentence`: **the first count word after "makes", times the
   strongest attack the sentence names.** That is the misread: "makes one Bite attack and three other attacks" is one
   attack; "makes four attacks with its tendrils … and one with its bite" is four bites.

**Measured:** the form reader reads 87 of the 142 SRD 5.1 Multiattacks and 144 of the 178 SRD 5.2.1 ones. The other 55
and 34 take the fallback. Most of those are right anyway (one kind of attack, so count × strongest is the truth).

## The fix: a pricing-only read, part by part

**Where.** In the page's pricing view only: `readRowsView`. When the Actions Multiattack has no fields after `readRow`
in either wording, try the read below and, if it succeeds, put `fields: { kind: 'multiattack', lines, replace: null,
also: null }` on **the copy**. `sustainedOf` then prices it by its lines, and the row notes follow.

**Where not.** Do not loosen `readMultiattack`: a form that opens on a sentence it cannot write back would drop the
GM's trailing sentence on save. Do not change `routineFromSentence`, `sustainedOf` or the linter: those are the
generator's reads. The copy is never saved, so nothing the editor or the generator sees changes. Both replays must
reproduce exactly.

**The rule. A routine is the sum of its parts.**
- Find the routine sentence: the one with "makes". Sentences before and after it do not block the read.
- Split it into parts on the sentence's own joiners (", and ", ", ", " and ").
- A part is **a count and an attack on the sheet**, or **a count and a choice of attacks** ("one with its claws or
  spear", "three other attacks, using Claw or Tail in any combination"). A choice is priced at its best attack, as
  `linesOf` already does.
- A part that uses a row that is not an attack ("uses Reel", "can use its Frightful Presence") adds no attack and does
  not block the read.
- An alternative routine ("or it makes two Hurl Flame attacks") is read the same way; the routine priced is the better.
- An attack is named by the sheet's own row names: the exact name, singular or plural; else the one attack row whose
  name contains the word ("stinger" → "Tail Stinger"), when exactly one does.
- **All or nothing.** If any attack part cannot be placed, or 2014's stated total ("makes five attacks: …") does not
  equal the parts' sum, the read fails and today's fallback stands. Never price half a sentence.

**No word list.** The read uses count words (the reader's own `WORD_NUMBER`), the sheet's own row names and the
sentence's joiners. It adds no table of attack words or monster names. If a case seems to need one, stop and report it.

## The prototype

`scripts/probe-routine-read.mjs` is my prototype of the rule for the two commonest forms (2014 "makes N attacks: N with
its X and …"; 2024 "makes N X attacks, …" with "or it makes" alternatives). It sets the lines on a copy and prints the
moves. Run it first. It is a guide to the rule, not the code to ship: delete it when the real read and its tests are in.

**Its moves (damage per round, before → after).** Each is toward what the text says; I checked the starred ones by hand.

| SRD 5.1 | | SRD 5.1 | |
|---|---|---|---|
| Tarrasque* | 180 → 148 | Glabrezu* | 64 → 46 |
| Tyrannosaurus Rex* | 66 → 53 | Barbed Devil* | 30 → 22 |
| Wyvern* | 70 → 46 | Lamia | 38 → 24 |
| Purple Worm* | 44 → 83 | Merrow* | 22 → 19 |
| Nalfeshnee* | 96 → 62 | Bandit Captain* | 18 → 17 |
| Dragon Turtle* | 87 → 73 | Werewolf* | 12 → 13 |
| Behir* | 89 → 81 | Sahuagin* | 8 → 7 |
| Horned Devil* | 45 → 40 | Chimera | 43 → 42 |

SRD 5.2.1: Barbed Devil 17 → 34, Chimera 28 → 39, Medusa 38 → 39.

**What the prototype does not read, and the real read must:**

| Monster | Sentence | Attack round today | By its text |
|---|---|---|---|
| Tarrasque (2024) | "makes one Bite attack and three other attacks, using Claw or Tail in any combination." | 36 | 36 + 3 × 28 = 120 |
| Roper (2014) | "makes four attacks with its tendrils, uses Reel, and makes one attack with its bite." | 88 | 22 (a tendril deals no damage) |

**Read these if the rule reaches them cleanly; if not, leave them on the fallback and list them:**

| Monster | Sentence | Today | By its text |
|---|---|---|---|
| Medusa (2014) | "makes either three melee attacks--one with its snake hair and two with its shortsword--or two ranged attacks with its longbow." | 18 | 28 |
| Drider (2014) | "makes three attacks, either with its longsword or its longbow. It can replace one of those attacks with a bite attack." | 33 | 45 |
| Centaur (2014) | "makes two attacks: one with its pike and one with its hooves or two with its longbow." | 22 | 20 |
| Manticore (2014) | "one with its bite and two with its claws or three with its tail spikes." | 21 | 21 (already right) |

## Proof

1. **Each monster above, by name** (unit): its Multiattack round equals the sum its text states. Write the sum out in
   the test from the row's own damage figures, not from the read under test.
2. **The read fails safe** (unit, synthetic sheets): a part naming an attack that is not on the sheet, a 2014 total
   that does not match its parts, and a word that two attack rows contain each leave the number exactly as today.
3. **A trailing or leading sentence does not block it** (unit): the Owlbear's own Multiattack with "While flying, it
   can use its claws in place of one other attack." added reads the same as without.
4. **The form is untouched** (unit): `readRow` on each of these Multiattacks still returns `unread`, and the saved
   sheet has no `fields` on the row after a check.
5. **The published guard** (`published-check-guard.spec.js`): every move named with its before and after. The moves
   should be the table above plus the Tarrasque (2024), the Roper and whichever of the optional four are read.
   **A move that is not toward its text's own sum is a bug.** Kenji approves the list; put it at the top of the report.
6. **The census** (report): for both SRDs, every Multiattack that still takes the old fallback, with its sentence, the
   round the check gives and the round its text gives. A reader can then see what is left and how far off it is.
7. **Typical and "plays like":** rebuild `src/data/expected-values.json`. Report every typical value that moves. The
   plays-like guard (90% and 78%) must hold; the Roper should leave the list of 2014 outliers.
8. **The older guards:** a new fixture in `srd-data-orders.mjs` (`LATER_ORDERS`), as the last four orders did.
9. **Third-party:** `scripts/measure-check-thirdparty.mjs` before and after. How many of the 1,527 move, the control
   count, and ten moved monsters picked at random checked by hand against their text, each named in the report.
10. **The four homebrew fixtures:** unchanged, or each change named.
11. Each new test red with its rule taken out.

## Cadence

`npx jest --maxWorkers=2 --silent` (a 2,400-second alarm, nothing beside it, `pgrep -fl jest` afterwards) →
`npm run build` → `caffeinate -dims npm run test:e2e:mocked` → `caffeinate -dims npm run test:e2e:gate` → both replays,
each `REPLAY: … reproduced EXACTLY`. No `src/` edits while a run is going. Start every long run under `caffeinate`.

Also: `src/tools/statblock-maker/CLAUDE.md`, the line on what the balance check counts, gains the routine read; delete
`scripts/probe-routine-read.mjs`.

Report in `scripts/smoke-evidence/HANDOFF-multiattack-routine-read-report-2026-12-28.md`. Lead with the moves list for
Kenji's approval, then the census, then the runs. Kenji commits.

## 6. If time runs short

Cut in this order, and say in the report what was cut:
1. The optional four (Medusa, Drider, Centaur, Manticore).
2. The third-party hand-check (keep the before-and-after counts).

Do not cut the two Tarrasques, the Roper, the published guard, the typical rebuild or the replays.

## Not in this order

- The bonus-action routine read (`bonusAttacksOf`) has the same fallback. Leave it; note in the census if any
  published monster's bonus action takes it.
- Naming an unread Multiattack beside the damage figure, as unread spells are named. Worth its own order after the
  census shows how many are left.
