# Work order: a weapon the GM typed wins, and an aura knows it is an aura

Fable to Opus, 10 December. **Do not start until the owner says go.**

Read first: `plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md` (the direction) and
`scripts/smoke-evidence/HANDOFF-the-catalog-first-2026-12-09.md` (last round's report). This order
is small: three narrow fixes, each measured below, and no new call or prompt question.

## 1. Why

The owner has ruled twice that **a weapon the GM typed wins** over a printed body's weapon and over
anything the engine guesses. Weapons from the weapons table already win. Two cases do not, and both
are on the GM forty today:

- **Warden Halvek: "Fights with a ring of keys" ships as a Longsword.** The judge calls it not done.
- **Captain Iress Vane: "Rapier and pistol" ships with no pistol.** The judge calls it partly done.

Measured on both forties (79 finished sheets): 13 sheets type a weapon from the weapons table, 19
weapons in all, and 1 is missing from the finished sheet (the pistol). One improvised weapon was
typed (the keys) and it is missing. So this is 2 sheets in 79, but each is the GM naming a weapon and
not getting it.

Last round also showed a third fault, in Part 3 below: the catch-up placement put a second fear aura
on a sheet that already had one.

## 2. Part 1: an improvised weapon the GM typed keeps its name (the ring of keys)

### What happens today, traced

Halvek's trace (`BLOCKS-gm40-catalog-first-2026-12-09.md`, sheet 19):

1. The naming call names the melee slot **"Key-Ring"** and answers `weapons: Key-Ring = none`
   (correct: it is not in the weapons table).
2. The sort call ties the request to it: `"Fights with a ring of keys" — already on the sheet as
   "Key-Ring"`. The row carries `clauseIds` and `sortedAnswers` for that request. The request's own
   `askShape` (from the naming call) is `attack`.
3. `print canon attack: "Key-Ring" -> "Spear" — the Gladiator's own row`. The only thing that stops
   this rename is `generate.mjs` near line 10273: `e.weapon && gmWeapons.has(e.weapon)`. A row with no
   table weapon is never protected.
4. `class weapon: "Spear" -> "Longsword" — a paladin fights with a longsword`.

### What to build

In the print-canon melee rename, before the rename happens: **an attack row that answers a typed
request whose `askShape` is `attack` keeps its name.** Use the one tie test (`rowTiesRequest`) against
`clauseRecord`. When it holds, set `e.gmArmed = true`, trace `print canon yields:` with the request,
and return as the table-weapon branch does. Do the same in the ranged rename (near line 10580), which
has its own copy of the test.

- Print's attack bonus and attack count still stand, exactly as for a table weapon the GM typed.
- The row has no table weapon, so its damage die stays the budget's. Do not invent one.
- `gmArmed` is already honoured by the class-weapon pass and by `outsidePrintsAttackList`. Confirm
  the class-weapon pass leaves the row alone; if it does not, that is the second place to fix.

This reads two declared facts (the tie and the call's `askShape`). No word is read.

### Measured reach

On both forties, the only print-named attack row tied to a typed request is Halvek's. So the fix
should change exactly one sheet. **First step: confirm by replay that the tie exists on the row at the
moment of the rename** (I read it off the finished sheet). If it does not, stop and report.

## 3. Part 2: the named-parts pass does not overwrite a weapon the call named (the pistol)

### What happens today, traced

Vane's naming call answered correctly: `renames: Melee Attack = Rapier, Hybrid Attack = Pistol,
Signature Slot = Rigging Line` and `weapons: Rapier = rapier, Pistol = pistol`.

Then the named-parts pass (`partRows`, placed near `generate.mjs` line 4806) read the GM's words
against its fixed noun list. The list has "kick" and no "pistol", so it made two parts, **Rapier and
Kick** (from "kicks barrels"), and `p.renames[a.key] = a.name` put Kick on the slot the call had named
Pistol. Trace: `named parts: Rapier (slot), Kick (slot, Prone)`.

**Do not add "pistol" to the noun list.** That is widening a word list, which the owner has ruled
out. The call already had the answer; the pass overruled it.

### What to build

When the pass places parts into slots: **a slot the naming call renamed to a weapons-table weapon
that the GM typed is not free.** The test is closed facts only: the call's own `weapons` answer for
that name resolves to a table weapon (`weaponNamed`), and that weapon is in `weaponsIn` of the GM's
words (the same read `gmWeapons` uses at line 10253). A part that would have taken that slot takes
another free slot of a fitting mode, or clones, as the pass already does for a part with no slot.

On Vane this should give Rapier, Pistol and Kick.

### Measured reach

15 sheets on the forties run the named-parts pass. On 14 the parts agree with the call's names or
improve on them (the Drowned Shade's "Bite" becomes the typed "Jaws"). Vane is the only one where a
part displaces a typed table weapon. Report every sheet whose rows change.

## 4. Part 3: a template-built aura declares its family

### What happens today, traced

On a Part 3 arm roll last round (`smoke-out/gm40-2026-12-01T04-00-26`), the catch-up placement put
"Vile Appearance" (`gaze-aura`) on the Scroll-Fed Familiar beside its "Fear Aura" (`fear-aura`): the
same save, the same Frightened condition, the same 24-hour immunity. The audit called it a duplicate.

The catalog already forbids this. `EXCLUDE_ON` in `templates.mjs` withholds `energy-aura`,
`noxious-aura`, `truth-aura`, `gaze-aura` and `fear-aura` from a sheet that has an `aura`. But
`sheetEngines` only recognises an aura by one sentence ("starts its turn in a N-foot Emanation"), and
the `fear-aura` and `gaze-aura` frames do not contain it. No template declares `aura` in `FAMILY`.
On the forties, both sheets with a Fear Aura row (Brass Tyrant, Krennik) are invisible to the
exclusion; the truth aura and the energy aura are seen only because their wording happens to match.

### What to build

Declare the five aura templates' family as `aura` in `FAMILY` (`templates.mjs` line 876). That is the
standing order: the declared family first, prose only as the fallback. Check none of the five already
declares another family; if one does, stop and report instead of choosing.

Then confirm the catch-up placement refuses a second aura through its existing "still legal" check
(`templatesFor` with the sheet as it stands). If it does not see the live sheet, fix that, not the
table.

### Reach, and a caution

This changes menus everywhere, not only at the catch-up point: a sheet with a Fear Aura will no
longer be offered a second aura at a seat. No sheet on the forties carries two aura templates today,
so no finished sheet should lose a row. Prompts on sheets with an aura row may change; list every
tape that moves.

Halvek's "Aura of Authority" beside his new "Aura of Truth" must stay: check what family Aura of
Authority has before and after, and report if Aura of Truth is now refused.

## 5. Not built, and why

- **"No template that needs a GM's noun filled in at the catch-up point."** I proposed this to the
  owner and the premise was wrong. The nonsense row ("can see being looked at within 30 feet") got
  its fill from a template call's own answer to the `{phobia}` slot, checked as the GM's own words.
  The same text would ship from a seat. It is one roll. 20 of 99 templates have such a slot and 2 of
  the 10 templates placed last round do. A lead, not a build.
- **"Three phases" answered by one Bloodied Burst.** One request. Nothing to build.

## 6. How it is judged

- **Tests first, each shown red with its subject removed.**
  - Part 1: Halvek's frame. A print body, a melee row with no table weapon, tied by the sort to a
    request whose `askShape` is `attack`. The row keeps its name through both passes. Controls: the
    same row tied to a request with another `askShape` is renamed as today; an untied row is renamed
    as today.
  - Part 2: Vane's naming answer and words. The sheet has Rapier, Pistol and Kick. Control: with the
    call naming the slot something that is not a typed table weapon, the part takes the slot as today.
  - Part 3: a sheet with a Fear Aura and a pick of `gaze-aura` for an open request: refused, and the
    request goes to the catch-up call. Control: with no aura on the sheet, it is placed.
- **Replay the known-bad sheets**: GM s19 and s23 live from the first changed call. Show the blocks.
- **Suite, build, then both forties re-recorded one sheet at a time** (only the tapes that move),
  strict replays, blocks and CHECK files, the report. Run the suite after the re-record.
- No arms are needed for Parts 1 and 2: no call's prompt changes and the sheets are named. If Part 3
  changes a prompt on more than the aura sheets, say so before re-recording.

### Stop and report instead of pressing on if

1. Part 1 keeps any row other than Halvek's on the forties.
2. Part 2 changes any sheet where the GM typed no table weapon.
3. Part 3 removes a row from any finished sheet on the forties, or refuses Halvek's Aura of Truth.
4. Any fix seems to need a word rule or a wider list.

## 7. Carried forward, not in this order

From the last order and its report, still owed or parked:

- **The idea drift** at the invent call ("a lantern that shows the truth" invented as a fear effect):
  six of thirteen failed writer rows. To be measured.
- "Can't leave the river" filed as a lack and never shown to the pick, though `bound` does it.
- The charge credited to the Lance. The amount rule that strips `{dmg}` after "restores". The
  name-match deletion (the owner has agreed it goes).
- **Madame Zolga's "Card Sharp"** still ships ("3 legendary actions, choosing from the options she
  has available", none listed). Catching its wording is a word rule; it needs a declared answer.
- The heal-amount check does not run on reactions.
- A reroll, or a teleport as part of movement, with no limit on how often.
- The bugbear chief's Greataxe still grapples because Abduct needs a grappled target. Whether the
  hold should move off the weapon is the owner's ruling to make.
- The owner's lead pipe has been proven on his exact row but not seen on a regenerated sheet.
- The judge call says "yes" to rows that are nonsense or duplicates. By hand, 3 of 8 partial
  placements last round were poor; by the judge, 1 of 7. Hand-read what a judged stop rule counts.
- **Parked: the free sentence** on the save and strike forms. The owner's word: the last thing to
  try, after templates. Build notes are in history: commit `56999ae7`,
  `HANDOFF-the-form-carries-one-sentence-2026-12-09.md`.
- Evidence files from rounds between 29 November and 8 December were never cleaned up.
