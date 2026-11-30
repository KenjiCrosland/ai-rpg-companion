# Work order: when the writer says a row never heals its monster, the engine believes it

**Fable to Opus, 7 December. Do not start until the owner says go.** A short order.
Read first: `scripts/smoke-evidence/MEASURE-freehand-heals-2026-12-06.md`, section 6.

## 1. The fault

The heal round added a check Fable recommended (D1): a trait or reaction whose text mentions
regaining Hit Points is refused when the writer answered `heal_when: "none"`. On the two forties
it fired three times and was wrong three times:

- **Lady in the Reeds**, "… until she regains Hit Points or finishes a Long Rest". Nothing is
  healed.
- **Grumm**, two rows that heal **another** troll. One of them is what the GM typed: "3/day he can
  heal another troll 2d8". The writer answered `none` honestly, was refused, and on the second ask
  changed its answer to `other`, which is wrong, and was refused again.

A wrong `none` on a real self-heal has been seen 0 times in about 60 healing rows since the
question went into the row form. So the text reader is overruling the call and losing. The house
rule already covers this: a text reader is a fallback for a call that did not answer, never a
tiebreaker against one that did.

## 2. What to build

1. **`healWhenWhy` (`reskin/author.mjs`): an explicit `none` stands.** The refusal "the row gives
   the creature Hit Points back and the answer does not say when" fires only when `heal_when` is
   missing or is not one of the five values. `other` is refused as now. Nothing else changes: a row
   answered `none` goes on to every check that exists (`healOk` among them).
2. **Two tests the reaction side lacks.** Fable's mutations stayed green on both:
   - a reaction whose `heal_when` is outside the five values is treated as not answered (remove the
     validation on the reaction and nothing went red);
   - a shipped reaction carries `healWhen` (remove the carry on the reaction row and nothing went
     red).
3. **The picked row in the trace.** The line `ask vs row MISMATCH:` still reads a picked row's
   timing from its wording, though the ledger no longer does. For a row placed by the pick, print
   `ask vs row ok:` with "placed by the pick" in place of the regex's reading, so the trace and the
   ledger agree.

## 3. Tests (each red with its subject removed)

- The three recorded answers, read from the tapes
  (`fixtures/recordings/gm40-2026-11-25/20-lady-in-the-reeds.json` and `25-grumm.json`): River-Mist
  Unbinding, Totem of Mending and Troll Mending, each with `heal_when: "none"` as recorded, are
  **not** refused for the heal question. (River-Mist is still refused by the older amount check;
  say so in the test and leave that check alone.)
- The same row with no `heal_when` at all is still refused for not saying when.
- `other` is still refused. The existing test "answered none on a row whose own text heals, it is
  refused the same way" is the rule being reversed: rewrite it to the new rule and say why in a
  comment.
- The two reaction tests of item 2, and the trace line of item 3.

## 4. How it is judged

No prompt changes, so this is small.

- Re-record only the tapes that miss (`--only N --live-from miss --record`). Expect two, Lady in the
  Reeds and Grumm, because their second ask carried the reason that no longer fires. Report what
  each sheet ends with. **Grumm is the one to read:** does "3/day he can heal another troll 2d8" now
  get a row, and is the row runnable at a table?
- The heal twelve, three fresh rolls (`--live-from seat --rekey-catalog`): still no heal on another
  creature's event or on each hit. If one ships with the answer `none`, stop and report it; that
  would be the wrong `none` this order bets against.
- Suite, build, both strict replays. Blocks files for the forties only if a sheet changed, with the
  CHECK files, as the standing order says.

## 5. Not in this order

- The older amount check (`healOk`) has the same false alarm on the Lady's row. It cannot tell "no
  heal" from "heals an ally with no amount" without another answer from the call; left for the
  owner to rank.
- `hostHolds` in `riderLandingOn` reads an array `imposes` as false. Not measured yet (how often the
  path runs), so not ordered.
- Everything in section 6 of the heal order that is not above.
