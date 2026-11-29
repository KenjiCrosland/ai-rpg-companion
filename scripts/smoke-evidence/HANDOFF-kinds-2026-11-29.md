# Round two, second half — B1 and B3, built and proven

Built by Opus from Fable's work order `plans/HANDOFF-kinds-after-step-0-2026-11-29.md`.
Branch `statblock-enhancments-part-2`. Ready to push; nothing pushed.

**Stop rule 4 did not fire.** Neither re-recorded sheet lost an answer to a typed clause it had before.
s26 gained one.

## 1. B1 and B3

### B1 — a body found inside a longer name meets the route's type (s26)

**What changed, where.**
- `path.mjs`: `corpusEntryHow` is the same lookup as `corpusEntry`, saying how it found the body —
  exact, tail, head or alias. `corpusEntry` now returns its entry, so every other caller is unchanged.
  `readPath` records `named` (what the call gave) and `found` (how).
- `path.mjs`: `settleVariantBody(decision, read, { routeType, fields })`. Only a `head` body is
  questioned; it stands when the route's type is the entry's, and is cleared and re-dispatched
  otherwise. Exact, tail and alias bodies, a decision made by code, a failed one, and a missing route
  type all pass through untouched.
- `route.mjs`: `routeCreatureType` is the route call's type validation, exported. `chooseLine` now
  calls it too, so the fourteen types are listed once.
- `StatblockGenerator.vue`: `pathOn` holds its read; after the route and path calls have both
  returned, the settlement runs **before** `chooseLine`. A cleared body logs one `[path] refused:`
  line.

**The function the real sheet calls:** `readPath`, then `dispatch`, then `settleVariantBody`, in that
order. The five tests call the same three in the same order.

**Tests and red checks** — `a-body-inside-a-longer-name.spec.js`, five tests, every guard shown red
alone:

| change taken out | red |
|---|---|
| the type comparison | "Assassin Vine" typed Plant keeps the Assassin |
| the tail exemption | "Cave Troll" typed Undead loses the Troll |
| the alias exemption | "Bugbear" typed Humanoid loses the Bugbear Warrior |
| the no-route-type pass-through | "Assassin Vine" with no type loses its body |

`corpusEntry`'s own pins — Cave Troll, Stone Giant Exile — pass unchanged.

**On the replays it refused one body, s26's** —
`print_body "Assassin Vine" reached the Assassin only by a word inside the name, and the route call
types this creature Plant where the Assassin is Humanoid — no print body`. Stop rule 3 held.

### B3 — a named armour sets AC (s12)

**What changed, where.**
- `checker.mjs`: the SRD armour table was already complete. It is exported, with `armorAc`, the
  Dexterity rule the checker's own gear check used. The checker now calls `armorAc` too, so the table
  and its arithmetic are each written once.
- `generate.mjs`, `typedFactsIn`: reads armour named as the book names it, behind a wearing word.
  Never the bare "plate", "hide", "leather" or "padded". No shield.
- `generate.mjs`, the declared-field loop: sets AC from the table with the sheet's own Dexterity,
  records it as declared, and sets `ac_gear`, so a 2014 printing reads "18 (plate)". A typed AC
  number wins over named armour.
- `generate.mjs`, `buildLedger`: an armour fact is read against the AC it implies.

**The function the real sheet calls:** `typedFactsIn`, through `isHeader` and the declared-field loop
in `generateReskin`, then `armorAc`.

**Tests and red checks** — `named-armour-sets-ac.spec.js`, twelve tests. Two build a sheet with
`generateReskin` and read its AC, one of them from s12's own words, where the armour is in the head of
the concept.

| change taken out | red |
|---|---|
| the armour reader | 5 |
| the declared-AC step | 2 |
| the wearing word | 1 |

## 2. s12 and s26, before and after

### s12 Ogre

**Before**

```
Ogre

Large Giant, Chaotic Evil

AC 13
Initiative -1 (9)

HP 85 (10d10 + 30)

Speed 40 ft.

MOD
SAVE
STR
19
+4
+6
INT
5
-3
-3
MOD
SAVE
DEX
8
-1
-1
WIS
7
-2
-2
MOD
SAVE
CON
16
+3
+3
CHA
7
-2
-2

Skills Athletics +6, Perception +0

Immunities Frightened

Senses darkvision 60 ft.; Passive Perception 10

Languages Common, Giant

CR 4 (XP 1,100; PB +2)

Actions

Greatclub. Melee Attack Roll: +6, reach 5 ft. 26 (5d8 + 4) Bludgeoning damage.

Javelin. Melee or Ranged Attack Roll: +6, reach 5 ft. or range 30/120 ft. 26 (5d8 + 4) Piercing damage.

Plated Shove (Recharge 5-6). Strength Saving Throw: DC 13, one creature within 5 feet. Failure: The target is pushed up to 10 feet straight away from the ogre, and the target has the Prone condition.
```

**After**

```
Ogre

Large Giant, Chaotic Evil

AC 18
Initiative -1 (9)

HP 85 (10d10 + 30)

Speed 40 ft.

MOD
SAVE
STR
19
+4
+6
INT
5
-3
-3
MOD
SAVE
DEX
8
-1
-1
WIS
7
-2
-2
MOD
SAVE
CON
16
+3
+3
CHA
7
-2
-2

Skills Athletics +6, Perception +0

Senses darkvision 60 ft.; Passive Perception 10

Languages Common, Giant

CR 4 (XP 1,100; PB +2)

Traits

Borrowed Shell. While the ogre has not moved since the end of its last turn, the ogre gains a +2 bonus to its AC against the next attack that targets it.

Actions

Greatclub. Melee Attack Roll: +6, reach 5 ft. 26 (5d8 + 4) Bludgeoning damage.

Javelin. Melee or Ranged Attack Roll: +6, reach 5 ft. or range 30/120 ft. 26 (5d8 + 4) Piercing damage.

Trample (Recharge 5-6). The ogre moves up to its Speed without provoking Opportunity Attacks and can move through the spaces of Medium or smaller creatures. Each creature whose space it enters is targeted once by the following effect. Dexterity Saving Throw: DC 13. Failure: 27 (6d8) Bludgeoning damage, and the target has the Prone condition.
```

AC 13 → **18**. Plate allows no Dexterity, so the Ogre's −1 does not matter.

It was re-recorded from the idea call, so its signature re-rolled. **Lost:** Plated Shove, and
Immunities Frightened. **Gained:** Borrowed Shell (+2 AC while it has not moved since its last turn) and
Trample (Recharge 5-6). Neither lost thing answered a typed clause; the GM typed only the armour.

### s26 the assassin vine

**Before**

```
Fen-Barbed Creeper

Medium Humanoid, Neutral

AC 13
Initiative +4 (14)

HP 84 (13d8 + 26)

Speed 30 ft.

MOD
SAVE
STR
18
+4
+6
INT
16
+3
+3
MOD
SAVE
DEX
18
+4
+4
WIS
11
+0
+0
MOD
SAVE
CON
14
+2
+2
CHA
10
+0
+0

Skills Athletics +6, Perception +2

Resistances Poison

Senses tremorsense 30 ft.; Passive Perception 12

Languages Common, Thieves' cant

CR 4 (XP 1,100; PB +2)

Traits

Evasion. If the creeper is subjected to an effect that allows it to make a Dexterity saving throw to take only half damage, the creeper instead takes no damage if it succeeds on the save and only half damage if it fails. It can't use this trait if it has the Incapacitated condition.

Actions

Shortsword. Melee Attack Roll: +6, reach 5 ft. 17 (3d8 + 4) Piercing damage plus 17 (5d6) Poison damage, and the target has the Poisoned condition until the start of the creeper's next turn.

Barbed Hook Drag. Strength Saving Throw: DC 13, one creature within 30 feet. Failure: The target is pulled up to 20 feet straight toward the creeper by barbed tendrils and has the Grappled condition (escape DC 14).

Light Crossbow. Ranged Attack Roll: +6, range 80/320 ft. 8 (1d8 + 4) Piercing damage.

Bonus Actions

Cunning Action. The creeper takes the Dash, Disengage, or Hide action.
```

**After**

```
Bleeding Cuttings Vine

Medium Plant, Unaligned

AC 14
Initiative -1 (9)

HP 82 (11d8 + 33)

Speed 30 ft., Climb 30 ft.

MOD
SAVE
STR
18
+4
+6
INT
4
-3
-3
MOD
SAVE
DEX
8
-1
-1
WIS
15
+2
+2
MOD
SAVE
CON
16
+3
+3
CHA
4
-3
-3

Skills Athletics +6, Perception +4

Senses blindsight 30 ft. (blind beyond this radius); Passive Perception 14

Languages None

CR 4 (XP 1,100; PB +2)

Traits

Barbs That Remember Blood. While a creature Grappled or Restrained by the vine takes Poison damage from the vine's attacks, that Poison damage ignores any Resistance to Poison damage the creature has.

Actions

Multiattack. The vine makes two Thorned Tendril attacks. It can replace one attack with a use of Hooked Tendril.

Thorned Tendril. Melee Attack Roll: +6, reach 5 ft. 8 (1d8 + 4) Piercing damage plus 6 (1d12) Poison damage. If the target is a Large or smaller creature, it has the Grappled condition (escape DC 14). While Grappled, the target has the Restrained condition.

Hooked Tendril. Strength Saving Throw: DC 13, one creature within 30 feet. Failure: The target is pulled up to 20 feet straight toward the vine by hooked tendril and has the Grappled condition (escape DC 14).
```

**Lost:** every row of the Assassin's — Shortsword, Light Crossbow, Evasion, Cunning Action — and its
Humanoid type, "Thieves' cant" and the Poison resistance. **Gained:** Plant, Unaligned, Languages None,
blindsight, a Climb speed from the sketch call (no print body is left to drop it), and Thorned
Tendril, which grapples and restrains on a hit.

## 3. s12's head clause, and the calls each sheet missed at

**Yes, s12's clause changed kind.** "Ogre — wearing full plate looted from a knight" was the head of
the concept, filed descriptive. It states a fact now, so it is filed header. That changed the clause
list the idea call is shown.

| sheet | missed at | kept from the tape |
|---|---|---|
| s12 | the idea call, line 37 of 87 | 3 of 10 prompts: path, route, shape |
| s26 | the reskin call, line 10 of 91 | 3 of 13 prompts: path, route, shape |

Each was re-recorded alone with `--only`, from the call that missed. s26's recording is renamed with
the sheet, so the old file is removed and the new one added.

## 4. The scoreboard

| | round two | now |
|---|---|---|
| gm40 asks | 61 / 26 answered / 8 mismatch / 27 open | **61 / 27 / 7 / 27** |
| gm40 facts | 7, all answered | **8, all answered** — s12's armour is the eighth |
| canary asks | 39 / 26 / 4 / 9 | **39 / 26 / 4 / 9** |
| canary facts | 8, all answered | **8, all answered** |

The ask that moved is s26's "grapples on hit": mismatch against Barbed Hook Drag before, answered by
Thorned Tendril now.

`check-run`'s scoreboard counted facts as asks — it read 69 asks on gm40 — because it was written
before facts existed. It prints them apart now, in a commit of its own. These figures are off that
fixed line.

## 5. Suite, lint, replays

**Suite:** exit 0 — 294 suites, 6,143 passed, 26 skipped.

**Replays after the closing refresh:** gm40 **39 of 39 exactly**, 1 skipped; canary **38 of 38
exactly**, 2 skipped; both exit 0. The refresh found no field changed on any sheet and rewrote
nothing: the two re-records already carry the new code's sheets.

**Lint by rule.**
- gm40, 11 blocks with a FAIL of 39 (12 in round two): print-range 3, hot 2, per-attack-ceiling 2,
  alignment-fit 2, hot-offense 1, dc 1, under 1, print-rows 1, undefined-attack-ref 1,
  lack-honored 1, dual-recharge 1. The one that went is **owed-clause** on s26.
- canary, 5 of 38, unchanged: adjudicable-target 4, dangling-ref 1.

## Plain notes, nothing built

- **s26's "restrained while grappled" still reads open**, though Thorned Tendril says "While Grappled,
  the target has the Restrained condition". The row is bound to "grapples on hit", not to this clause.
  It is the round-four binding fault, not a miss.
- **s26's "pulls 10 ft" reads open beside Hooked Tendril**, which pulls 20 feet. The distance is the
  engine's by ruling 2; the open entry is the same binding fault.
- **s26's "2d6 poison at start of turn" is still open.** Thorned Tendril's poison is on the hit, not at
  the start of the turn. It was open before this round too.
- **s26 now climbs.** The sketch call gave Climb 30 ft. and nothing drops it without a print body. A vine
  that climbs reads fine; I note it because the mode came from the reader, not the GM.

## 6. The commits — five this round, after Step 0

Counted from `git log 5738f38..HEAD`:

1. `99f8335` plans: Fable's work order after Step 0 — B1 restated, B2 parked, B3 as written
2. `7895a7f` statblock: B1 — a body found inside a longer name meets the route's type
3. `15915be` statblock: B3 — a named armour sets AC, from the one SRD table
4. `8962baa` statblock: s12 and s26 re-recorded, each from the call that missed
5. `5a11023` statblock: check-run's scoreboard counts asks and facts apart
6. this commit: both blocks files, both CHECK files and this report

Six with this one. No deletion this round: the facts blocks files of 27 November stay, as section 2
of the 27 Nov handoff names them, and the recording removed for s26 was replaced by its re-record in
the same commit.
