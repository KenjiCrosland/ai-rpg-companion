# Report: an explicit "never heals" stands (Opus, 7 December)

Work order: `plans/HANDOFF-heal-answer-none-stands-2026-12-07.md` (Fable). Landed; no stop rule.

## What changed

1. **`healWhenWhy` (`reskin/author.mjs`).** The refusal "the row gives the creature Hit Points back
   and the answer does not say when" now fires only when `heal_when` is missing or not one of the
   five values. An explicit `none` stands. `other` is refused as before.
2. **Two reaction-side tests** that Fable's mutations found missing: a reaction answer outside the
   five values is treated as not answered; a shipped reaction carries `healWhen`. The second runs on
   a homebrew frame, because on the twist frame print canon removes every reaction that is not the
   printed monster's, so the row never reached the sheet to be read.
3. **The timing trace.** The loop that prints `ask vs row MISMATCH:` / `ask vs row ok:` is lifted out
   of `generateReskin` into `traceAskVsRow` in `generate.mjs` (exported, so it can be tested), and a
   row placed by the pick now prints `ask vs row ok: … — placed by the pick` instead of the regex's
   reading. No other change to it.

## Tests

New: `reskin/__tests__/a-heal-answer-none-stands.spec.js` (13 tests). The three answers are read
from the recordings as the writers gave them (Lady in the Reeds' River-Mist Unbinding, Grumm's
Totem of Mending and Troll Mending, each `heal_when: "none"`); with the answer they are not refused
for the heal question, and with it removed they are. The writer's recorded second answer on Totem of
Mending (`other`) is still refused. Two tests for the trace line.

Changed: in `a-freehand-heal-follows-print.spec.js` the test "answered none on a row whose own text
heals, it is refused the same way" is reversed to the new rule, with a comment saying why; two
reaction tests added; the catch-up harness takes a path so the reaction test can use a homebrew
frame.

Mutations, each restored after:

| Mutation | Tests red |
|---|---|
| `none` refused again (the old rule) | 6 |
| a missing answer no longer checked | 9 |
| the reaction's answer not validated | 1 |
| `healWhen` not carried on a reaction | 1 |
| the trace reads a picked row by its wording | 1 |

Suite: 301 suites, 6,270 passed, 26 skipped. Build clean.

## The forties

No prompt changed, so the strict replays found exactly the two predicted sheets: GM s20 Lady in the
Reeds and s25 Grumm missed at the one-row writer's second ask (it no longer carries the reason that
no longer fires). Each re-recorded alone (`--only N --live-from miss --record`) and installed. Both
forties now replay exactly (GM 39 of 39, canary 38 of 38, on the canary's existing tapes). Block by
Block against `BLOCKS-gm40-freehand-heals-2026-12-06.md`: 38 of 39 identical, changed 20.

**Grumm, the sheet the order asked about: "3/day he can heal another troll 2d8" still does not get
a row.** Its catch-up row "Troll Mending" now passes the heal question, and is then refused by the
older amount check:

- The writer wrote `"effect": "Grumm restores {dmg} Hit Points to another troll within 10 feet of him."`
- `stripUnplacedDmg` keeps the `{dmg}` slot only after a verb on its list. "regains" is on it;
  "restores" is not. So the amount is stripped at the parse, and `healOk` then refuses the row as
  "heal names no amount or no limit".
- Widening that verb list is against the house rule, so I left it. The test states what happens.
  **Fable/owner: this is the reason an ally heal the GM typed cannot ship, today and before.** The
  fix in the house's terms is that the writer says what its `{dmg}` is (damage dealt, Hit Points
  regained, Hit Points given to another), as a field, rather than the verb deciding it.

Grumm's block is identical to the last round: the same seat was refused twice for other reasons.

**Lady in the Reeds:** River-Mist Unbinding passes the heal question and is still refused by the
same amount check ("until she regains Hit Points" reads as a heal with no amount), as Fable's
section 6 predicted. The sheet changed on this roll (a new "Siren's Call" and a renamed shape trait);
its lint FAIL moved from `lack-honored` alone to `lack-honored` plus a dangling reference. "Charm" is
now credited by the sort, "turns to mist when hurt" a mismatch on Incorporeal Movement. One roll.

**The heal twelve, three fresh rolls** (`--live-from seat --rekey-catalog`; the pick ran on every
sheet): **no heal shipped on another creature's event or on each hit, and no freehand heal shipped
with the answer "none"** — the wrong "none" this order bets against did not appear. Every one of the
9 freehand heals carries its answer: its own turn 5 (the plague archon 3, the knight 2), a death 3
(the husk 2, the hag 1), a damage type it takes 1 (the pumpkin king). Heal refusals 3, second asks
after one 4. Answered / mismatch / open over the three rolls: 19 / 7 / 6 (the last round's after-rolls:
18 / 8 / 5). Read with `node scripts/read-heal-rolls.mjs`; the folders are
`smoke-out/heal-twelve-2026-11-30T22-52-04`, `…22-54-07`, `…22-56-22` (not committed).

One row to note: the hag's "Blood in the Garden" tracks a wounded creature and heals her when it
dies — print's way, but two things in one row.

## Evidence

- `BLOCKS-gm40-heal-none-2026-12-07.md`, `CHECK-gm40-heal-none-2026-12-07.md`. The canary did not
  change and has no new blocks file.
