# Measure: two changes judged over several fresh rolls, not one

Fable, 5 December 2026. Evidence for the decision on
`scripts/smoke-evidence/HANDOFF-pick-before-the-invention-held-2026-12-05.md` and for what comes
next. Reader: `scripts/read-arm-rolls.mjs`. Each roll is one sheet generated alone and live from
the invent call on (`--only N --live-from idea` for the baseline). A sheet's typed requests are
read off its stored ledger. Whether a row is good is not judged here; only the counts are.

## 1. Why this was needed

A recorded forty is one roll. When a change makes a sheet's later calls go live, that sheet's
counts move with no change to the code at all. Six sheets, three rolls each, today's code:

| Sheet | Answered, 3 rolls | Open, 3 rolls |
|---|---|---|
| GM s19 Warden Halvek | 4, 4, 3 | 1, 0, 1 |
| GM s20 Lady in the Reeds | 3, 3, 3 | 2, 3, 2 |
| GM s22 scroll-fed familiar | 3, 2, 2 | 1, 2, 2 |
| GM s27 Oathfallen Reeve | 2, 2, 2 | 0, 1, 0 |
| canary s03 Owlbear | 1, 1, 1 | 0, 0, 0 |
| canary s37 Meshrin | 3, 4, 4 | 0, 0, 0 |

A request moves in or out of "answered" on most of these sheets from one roll to the next. The
stop rule "the open count rises" was written against a single re-record, and so was the premise of
the work order (half the exact picks had no seat: 4 of 8, on the one recorded roll).

## 2. The pick before the invention: not better

The held patch against today's code, the same six sheets, three rolls each (18 and 18).

| Mean per set of six sheets | Today | With the patch |
|---|---|---|
| Requests answered | 15.7 | **13.3** |
| Mismatch | 1.7 | 2.0 |
| Open | 5.0 | **6.3** |
| Judged not a row | 0.7 | 1.3 |
| Audit complaints (serious) | 15.0 (5.7) | 15.7 (7.3) |
| Picks that landed, of 18 rolls | 10 | 13 |

- **Today's order already seats most picks.** On a fresh roll the invent call ties its seats
  differently, and the familiar's teleport (`blink`) landed in 2 of 3 baseline rolls. The premise
  came from one roll in which it had not.
- **The new order lands the pick every time** (blink 3 of 3, lure 3 of 3) **and answers no more.**
  The seat the pick takes was answering something else, and what is left is not recovered: the
  free seat's row is written freehand and is often a mismatch or is removed.
- The difference in answered requests (47 against 40 over 18 rolls) is about two standard
  deviations of the baseline's own spread. It is not proof of harm. It is no evidence of benefit.

**Decision: the patch does not land.** It stays on file with its report.

### An existing fault this exposed

On the Lady in the Reeds the GM typed "Can't leave the river". A late pass removes rows against
such a clause, and one of its tests is whether **the row's name shares a word** with what follows
the "can't" (`nameHit` in the lacks sweep of `generate.mjs`). It removed the picked lure when the
template step named it "River's Lure", and the mist reaction when it was named "River-Mist
Retreat". Named "Beloved's Face", the same row survives. It struck 2 of the 4 patched rolls of
that sheet and none of the baseline's 3, by the chance of a name. That accounts for 2 to 3 of the
7 answered requests the patch is behind by. It is a word match deciding meaning, it predates this
round, and it is not fixed here.

## 3. The request number on the trait's reply: no effect end to end

The probe of 4 December added one field to the invent call's reply format and the trait idea was
then tied to a typed request 32 times in 32. That measured the call. This measures the sheet: the
same change as a harness arm (`--arm trait-request`, `scripts/lib/arms.mjs`; no engine code
touched), on the 16 sheets with two or more requests, three rolls each (48 baseline, 47 with the
field; one roll failed).

| Mean per set of sixteen sheets | Today | With the field |
|---|---|---|
| Requests answered | 29.0 | 27.9 |
| Mismatch | 7.0 | 7.1 |
| Open | 11.3 | 12.3 |
| Audit complaints (serious) | 47.7 (15.3) | 38.5 (16.0) |

Answered rose on 5 sheets, fell on 6, and was level on 5. **Tying the trait idea to a request does
not make the row that comes out an answer.** The row is still written freehand, and it takes the
place of whatever the sheet had. It also blocks the pick: a seat tied to another request cannot be
taken, and picked rows fell from 0.17 to 0.02 a roll. The drop in total audit complaints is not
explained and the serious ones did not move.

## 4. What both experiments say

**Who wrote the rows that answer a typed request,** per roll:

| | Rolls | Answered | by a catalog row | by print or the body | freehand or catch-up | Mismatch (of which freehand or catch-up) |
|---|---|---|---|---|---|---|
| Six sheets, today | 18 | 2.61 | 1.22 | 0.56 | 0.83 | 0.28 (0.28) |
| Six sheets, pick first | 18 | 2.22 | 0.94 | 0.50 | 0.78 | 0.33 (0.33) |
| Sixteen sheets, today | 48 | 1.81 | 0.35 | 0.31 | 1.15 | 0.44 (0.42) |
| Sixteen sheets, trait field | 47 | 1.74 | 0.23 | 0.34 | 1.17 | 0.45 (0.38) |

1. **Re-arranging which slot answers which request does not raise the number answered.** A sheet
   has two seats and up to two catch-up rows; the sort and the catch-up call absorb whatever the
   seats leave. Two rounds of that kind of change have now measured as nothing.
2. **A freehand row is a mismatch eight times as often as a catalog one.** Over all 131 rolls, a
   catalog, print or body row tied to a request was called a mismatch by the audit 4 times in 121
   (3%). A freehand or catch-up row was, 49 times in 188 (26%).
3. **On sheets with two or more requests, 64% of answered requests are answered freehand** (1.15 of
   1.81) and 19% by the catalog. The catalog is not short of a way in; it is short of templates
   for what was asked. The pick, as landed on 4 December, is that way in and it works.

So the next lever is not the order of calls. It is either more of what GMs ask for in the catalog,
or a sounder freehand writer, and each should be measured this way before it is ordered.

## Raw: section 2, per roll

`✓` answered, `≠` mismatch, `○` open, `·` not a row; in brackets, who wrote the row.

```

== gm40/19 Warden Halvek
   requests: Now he's bound to the  | Fights with a ring of  | a lantern that shows t | If the lantern goes ou | The players need to ge
   base  r1 answered 4 mismatch 0 open 1 not-a-row 0 | audit 4 (2 high) | rows 8 | picks bound | ✓[pick:bound] ✓[print] ✓[catch-up] ○ ✓[freehand]
   base  r2 answered 4 mismatch 0 open 0 not-a-row 1 | audit 5 (3 high) | rows 8 | picks bound | ✓[pick:bound] ✓[print] ✓[freehand] ✓[catch-up] ·
   base  r3 answered 3 mismatch 0 open 1 not-a-row 1 | audit 3 (1 high) | rows 8 | picks bound | ✓[pick:bound] ✓[freehand] ✓[catch-up] ○ ·
   patch r1 answered 3 mismatch 0 open 1 not-a-row 1 | audit 4 (2 high) | rows 8 | picks - | ✓[catalog:bound] ✓[freehand] ✓[catch-up] ○ ·
   patch r2 answered 3 mismatch 0 open 1 not-a-row 1 | audit 3 (2 high) | rows 8 | picks bound | ✓[pick:bound] ✓[print] ○ ✓[catch-up] ·
   patch r3 answered 4 mismatch 0 open 1 not-a-row 0 | audit 3 (3 high) | rows 8 | picks bound | ✓[pick:bound] ✓[print] ○ ✓[catch-up] ✓[freehand]

== gm40/20 Lady in the Reeds
   requests: takes the shape of who | Lures people into the  | Can't leave the river | Charm | drowning | turns to mist when hur
   base  r1 answered 3 mismatch 1 open 2 not-a-row 0 | audit 4 (0 high) | rows 7 | picks - | ✓[catch-up] ✓[catalog:lure] ○ ✓[catalog:lure] ○ ≠[freehand]
   base  r2 answered 3 mismatch 0 open 3 not-a-row 0 | audit 4 (1 high) | rows 7 | picks - | ✓[catch-up] ✓[catalog:lure] ○ ✓[catalog:lure] ○ ○
   base  r3 answered 3 mismatch 1 open 2 not-a-row 0 | audit 5 (2 high) | rows 7 | picks lure | ✓[catch-up] ✓[pick:lure] ○ ✓[pick:lure] ○ ≠[freehand]
   patch r1 answered 0 mismatch 1 open 4 not-a-row 1 | audit 3 (1 high) | rows 5 | picks lure | · ○ ○ ○ ○ ≠[freehand]
   patch r2 answered 3 mismatch 1 open 2 not-a-row 0 | audit 3 (0 high) | rows 7 | picks lure | ✓[catch-up] ✓[pick:lure] ○ ✓[pick:lure] ○ ≠[freehand]
   patch r3 answered 2 mismatch 1 open 3 not-a-row 0 | audit 2 (1 high) | rows 6 | picks lure | ○ ✓[pick:lure] ○ ✓[pick:lure] ○ ≠[freehand]

== gm40/22 Scroll-Fed Familiar
   requests: but it's been eating s | casts random spells wh | Teleports short distan | Hates being looked at
   base  r1 answered 3 mismatch 0 open 1 not-a-row 0 | audit 2 (1 high) | rows 6 | picks blink | ✓[catch-up] ○ ✓[pick:blink] ✓[catalog:gaze-aura]
   base  r2 answered 2 mismatch 0 open 2 not-a-row 0 | audit 3 (2 high) | rows 5 | picks - | ✓[freehand] ✓[freehand] ○ ○
   base  r3 answered 2 mismatch 0 open 2 not-a-row 0 | audit 1 (0 high) | rows 5 | picks blink | ✓[catalog:absorption] ○ ✓[pick:blink] ○
   patch r1 answered 2 mismatch 0 open 1 not-a-row 1 | audit 4 (0 high) | rows 5 | picks blink | · ○ ✓[pick:blink] ✓[freehand]
   patch r2 answered 2 mismatch 0 open 2 not-a-row 0 | audit 4 (2 high) | rows 6 | picks blink | ✓[freehand] ○ ✓[pick:blink] ○
   patch r3 answered 2 mismatch 0 open 2 not-a-row 0 | audit 4 (3 high) | rows 6 | picks blink | ✓[freehand] ○ ✓[pick:blink] ○

== gm40/27 Oathfallen Reeve
   requests: lance attack does extr | reaction to parry | frightens with a look
   base  r1 answered 2 mismatch 1 open 0 not-a-row 0 | audit 3 (2 high) | rows 7 | picks - | ✓[body] ≠[freehand] ✓[catalog:gaze-single]
   base  r2 answered 2 mismatch 0 open 1 not-a-row 0 | audit 2 (0 high) | rows 7 | picks gaze-aura | ✓[body] ○ ✓[pick:gaze-aura]
   base  r3 answered 2 mismatch 1 open 0 not-a-row 0 | audit 2 (1 high) | rows 7 | picks - | ✓[body] ≠[freehand] ✓[catalog:gaze-aura]
   patch r1 answered 2 mismatch 0 open 1 not-a-row 0 | audit 5 (3 high) | rows 7 | picks - | ✓[body] ○ ✓[freehand]
   patch r2 answered 2 mismatch 1 open 0 not-a-row 0 | audit 3 (1 high) | rows 7 | picks gaze-aura | ✓[body] ≠[freehand] ✓[pick:gaze-aura]
   patch r3 answered 2 mismatch 0 open 1 not-a-row 0 | audit 1 (0 high) | rows 7 | picks - | ✓[body] ○ ✓[freehand]

== base/03 Owlbear
   requests: has learned to climb
   base  r1 answered 1 mismatch 0 open 0 not-a-row 0 | audit 0 (0 high) | rows 3 | picks spider-climb | ✓[pick:spider-climb]
   base  r2 answered 1 mismatch 0 open 0 not-a-row 0 | audit 2 (1 high) | rows 4 | picks spider-climb | ✓[pick:spider-climb]
   base  r3 answered 1 mismatch 0 open 0 not-a-row 0 | audit 1 (1 high) | rows 4 | picks spider-climb | ✓[pick:spider-climb]
   patch r1 answered 1 mismatch 0 open 0 not-a-row 0 | audit 1 (1 high) | rows 4 | picks spider-climb | ✓[pick:spider-climb]
   patch r2 answered 1 mismatch 0 open 0 not-a-row 0 | audit 1 (0 high) | rows 4 | picks spider-climb | ✓[pick:spider-climb]
   patch r3 answered 1 mismatch 0 open 0 not-a-row 0 | audit 0 (0 high) | rows 3 | picks spider-climb | ✓[pick:spider-climb]

== base/37 Meshrin
   requests: Wields a greataxe two- | a javelin for the thro | He is a barbarian who  | Give him a frightening
   base  r1 answered 3 mismatch 1 open 0 not-a-row 0 | audit 2 (0 high) | rows 10 | picks - | ✓[body] ✓[freehand] ≠[catch-up] ✓[catalog:terror-pulse]
   base  r2 answered 4 mismatch 0 open 0 not-a-row 0 | audit 1 (0 high) | rows 9 | picks - | ✓[body] ✓[freehand] ✓[body] ✓[catalog:terror-pulse]
   base  r3 answered 4 mismatch 0 open 0 not-a-row 0 | audit 1 (0 high) | rows 9 | picks - | ✓[body] ✓[freehand] ✓[body] ✓[catalog:terror-pulse]
   patch r1 answered 3 mismatch 1 open 0 not-a-row 0 | audit 2 (0 high) | rows 10 | picks - | ✓[body] ✓[freehand] ≠[catch-up] ✓[catalog:terror-pulse]
   patch r2 answered 3 mismatch 1 open 0 not-a-row 0 | audit 2 (1 high) | rows 10 | picks terror-pulse | ✓[body] ✓[freehand] ≠[catch-up] ✓[pick:terror-pulse]
   patch r3 answered 4 mismatch 0 open 0 not-a-row 0 | audit 2 (2 high) | rows 9 | picks - | ✓[body] ✓[freehand] ✓[body] ✓[catalog:terror-pulse]

TOTALS over the rolls that finished (mean per roll of the six sheets):
   base  rolls 18 | answered 15.7 | mismatch 1.7 | open 5.0 | not-a-row 0.7 | audit complaints 15.0 (5.7 high)
   patch rolls 18 | answered 13.3 | mismatch 2.0 | open 6.3 | not-a-row 1.3 | audit complaints 15.7 (7.3 high)
```

## Raw: section 3, per roll

```

== gm40/19 Warden Halvek
   requests: Now he's bound to the  | Fights with a ring of  | a lantern that shows t | If the lantern goes ou | The players need to ge
   base  r1 answered 4 mismatch 0 open 1 not-a-row 0 | audit 4 (2 high) | rows 8 | picks bound | ✓[pick:bound] ✓[print] ✓[catch-up] ○ ✓[freehand]
   base  r2 answered 4 mismatch 0 open 0 not-a-row 1 | audit 5 (3 high) | rows 8 | picks bound | ✓[pick:bound] ✓[print] ✓[freehand] ✓[catch-up] ·
   base  r3 answered 3 mismatch 0 open 1 not-a-row 1 | audit 3 (1 high) | rows 8 | picks bound | ✓[pick:bound] ✓[freehand] ✓[catch-up] ○ ·
   trait r1 FAILED
   trait r2 answered 3 mismatch 0 open 1 not-a-row 1 | audit 2 (2 high) | rows 8 | picks - | ✓[catalog:bound] ✓[print] ✓[catch-up] ○ ·
   trait r3 answered 1 mismatch 0 open 3 not-a-row 1 | audit 2 (1 high) | rows 7 | picks - | ✓[catalog:bound] ○ ○ ○ ·

== gm40/20 Lady in the Reeds
   requests: takes the shape of who | Lures people into the  | Can't leave the river | Charm | drowning | turns to mist when hur
   base  r1 answered 3 mismatch 1 open 2 not-a-row 0 | audit 4 (0 high) | rows 7 | picks - | ✓[catch-up] ✓[catalog:lure] ○ ✓[catalog:lure] ○ ≠[freehand]
   base  r2 answered 3 mismatch 0 open 3 not-a-row 0 | audit 4 (1 high) | rows 7 | picks - | ✓[catch-up] ✓[catalog:lure] ○ ✓[catalog:lure] ○ ○
   base  r3 answered 3 mismatch 1 open 2 not-a-row 0 | audit 5 (2 high) | rows 7 | picks lure | ✓[catch-up] ✓[pick:lure] ○ ✓[pick:lure] ○ ≠[freehand]
   trait r1 answered 2 mismatch 1 open 2 not-a-row 1 | audit 5 (1 high) | rows 6 | picks - | ○ ✓[catalog:lure] ○ ✓[catalog:lure] · ≠[freehand]
   trait r2 answered 3 mismatch 0 open 3 not-a-row 0 | audit 4 (3 high) | rows 6 | picks - | ✓[catch-up] ✓[catalog:lure] ○ ✓[catalog:lure] ○ ○
   trait r3 answered 1 mismatch 1 open 4 not-a-row 0 | audit 2 (0 high) | rows 5 | picks - | ✓[freehand] ○ ○ ○ ○ ≠[freehand]

== gm40/22 Scroll-Fed Familiar
   requests: but it's been eating s | casts random spells wh | Teleports short distan | Hates being looked at
   base  r1 answered 3 mismatch 0 open 1 not-a-row 0 | audit 2 (1 high) | rows 6 | picks blink | ✓[catch-up] ○ ✓[pick:blink] ✓[catalog:gaze-aura]
   base  r2 answered 2 mismatch 0 open 2 not-a-row 0 | audit 3 (2 high) | rows 5 | picks - | ✓[freehand] ✓[freehand] ○ ○
   base  r3 answered 2 mismatch 0 open 2 not-a-row 0 | audit 1 (0 high) | rows 5 | picks blink | ✓[catalog:absorption] ○ ✓[pick:blink] ○
   trait r1 answered 2 mismatch 0 open 2 not-a-row 0 | audit 3 (2 high) | rows 5 | picks - | ✓[freehand] ○ ✓[catch-up] ○
   trait r2 answered 1 mismatch 1 open 2 not-a-row 0 | audit 3 (2 high) | rows 5 | picks - | ○ ≠[catalog:ground-burst] ○ ✓[freehand]
   trait r3 answered 3 mismatch 1 open 0 not-a-row 0 | audit 3 (2 high) | rows 6 | picks - | ✓[catalog:thrown-burst-seed] ≠[catalog:thrown-burst-seed] ✓[freehand] ✓[freehand]

== gm40/27 Oathfallen Reeve
   requests: lance attack does extr | reaction to parry | frightens with a look
   base  r1 answered 2 mismatch 1 open 0 not-a-row 0 | audit 3 (2 high) | rows 7 | picks - | ✓[body] ≠[freehand] ✓[catalog:gaze-single]
   base  r2 answered 2 mismatch 0 open 1 not-a-row 0 | audit 2 (0 high) | rows 7 | picks gaze-aura | ✓[body] ○ ✓[pick:gaze-aura]
   base  r3 answered 2 mismatch 1 open 0 not-a-row 0 | audit 2 (1 high) | rows 7 | picks - | ✓[body] ≠[freehand] ✓[catalog:gaze-aura]
   trait r1 answered 2 mismatch 1 open 0 not-a-row 0 | audit 2 (2 high) | rows 7 | picks - | ✓[body] ≠[freehand] ✓[catalog:gaze-single]
   trait r2 answered 2 mismatch 0 open 1 not-a-row 0 | audit 1 (1 high) | rows 7 | picks - | ✓[body] ○ ✓[freehand]
   trait r3 answered 3 mismatch 0 open 0 not-a-row 0 | audit 3 (2 high) | rows 7 | picks - | ✓[body] ✓[freehand] ✓[freehand]

== gm40/21 Gorrak Splitjaw
   requests: Has a pet hyena that f | Uses a flail and a lon | Gets a free bite when  | I want him to feel sca
   base  r1 answered 2 mismatch 1 open 1 not-a-row 0 | audit 3 (2 high) | rows 8 | picks - | ✓[freehand] ✓[freehand] ≠[freehand] ○
   base  r2 answered 1 mismatch 1 open 1 not-a-row 1 | audit 4 (1 high) | rows 8 | picks - | ○ ✓[freehand] ≠[freehand] ·
   base  r3 answered 1 mismatch 3 open 0 not-a-row 0 | audit 5 (0 high) | rows 9 | picks - | ≠[freehand] ✓[freehand] ≠[freehand] ≠[freehand]
   trait r1 answered 2 mismatch 1 open 1 not-a-row 0 | audit 2 (2 high) | rows 9 | picks - | ○ ✓[freehand] ≠[freehand] ✓[freehand]
   trait r2 answered 2 mismatch 1 open 1 not-a-row 0 | audit 2 (1 high) | rows 9 | picks bloodied-fury | ○ ✓[freehand] ≠[freehand] ✓[pick:bloodied-fury]
   trait r3 answered 2 mismatch 2 open 0 not-a-row 0 | audit 5 (3 high) | rows 10 | picks - | ≠[catch-up] ✓[freehand] ≠[freehand] ✓[freehand]

== gm40/23 Captain Iress Vane
   requests: Rapier and pistol | swings on ropes | kicks barrels | Has a crew
   base  r1 answered 3 mismatch 0 open 0 not-a-row 1 | audit 5 (2 high) | rows 5 | picks - | ✓[freehand] ✓[freehand] ✓[freehand] ·
   base  r2 answered 3 mismatch 0 open 0 not-a-row 1 | audit 4 (2 high) | rows 6 | picks - | ✓[freehand] ✓[catch-up] ✓[freehand] ·
   base  r3 answered 3 mismatch 0 open 0 not-a-row 1 | audit 4 (2 high) | rows 7 | picks - | ✓[freehand] ✓[catch-up] ✓[freehand] ·
   trait r1 answered 3 mismatch 0 open 0 not-a-row 1 | audit 4 (1 high) | rows 5 | picks - | ✓[freehand] ✓[freehand] ✓[freehand] ·
   trait r2 answered 4 mismatch 0 open 0 not-a-row 0 | audit 5 (2 high) | rows 6 | picks - | ✓[freehand] ✓[freehand] ✓[freehand] ✓[freehand]
   trait r3 answered 4 mismatch 0 open 0 not-a-row 0 | audit 2 (1 high) | rows 6 | picks - | ✓[freehand] ✓[freehand] ✓[freehand] ✓[freehand]

== gm40/24 Rimewake Creeper
   requests: cone of cold breath re | leaves difficult terra | slows on hit
   base  r1 answered 0 mismatch 2 open 1 not-a-row 0 | audit 2 (1 high) | rows 4 | picks - | ○ ≠[freehand] ≠[freehand]
   base  r2 answered 2 mismatch 0 open 1 not-a-row 0 | audit 2 (1 high) | rows 5 | picks - | ✓[body] ✓[freehand] ○
   base  r3 answered 2 mismatch 0 open 1 not-a-row 0 | audit 2 (1 high) | rows 5 | picks - | ✓[body] ✓[freehand] ○
   trait r1 answered 0 mismatch 1 open 1 not-a-row 1 | audit 3 (1 high) | rows 4 | picks - | · ≠[freehand] ○
   trait r2 answered 2 mismatch 0 open 1 not-a-row 0 | audit 2 (0 high) | rows 4 | picks - | ✓[body] ✓[catch-up] ○
   trait r3 answered 2 mismatch 1 open 0 not-a-row 0 | audit 4 (2 high) | rows 5 | picks - | ✓[body] ✓[freehand] ≠[freehand]

== gm40/26 Bleeding Cuttings Vine
   requests: grapples on hit | pulls 10 ft | restrained while grapp | 2d6 poison at start of
   base  r1 answered 2 mismatch 1 open 1 not-a-row 0 | audit 3 (2 high) | rows 4 | picks - | ✓[body] ✓[freehand] ○ ≠[freehand]
   base  r2 answered 1 mismatch 1 open 2 not-a-row 0 | audit 0 (0 high) | rows 3 | picks - | ✓[body] ○ ○ ≠[freehand]
   base  r3 answered 1 mismatch 1 open 2 not-a-row 0 | audit 3 (1 high) | rows 3 | picks - | ✓[body] ○ ○ ≠[freehand]
   trait r1 answered 1 mismatch 1 open 2 not-a-row 0 | audit 0 (0 high) | rows 3 | picks - | ✓[body] ○ ○ ≠[freehand]
   trait r2 answered 1 mismatch 0 open 3 not-a-row 0 | audit 1 (0 high) | rows 2 | picks - | ✓[body] ○ ○ ○
   trait r3 answered 1 mismatch 0 open 3 not-a-row 0 | audit 1 (0 high) | rows 2 | picks - | ✓[body] ○ ○ ○

== gm40/28 Madame Zolga
   requests: legendary actions: 3 | can reroll one attack  | casts hold person and 
   base  r1 answered 1 mismatch 1 open 0 not-a-row 1 | audit 4 (1 high) | rows 7 | picks - | · ≠[freehand] ✓[print]
   base  r2 answered 2 mismatch 1 open 0 not-a-row 0 | audit 2 (0 high) | rows 7 | picks - | ✓[freehand] ≠[freehand] ✓[print]
   base  r3 answered 2 mismatch 0 open 1 not-a-row 0 | audit 5 (1 high) | rows 6 | picks - | ✓[catalog:lure] ○ ✓[print]
   trait r1 answered 1 mismatch 1 open 0 not-a-row 1 | audit 3 (2 high) | rows 6 | picks - | · ≠[freehand] ✓[print]
   trait r2 answered 2 mismatch 1 open 0 not-a-row 0 | audit 3 (2 high) | rows 7 | picks - | ✓[catalog:gaze-single] ≠[catch-up] ✓[print]
   trait r3 answered 2 mismatch 0 open 1 not-a-row 0 | audit 2 (0 high) | rows 7 | picks - | ✓[freehand] ○ ✓[print]

== gm40/31 Skulktaker
   requests: invisible hunter with  | collects trophies
   base  r1 answered 1 mismatch 0 open 0 not-a-row 1 | audit 2 (0 high) | rows 6 | picks - | ✓[freehand] ·
   base  r2 answered 1 mismatch 0 open 0 not-a-row 1 | audit 1 (0 high) | rows 4 | picks - | ✓[body] ·
   base  r3 answered 1 mismatch 0 open 0 not-a-row 1 | audit 1 (0 high) | rows 6 | picks - | ✓[freehand] ·
   trait r1 answered 1 mismatch 1 open 0 not-a-row 0 | audit 2 (0 high) | rows 6 | picks - | ✓[freehand] ≠[catch-up]
   trait r2 answered 1 mismatch 1 open 0 not-a-row 0 | audit 2 (1 high) | rows 6 | picks - | ✓[freehand] ≠[freehand]
   trait r3 answered 1 mismatch 0 open 0 not-a-row 1 | audit 1 (0 high) | rows 5 | picks - | ✓[body] ·

== gm40/32 Drowned Shade
   requests: jaws | its a lake | the shark is a ghost
   base  r1 answered 2 mismatch 0 open 1 not-a-row 0 | audit 3 (1 high) | rows 5 | picks - | ✓[freehand] ○ ✓[catch-up]
   base  r2 answered 1 mismatch 0 open 1 not-a-row 1 | audit 1 (0 high) | rows 3 | picks - | ✓[freehand] · ○
   base  r3 answered 3 mismatch 0 open 0 not-a-row 0 | audit 4 (0 high) | rows 5 | picks - | ✓[freehand] ✓[freehand] ✓[freehand]
   trait r1 answered 2 mismatch 0 open 1 not-a-row 0 | audit 2 (0 high) | rows 4 | picks - | ✓[freehand] ✓[freehand] ○
   trait r2 answered 2 mismatch 0 open 0 not-a-row 1 | audit 2 (1 high) | rows 4 | picks - | ✓[freehand] · ✓[freehand]
   trait r3 answered 2 mismatch 0 open 0 not-a-row 1 | audit 3 (0 high) | rows 4 | picks - | ✓[freehand] ✓[freehand] ·

== gm40/38 Hollow King
   requests: lich-like | not a lich | three phases
   base  r1 answered 0 mismatch 1 open 0 not-a-row 2 | audit 2 (1 high) | rows 13 | picks - | · · ≠[catch-up]
   base  r2 answered 0 mismatch 1 open 0 not-a-row 2 | audit 1 (0 high) | rows 12 | picks - | · · ≠[body]
   base  r3 answered 0 mismatch 1 open 0 not-a-row 2 | audit 4 (3 high) | rows 13 | picks - | · · ≠[catch-up]
   trait r1 answered 2 mismatch 0 open 0 not-a-row 1 | audit 4 (1 high) | rows 13 | picks - | ✓[freehand] · ✓[catch-up]
   trait r2 answered 0 mismatch 0 open 1 not-a-row 2 | audit 2 (0 high) | rows 11 | picks - | · · ○
   trait r3 answered 1 mismatch 1 open 0 not-a-row 1 | audit 4 (2 high) | rows 14 | picks - | · ✓[freehand] ≠[catch-up]

== base/12 Plague Archon
   requests: a plague-bearing archo | commands lesser swarms
   base  r1 answered 1 mismatch 0 open 1 not-a-row 0 | audit 2 (1 high) | rows 6 | picks - | ○ ✓[body]
   base  r2 answered 1 mismatch 0 open 0 not-a-row 1 | audit 3 (0 high) | rows 6 | picks - | · ✓[freehand]
   base  r3 answered 1 mismatch 0 open 0 not-a-row 1 | audit 4 (0 high) | rows 6 | picks - | · ✓[catch-up]
   trait r1 answered 1 mismatch 0 open 0 not-a-row 1 | audit 1 (0 high) | rows 5 | picks - | · ✓[body]
   trait r2 answered 0 mismatch 0 open 1 not-a-row 1 | audit 2 (1 high) | rows 6 | picks - | · ○
   trait r3 answered 1 mismatch 0 open 0 not-a-row 1 | audit 0 (0 high) | rows 5 | picks - | · ✓[body]

== base/14 Heart of the Glacier
   requests: a glacier's heart give | trailing a wake of kil
   base  r1 answered 1 mismatch 0 open 0 not-a-row 1 | audit 4 (2 high) | rows 6 | picks - | · ✓[freehand]
   base  r2 answered 1 mismatch 0 open 1 not-a-row 0 | audit 4 (1 high) | rows 6 | picks - | ✓[freehand] ○
   base  r3 answered 1 mismatch 0 open 0 not-a-row 1 | audit 2 (1 high) | rows 7 | picks - | · ✓[freehand]
   trait r1 answered 1 mismatch 0 open 0 not-a-row 1 | audit 3 (2 high) | rows 7 | picks - | · ✓[freehand]
   trait r2 answered 1 mismatch 0 open 1 not-a-row 0 | audit 0 (0 high) | rows 6 | picks - | ✓[catalog:terrain-walk] ○
   trait r3 answered 1 mismatch 0 open 0 not-a-row 1 | audit 1 (0 high) | rows 7 | picks - | · ✓[freehand]

== base/23 Vashka the Red
   requests: fights from a shield w | never breaks ranks
   base  r1 answered 2 mismatch 0 open 0 not-a-row 0 | audit 3 (1 high) | rows 7 | picks - | ✓[catch-up] ✓[freehand]
   base  r2 answered 2 mismatch 0 open 0 not-a-row 0 | audit 2 (0 high) | rows 7 | picks - | ✓[freehand] ✓[freehand]
   base  r3 answered 1 mismatch 0 open 1 not-a-row 0 | audit 2 (1 high) | rows 6 | picks - | ○ ✓[freehand]
   trait r1 answered 2 mismatch 0 open 0 not-a-row 0 | audit 2 (0 high) | rows 7 | picks - | ✓[freehand] ✓[freehand]
   trait r2 answered 0 mismatch 0 open 0 not-a-row 2 | audit 0 (0 high) | rows 5 | picks - | · ·
   trait r3 answered 2 mismatch 0 open 0 not-a-row 0 | audit 3 (1 high) | rows 7 | picks - | ✓[freehand] ✓[freehand]

== base/24 Titan-Hollow Scythe
   requests: It has four scythe-arm | a spitting maw | a shell that sheds aci | It fights by pinning p | carving with the other
   base  r1 answered 3 mismatch 1 open 1 not-a-row 0 | audit 5 (1 high) | rows 5 | picks - | ✓[freehand] ✓[freehand] ○ ≠[freehand] ✓[freehand]
   base  r2 answered 2 mismatch 0 open 1 not-a-row 2 | audit 3 (0 high) | rows 3 | picks - | ✓[freehand] ✓[freehand] · ○ ·
   base  r3 answered 3 mismatch 1 open 1 not-a-row 0 | audit 4 (1 high) | rows 5 | picks - | ✓[freehand] ✓[freehand] ≠[catch-up] ○ ✓[freehand]
   trait r1 answered 3 mismatch 2 open 0 not-a-row 0 | audit 4 (0 high) | rows 4 | picks - | ✓[freehand] ✓[freehand] ≠[catalog:composed:zone:damage] ≠[freehand] ✓[body]
   trait r2 answered 3 mismatch 2 open 0 not-a-row 0 | audit 3 (2 high) | rows 5 | picks - | ✓[freehand] ✓[freehand] ≠[catch-up] ≠[freehand] ✓[freehand]
   trait r3 answered 3 mismatch 0 open 1 not-a-row 1 | audit 3 (1 high) | rows 3 | picks - | ✓[freehand] ✓[freehand] · ○ ✓[freehand]

TOTALS over the rolls that finished (mean per roll of the six sheets):
   base  rolls 48 | answered 29.0 | mismatch 7.0 | open 11.3 | not-a-row 7.7 | audit complaints 47.7 (15.3 high)
   trait rolls 47 | answered 27.9 | mismatch 7.1 | open 12.3 | not-a-row 7.1 | audit complaints 38.5 (16.0 high)
```

**Correction, 6 December (Fable).** The mismatch rates above (3% for catalog, print and body rows,
26% for freehand and catch-up rows) were counted with the engine's own check, which reads a row's
timing from its wording. Read one by one, about 10 of the 15 mismatches on the two recorded forties
are false alarms, and the check reads freehand wording worse than template wording. Treat the gap
as partly the check. The counts of answered and open requests in this file do not depend on it.
See `scripts/smoke-evidence/MEASURE-freehand-heals-2026-12-06.md`, section 5.
