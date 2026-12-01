# Check of the credit-check round, and a probe: where the writer loses the request (Fable, 8 December)

## 1. Fable's check of Opus's round

Report: `HANDOFF-a-credit-is-checked-2026-12-08.md`. **Accepted, and kept.**

- **Tapes, from git.** 41 changed since `8bf589fd`. On 33 the only new call is the check, every row
  is the same and nothing was withdrawn. The other 8 each had a reopen. On no tape did any call
  before the check change.
- **Suite** 6,303 passed. **Both strict replays exact.** The engine change is what was ordered.
- **Four mutations of Fable's choosing all went red** (acting on a request no row is tied to; the
  check run for the pick's rows alone; a reopened request listed twice; the credit left standing on
  a "no").
- Opus reported two slips of its own and both are fixed in the commits.

**Does it pay? A little, and honestly.** On three fresh rolls of the fourteen sheets, requests
judged done went 27 to 34 and not done 48 to 38. Of 23 reopenings, the catch-up call wrote a row
for 8, and 6 of the 23 ended done. Of the 8 new rows I would call 2 good, 2 serviceable and 4 poor
(an unlimited reroll, a heal with no amount, a trait with no rule, a "Rapier and Pistol" with no
pistol). It never reopened a request that was done. I am keeping it for two reasons beyond the
count: it is the only place the engine learns that a row it wrote does not do what was typed, and
`judged-not-done` is the record a card would need to say so to the GM.

## 2. Why the one-row writer's row so often does not do the request

Last round: of 17 rows the one-row writer wrote for a typed request, 4 do what was typed. I read
the idea each was handed and the answer it gave (`node scripts/measure-writer-loss.mjs`; the full
print is `PROBE-writer-loss-ideas-2026-12-08.txt`). Of the 13 that fall short:

| Where the request was lost | Rows | Examples |
|---|---|---|
| **The idea had it; the form had nowhere to put it** | 5 | "on a hit she **steals one visible object**… or be Frightened" → a strike with a Frightened save and nothing else. "Restrained, deafened, and **unable to speak**" → Restrained and pulled. "shoulders **through walls**" → a line that knocks Prone. "leaves the ground **difficult terrain**" → Cold damage and Prone. |
| **The idea had already drifted** before the writer saw it | 6 | "A lantern that shows the truth" was invented as a demand for true names that frightens. "Commands lesser swarms" as flies that poison one target. "Only moves when nobody is looking" as a gaze that blinds. |
| Other | 2 | "Has a pet hyena" handed to a trait about being Bloodied; a shield wall as a reaction. |

The first row is a property of the forms. Asked for an action, the writer answers in a **save** or
a **strike**, whose fields are a save ability, a target, damage and its type, one condition, and a
push or pull. Whatever else the idea says is discarded. The catch-up call writes free-text traits,
which is why it does what was typed 9 times in 10, and why its rows are the ones the audit flags.

A third loss, seen once: **a later pass replaced the GM's weapons.** Warden Halvek's sheet had
attacks named Key-Ring and Lantern Bludgeon when the writer ran; the finished sheet has two
Longsword attacks (`print canon attack: "Key-Ring" -> "Spear" — the Gladiator's own row`). That is
the 8 November ruling (print's attack list is locked on a printed body) meeting a weapon the GM
typed. For the owner; not planned around here.

## 3. A probe: one more sentence on the save and strike forms

Arm `also-slot` (`scripts/lib/arms.mjs`): the two forms get one field, *"also": one sentence for
anything else the row does that the fields above cannot hold, in rules terms and with no number, or
null if the fields say it all*. The wording names no kind of effect. The engine does not read the
field, so this measures what the writer would say, not a sheet. Twelve sheets, two rolls each; every
answer is in `PROBE-writer-loss-also-slot-2026-12-08.txt`.

**The writer filled it on 24 of 25 saves and strikes.** By request, both rolls:

| Request | What the sentence carried | |
|---|---|---|
| steals one thing and runs | "On a hit, Nib takes one visible object the target is holding or wearing" | carries it, 2 of 2 |
| carries stolen voices | "… is Deafened, and cannot speak or cast spells with verbal components" | carries it, 2 of 2 |
| shoulders through walls | "… through barriers and walls … and it leaves a passage behind it" | carries it, 2 of 2 |
| trailing a wake of killing cold | "the ground where it passed is difficult terrain until it moves again" | carries it, 2 of 2 |
| can reroll one attack against her | "the first attack the creature makes against her is rolled twice and it must use the lower roll" | part: only for a charmed creature |
| tolls for the dying | "marked for death, taking Necrotic damage at the start of each of its turns…" | the idea, with **damage and no amount** |
| a lantern that shows the truth | "can't willingly move away… immune on a success" | the idea's extras; not the request |
| commands lesser swarms | nothing, or a targeting limit | no |
| only moves when nobody is looking | nothing useful | no |
| digests reliquaries | "the object is destroyed in the process" | no |
| ring themselves over the dying | a repeat save | no |
| Hydra's smoking stumps (already done) | "the target is Blinded until the end of its next turn" | **restates a field**, 2 of 2 |

So the sentence recovers the request where the form was the loss (4 of 5, plus half of another) and
does nothing where the idea had drifted. Two risks showed, and both can be checked against closed
facts without judging meaning: a sentence that restates the row's own condition, and one that
promises damage with no amount.

## 4. What this says

1. The credit check stays, as a safety net and a record.
2. The cheaper place to fix a form loss is the form. One sentence on the save and strike, validated
   and rendered after the failure clause, would let the first writer do what about a third of its
   failed rows were trying to do. It puts free text on a fielded row, which the engine has avoided
   on purpose; that is the owner's call (the work order's D1).
3. The idea drift is the invent call's, and is the next thing to measure, not this order's.
