# Report: the grab is its own attack (Opus, 11 December)

Work order: `plans/HANDOFF-the-grab-is-its-own-attack-2026-12-11.md` (Fable). **Two stop rules
tripped, and I stopped on each instead of pressing on.** What landed is narrower than ordered; what
was held back is saved as a patch. Read section 3 first.

## 1. Headline

| | Before | After |
|---|---|---|
| GM forty: blocks failing the checker (bar: 4 or fewer) | 12 | **9** |
| Canary forty: blocks failing the checker (bar: 1 or fewer) | 3 | **0** |
| GM forty judged (yes / part / no) | 32 / 8 / 13 | 32 / 8 / 13 |
| Canary judged | 19 / 9 / 6 | 19 / 9 / 6 |
| Weapon batches, 64 live sheets: a row the call called a weapon that grapples | — | 1 (section 4) |

Both strict replays are exact: **GM 39 of 39, canary 38 of 38.** Suite: 309 suites, 6,382 passed.
Build clean.

## 2. What landed

| Part | What | Status |
|---|---|---|
| §3 | One reader for "is this row a weapon" (`isWeaponRow`). It reads the naming call's weapons answer first (a weapon, "none", or no answer), then the row's label. The end pass, Part A and Part B all ask it. | landed |
| A | The grabbing slot of a grappler or trap-lurker body, when the naming call named it for a weapon, keeps its hold as **Grab**, and the weapon lands beside it as a plain attack. The holding row is exempt from "one weapon, one rule set". | **landed narrowed**: see 3a and 3b |
| B | A rider whose template grabs (by its own record, any band) does not ride a weapon row. If no non-weapon melee row exists, there is no host and the seat looks elsewhere, as it already does. | landed |
| C | The class-weapon pass skips a row that grapples. The bugbear chief keeps print's **Grab** (reach 10, escape DC 14), and the class's Greataxe takes his other row. | landed |
| D | A part stands down when the call already named that thing ("Like Scythes"). | **held**: see 3c |
| E | A timed-out request is reported as a timeout (`ai-client.mjs`): a new `Error` with `timedOut` and the abort as its `cause`. | landed |
| F | The checker reads print's own forms: "the triggering creature" as a target on a row with a trigger; a cited row name with a comma; a citation that runs past a real row's name, in the checker and both lint readers; an "—or N if …—" alternative read as one hit; a part stamped with the table weapon its name reads ("Hand Crossbow"). | landed |

No word list was added or widened.

## 3. The stops

**3a. Stop rule 1 (Part A changed a forty sheet).** On the first replay Part A moved the canary's Titan
Hollow-Scythe. The GM typed "four scythe-arms". The parts pass read that as a **part** "Scythe" with a
weapon label, because its noun list has "scythes", and the part took the holding slot. Part A then made
it Grab plus a Scythe. Fable's measurement looked at the names the naming call gave the slots, not at
the parts that take them.

**Narrowed:** Part A now acts only on a name the naming call gave the slot, by its own weapons answer.
A part on the holding slot is left as it was. The owner's cases (lead pipe, pitchfork, gaff hook) all
come through the call's name, not a part. Cost: the executioner ("a headsman's axe who seizes
prisoners") still loses the hold when his axe part takes the slot, as before this order. "Seizes
prisoners" was judged no on 3 of 4 rolls.

**3b. Found on the feature run, then guarded.** On a **printed body**, Part A's Grab is undone later.
"A dock enforcer with a lead pipe who grabs people by the collar" stood on the Gladiator by the fighter
class path. Print's rename turned Grab into the Spear without its hold and dropped the Lead Pipe as a
row beyond print's count, and the class pass made the Spear a Longsword. The sheet ended with a
Longsword and nothing that grabs (edges roll 3). **Part A now stands down when the sheet heads on a
printed body**, which leaves those sheets as they were last round. Tested on the Gladiator frame, red
without the guard.

**3c. Stop rule 3 (the Titan reads worse).** With Part D in, the Titan kept "Scythe-Arms", which pins
and restrains, as the GM wrote ("pinning prey with two arms"). But its Spitting Maw also grabs, and
nothing only carves. Judged before: 2 yes, 3 part, 0 no. After: 1 yes, 3 part, 1 no. A first version
also let the Spitting Maw take the freed slot; I fixed that by reserving the slot whose call name
stood. Even then two grabbing attacks remain, and the right answer is a design call: should a part's
own grab stand down when the body's slot already holds? Part D is held.

Also found in Part D and not yet fixed in the patch: the ledger reads a row's clause ids, not the
`answersAlso` list I wrote the tie to, so "four scythe-arms" showed open.

**The held work is saved:** `HELD-grab-parts-and-part-d-2026-12-11.patch` (this folder). It holds Part
A's part path and Part D, with their tests. It applies to the code as of this report's commit.

## 4. The weapon batches, 64 live sheets

`weapon-grab` and `weapon-grab-edges`, four rolls each. Rolls 1 to 3 ran before the printed-body guard;
roll 4 ran on the final code. All sheets are in `BLOCKS-weapon-batches-grab-2026-12-11.md`.

**Every attack the call called a weapon that still grapples, across 64 sheets: one.** On edges roll 4,
"a dock enforcer with a lead pipe who grabs people by the collar" stood on the Gladiator. Part A stood
down by the guard, and the end pass kept the hold because the GM asked for a grab. That is stop rule 5,
on the printed-body path in 3b.

What the batches show, per prompt:

- **Lead pipe, pitchfork, gaff hook on a grappler body:** Grab plus the weapon, every time the call
  named the slot for a weapon. "Pins its victims" was judged yes on 4 of 4, and "hauls people under" was
  judged yes or part.
- **The reaper's Scythe** never grabbed (4 of 4). Part B left `snatch` nowhere to ride.
- **Scythes on homebrew bodies** (Pumpkin King, reaper): no grab on any roll.
- **The dock enforcer with no grab asked:** a plain Lead Pipe on 4 of 4.
- **Body parts keep their holds:** Iron Jaws, the owlbear's Claws, Vine Hand.
- **On one roll the call answered "none" for a Lead Pipe**, so it held. The call's answer is the rule.
- **"A troll with claws like scythes" still ships "Like Scythes"** on 4 of 4. That is Part D, held.
- **"An ogre with a rusty anchor"** kept its Anchor on 2 of 4. On the other two the call named it
  "Anchor Fluke", which is not the GM's own words, so last round's quote check could not keep it.

## 5. The forties

Moved and re-recorded alone:
- **GM 09, the bugbear chief:** "Multiattack: two attacks, using Grab or Greataxe." Grab is print's
  (reach 10 ft., 16 (2d12 + 3) Bludgeoning, Grappled, escape DC 14). The Greataxe does not grab. Abduct
  works off the Grab.
- **GM 04, 07 and 35:** saved fields only (the Hand Crossbow stamp, Bramwel's stored lint, the Knife's
  stamp).

No canary tape moved.

**Failing sheets, GM forty: 12 → 9, as Fable predicted.** Old Marta, Tobias and the chief are clear.
The 9 left are the triage's real list:
- **Too hot on every roll:** the Mimic, and the Assassin at CR 6.
- **The Gelatinous Cube:** too weak, plus a DC 12 that matches no stat, and stray traits.
- **Headers:** the Rimewake Creeper and the Cliffroad Outrider.
- **One each:** the Young Black Dragon's prose save, Petrifying Stillness that paralyzes, and the
  Lady's "Can't leave the river".
- **Bramwel's Alchemical Hammer.** The order asked what its stamp and the call's answer are. The call
  answered "warhammer" for a slot it named "Hammer". The throw-and-return template later rewrote that
  row into a ranged-only throw, and the warhammer stamp stayed. A warhammer is not thrown, so the
  checker is right. Small, real, and not fixed here.

**Canary: 3 → 0.**

## 6. Tests and mutations

- `the-grab-is-its-own-attack.spec.js` (9 tests):
  - Part A: a call-named weapon becomes Grab plus the weapon; body-part controls; a trap lurker's
    Grasping Limb; a part on the slot is left alone; the printed-body guard.
  - Part B: three rider-landing cases.
  - Part C: the bugbear chief on his class path.
- `the-checker-reads-prints-forms.spec.js` (10): each misreading on the recorded sheet that carried it,
  a control that still fails, and print's own two "or … if" rows.
- `ai-client.spec.js`: a real `DOMException` abort ends in an error that is marked as a timeout. Red on
  the old code.
- The two pipeline tests in `a-weapon-does-not-grapple.spec.js` were rewritten to the new behaviour (the
  hold leaves the weapon instead of being kept for Swallow).
- `body-requirements` and the earlier specs are unchanged and green.

Mutations, each red when its subject is removed:
- Part F: 5 of 5.
- Part E: the test itself, on the old code.
- The printed-body guard: red.
- Parts A to C: 7 of 8. The survivor was clearing a part's slot key; that path is now held.

## 7. For Fable and the owner

1. **Part D, and Part A's part path.** When a body's slot holds and a part (a body part or a weapon the
   GM typed) lands beside it, which of the two holds? The Titan shows two grabbing attacks is wrong; the
   executioner shows that dropping the hold is wrong.
2. **A grab on a printed body** (3b). Print's attack list is re-stamped after Part A. Either the Grab is
   protected from print's rename like a GM-armed row, or the GM's typed weapon takes print's row and
   the Grab is added beside it.
3. **Bramwel's stamp:** a template that writes its own weapon (`owns_weapon`) should clear the stamp.
4. The 9 real failures, as Fable listed them.

## Evidence

`BLOCKS-gm40-grab-2026-12-11.md`, `BLOCKS-the-forty-grab-2026-12-11.md`,
`BLOCKS-weapon-batches-grab-2026-12-11.md`, `CHECK-gm40-grab-2026-12-11.md`,
`CHECK-the-forty-grab-2026-12-11.md`, and `HELD-grab-parts-and-part-d-2026-12-11.patch`.
