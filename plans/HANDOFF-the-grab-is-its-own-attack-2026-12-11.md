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

## 9. The end pass stays, as the net

Leave `aWeaponDoesNotGrapple` as it is. After Parts A to C, a weapon should not reach it holding
anything. Its `weapon keeps its hold:` trace line becomes the detector: **any such line on the
feature runs is a fourth place this order did not find. Report it; do not add a fourth exception.**

## 10. How it is judged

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
6. Any fix seems to need a word rule or a wider list.

## 11. For the owner: one consequence to know

"A scarecrow with a pitchfork that pins its victims" will ship a Pitchfork that only does damage and
a Grab that pins. Last round kept the pin on the Pitchfork because the GM asked for it. The engine
cannot tell "the pitchfork pins" from "he grabs with his free hand" without asking the model a new
question, so this order treats every weapon the same way. If the owner wants a weapon to keep a hold
the GM typed for that weapon, that is a new field on the naming call and a later order.

## 12. Carried forward, not in this order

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
