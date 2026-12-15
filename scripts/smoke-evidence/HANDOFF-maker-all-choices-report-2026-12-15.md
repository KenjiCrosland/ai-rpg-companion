# Report: a maker offers every choice, and the spell list filters by level and school

**From:** Opus, 15 December 2026. **For:** Kenji. Your two asks of the same day: "a maker needs access to all things.
Is there anywhere else we are limiting the maker options for balance?" and "the spell list should be more than just
fuzzy search. maybe filters by school and level?"

## What was narrower than the rules, and what it is now

| Where | Before | Now |
|---|---|---|
| Template condition blank | Prone, Poisoned, Deafened, Frightened (the generator's "minor" four) | 13: every condition but Exhaustion and Grappled |
| Save form, how often | at will, Recharge 4-6 / 5-6 / 6, 1-3/Day | adds 4/Day, 5/Day, and the recharge on a Short or Long Rest (2014 "Recharges", ×10 in print; 2024 "Recharge", the Cloaker) |
| Save form, area shape | Cone, Line, Emanation (2024), Sphere, "each creature within" | adds Cube and Cylinder (radius, height, centered like a Sphere; print's Storm Giant) |
| Spell form | type a few letters | the same, plus a Level and a School filter; with either set the list stays open to browse |

**Left out, on purpose:** Exhaustion (print gives it in levels, never "has the Exhaustion condition"; the save form leaves
it out too) and Grappled in the template blank (every sentence holding the blank gives the condition a duration;
Grappled ends by escaping at a DC, which the save and attack forms already write).

**Checked and already wide enough:** the spell form's how-often (print stops at 3/Day each), dice d4 to d12 (print uses
no other), up to 40 dice a line (print's largest is 26d6), scores 1 to 30 (the rules' cap), 10 attacks a Multiattack.

## How the check counts the new limits

One function now says how many times a limited action is used in the fight (`novaUses`, `reskin/damage-read.mjs`): a
daily limit its number (the three-round check caps it at 3, so 4/Day and 5/Day read as 3/Day), Recharge 4-6 twice,
every other limit once. The rest's recharge is priced as a 1/Day. The balance check's two readers held separate copies
of this table and neither knew 4/Day; both read the one function now. The generator's own budget
(`NOVA_USES_PER_FIGHT`, `card-budgets.mjs`) keeps its copy: the generator never writes these limits, and both replays
are exact.

## The schools

Our spell data had no school. The SRD API lists each edition's spells by school (eight lists an edition, whose counts
sum exactly to the saved files' 319 and 339). The school is now in the saved answers and in `src/data/srd-spells.json`,
per edition: 24 spells change school between editions (Cure Wounds is Evocation in 2014, Abjuration in 2024), so the
filter shows the sheet's own edition's.

## Tests

- Template blank: every card at every CR, both editions, filled with each of the 13: the condition's sentence keeps its
  duration (Prone drops it), no "[condition]" is left, and the 2014 sheet raises no 2014 wording finding (at five CRs).
  Grappled and Exhaustion are refused.
- Save form: every limit and every shape in both editions, written by Done and read back from the sentence alone, is the
  same form state; a cylinder needs a height and a centre; the check prices 4/Day and 5/Day as 3/Day and the rest's
  recharge as 1/Day (red before the shared function).
- Spell form e2e (F1, both editions): level 3 + Evocation lists Fireball and Lightning Bolt and not Counterspell, with a
  count; typing narrows; a click adds; Clear closes; level 1 + the edition's school finds Cure Wounds.

## The runs

| Run | Line |
|---|---|
| jest | `Test Suites: 439 passed, 439 total` / `Tests: 26 skipped, 9324 passed, 9350 total` |
| build | `built in 6.17s` |
| e2e mocked | `275 passed (5.3m)` (2 new) |
| gate | `12 passed (34.4s)` |
| gm40 replay | `REPLAY: 39 of 39 reproduced EXACTLY, 1 skipped` |
| baseline replay | `REPLAY: 38 of 38 reproduced EXACTLY, 2 skipped` |
