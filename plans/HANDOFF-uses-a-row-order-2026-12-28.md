# Work order: "and uses X, Y or Z", and a legendary action that uses a save

**From:** Fable, 28 December 2026, in the small hours. **For:** Opus. **Approved by Kenji ("yes pre-approved"); built and committed 29 December.**
He posts in the morning. Section 6 says what to cut.

## The problem

The balance check gives the 2024 Kraken 48 damage a round against a typical 180, "below", and says the monster "runs
soft" and plays like CR 20. Its own text gives about 180. Nothing under the number says anything was left out.

Found by comparing every SRD monster's damage with Tom Dunn's published figures (his data stays out of the repo). Most
differences are his method (more targets in an area, auras, swallowed creatures). This one is ours.

**Two causes, both traced:**

1. **The Multiattack uses one of several rows.** "The kraken makes two Tentacle attacks and uses Fling, Lightning
   Strike, or Swallow." A Multiattack that uses ONE row ("and uses Constrict") is priced: the form's reader sets
   `also`, and `unlimitedSavesOf` adds that save to the attack round. A choice of rows is not read by the form, so the
   pricing-only read (`routineLinesForPricing`) prices the two tentacles and sets `also: null`.
2. **A legendary action uses a save in Actions.** "Storm Bolt. The kraken uses Lightning Strike." The legendary read
   prices a legendary action that makes an attack, or one with its own damage figure. This one has neither, so it is
   priced at nothing.

**Measured, SRD 5.2.1** (by each monster's own text; SRD 5.1 has no case that moves):

| Monster | The sentence | Today | By its text |
|---|---|---|---|
| Kraken | "two Tentacle attacks and uses Fling, Lightning Strike, or Swallow"; legendary "uses Lightning Strike" | 48, below | 48 + 33 + 3 × 33 = about 180 |
| Succubus | "one Fiendish Touch attack and uses Charm or Draining Kiss" | 16, below | 16 + 13 = 29 |
| Glabrezu | "two Pincer attacks and uses Pummel or Spellcasting" | 32, below | 32 + 15 = 47 |
| Aboleth | "two Tentacle attacks and uses either Consume Memories or Dominate Mind if available" | 60 | 24 + 10 + 36 = 70 |
| Erinyes | "three Withering Sword attacks and can use Entangling Rope" | 72 | 72 + 14 = 86 |
| Mummy Lord | "one Rotting Fist or Channel Negative Energy attack, and it uses Dreadful Glare" | Multiattack 25 | Multiattack 25 + 25 = 50 |

## The fix

Same rules as tonight's other reads: **pricing only, on the page's copy** (`readRowsView`); **no word list** (the
sheet's own row names and the sentence's joiners); **all or nothing**; the form's reader, `routineFromSentence`, the
linter and the generator's reads untouched. Both replays must reproduce exactly.

### 1. A Multiattack that uses a row, or one of several

After the attack parts, the routine sentence may say the monster "uses", "can use" or "it uses" one row, or a choice
of rows joined by ", " and " or " ("either" may come first; "if available" may come last).

- Each named row is a row in the sheet's Actions, by its own name.
- A named row that is a save with damage is priced as `unlimitedSavesOf` prices a save the Multiattack uses today
  (its `uses` path: the save's fields, else its sentence).
- A named row with no damage (Charm, Spellcasting, Dominate Mind) adds nothing and does not block the read.
- A named row with a Recharge or a per-day limit is not added here: it is a limited round, priced as it is today.
- **A choice is priced at its best one.** Never the sum.
- A name that is not a row on the sheet fails this part only: the attack parts keep the price they have today.

How the choice reaches `unlimitedSavesOf` is yours to design. The constraint: a sheet whose Multiattack has the
form's own fields (`also` one id) is priced exactly as today.

### 2. A legendary action that uses a row in Actions

"The kraken uses Lightning Strike." "The mummy uses Dreadful Glare. The mummy can't take this action again until the
start of its next turn."

- The legendary row's text names one row in Actions after "uses" or "uses its", and that row is a save with damage:
  the legendary action is priced as that save, times its uses (`LEGENDARY_ONCE` and "(Costs N Actions)" as for every
  other legendary action).
- A condition before it ("If the aboleth has at least one creature Charmed or Grappled, it uses Consume Memories")
  does not block the read.
- "makes one bite attack or uses its Swallow" (2014 Tarrasque) is already priced by its attack: leave it.
- The strongest legendary option is still the one counted. No mixing of options: that is a separate question.

## 3. Proof

1. **Each monster in the table by name** (unit), its sum written out by hand from the rows' own figures. Report what
   each of the Kraken's three options reads as, and which is taken.
2. **Fail safe** (unit, synthetic sheets): a choice that names a row not on the sheet; a choice of rows with no damage;
   a limited row in the choice; a legendary "uses X" where X is not a save with damage. Each leaves today's number.
3. **The form is untouched** (unit): `readRow` on these Multiattacks returns what it returns today, and the saved
   sheet has no new `fields` after a check.
4. **The published guard:** every move named, before and after. Expected: the six above and nothing in SRD 5.1.
   **A move that does not land on its text's own sum is a bug: stop and report.** Kenji approves the list.
5. **Typical and the bands:** rebuild `src/data/expected-values.json`; report every typical value and width that moves.
   Template cards: a card with one number slightly over is fine while its overall verdict holds (Kenji's ruling of
   tonight). If any card's overall verdict moves, name it at the top of the report.
6. **The older guards:** a new moves fixture in `LATER_ORDERS`.
7. **Third-party:** before and after counts, and ten moved monsters picked at random checked by hand.
8. Each new test red with its rule taken out.

## 4. Cadence

`npx jest --maxWorkers=2 --silent` (a 2,400-second alarm, `pgrep -fl jest` afterwards) → `npm run build` →
`caffeinate -dims npm run test:e2e:mocked` → `caffeinate -dims npm run test:e2e:gate` → both replays, each
`REPLAY: … reproduced EXACTLY`. No `src/` edits while a run is going.

Report in `scripts/smoke-evidence/HANDOFF-uses-a-row-report-2026-12-28.md`, leading with the moves. Fable audits and
commits.

## 5. Not in this order (seen in the same comparison, all small)

- A legendary monster's options are not mixed (2024 Lich: one Disrupt Life and two Deathly Teleports would be 53, the
  check counts 33), and a legendary area counts one target.
- A roar that deals damage only on its third use is priced as usable every round (2014 Androsphinx, 2024 Sphinx of
  Valor).
- The Stirge's blood drain is added to its attack every round (10 or 11; its text gives about 5).
- ", or 3 (1d6) piercing damage if …" drops what follows it (2014 Swarm of Poisonous Snakes 7 for 21; Azer 7 for 10).
- "makes 1d4 Rotting Touch attacks" is read as one attack (2014 Violet Fungus).
- "It can replace one attack with a use of X" where X is a single-target save (Lamia, Wight, Solar).

## 6. If the night runs short

Cut in this order and say so:
1. The third-party hand-check (keep the counts).
2. "can use" and "it uses" (the Erinyes and the Mummy Lord).

Do not cut the Kraken (both causes), the published guard, the typical rebuild or the replays.
