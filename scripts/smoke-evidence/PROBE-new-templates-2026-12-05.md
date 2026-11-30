# Probe: would the pick take new templates for what GMs asked?

Fable, 5 December 2026. Evidence for
`plans/HANDOFF-four-templates-for-what-gms-asked-2026-12-05.md`.
Script: `scripts/probe-new-templates.mjs`. Live calls to the engine's model on the **real recorded
pick prompt** of all 41 sheets that have one, with seven candidate lines added to the end of the
template list and nothing else changed. Two rolls each, 82 calls, no errors.

**This measures the first judge only.** It says whether the pick names a template for the request
it was written for and leaves other requests alone. It does not measure the template step, the
landing or the finished sheet. Those need the templates built, and are measured as arms.

## Where the candidates come from

`scripts/smoke-evidence/MEASURE-arms-2026-12-05.md`: on sheets with two or more requests 64% of
answered requests are answered freehand, and a freehand row is a mismatch 26% of the time against
3% for a catalog, print or body row. The candidates are requests on the two forties that the
catalog has no template for. Print was searched first (`src/data/srd52-monsters.json`, 329 blocks).

| Candidate | What print has |
|---|---|
| parry | **7 blocks** (Bandit Captain, Knight, Gladiator, Warrior Veteran, Noble, Erinyes, Marilith). The bonus is the proficiency bonus in 7 of 7. |
| slowing-strike | **2 blocks**: Frost Giant/Great Bow, Merfolk Skirmisher/Ocean Spear ("its Speed decreases by 10 feet until the end of its next turn") |
| crushing-hold | **2 blocks**: Shambling Mound/Engulf (CR 5, 10 a turn), Animated Rug of Smothering/Smother (CR 2, 10 a turn): "Until the grapple ends, the target … takes N damage at the start of each of its turns" |
| kill-mend | nothing: one row in 1,228 mentions reducing a creature to 0 Hit Points, and it is the Phase Spider's poison |
| bloodied-dread | nothing (only the oozes' Split keys on Bloodied) |
| vanishing-step | nothing as a reaction (the Vampire's Misty Escape is at 0 Hit Points) |
| pilfer | nothing |

## What the pick did

Of 70 requests, 7 drew a new template on at least one roll. **No request drew a new template it was
not written for as an exact fit.**

| Candidate | The request it was written for | Rolls |
|---|---|---|
| parry | GM s27 "reaction to parry" | exact, exact |
| slowing-strike | GM s24 "slows on hit" | exact, exact |
| kill-mend | GM s05 "heals when he kills" | exact, exact |
| crushing-hold | GM s26 "2d6 poison at start of turn" | exact, partial ("no grapple required by the row"; "not specified poison 2d6") |
| pilfer | GM s06 "steals one thing and runs" | partial, partial (it does not run) |
| pilfer | GM s37 "steals hats lol" | partial, partial (a separate action, not on a hit) |
| bloodied-dread | GM s21 "scary when he's low on health" | not named; `bloodied-fury` named instead (partial, exact) |
| vanishing-step | GM s20 "turns to mist when hurt" | not named ("turning to mist") |

Also: parry was called partial once for "can reroll one attack against her per round", which is
the right call.

**Four go in the order:** parry, slowing-strike, crushing-hold, kill-mend. The other three do not
fit what was typed as written and are left out.

## Raw: every request that drew a new template, and the misses

```
gm40/05 r1 "heals when he kills" -> kill-mend (exact)
gm40/05 r2 "heals when he kills" -> kill-mend (exact)
gm40/06 r1 "steals one thing and runs" -> pilfer (partial) | the running/retreat after stealing
gm40/06 r2 "steals one thing and runs" -> pilfer (partial) | no running away or fleeing after the theft
gm40/20 r1 "turns to mist when hurt" -> none (none) | turning to mist when damaged (defensive reaction/escape)
gm40/20 r2 "turns to mist when hurt" -> self-invisibility (none) | turning to mist as a reaction to being hurt
gm40/21 r1 "I want him to feel scary when he's low on health" -> bloodied-fury (partial) | only grants Advantage on attack rolls when Bloodied; not a fear or 'fights harder' escalation effect
gm40/21 r2 "I want him to feel scary when he's low on health" -> bloodied-fury (exact)
gm40/24 r1 "slows on hit" -> slowing-strike (exact)
gm40/24 r2 "slows on hit" -> slowing-strike (exact)
gm40/26 r1 "2d6 poison at start of turn" -> crushing-hold (exact)
gm40/26 r2 "2d6 poison at start of turn" -> crushing-hold (partial) | damage type is fixed as burst of the engine's choosing, not specified poison 2d6; no grapple required by the row
gm40/27 r1 "reaction to parry" -> parry (exact)
gm40/27 r2 "reaction to parry" -> parry (exact)
gm40/28 r1 "can reroll one attack against her per round" -> none (none) | rerolling an attack against her each round; no template does this, and Protective Magic (Shield reaction) is already on the sheet and is dif
gm40/28 r2 "can reroll one attack against her per round" -> parry (partial) | rerolling an attack is not a flat AC bonus; no legendary-action reroll template
gm40/37 r1 "steals hats lol" -> pilfer (partial) | only steals small held/worn objects via a save-based action, not the humorous hat-snatching on a hit or a sustained thief identity
gm40/37 r2 "steals hats lol" -> pilfer (partial) | the hat-stealing is a failed save DEX action, not a steal folded into its attacks; it takes any light carried object, not specifically a hat
```

**Correction, 6 December (Fable).** The table above says print has nothing for `kill-mend`. It has
one row: the Will-o'-Wisp's Consume Life (a bonus action on a creature at 0 Hit Points; the wisp
regains 10 (3d6) at CR 2). My search looked for "reduces … to 0 Hit Points" and that row says "a
living creature … that has 0 Hit Points". See
`scripts/smoke-evidence/MEASURE-freehand-heals-2026-12-06.md`, section 1.
