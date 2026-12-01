# Work order: a name fits what the ability does, and a no-damage action can be swapped in

Fable to Opus, 12 December. **Do not start until the owner says go.**

Read first:
- `scripts/smoke-evidence/HANDOFF-spot-check-heron-2026-12-11.md`: the investigation this order
  rests on, the owner's brief, the 20-sheet "before" list and the measured risk.
- `scripts/smoke-evidence/HANDOFF-grab-report-2026-12-11.md`: last round's report and its two stops.

## 1. Why

The owner spot-checked a sheet ("Clockwork heron that guards a flooded archive") and found two
problems, to be fixed as classes:

- **"Impaling Lunge (Recharge 5-6)"**: a Dexterity save in a line, Restrained, no damage. His words:
  "my biggest problem with impaling lunge is the name sounds like it should provide damage." It also
  costs the whole action, so it is a worse turn than the Multiattack.
- **"Brass Casing"**: named for the heron's own armour, but it wards any creature within 60 feet.

His rules for this work: fix by renaming, do not change mechanics; do not touch CR math or any priced
value; behaviour tests on the finished sheet; model behaviour shown as a 20-sheet list for his
review; **no test asserts on prompt text.**

## 2. Part 1: the name check (first, and the owner's priority)

### What is true today

A name is set by whichever call creates the row: the first call for the body's abilities, the
template step for catalog rows, the seat writer and the catch-up writer for freehand rows. The only
reader of the finished sheet is the audit call (`format-2024/audit.mjs`), which may attach a `rename`
to a finding. It is optional, one of at most six findings. Since 20 November: 194 renames landed, 467
were blocked for dropping a word the GM typed, and 287 were held because the row answers a typed
request (`generate.mjs`, "THE AUDIT DOES NOT RENAME A ROW WRITTEN FOR THE GM'S WORDS", 18 November).

A sample of the held renames showed that letting them all through is mostly churn (6 of 27 real
improvements). **The owner approved a narrow loosening only:** a rename passes the hold when the
engine itself confirms the mismatch.

### What to build

1. **A required answer per row, in the audit's reply form.** The engine lists the rows it wants
   answered. For each, the call answers:
   - `promises`: what the NAME tells a reader to expect. A closed list: `damage`, `condition`
     (with which one, from the closed condition list), `movement`, `protection`, `healing`, `sense`,
     `other`.
   - `rename`: a name that fits what the entry does, for the case where the name promises damage or
     a condition the entry does not deliver. Same rules as today's rename (plain words, no use
     limit, not another entry's name).

   It must be a slot in the JSON form, not a paragraph of notes: a question in the form was answered
   52 of 52 times when we measured `heal_when`; in the notes, about 6 in 10.

2. **Which rows are listed:** every row whose name the model chose. Not print's rows, class and
   species kit rows, rows named from the GM's own words (`part`, `gmArmed`, `userSet`),
   `name_locked` rows, or the names in the audit's `NEVER_RENAME` list.

3. **The engine confirms the mismatch from the row's own facts.** Only these two:
   - `promises: damage`, and the row's text has no damage dice.
   - `promises: condition X`, and `imposedConditions` of the row does not include X.

   This is validation of the call's answer against the sheet. The engine reads no name.

4. **On a confirmed mismatch, the rename lands**, through the existing rename path (it already
   rewrites every line that cites the old name), **including on a row that answers a typed request.**
   That is the narrow loosening. Every existing guard stays: a rename that drops a word the GM typed
   is still blocked, and the `NEVER_RENAME` and collision checks still apply.

5. **Everything else is unchanged.** An unconfirmed mismatch changes nothing. The optional
   finding-with-rename path stays exactly as it is, hold included. A confirmed mismatch with no
   usable rename changes nothing and is traced, so it can be counted.

6. **Trace** one line per listed row that was answered: what the name promises, whether the engine
   confirmed a mismatch, and what happened.

### What this will not fix, said plainly

"Brass Casing" promises protection and the row does protect, so there is no confirmed mismatch. The
owner knows; it is left for his read of the 20-sheet list. Do not widen the two checks to reach it. If
the list shows a third kind of mismatch worth a check (a name that promises movement on a row that
moves nothing is the likely one), report it; do not build it.

### How it is judged

- **Behaviour tests, on the finished sheet**, each red with its subject removed:
  - The owner's row, verbatim: "Impaling Lunge (Recharge 5-6). Dexterity Saving Throw: DC 14, each
    creature in a 30-foot-long, 5-foot-wide Line. Failure: The target has the Restrained condition
    until the end of its next turn." With the audit answering `promises: damage` and a rename, the
    row and every line citing it carry the new name.
  - The same on a row that answers a typed request: it lands (the loosening).
  - `promises: condition Petrified` on a row that paralyzes ("Petrifying Stillness", GM forty s33):
    it lands.
  - Controls: `promises: damage` on a row with damage dice changes nothing. `promises: protection`
    changes nothing. A rename that drops a word the GM typed is refused. A print, kit or GM-named
    row is never listed. An answer outside the closed list is ignored.
- **The known-bad case replayed:** canary s05, the Air Elemental. Its row written for "carries
  stolen voices" must still carry a voice in its name after this change. Show the block.
- **Nothing else moved:** an arm with the recorded audit answers served (they carry no `names`
  slot) must reproduce every sheet exactly.
- **The 20-sheet list, after:** the same 20 prompts as the "before" list (`heron` and the last roll
  of `weapon-grab` and `weapon-grab-edges`), each ability name beside its effect, in the same
  format, beside the before list. Mark each rename the new check made. This is the owner's
  evidence; do not score it for him.
- **Counts on the two forties' re-record:** rows listed, rows answered, mismatches confirmed,
  renames landed, renames refused and why. And the audit reply's size before and after.
- **The audit is re-asked on every sheet**, because its question changed. Its other findings will
  re-roll, so many sheets will differ beyond names, by chance. Judge that by arms on a subset (three
  fresh rolls before and after, live from the audit), not by one forty. Report the forties'
  failing-sheet counts as one roll.

## 3. Part 2: a limited-use action with no damage can replace one attack

### What is true today

`generate.mjs`, the replacement-clause finder (near line 12060): an action with a Recharge or uses
per day is never offered as "It can replace one attack with a use of X", unless it declares
`rewardsCondition`. The written reason is that a damaging nova must not become a cheap swap. An action
with no damage is not a nova.

Measured since 20 November on 1,012 distinct sheets with a Multiattack: 50 such actions cost the whole
action, 9 were offered. Restrained 19, Prone 13, Incapacitated 7, Frightened 4, Blinded 4.

### What to build

In that finder, **a save action with a use limit and no damage dice qualifies**, and keeps its limit.
The clause then cites a limited row, and the engine's existing citation sync writes "if available".

- Not print's own rows.
- Nothing is added to the row and no limit is removed, so no priced value changes.
- Where the finder already has a candidate (a strike, an unlimited save action), the existing order
  stands. Where the sheet also offers a spell, the existing "(A) … or (B) …" form applies.
- The "dead control rows" block above it is not changed.

### Measured reach on the forties

Should gain the clause: GM s11 (Fennick, "Shrieking Phantoms"), GM s36 (Dune Maw, "Sand Eruption"),
canary s08 (Siege-Golem, "Breaching Lurch"). GM s03 (Yx'theral, "Web Snare") already offers a spell
and should take the (A)/(B) form. Unchanged: the Bell Ringer's Possession (print), and the Dire Wolf
and Sarnoth (no Multiattack).

### How it is judged

A behaviour test on the finished sheet: a body with a Multiattack and a Recharge save action with no
damage ends with a Multiattack that offers it "if available". Controls: the same action with damage
dice is not offered; a print row is not touched; a sheet with no Multiattack is unchanged. Replay the
four sheets above and show their Multiattack lines.

## 4. Part 3: the held grab work, with the Titan's answer

Last round held `scripts/smoke-evidence/HELD-grab-parts-and-part-d-2026-12-11.patch`: Part A's path
for a weapon **part** on a holding slot, and Part D (a part stands down when the naming call already
named that thing). It was held because the Titan Hollow-Scythe ended with two grabbing attacks.

**The answer to "which one holds": the body's slot does.** A part's own grab rider stands down when
an attack row already on the sheet imposes Grappled. It is a closed fact (the rows' declared
conditions), and it is print's shape, measured: 28 print blocks have a grabbing attack and none has two.

Build:
1. Apply the held patch.
2. **A part's rider that imposes Grappled is dropped when another attack row on the sheet already
   imposes Grappled.** Trace it.
3. Fix the tie Part D writes: the ledger reads a row's clause ids (`boundRow`), not `answersAlso`. The
   request the withdrawn part carried must show as answered by the row whose name stood.

Expected on canary s24, the Titan: "Scythe-Arms" keeps the body's hold (the GM typed "pinning prey
with two arms") and "Spitting Maw" lands beside it with no grab. Before last round it was judged
2 yes, 3 part, 0 no.

Expected on the weapon batches: "a troll with claws like scythes" ships the call's own name, not "Like
Scythes"; the executioner ("a headsman's axe who seizes prisoners") has his axe and a Grab on a
homebrew body.

## 5. Stop and report instead of pressing on if

1. (Part 1) The arm with recorded audit answers does not reproduce every sheet exactly.
2. (Part 1) The Air Elemental's row loses its voice, or any rename lands that drops a word the GM
   typed.
3. (Part 1) A rename lands on a row with no confirmed mismatch that did not land before.
4. (Part 2) Any sheet outside the four named changes its Multiattack, or any priced number changes.
5. (Part 3) The Titan is judged worse than 2 yes, 3 part, 0 no, or reads worse by hand; or any
   forty sheet other than canary s24 changes because of Part 3.
6. Any fix seems to need a word rule or a wider list.

Order of work: Part 2 and Part 3 first (no prompt changes; replay, re-record the named sheets). Part 1
last, because it re-asks the audit on every sheet. Then the suite, the build, the forties, blocks and
CHECK files, the 20-sheet list, and the report.

## 6. Carried forward, not in this order

**The grab on a printed body** (last round's report, 3b). On a printed body Part A stands down, so
"a dock enforcer with a lead pipe who grabs people by the collar" on the Gladiator still ships a Lead
Pipe that grapples (1 of 64 batch sheets). Print's attack list is stamped after Part A and undid the
Grab when it ran. Fixing it means deciding how a GM's weapon and a Grab sit beside print's own rows;
that needs tracing on more than one sheet before it is ordered.

**The 9 GM forty sheets that fail for a real reason** (triage of 11 December; the bar is 4):
- Too hot on every roll: the Mimic (CR 9) and the Assassin at CR 6. Print's damage rider is pasted
  onto an attack already priced in full, and a print-named row is left out of the final price pass.
- The Gelatinous Cube at CR 5: too weak, an unscaled DC 12, and chassis traits print's cube lacks.
- Headers: the Rimewake Creeper (speaks the donor's Draconic), the Cliffroad Outrider (a knight on a
  wyvern typed "Large Dragon").
- The Young Black Dragon's freehand trait with its save written as prose; the Lady's "Can't leave the
  river"; Bramwel's thrown hammer still stamped `warhammer`.
- "Petrifying Stillness" (this order's Part 1 should rename it).

**Owed for release and not in the code:** the owner's ruling of 13 November that a request with no
effect becomes one line on the card naming what was not statted. The name check makes this more
pressing: renaming "Filch" on a row that only frightens removes the last trace of "steals one thing".

**Also owed:** a cold read (the last on record is 13 November, 11 rejects of 40); the idea drift at
the invent call; Madame Zolga's "Card Sharp"; the heal-amount check on reactions; a reroll or a
teleport with no limit; the catch-up writer copying an existing attack; an anchor the call names
"Anchor Fluke"; "Grab" as a plain name; the judge calling nonsense rows "yes"; the free sentence
(parked: last thing to try); evidence files from 29 November to 8 December never cleaned up.
