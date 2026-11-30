# Probe: is the scoreboard right, and can a call keep it better? (Fable, 7 December)

**The question.** Every round is judged by one scoreboard: of the things the GM typed, how many
are "answered", "mismatch" or "open" on the finished sheet (`generation.ledger`). On 6 December I
found that most "mismatch" verdicts were false alarms. This probe measures the whole scoreboard
against a reader, and tests a replacement.

**How the scoreboard is kept today.** A request is tied to a row mostly by shared words (`anchor`),
sometimes because the engine handed the row that request, sometimes by a call (the sort, the pick).
A regex then reads the row's timing off its wording and calls a difference a mismatch. The ledger
changes no row and nothing in the app reads it. It is our ruler and nothing else.

## 1. The reader's verdicts

All 87 typed requests on the two recorded forties (52 sheets; the 13 requests the sort calls "not
something a row does" are left out), each read against its finished sheet: **yes** (a row or the
sheet's header does what was typed), **part** (does the main thing another way, or half of a
request that names two things), **no**. The verdicts and a line of reasoning each are in
`LABELS-ledger-2026-12-07.json`. They are one reader's judgement, written before the call was run.

**Four were corrected afterwards, and the file marks them.** I had first judged from the row the
engine credited, not the whole sheet, and on four requests another row did the job or half of it
(Nib's Nimble Escape, the statue's Stone Poses, the glacier's Killing Cold Wake, Grumm's Spear).
The call's answers pointed me to those rows, so these four are not independent of it. Every number
below uses the corrected verdicts; with the first ones the engine agrees on 49 and the call on
66 to 67.

By the reader: **49 yes, 18 part, 20 no.** About 56% of what GMs typed is fully on the sheet, a
fifth partly, and a little under a quarter not at all.

## 2. The scoreboard against the reader

| The engine says | reader: yes | part | no |
|---|---|---|---|
| answered (60) | 38 | 15 | 7 |
| mismatch (15) | 8 | 3 | 4 |
| open (12) | 3 | 0 | 9 |

**It agrees with the reader on 50 of 87.** It flatters and it slanders:

- **22 of 60 "answered" are not a full yes, and 7 do nothing of the kind.** "Steals one thing and
  runs" is credited to a sword hit that frightens. "A pet hyena that fights next to him" is credited
  to extra damage while Bloodied. "Lance attack does extra 3d8 on a charge" is credited to +4 damage
  on any Lance hit. "Commands lesser swarms" is credited to a poison save.
- **8 of 15 "mismatch" are a plain yes** (the timing regex: "2d6 poison at start of turn", "a shell
  that sheds acid", "buries what it catches", the barbarian's rage).
- **3 of 12 "open" are answered.** "No magic at all" on a sheet with no magic, "understands no
  Common" on a sheet whose only language is Giant, and "restrained while grappled" on a sheet whose
  attack says exactly that.

By how the row was tied to the request:

| Tied by | yes | part | no |
|---|---|---|---|
| the pick | 4 | 0 | 0 |
| the sort call | 5 | 1 | 2 |
| a receipt (the GM's key words on a template) | 4 | 1 | 1 |
| shared words (`anchor`) | 32 | 14 | 5 |
| handed by the engine | 1 | 2 | 3 |

The pick is right every time. Shared words are a full yes 32 times in 51.

## 3. A call as the judge

`scripts/probe-ledger-judge.mjs`. One call per sheet, shown what the GM typed, the finished
statblock and the numbered requests; it answers yes, part or no for each, names the row that does
it best, and says what is missing. Three rolls of all 52 sheets, no failures. The prompt's examples
are not from the measured set (my first draft quoted five of the requests it was about to judge;
replaced before any run).

| The call says (roll 2) | reader: yes | part | no |
|---|---|---|---|
| yes | 41 | 2 | 0 |
| part | 8 | 10 | 2 |
| no | 0 | 6 | 18 |

| | Agrees with the reader, of 87 | "yes" where the reader says "no" | Row named is on the sheet |
|---|---|---|---|
| The engine's ledger | 50 | 7 | — |
| The call, three rolls | 68, 69, 66 | **0, 0, 0** | every time |
| The call, majority of three | 68 | 0 | — |

- **It never called a request done that the reader called undone,** in 261 verdicts. It called one
  of the reader's 49 "yes" a "no" once in three rolls.
- **Where it parts from the reader it is stricter**, on identity more than on rules: "a templar
  priest with a mace" is "part" because the block is not a priest; "a skeleton with a greatsword"
  is "part" because the creature's type is not a skeleton; "lance and shield" is "part" because no
  row is a shield. A GM might side with either of us.
- **Two rolls give the same verdict on 77 of 87.** A majority of three is no better than one roll,
  so one roll, kept on the tape, is the instrument.
- **It finds the right row where the engine credited the wrong one** (the Hydra's Smoking Stumps,
  not its fire cone), and its "missing" line says in plain words what was left out ("extra 3d8 on a
  charge; instead it adds 4d6 necrotic on every hit").

## 4. What this means

1. **The scoreboard has been overstating us.** It reports 60 of 87 answered. A reader finds 49, and
   the call finds 41 to 44 with another 19 or 20 partly done.
2. **A call can keep the scoreboard,** and it should live in the measuring harness, not the product:
   the ledger changes no row and no user sees it, so a judge in the product would cost every
   generation a call for nothing a GM receives. Recorded on the tape, it replays exactly and free.
3. **Shared-word crediting costs requests, not only accuracy.** A request the engine believes is
   answered is never offered to the pick or the catch-up call. Nineteen requests are credited by
   shared words to a row that does only part of the job or none of it. Those are the first place to
   look for requests the engine could still answer, and the new scoreboard is how a fix to it would
   be judged. That is the order after this one.

## 5. Reproduce

```
node scripts/probe-ledger-judge.mjs score scripts/smoke-evidence/PROBE-ledger-judge-asks-2026-12-07.json \
  scripts/smoke-evidence/PROBE-ledger-judge-answers-2026-12-07.json scripts/smoke-evidence/LABELS-ledger-2026-12-07.json
```

The asks file is the 52 sheets as gathered from the strict replays of 6 December (after the heal
round); the answers file is the three rolls.
