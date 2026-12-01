# Work order: the grab is its own attack, never a weapon's

Fable to Opus, 11 December. **Do not start until the owner says go.**

Read first: `scripts/smoke-evidence/HANDOFF-typed-weapon-report-2026-12-10.md` (last round's report)
and `scripts/smoke-evidence/BLOCKS-weapon-grab-edges-probe-2026-12-10.md` (Fable's probe of it).

## 1. Why

The owner reported twice that a weapon grapples: a Lead Pipe, then a Scythe. "A lead pipe doesn't
grapple." "I don't think a scythe can grapple."

Last round's fix runs at the end of the sheet and trades a weapon's hold for Prone, with two
exceptions: the GM asked for a grab, or another ability needs a grappled target. Measured live after
it landed, on 40 sheets (`BLOCKS-weapon-grab-rolls-2026-12-10.md` and the edges probe):

- **The trade to Prone fired 0 times.**
- **A weapon still grappled on 4 of the 16 probe sheets**, each time through one of the two
  exceptions: the reaper's Scythe (both rolls) and the dock enforcer's Lead Pipe (both rolls).

The exceptions were Fable's design and they are the rule in practice. The real fault is upstream:
**the hold is put on the weapon's attack in the first place.** The owner's direction: when a
creature wields a weapon and also grabs, the grab is its own attack, and the weapon only does damage.
His first suggestion on the lead pipe said the same: "rename the attack to something that can
grapple".

**Print agrees, measured** (`src/data/srd52-monsters.json`): 68 of 329 monsters have an attack named
for a table weapon. Exactly one of them also has a grappling attack, the Bugbear Warrior, and it is a
separate row beside its Light Hammer:

> Grab. Melee Attack Roll: +4, reach 10 ft. 9 (2d6 + 2) Bludgeoning damage. If the target is a
> Medium or smaller creature, it has the Grappled condition (escape DC 12).

Print has 28 grappling attack rows and none is a weapon. Print's Grab deals the same average damage
as the Light Hammer beside it (9 and 9).

## 2. The three places a hold lands on a weapon, traced

1. **The body's own grabbing attack is named for a weapon.** Seven of the 93 donors have an attack
   slot that declares `imposes` Grappled: `brute-5/8/15/17-grappler` (their only melee slot, "Melee
   Attack", with a Swallow that needs the grapple) and `lurker-5/8/17-trap` ("Grasping Limb" or
   "Attach", beside a plain "Melee Attack"). The naming call named that slot "Lead Pipe" (weapons
   answer "club") and "Pitchfork" (answer "pitchfork"). On the lead pipe sheet the idea call then
   tried to write a separate "Collar Grab" and was refused: `seat authoring refused: … the authored
   row re-imposes Grappled, which this sheet's own attack row already applies`. The right answer was
   blocked by the wrong one.
2. **A rider that grabs is welded onto the weapon.** The reaper ("a scythe whose shadow seizes the
   living"), both rolls: `signature rider: snatch -> Scythe`. `riderLandingOn` (`generate.mjs` line
   1011) takes the first melee attack row as the host, whatever it is.
3. **The class-weapon pass re-arms print's own Grab.** The bugbear barbarian chief (GM forty s09,
   and 60 saved runs): `print canon attack: "Greataxe" -> "Grab"`, then `class weapon: "Grab" ->
   "Greataxe"`. Print's Grab ends up as a Greataxe that grapples.

## 3. One reader for "is this row a weapon?"

Last round added `isHoldingWeapon` for the end pass: the naming call's weapons answer first ("a
weapon" or "none"), then the row's own weapon label. It reads `e.weaponAnswer`, which is only set
where the answer is resolved (line 9711), after the seats have run.

Parts A and B below need the same question earlier. **Make it one reader**, built once inside
`generateReskin` from the naming call's `p.weapons` (through `weaponAnswerKind`) and the row's
label, and use it in Parts A and B and at the capture for the end pass. Do not write a second copy
of the rule.

## 4. Part A: the body's grabbing attack is never named for a weapon

Where: the named-parts placement, where last round's `armedSlot` and `slotOpenFor` live (line 4839).
That is the one moment the engine knows both the chassis slot and the name bound for it.

For each attack slot whose chassis row declares `imposes` including Grappled:

- Find the name bound for it: the part that would take it, else the naming call's rename.
- If that name is a weapon (section 3's reader; for a part, its `weapon` field is set):
  - **The slot keeps its hold and is named "Grab"**, print's name. Its damage type is Bludgeoning
    and its weapons answer is "none".
  - **The weapon lands as its own attack with no hold.** A part already has this path: a part with
    no slot is cloned from a priced attack row (`landAuthored`, line 5242). A weapon the call named
    with no part needs an entry added for it; do not mark it `part`, because the GM did not
    necessarily type it.
  - Trace one line saying which weapon left which slot.
- If the name is not a weapon (a Bite, a Tendril, a name the call answered "none" for), nothing
  changes.
- If a row is already named Grab, leave the slot alone and trace it.

Two existing rules must not undo this:

- "One weapon, one rule set" (`chassisAttack`, line 5421) evicts a plain chassis attack in the same
  mode as a weapon part. **A row that declares a hold is not a spare**; exempt it by that declared
  field.
- "Part supersedes" (line 5413) removes a chassis row with the same name as a part. With the slot
  named Grab it should not fire; confirm.

What this changes for a weapon **part** on a grappler body: today the part takes the holding slot
and the hold silently disappears (parts are rebuilt without the chassis rider). On the feature run's
executioner ("a headsman's axe who seizes prisoners") the freehand catch-up writer then re-invented
the grab on 2 of 3 rolls ("Warder's Grip", "Prisoner's Hook"). On the third nothing grabbed and the
judge said so ("no way to grapple, restrain, or capture prisoners"). After this part he should have Headsman's Axe and the body's own Grab every time: a catalog
row instead of a free write.

**Measured reach on the forties:** five sheets stand on a donor with a holding slot (GM s26, s36;
canary s02, s06, s24). On all five the call named the slot for a body part and answered "none". So
**no forty sheet should change.**

## 5. Part B: a rider that grabs does not ride a weapon

Where: `riderLandingOn` (line 1011), the one function both the seat's weld and the catch-up
placement use.

When the rider's template declares Grappled in `IMPOSES_BY_TEMPLATE` (today: `snatch`, `adhesive`,
`hook-drag`; read the table, do not list them), **the host must not be a weapon row** (section 3's
reader, passed in). Prefer a melee attack that is not a weapon. If every candidate is a weapon, there
is no host: the existing "no attack row for it to ride" refusal applies, and the seat looks elsewhere
as it already does for a refused rider.

Only Grappled, not Restrained: a bolt or a net that restrains on a save is print's own shape.

**Measured reach on the forties:** no weapon row carries a rider hold (the only grappling weapon is
the bugbear chief, Part C). No forty sheet should change.

## 6. Part C: the class-weapon pass does not re-arm a row that grabs

Where: the class-weapon loop's guards (line 11774).

A row that imposes Grappled (its declared `imposes`, or `imposedConditions` of its text, which the
file already uses) is skipped, with a trace line. The class's weapon then goes to another row or to
none, by the pass's existing rules.

**Reach:** GM s09, the bugbear barbarian chief, will change, and should. He should end with print's
Grab (Abduct needs it) and whatever weapon the pass gives him. The GM typed no weapon, so "Grab and
Light Hammer", print's own Bugbear Warrior, is acceptable. Show his block in the report.

His Light Hammer currently reads "range 30/120 ft.", which is the chassis Javelin's range and fails
the checker (`print-range`); print's Light Hammer is 20/60. If it still reads 30/120 after this part,
find why print's range did not ride with print's name on a hybrid row and fix that here.

## 7. Part D: a part stands down when the call already named that thing

"A troll with claws like scythes" shipped an attack named **"Like Scythes"** on 2 of 2 probe rolls.
The naming call had named the slot "Scytheclaw" and answered "none". The named-parts pass read
"scythes" off its noun list, built a name from the words before it, and overwrote the call.

Do not add "like" to a stop list. The call already answered; the pass overruled it.

Rule, at the same placement as Part A: **when a weapon part's noun appears inside the name the call
gave a slot of that mode, and the call answered "none" for that name, the part is withdrawn.** It
takes no slot and is not cloned; the call's name stands and the row carries no weapon label. Keep the
request the part carried tied to that row, so the ledger still shows it answered.

This is a check of the pass's guess against the call's own name and answer. It reads no meaning.

**Known limit:** if the call's name does not reuse the noun ("claws like knives" named "Claw"),
this does not help. Report any such case; do not widen.

**Reach on the forties:** canary s24, the Titan Hollow-Scythe, will change. The call named its slot
"Scythe-Arms" (none) and the part "Scythe" replaced it. After this it should read "Scythe-Arms" and
keep the body's hold, which fits the GM's own words ("pinning prey with two arms"). Read that block by
hand and show it. No other forty sheet should change.

## 8. Part E: a timed-out request is reported as a timeout

`src/util/ai-client.mjs`, around line 321. A timed-out request rejects with the browser's
`AbortError`, a `DOMException` whose `message` is read-only. The handler assigns to it, so the
handler itself throws `TypeError: Cannot set property message of … which has only a getter` from
inside the `catch`. Reproduced in Node. Consequences:

- The provider bookkeeping below the assignment never runs.
- The statblock engine's one network retry (`generate.mjs` line 3620) tests `e.timedOut === true`.
  It has never seen it, so a timeout on any call ends the generation with nothing saved. The line
  landed on 24 July.

Fix: build a new `Error` with the timeout message, `timedOut = true` and the original as `cause`,
and let the rest of the handler use that. Test in `src/util/ai-client.spec.js`: a fetch that rejects
with a real `DOMException('…', 'AbortError')` ends in an error whose `timedOut` is true and whose
message says it timed out. Show the test red on today's code.

This is shared code used by every tool. Keep the change to those few lines.

## 9. Part F: the checker reads print's own forms

The owner asked how close release is. His bar is 4 or fewer failing sheets on the GM forty and 1 or
fewer on the canary; today they are 12 and 3. Fable read all 24 failures by hand
(`CHECK-gm40-typed-weapon-2026-12-10.md`, `CHECK-the-forty-typed-weapon-2026-12-10.md`). **All 3
canary failures and 3 of the 12 GM sheets are the checker being wrong.** A gate that fails good
sheets cannot tell us when we are done, so these go first. Each fix is to the reading, measured
against print; none loosens a rule.

1. **`adjudicable-target` on "the triggering creature"** (`checker.mjs` line 1611). All three canary
   failures: Briar Blood, Sulfurous Reek, The Red Wall, each "*Response—… Saving Throw:* DC n, the
   triggering creature." That is print's own form: the Chain Devil's Unnerving Gaze, 1 of print's 185
   save targets. A save in a Reaction aimed at the triggering creature has a target.
2. **`dangling-ref` on a row name with a comma** (line 1126). Old Marta's Multiattack says "a use of
   Duck, You Fool" and the row is named "Duck, You Fool"; the checker stopped at the comma and looked
   for "Duck". Match the reference against the sheet's own row names, longest first.
3. **"can use X even if …" read as a row named "X even"** (`format-2024/lint.mjs` lines 932 and
   1408, and the checker's copy). Bramwel's trait says "it can use Cinder Grenade even if it is
   recharging"; the row "Cinder Grenade (Recharge 5-6)" exists. One misreading produced three
   findings. Same remedy: match against the sheet's row names.
4. **An "or N (dice) if …" alternative is summed** (the damage read behind `per-attack-ceiling`,
   line 1030). The Mimic's Bite reads "22 (4d8 + 4) Piercing damage—or 39 (8d8 + 3) Piercing damage
   if the target is Grappled by the mimic—plus 13 (3d8) Acid damage" and the checker counted 74 a
   hit. Print writes this form on two rows (the Mimic's Bite, the Swarm of Venomous Snakes' Bites).
   Take the larger alternative, not the sum. The Mimic will still read hot; it is hot (see below).
5. **Tobias's Hand Crossbow carries the weapon stamp `crossbow`.** Its text is right (30/120, the
   hand crossbow's); the checker compares the range with the stamp and fails it. Fix the stamp where
   it is set, not the checker.

Tests: each on the recorded row, red before. The checker's print-corpus test must stay at zero
findings of each changed kind on the 329.

**Expected after this part:** canary 3 failing sheets to 0. GM 12 to 10 (Old Marta, Tobias). Bramwel
keeps one failure the triage did not settle (`print-range`: "Alchemical Hammer", a thrown returning
hammer on a ranged-only row); report what the stamp and the call's answer are for it. If the counts
come out otherwise, say which finding and why.

## 10. The end pass stays, as the net

Leave `aWeaponDoesNotGrapple` as it is. After Parts A to C, a weapon should not reach it holding
anything. Its `weapon keeps its hold:` trace line becomes the detector: **any such line on the
feature runs is a fourth place this order did not find. Report it; do not add a fourth exception.**

## 11. How it is judged

- **Tests first, each shown red with its subject removed.**
  - A: the lead-pipe frame on `brute-5-grappler` (the call names the slot "Lead Pipe", answers
    "club"): the sheet has Grab, which holds, and Lead Pipe, which does not, and the Multiattack
    names both. The same with a weapon part (the executioner). Controls: a slot the call named
    "Bite"/"none" is untouched; a `lurker-trap` slot named for a weapon becomes Grab; the holding
    row is not evicted by "one weapon, one rule set".
  - B: `snatch` with a weapon as the only melee row has no host. Control: with a non-weapon melee row
    beside it, it lands there.
  - C: a print row that grabs is skipped by the class-weapon pass. Control: a print row that does
    not grab is re-armed as today.
  - D: the troll's naming answer and words ship "Scytheclaw". Controls: Tobias's Net (no call name
    contains "net") still lands; a slot the call answered a weapon for is not affected.
  - E: as in section 8.
  - F: as in section 9.
- **Replay the known-bad sheets:** GM s09 and canary s24, live from the first changed call. Blocks in
  the report.
- **The feature runs, three rolls each:** `weapon-grab` and `weapon-grab-edges` (16 prompts). Report,
  per roll, every attack row and whether it grapples, as last round's table did. Pass condition:
  **no row the call says is a weapon grapples, and no `weapon keeps its hold:` line appears.** Also
  report, for every sheet where the GM asked for a grab, which row answers it and how the judge
  calls it.
- Suite, build, then the forties: strict replay to see which tapes move, re-record those one at a
  time, strict replays exact, blocks and CHECK files, the report. Run the suite after the re-record.
- If a naming-call or seat prompt changes on a sheet this order does not name, say so before
  re-recording.

### Stop and report instead of pressing on if

1. Part A or B changes any forty sheet.
2. Part C changes a forty sheet other than GM s09, or leaves the chief with no attack but Grab.
3. Part D changes a forty sheet other than canary s24, or the Titan reads worse by hand.
4. On the feature runs, the Grab row and the weapon together price the round above the card (the
   existing final price line says so), or a sheet ships two rows named Grab.
5. A weapon still grapples on the feature runs after Parts A to C.
6. A Part F change makes any print block fail, or clears a failure the hand read called real.
7. Any fix seems to need a word rule or a wider list.

## 12. For the owner: one consequence to know

"A scarecrow with a pitchfork that pins its victims" will ship a Pitchfork that only does damage and
a Grab that pins. Last round kept the pin on the Pitchfork because the GM asked for it. The engine
cannot tell "the pitchfork pins" from "he grabs with his free hand" without asking the model a new
question, so this order treats every weapon the same way. If the owner wants a weapon to keep a hold
the GM typed for that weapon, that is a new field on the naming call and a later order.

## 13. Carried forward, not in this order

**From the failure triage of 11 December (the next order, to be measured first).** After Part F and
Part C, these GM forty sheets still fail for a real reason:

- **Mimic (CR 9) and Sharptooth Whisper (the Assassin at CR 6): too much damage, on every roll.** The
  same numbers appear in all 65 saved runs of each. Print's damage rider is pasted onto an attack the
  budget already priced in full (Shortsword 22 plus print's 17 Poison, twice a round, against a
  budget of 42), and a print-named row is left out of the final price pass at any CR. Likely one fix.
- **Gelatinous Cube (CR 5): too weak, on every roll** (reads CR 2.5; print's AC 6 kept with nothing
  to make up for it), an unscaled DC 12 beside its DC 16, and chassis traits print's cube lacks
  (Spider Climb).
- **Headers:** Rimewake Creeper (an INT 3 ice elemental that speaks the donor's Draconic), Cliffroad
  Outrider (a knight on a wyvern typed "Large Dragon", INT 5). Not flagged but the same class:
  "dwarf artificer" typed a Construct.
- **Singles:** Young Black Dragon's freehand trait with its save written as prose; "Petrifying
  Stillness" that paralyzes; the Lady's "Can't leave the river" (below).

That is 9 real failing sheets against a bar of 4. Also owed for release and not found in the code:
the owner's ruling of 13 November that a request with no effect becomes **one line on the card**
naming what was not statted. And the release read itself must be cold; no cold read is on record
since 13 November (11 rejects of 40).

- **The idea drift** at the invent call ("a lantern that shows the truth" invented as a fear effect):
  six of thirteen failed writer rows. To be measured.
- "Can't leave the river" filed as a lack and never shown to the pick, though `bound` does it.
- The charge credited to the Lance. The amount rule that strips `{dmg}` after "restores". The
  name-match deletion (the owner has agreed it goes).
- **Madame Zolga's "Card Sharp"** still ships with no options listed. It needs a declared answer.
- The heal-amount check does not run on reactions.
- A reroll, or a teleport as part of movement, with no limit on how often.
- The catch-up writer can copy an existing attack (Vane's "Barrel Kick" beside Kick, 1 of 2 rolls).
- A name the parts pass builds from a simile when the call did not reuse the noun (Part D's limit).
- "Grab" is print's name and is plain. Letting the naming call name the grabbing slot for what does
  the grabbing ("Grasping Vines") is a prompt change for a later round.
- The judge call says "yes" to rows that are nonsense or duplicates. Hand-read what a judged stop
  rule counts.
- **Parked: the free sentence** on the save and strike forms. The owner's word: the last thing to
  try, after templates. Build notes are in history: commit `56999ae7`,
  `HANDOFF-the-form-carries-one-sentence-2026-12-09.md`.
- Evidence files from rounds between 29 November and 8 December were never cleaned up.
