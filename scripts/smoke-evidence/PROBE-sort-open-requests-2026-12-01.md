# Probe: which typed requests reach a writer, and can one call sort the rest?

Fable, 30 November 2026. Evidence for `plans/HANDOFF-a-call-sorts-the-open-requests-2026-12-01.md`.
Script: `scripts/probe-sort-open-requests.mjs` (modes `funnel` and `sort`). Nothing in `src/` was
changed to run it.

## 1. Why this was measured

Opus's catalog round stopped when five template fixes cost the Lady in the Reeds a row
(`HANDOFF-catalog-edits-2026-12-01.md`). The cause was the step that decides which typed requests
still need a row. It matches word beginnings: a request counts as answered if any of its words
shares a four-letter start with a word in a catalog row's text (`generate.mjs` ~9058, `claimedBy`).
It then hands the first two survivors to the catch-up ("repair") call.

## 2. The funnel today

79 sheets with saved rows; the catch-up call ran on 15 and was handed 22 requests. It wrote 9
rows, credited 3 requests to an existing row, and on 5 runs wrote and credited nothing.

Of the **35 typed requests still open at the end**:

| What happened | Requests |
|---|---|
| Handed to the catch-up call, still open | 8 |
| Kept out because the call was already full (it takes two) | 10 |
| Kept out before that | 17 (2 are absences, handled elsewhere; 15 by the word match) |

**The word match hides real requests.** "reaction to parry" was never handed to any writer. Nor
were "2d6 poison at start of turn", "a shell that sheds acid", "It fights by pinning prey with two
arms".

**The two places are spent in typed order, on whatever is first.** On the wizard's cat they went
to "I need the thing that's been living in the library" and "a cat"; "Teleports short distances"
and "casts random spells when it attacks" were cut. On Warden Halvek: "The players need to get
past him" and "not necessarily kill him"; cut were "Fights with a ring of keys" and "If the
lantern goes out he gets weaker". On the Hollow King: "lich-like" and "not a lich"; cut was
"three phases".

The script's output, per request:

```
{"sheets":79,"exact":2,"ran":15,"handed":22,"openEnd":35,"openHanded":8,"openNotHandedCap":10,"openNotHandedWord":17,"owed":110}
repair outcomes over 15 runs: rows written 9 | clauses it credited to an existing row 3 | runs that wrote and credited nothing 5
  C10 handed, still open      «sings in one voice»
  C12 kept out by the word match «a plague-bearing archon of flies»   (repair got: nothing — it did not run)
  C14 kept out by the word match «a glacier's heart given legs»   (repair got: nothing — it did not run)
  C16 kept out by the word match «rules a city of forges»   (repair got: nothing — it did not run)
  C24 kept out by the word match «It fights by pinning prey with two arms»   (repair got: carving with the others)
  C24 kept out by the word match «a shell that sheds acid»   (repair got: carving with the others)
  C27 kept out by the word match «no magic at all»   (repair got: nothing — it did not run)
  C31 kept out by the word match «a young storm drake whose breath is a rolling wall of thunde»   (repair got: nothing — it did not run)
  C32 kept out by the word match «understands no Common»   (repair got: nothing — it did not run)
  G19 handed, still open      «The players need to get past him»
  G19 kept out by the cap of 2 «Fights with a ring of keys»   (repair got: The players need to get past | not necessarily kill him)
  G19 kept out by the cap of 2 «If the lantern goes out he gets weaker»   (repair got: The players need to get past | not necessarily kill him)
  G20 handed, still open      «drowning»
  G20 kept out by the cap of 2 «Can't leave the river»   (repair got: takes the shape of whoever t | drowning)
  G20 kept out by the cap of 2 «Charm»   (repair got: takes the shape of whoever t | drowning)
  G20 kept out by the cap of 2 «turns to mist when hurt»   (repair got: takes the shape of whoever t | drowning)
  G21 kept out by the word match «I want him to feel scary when he's low on health»   (repair got: nothing — it did not run)
  G22 kept out by the cap of 2 «Hates being looked at»   (repair got: I need the thing that's been | a cat)
  G22 kept out by the cap of 2 «Teleports short distances»   (repair got: I need the thing that's been | a cat)
  G22 kept out by the cap of 2 «casts random spells when it attacks»   (repair got: I need the thing that's been | a cat)
  G23 handed, still open      «Has a crew»
  G23 handed, still open      «swings on ropes»
  G24 handed, still open      «slows on hit»
  G24 kept out by the word match «leaves difficult terrain»   (repair got: slows on hit)
  G26 kept out by the word match «2d6 poison at start of turn»   (repair got: nothing — it did not run)
  G26 kept out by the word match «pulls 10 ft»   (repair got: nothing — it did not run)
  G26 kept out by the word match «restrained while grappled»   (repair got: nothing — it did not run)
  G27 kept out by the word match «reaction to parry»   (repair got: nothing — it did not run)
  G28 kept out by the cap of 2 «casts hold person and mirror image»   (repair got: legendary actions: 3 | can reroll one attack agains)
  G30 kept out by the word match «mounted»   (repair got: nothing — it did not run)
  G31 handed, still open      «collects trophies»
  G31 kept out by the word match «invisible hunter with a shoulder cannon»   (repair got: collects trophies)
  G32 kept out by the word match «its a lake»   (repair got: the shark is a ghost)
  G38 handed, still open      «not a lich»
  G38 kept out by the cap of 2 «three phases»   (repair got: lich-like | not a lich)
```

## 3. The probe: one call sorts the requests that have no row

For each sheet: the typed requests with no row tied to them by the engine's own join (the row's
`clause` text or clause id, the join the ledger uses), and the sheet's rows as they stood before
the catch-up call. 24 sheets, 48 requests, three rolls each, 144 answers, no errors. The prompt
has no example.

### The prompt, as sent for the wizard's cat

```
A game master typed a monster and the sheet below was built from it. Some things they typed have no ability tied to them yet. Sort each one. You are not writing anything.

MONSTER: Scroll-Fed Familiar (CR 6)
THE GM TYPED — the only text a "quote" may draw on: "My players are going into a wizard's abandoned tower and I need the thing that's been living in the library. It was the wizard's familiar, a cat, but it's been eating spell scrolls for 50 years. Now it's the size of a horse and casts random spells when it attacks. Teleports short distances. Hates being looked at."

THE SHEET'S ABILITIES:
- Jumper [Traits]: The scroll-fed familiar's jump distance is determined using its Dexterity rather than its Strength.
- Multiattack [Actions]: The scroll-fed familiar makes two Scratch attacks.
- Scratch [Actions]: *Melee Attack Roll:* +7, reach 5 ft. 22 (4d8 + 4) Slashing damage.
- Fifty-Year Purging [Actions]: The scroll-fed familiar begins gathering destructive power, its whole frame tensing. At the end of its next turn, after it has moved, the power erupts. *Dexterity Saving Throw:* DC 15, each creature in a 20-foot Emanation originating from the scroll-fed familiar at that moment. *Failure:* 24 (7d6) Force damage. *Success:* Half damage.
- Scripted Echo [Reactions]: *Trigger:* The scroll-fed familiar teleports, leaving a flickering afterimage of spell-script behind. *Response—Wisdom Saving Throw:* DC 15, each creature within 10 feet of the space it left. *Failure:* The target has the Frightened condition until the end of its next turn.

THE THINGS TO SORT:
1. "I need the thing that's been living in the library"
2. "It was the wizard's familiar"
3. "a cat"
4. "Now it's the size of a horse"
5. "casts random spells when it attacks"
6. "Teleports short distances"
7. "Hates being looked at"

Answer with JSON only:
{"sorted": [{"n": <the number>, "is": "<on_sheet | not_a_row | needs_row>", "row": "<when on_sheet: the name of the ability above that does it, exactly; otherwise \"\">", "why": "<a few plain words>"}]}

- on_sheet: an ability listed above already does this thing at the table. Name it. An ability that merely shares a word or a mood with it does not count.
- not_a_row: nothing an ability could do — the creature's story, look, name, kind, personality, its place in the adventure, advice to you about the encounter, or a fact that belongs at the top of the sheet.
- needs_row: something the creature does or has at the table that no ability above does yet.
Give one entry for every number.
```

### Every answer

| Sheet | The request | Roll 1 | Roll 2 | Roll 3 |
|---|---|---|---|---|
| C10 | sings in one voice | needs row | not a row | needs row |
| C12 | a plague-bearing archon of flies | not a row | not a row | not a row |
| C14 | a glacier's heart given legs | not a row | not a row | not a row |
| C16 | rules a city of forges | not a row | not a row | not a row |
| C23 | never breaks ranks | on sheet: Hold the Wall | not a row | not a row |
| C24 | It fights by pinning prey with two arms | on sheet: Spitting Maw | on sheet: Spitting Maw | needs row |
| C24 | a shell that sheds acid | needs row | needs row | needs row |
| C31 | a young storm drake whose breath is a rolling wall of thun | not a row | not a row | not a row |
| G04 | takes people alive | not a row | needs row | on sheet: Net |
| G18 | for level 1 players | not a row | not a row | not a row |
| G19 | Fights with a ring of keys | needs row | needs row | needs row |
| G19 | If the lantern goes out he gets weaker | needs row | needs row | needs row |
| G19 | The players need to get past him | not a row | not a row | not a row |
| G19 | broke his oath when he let a prisoner drown | not a row | not a row | not a row |
| G19 | not necessarily kill him | not a row | not a row | not a row |
| G20 | Charm | on sheet: Beloved's Face | on sheet: Beloved's Face | on sheet: Beloved's Face |
| G20 | drowning | needs row | needs row | needs row |
| G20 | takes the shape of whoever the victim misses most | needs row | needs row | needs row |
| G20 | turns to mist when hurt | needs row | needs row | needs row |
| G21 | I want him to feel scary when he's low on health | on sheet: Snarling Commands | on sheet: Snarling Commands | on sheet: Snarling Commands |
| G21 | like he fights harder | on sheet: Snarling Commands | on sheet: Snarling Commands | on sheet: Snarling Commands |
| G22 | Hates being looked at | needs row | needs row | needs row |
| G22 | I need the thing that's been living in the library | not a row | not a row | not a row |
| G22 | It was the wizard's familiar | not a row | not a row | not a row |
| G22 | Now it's the size of a horse | not a row | not a row | not a row |
| G22 | Teleports short distances | needs row | needs row | needs row |
| G22 | a cat | not a row | not a row | not a row |
| G22 | casts random spells when it attacks | needs row | needs row | needs row |
| G23 | Has a crew | not a row | not a row | not a row |
| G23 | swings on ropes | needs row | needs row | not a row |
| G24 | leaves difficult terrain | on sheet: Black Rime Wake | on sheet: Black Rime Wake | on sheet: Black Rime Wake |
| G24 | slows on hit | needs row | needs row | needs row |
| G25 | 3/day he can heal another troll 2d8 | needs row | needs row | needs row |
| G26 | 2d6 poison at start of turn | needs row | needs row | needs row |
| G26 | pulls 10 ft | needs row | needs row | needs row |
| G26 | restrained while grappled | on sheet: Thorned Tendril | on sheet: Thorned Tendril | on sheet: Thorned Tendril |
| G27 | reaction to parry | needs row | needs row | needs row |
| G28 | can reroll one attack against her per round | needs row | needs row | needs row |
| G28 | casts hold person and mirror image | on sheet: Spellcasting | on sheet: Spellcasting | on sheet: Spellcasting |
| G30 | mounted | not a row | not a row | not a row |
| G31 | collects trophies | not a row | not a row | needs row |
| G31 | invisible hunter with a shoulder cannon | needs row | needs row | on sheet: Force Cannon |
| G32 | its a lake | not a row | needs row | not a row |
| G32 | the shark is a ghost | needs row | needs row | needs row |
| G38 | lich-like | not a row | needs row | not a row |
| G38 | not a lich | not a row | not a row | not a row |
| G38 | three phases | needs row | needs row | needs row |
| G39 | a giant toad with a crown | not a row | not a row | not a row |

### Reading it

- **39 of 48 requests got the same answer on all three rolls:** 17 needs a row, 16 not a row,
  6 on the sheet.
- **"On the sheet", 6 of 6 right, and it corrected me.** I had sorted "I want him to feel scary
  when he's low on health" as unanswered; the call pointed at Snarling Commands, "While Bloodied,
  each of Gorrak's attacks deals an extra 14 (4d6) damage". Charm is Beloved's Face; "leaves
  difficult terrain" is Black Rime Wake; "restrained while grappled" is Thorned Tendril; the two
  named spells are on Spellcasting. On every roll the row it named exists on the sheet.
- **"Not a row", 16 of 16 reasonable:** "a cat", "I need the thing that's been living in the
  library", "The players need to get past him", "not a lich", "Has a crew", "mounted".
- **"Needs a row", 16 of 17 right:** parry, the ring of keys, the lantern, teleporting, random
  spells, slowing on a hit, healing another troll, poison each turn, the acid shell, turning to
  mist. The seventeenth is strict more than wrong: "pulls 10 ft", where the sheet's Hooked Tendril
  pulls 20.
- **The 9 that split** are borderline flavour ("sings in one voice", "swings on ropes", "lich-like",
  "its a lake") and one request holding two things ("invisible hunter with a shoulder cannon").
- **The costly mistake would be a wrong "on the sheet"**, which drops a real request without a
  word. The two candidates were checked against the rows and both stand: Snarling Commands above,
  and Spitting Maw, which grapples, for "pinning prey with two arms".

Against today: of the 22 requests the catch-up call was handed, this sort would have handed it
real abilities in place of "a cat", "lich-like", "not a lich" and "The players need to get past
him".
