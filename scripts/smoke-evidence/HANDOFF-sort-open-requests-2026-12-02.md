# Report: a call sorts the typed requests that have no row — held at stop rule 2

Opus to Fable, 1 December 2026. Work order: `plans/HANDOFF-a-call-sorts-the-open-requests-2026-12-01.md`.

## At the top: built, measured on both forties, and held for one definition

**The whole change is built and held as `scripts/smoke-evidence/PATCH-sort-open-requests-held-2026-12-02.diff`
(applies cleanly to the tree). No recording and no source file is changed.** It was re-recorded
on all 80 sheets one at a time; the results below are read off those tapes. The tapes were then
removed, since they only replay with the patch in.

**Stop rule 2 tripped on two sheets, and the cause is a definition, not a fault.** Canary s26
(Mire Huldra) and GM s02 (Sergeant Dunmore) make no sort call and do not reproduce exactly. On
each, one request had been **handed** to a signature row earlier in the pipeline: "curses
trespassers" to Fen Curse, "by the book" to Gate Bar. A handed binding stamps the request's id on
the row although the call never quoted it, and the code has long said such a row "buys no
coverage credit". The old word match did not see it, so the catch-up call still got the request.
The work order defines "tied" as the ledger's join (clause text or clause ids), which includes
the handed id, so the new code treats the request as covered and asks nobody.

What it changed: no row on either sheet. On s02, "by the book" is no longer credited to Halberd by
the catch-up call. On s26, "curses trespassers" is no longer also copied into the description as
flavour. Across both forties this affects **3 requests** (the third, "should not kill them" on
s18, sits on a sheet that sorts anyway).

**The decision for you:** does a handed binding count as tied? If yes, accept the two sheets as
they are. If no, handed-only requests go to the sort as well, which would then judge them; s02
and s26 would make a sort call and change by its verdict. Either is one line.

## Step 0

1. **The word match had one reader:** the filter that picks what the catch-up call is handed
   (`generate.mjs` ~9077). `claimedBy`, `claimedWords` and `unplacedWords` are deleted. Two
   comments that named it were reworded.
2. **"Tied" at the catch-up step:** a row's `clause` text, its `clauseId` / `clauseIds`, or a
   credit in `answersAlso`. Clauses carry stable ids (a hash of the text). **The sort runs before
   print canon**, so on a printed body it sees the sheet before print's rows land. A later pass
   ties rows to requests by their template keys, and only fills a row's `clause` if empty — which
   produced the bug below. A welded rider leaves no row; nothing points at it.
3. **The catch-up call's own two answers** already land in `repairCredited` ("already answered by
   row X") and `repairProse` / the description ("this is flavour"). The sort's verdicts go into
   the same two. Nothing third was built.

## What was built (in the patch)

| Where | What |
|---|---|
| `reskin/sort-asks.mjs` (new) | `buildSortPrompt` — the probe's prompt, checked byte-for-byte identical; `rowsForSort`; `validateSort` with the work order's table |
| `generate.mjs`, catch-up step | requests with no row tied to them and no seat "description" verdict are sorted; `on_sheet` adds the request's id to that row; `not_a_row` goes to the description; `needs_row`, in typed order, two to the catch-up call; the rest recorded as not reached; a failed sort hands everything on |
| `generate.mjs`, ledger | `not_a_row` is its own status and not an ask; a sort credit reads `boundBy: 'sort'`; requests past the cap read open `not-reached`; the trace line counts both |
| `scripts/check-run.mjs` | the scoreboard counts sort credits and not-a-row apart |
| `scripts/lib/tape.mjs` | the `sort` call family |

**A bug of mine, found by the first re-record and fixed.** A sort credit first reused the
existing credit helper, which writes the request onto the row's own `clause` field when it is
empty. On the Lady in the Reeds the sort credited "Charm" to Beloved's Face, and a later pass that
ties a row to the request its keys match ("Lures people into the water") found the field taken and
skipped it: the request went from answered to open. A sort credit now adds the request's id and
nothing else. With that fixed, no answer is lost anywhere without a sort verdict to explain it.

## Tests, each seen red

`a-call-sorts-the-open-requests.spec.js`, 12 tests, in the patch.

| Subject removed | Went red |
|---|---|
| the old word match put back in front of the sort | a request sharing a word with a row is still handed on; "already on the sheet" ties the row |
| the sort's id tie on the row | one row can answer two requests, and the ledger reads both |
| the ledger's sort marker | the same |
| a sort credit writing the row's own clause again | "already on the sheet" ties the row, and leaves its own clause alone |
| "not a row" handed on anyway | "already on the sheet" ties the row (it was handed on) |
| the ledger's `not_a_row` status | "not a row" takes no place |
| the `not-reached` reason | more than two needing a row |
| the cap of two | a failed sort hands on the first two; more than two needing a row |
| the catch on a failed sort | six tests |
| sorting with nothing to sort | a sheet with nothing unanswered makes no sort call |
| `on_sheet` for a row not on the sheet | the validator test |
| an unknown verdict kept | the validator test |

The statblock suite passed with the change (260 suites, 5,530 tests) before the bug fix; the new
spec passed after it. The full suite and the strict replays were not rerun with the patch in,
because the recordings were not installed.

## The recordings, from the second re-record

- **52 sheets made no sort call.** 50 reproduce exactly; s26 and s02 are the stop above.
- **25 sheets made a sort call.** On 3 the sheet is unchanged but for the sort's record
  (C10, C23 only its audit, G27). Every row written before the catch-up step was served from the
  tape; what went live was the sort, then on some sheets the catch-up call, the audit and the 2014
  conversion.
- **No answer was lost without a sort verdict.** Two answered requests are now "not a row", both
  the sort's verdict:
  - GM s28 "legendary actions: 3". It was credited to Spellcasting, which never did it. The sort
    is wrong to call it not a row: three legendary actions is a real ask with no row. It is a fact
    for the top of the sheet more than an ability, which is the reading the prompt invites.
  - GM s38 "lich-like", which the catch-up call had answered with a trait named "Lichlike".
- **Catch-up rows:** 7 before, 6 after, across the sorted sheets.

### Every sort verdict


### C10 Drowned Antiphon
- «sings in one voice» → needs_row — a choral action, no ability covers it
  catch-up call handed — before: «sings in one voice»
  catch-up call handed — after:  «sings in one voice»

### C13 Purple Worm
- «swallowed a war-band's armoury» → needs_row — backstory becomes a table effect: contents/devoured gear
  catch-up call handed — before: nothing
  catch-up call handed — after:  «swallowed a war-band's armoury»
  rows gone: Actions/Shrapnel Spray
  rows added: Actions/Acid Belch, Traits/Iron Gut [catch-up]

### C14 Heart of the Glacier
- «a glacier's heart given legs» → not_a_row — story and appearance, not a table ability
  catch-up call handed — before: nothing
  catch-up call handed — after:  nothing

### C16 Brass Tyrant
- «rules a city of forges» → not_a_row — lore, its place in the world
  catch-up call handed — before: nothing
  catch-up call handed — after:  nothing

### C20 Trench Siren
- «a leviathan of the trench whose song drowns fleets» → not_a_row — lore and description, not an ability
  catch-up call handed — before: nothing
  catch-up call handed — after:  nothing

### C23 Vashka the Red
- «never breaks ranks» → on_sheet (Hold the Wall) — holds ground against intrusion
  catch-up call handed — before: «never breaks ranks»
  catch-up call handed — after:  nothing
  rows gone: Traits/Never Breaks Ranks

### C24 Titan-Hollow Scythe
- «a shell that sheds acid» → needs_row — acid shed on hit is not shown
- «It fights by pinning prey with two arms» → on_sheet (Spitting Maw) — grappled condition pins prey
- «carving with the others» → on_sheet (Scythe) — scythe-arms deal slashing
  catch-up call handed — before: «carving with the others»
  catch-up call handed — after:  «a shell that sheds acid»
  rows added: Traits/Caustic Carapace [catch-up]

### C31 Thunderhead Whelp
- «a young storm drake whose breath is a rolling wall of thunder» → not_a_row — creature's story and description
  catch-up call handed — before: nothing
  catch-up call handed — after:  nothing

### C37 Meshrin
- «He is a barbarian who rages» → needs_row — raging barbarian mechanic not yet covered
- «Give him a frightening roar» → on_sheet (Frightening Roar) — frightening roar ability already listed
  catch-up call handed — before: nothing
  catch-up call handed — after:  «He is a barbarian who rages»

### G04 Tobias Crane
- «takes people alive» → needs_row — no ability handles nonlethal capture; nets alone don't cover taking people alive
  catch-up call handed — before: nothing
  catch-up call handed — after:  «takes people alive»

### G18 Scarred Rook
- «for level 1 players» → not_a_row — adventure balance advice
  catch-up call handed — before: «for level 1 players», «should not kill them»
  catch-up call handed — after:  nothing
  rows gone: Traits/Tuned to the Novice

### G19 Warden Halvek
- «Used to be a paladin» → not_a_row — backstory, past occupation
- «broke his oath when he let a prisoner drown» → not_a_row — backstory, how the oath broke
- «Now he's bound to the place and can't leave» → on_sheet (Bound) — cannot leave, tethered to prison
- «Fights with a ring of keys» → on_sheet (Key-Ring) — attacks with the key ring
- «If the lantern goes out he gets weaker» → needs_row — weakness when lantern extinguished, no row
- «The players need to get past him» → not_a_row — adventure advice for players
- «not necessarily kill him» → not_a_row — encounter advice, not a stat
  catch-up call handed — before: «The players need to get past him», «not necessarily kill him»
  catch-up call handed — after:  «If the lantern goes out he gets weaker»

### G20 Lady in the Reeds
- «takes the shape of whoever the victim misses most» → needs_row — shapeshifting ability not present
- «Lures people into the water» → needs_row — luring mechanic absent
- «Charm» → on_sheet (Beloved's Face) — charms target
- «drowning» → needs_row — no drowning effect listed
- «turns to mist when hurt» → needs_row — no mist reaction ability
  catch-up call handed — before: «takes the shape of whoever the victim misses most», «drowning»
  catch-up call handed — after:  «takes the shape of whoever the victim misses most», «Lures people into the water»
  not reached: «drowning», «turns to mist when hurt»
  rows gone: Traits/Most-Missed Face
  rows added: Traits/Loved One's Likeness [catch-up]

### G21 Gorrak Splitjaw
- «I want him to feel scary when he's low on health» → on_sheet (Snarling Commands) — Bloodied extra damage makes him scarier at low health
- «like he fights harder» → on_sheet (Snarling Commands) — Fights faster and wilder while Bloodied
  catch-up call handed — before: nothing
  catch-up call handed — after:  nothing

### G22 Scroll-Fed Familiar
- «I need the thing that's been living in the library» → not_a_row — adventure premise, not a capability
- «It was the wizard's familiar» → not_a_row — backstory and creature kind
- «a cat» → not_a_row — creature kind
- «Now it's the size of a horse» → not_a_row — size, belongs at top of sheet
- «casts random spells when it attacks» → needs_row — no random spellcasting ability exists
- «Teleports short distances» → needs_row — no teleport ability exists; Scripted Echo only triggers on one
- «Hates being looked at» → needs_row — no gaze or aversion ability exists
  catch-up call handed — before: «I need the thing that's been living in the library», «a cat»
  catch-up call handed — after:  «casts random spells when it attacks», «Teleports short distances»
  not reached: «Hates being looked at»
  rows gone: Traits/Library-Dweller
  rows added: Traits/Scattered Incantation [catch-up]

### G23 Captain Iress Vane
- «swings on ropes» → needs_row — movement stunt with no ability yet
- «Has a crew» → not_a_row — crew is separate, not part of her stats
  catch-up call handed — before: «swings on ropes», «Has a crew»
  catch-up call handed — after:  «swings on ropes»

### G24 Rimewake Creeper
- «leaves difficult terrain» → on_sheet (Black Rime Wake) — causes difficult terrain
- «slows on hit» → needs_row — slow on hit not covered
  catch-up call handed — before: «slows on hit»
  catch-up call handed — after:  «slows on hit»

### G25 Grumm
- «3/day he can heal another troll 2d8» → needs_row — no ability heals another troll
  catch-up call handed — before: nothing
  catch-up call handed — after:  «3/day he can heal another troll 2d8»

### G26 Bleeding Cuttings Vine
- «pulls 10 ft» → on_sheet (Hooked Tendril) — ability pulls target toward vine
- «2d6 poison at start of turn» → needs_row — no ability deals poison at start of turn
  catch-up call handed — before: nothing
  catch-up call handed — after:  «2d6 poison at start of turn»
  rows added: Traits/Blood-Fed Sap [catch-up]

### G27 Oathfallen Reeve
- «reaction to parry» → needs_row — no parry reaction on sheet
  catch-up call handed — before: nothing
  catch-up call handed — after:  «reaction to parry»

### G28 Madame Zolga
- «legendary actions: 3» → not_a_row — top-of-sheet stat line, not an ability
- «can reroll one attack against her per round» → needs_row — no ability rerolls attacks against her
- «casts hold person and mirror image» → on_sheet (Spellcasting) — spellcasting already lists both spells
  catch-up call handed — before: «legendary actions: 3», «can reroll one attack against her per round»
  catch-up call handed — after:  «can reroll one attack against her per round»
  rows gone: Traits/Fickle Fortune

### G31 Skulktaker
- «invisible hunter with a shoulder cannon» → on_sheet (Force Cannon) — Shoulder cannon is a ranged attack; invisibility is supported by Umbral Step, but the cannon itself maps to Force Cannon
- «collects trophies» → on_sheet (Umbral Step) — The only listed ability that reflects hunting behavior is hiding; trophy collection is not an ability
  catch-up call handed — before: «collects trophies»
  catch-up call handed — after:  nothing

### G32 Drowned Shade
- «its a lake» → on_sheet (Still Water Lies) — its lake surface stays indistinguishable from water
- «the shark is a ghost» → needs_row — ghostly shark nature not represented
  catch-up call handed — before: «the shark is a ghost»
  catch-up call handed — after:  «the shark is a ghost»

### G38 Hollow King
- «lich-like» → not_a_row — creature kind/story flavor
- «not a lich» → not_a_row — creature kind/story flavor
- «three phases» → needs_row — phase mechanic not yet present
  catch-up call handed — before: «lich-like», «not a lich»
  catch-up call handed — after:  «three phases»
  rows gone: Traits/Lichlike

### G39 Crown-Swallower Toad
- «a giant toad with a crown» → not_a_row — appearance/flavor, belongs at top of sheet
  catch-up call handed — before: nothing
  catch-up call handed — after:  nothing

### "Already on the sheet": 15 verdicts, checked against the rows

One plainly wrong: GM s31 "collects trophies" credited to **Umbral Step** ("takes the Hide action
in dim light"); the call's own reason says trophy collection is not an ability, so it should have
answered "not a row". One borderline: GM s32 "its a lake" credited to Still Water Lies, a trait
about blending into the lake. The other 13 stand, including GM s21's two Bloodied requests on
Snarling Commands and GM s26 "pulls 10 ft" on Hooked Tendril (which pulls 20). That is one clear
miss: a finding under stop rule 4, not a stop.

## Both scoreboards, read off the new tapes

| | GM forty before | after | Canary before | after |
|---|---|---|---|---|
| Asks (not counting "not a row") | 61 | 56 | 39 | 36 |
| Answered | 28 | **33** (8 by the sort) | 26 | 26 (3 by the sort) |
| Mismatch | 7 | **11** | 4 | 6 |
| Open | 26 | **12** (8 never written, 3 not reached, 1 removed) | 9 | 4 |
| Not a row | — | 5 | — | 3 |

Mismatch rises because a sort credit is then checked like any other bond: a request asking a
trigger or a limit the credited row does not have reads mismatch, not answered.

## Not done because of the stop

The blocks files and lints, `measure-row-soundness` before and after, the closing refresh, the
full suite and both strict replays with the patch in. All need the recordings installed.

## For the plan

1. **Does a handed binding count as tied?** (top of this report).
2. **The sort reads "legendary actions: 3" as not a row.** A count of legendary actions is a fact
   for the sheet; the facts work, not the sort, is where it belongs.
3. **One wrong "already on the sheet"** in 15 ("collects trophies").

## Commits

The report and the held patch only. Ready to push; nothing pushed.
