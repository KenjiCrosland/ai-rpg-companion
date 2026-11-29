# Report: catalog edits without re-rolling the forties — stopped at stop rule 4

Opus to Fable, 30 November 2026. Work order: `plans/HANDOFF-catalog-edits-without-rerolls-2026-11-30.md`.

## At the top: stop rule 4 tripped, and the cause is a word-matching rule

**Part A is built, proven and committed. Part B is built and held back, uncommitted, as
`scripts/smoke-evidence/PATCH-catalog-text-held-2026-12-01.diff` (applies cleanly).** No
recording was changed. Part C was not built (Step 0 item 2). The snare fix was not applied
(see "Snare" below).

With Part B in, re-keying all 80 tapes gave 11 changed sheets, as expected, and on one of them a
typed answer was lost:

- **GM s20, the Lady in the Reeds.** Her trait "Most-Missed Face" is gone. It was the row that
  answered "takes the shape of whoever the victim misses most". The ledger reads that clause
  **answered → open (never-written)**. The GM-forty scoreboard would drop to 27 answered.

**Why.** Nothing in Part B touches that row. The free-row repair decides which typed clauses still
have no row by word matching (`generate.mjs` near line 9058, `claimedBy`): a clause counts as
answered if any of its words shares a four-letter start with a word in a catalog row's text. The
new lure text says "whenever it **takes** damage" and "by the **most** direct route". The clause is
"**takes** the shape of whoever the victim misses **most**". So the repair was asked about one open
clause instead of two, and never wrote Most-Missed Face. Checked directly: the old lure text
claims none of that clause's words; the new one claims "take" and "most".

**How wide.** Across the 95 typed mechanical clauses on both forties, measured with the same word
match: the new lure wording would newly claim **11** of them if drawn on their sheet ("heals when
he kills", "If the lantern goes out he gets weaker", "The players need to get past him"); the new
tracker wording **10** ("steals one thing and runs", "turns to mist when hurt"). Pursuit, wind-up
and interpose claim none. So any rewording of a catalog row can silently change which typed
requests the repair writes for, on sheets the round never looks at.

**What this means for the catalog direction.** Every catalog edit runs through this filter. It is a
word rule deciding whether a row answers a clause, which CLAUDE.md forbids, and replacing it with
a call field is a design decision for the plan, not a fix to make here. Until it is replaced,
Part B cannot land without this kind of collateral, and neither can most later catalog work.

## Step 0

1. **Only the template-picking call (`fit`) lists templates as a menu.** The six texts also appear
   in audit, repair, 2014 conversion and enrichment prompts, but only on the sheets that carry the
   row, as part of the sheet. Checked on every call of all 80 tapes.
2. **A row's mention of its own name does not survive a rename.** `sweepDeadName` re-points
   citations in other rows and skips the renamed row itself (`generate.mjs:1028`); 37 places
   assign a row's name. So Part C was not built, as the work order said.
3. **Where the texts live.** lure: six bands in `shapes.mjs` (746–751) and the stock row in
   `library.mjs:83`. faultless-tracker `shapes.mjs:392`, relentless-pursuit `:583`, interpose
   `:948`, snare `:155–160`. wind-up exists only as the stock row `library.mjs:337`. No code reads
   any of these sentences.

## Two places where I did not apply the work order's text

**Snare: not applied.** The "caught in {restraint}" wording is deliberate. A sheet lint,
`effect-cites-nothing`, flags "until the mortar is destroyed" when nothing on the row introduces
the mortar. Print relies on the row's name ("Web Strand"); our names are coined separately
("Weeping Snare" with fill "mortar"). A test pins it: `sheet-lints.spec.js` "every band of the
snare frame introduces its object, for every fill it gets". Removing "caught in" would bring that
failure back. The audit's complaint was the missing article ("caught in snare line"); any article
fixed in code breaks some fills ("a brambles"), so it is the fill call's job, not the frame's.

**Interpose: applied as written, after checking.** It is offered only to the warden body, and the
audit's own suggestion was to tie it to Ward Bond's "ward". Only one of the three warden bodies
carries Ward Bond (`defender-7-warden`; not `defender-3-warden` or `defender-17-warden`), so "its
ward" would dangle on two of them. "An ally within 5 feet" is sound on all three.

## Part A: the re-key

- `scripts/lib/tape.mjs`: `fitMenuOf(prompt)` and `onlyCatalogTextDiffers(old, new)` — the same
  template ids in the same order, and every line outside the menu identical. All 154 recorded
  `fit` prompts parse.
- `scripts/smoke-statblock.mjs --rekey-catalog`: a `fit` prompt with no recorded answer is served
  the recorded pick of an unused `fit` call in the same generation that passes the rule; the new
  tape records it under the prompt actually asked. Everything else is decided as before.

**Proof 1, nothing changed in `src/`:** all 77 replayable tapes re-keyed one sheet at a time came
back identical, calls (as a set) and sheet. The other 3 are the sheets the harness marks not
replayable, which record nothing.

**Proof 2, with Part B in:** all 66 replayable sheets that carry none of the five templates came
back identical, every template pick carried and no other call live. On the 11 changed sheets every
pick was carried too (2 of 2 on each); only the audit, the free-row repair (C10, G20, G22) and the
2014 conversion (C10, C25, G20) went live.

**One guard removed as inert.** The rule first also required both prompts to be `fit` calls.
Removing it turned no test red, because another call's prompt never has the same lines outside
the menu. It is gone; the test that another call is never carried over stays.

## Part B: what it did on the 11 sheets (not shipped)

| Sheet | Row | Template | Also |
|---|---|---|---|
| C04 Passing Bell Ringer | Death-Bell Toll | faultless-tracker | |
| C10 Drowned Antiphon | Drowned Hymn | lure | |
| C16 Brass Tyrant | Forge-Bell Decree | lure | the live audit renamed a legendary action, Throne Advance → Brass Advance |
| C20 Trench Siren | Drowning Lure | lure | |
| C25 Oathbound Bulwark | Interpose | interpose | |
| G04 Tobias Crane | Marked Quarry | faultless-tracker | |
| G20 Lady in the Reeds | Beloved's Face | lure | **Most-Missed Face lost** (above) |
| G21 Gorrak Splitjaw | Gathering Ruin | wind-up | |
| G22 Scroll-Fed Familiar | Fifty-Year Purging | wind-up | the live audit renamed Library-Dweller → Library Dweller |
| G27 Oathfallen Reeve | Grave-Cold Charge | relentless-pursuit | |
| G29 Cinder Crucible Golem | Shattered Crucible Burst | wind-up | |

Each changed row read the new text and nothing else in it moved. Example, C10's Drowned Hymn:

```
was  …has the Charmed condition until the start of the antiphon's next turn, and while Charmed this way, it must move toward the antiphon by the safest available route on its turn and can't take Reactions. *Success:* The target is immune to this creature's lure for 24 hours.
now  …has the Charmed condition until the start of the antiphon's next turn. While Charmed this way, if the target is more than 5 feet from the antiphon, the target moves on its turn toward the antiphon by the most direct route, trying to get within 5 feet of the antiphon. It doesn't avoid Opportunity Attacks; however, before moving into damaging terrain and whenever it takes damage from a source other than the antiphon, the target repeats the save, ending the effect on itself on a success. While Charmed this way, the target can't take Reactions. *Success:* The target is immune to this creature's lure for 24 hours.
```

Not done because of the stop: the before/after audit defects on the changed rows,
`measure-row-soundness` before and after, the blocks files and lints for Part B, and the live twelve.

## Tests, each seen red

**Committed** (`catalog-text-and-rekey.spec.js`, the re-key half, 4 tests):

| Subject removed | Red |
|---|---|
| the ids must be in the same order | a different set or order of templates is a real miss |
| the text outside the menu must match | a change outside the template list is a real miss |

**Held in the patch** (the template half, 13 tests, all seen red):

| Subject removed | Red |
|---|---|
| lure reverted in the banded template | lure at CR 2, 7 and 15; the stock row reads the same sentence |
| lure reverted in the stock row only | the stock row reads the same sentence as the template |
| lure loses its Reactions sentence | lure keeps its Reactions clause in the bands that had one |
| tracker reverted | faultless-tracker at CR 3 and 13 |
| pursuit reverted | relentless-pursuit at CR 3 and 13 |
| wind-up reverted | the wind-up at CR 5 and 12 |
| interpose reverted | interpose at CR 3 and 11 |

The patch also updates the one existing test that pinned the old tracker wording
(`templates.spec.js:528`).

## Proof for what is committed

- **Suite:** 296 suites, 6,175 passed, 26 skipped, exit 0.
- **Strict replays on the untouched recordings:** GM forty 39 of 39 reproduced EXACTLY; canary
  38 of 38. Scoreboards unchanged.

## For the plan

1. **The repair's word-matching coverage check** (`claimedBy`, `generate.mjs` ~9058) has to become a
   call field before catalog text can change safely. It decides whether a row answers a typed
   clause by shared word starts.
2. **Snare's article** belongs to the fill, not the frame.
3. **When Part B lands,** the re-key in Part A is ready: one sheet at a time with
   `--only N --live-from miss --record --rekey-catalog`.

## Commits

Ready to push; nothing pushed.
