# Report: the catalog before the freehand catch-up writer (Opus, 9 December)

Work order: `plans/HANDOFF-the-catalog-before-the-catch-up-writer-2026-12-09.md` (Fable). The owner
said yes to D1: a "partial" pick may be used. All three parts are built and measured, plus two fixes
the round turned up: the owner's lead pipe, and a second Recharge that Part 3 put on a sheet. **No
stop rule tripped.** Stop rule 3 sits exactly at its edge on the forties; see section 5.

## 1. What was built

| Commit | What |
|---|---|
| `2e493ea9` | **Part 1.** The catch-up call's landing now refuses a row that promises a list it does not write. There is one copy, `promisesUnwrittenList`, lifted from the one-row writer. A row whose writer answered `heal_when` as `its_turn`, `damage_it_takes` or `a_death` is now a heal, so it must name its amount. "Oath Harvest … regaining Hit Points" with no amount is refused. |
| `7c298026` | **The owner's lead pipe.** A row the naming call declared a weapon (from the weapons table, not a launcher) that grapples now knocks Prone instead, and its Restrained clause goes. Print agrees: 0 of 94 printed weapon attack rows grapple. The hold stays when another row needs a grappled target (Swallow, Abduct, Entomb), and the trace says so. A grab written in a form the pass does not know is left alone and traced. |
| `1fd93ddf` | **Part 2.** Six pick-only templates: Turn of Fate, Mist Form (2/Day), Light Fingers, Drowning Grip, Siege Monster and Bloodlust. Only the pick call is offered them. |
| `9c9374bd` | **Part 3.** A template the pick named for a request (exact or partial) that no seat took is tried at the catch-up point, before the freehand writer. It is checked as the seats would check it: not already on the sheet, still legal, renderable, rider landing rules, trait ceiling, and no name clash. If it lands, the request is not handed to the catch-up writer. The ledger marks a partial placement `pick-partial`. |
| `1f2c93d1` | **One Recharge a sheet.** The placement refuses a Recharge template when a row already recharges. See section 4. |

No word list was added or widened. The new refusals read the rows' own gates, the weapons table
(a closed fact) and the writer's own `heal_when` answer.

## 2. Tests

Every new test was shown red with its subject removed.

- `the-catch-up-landing-checks.spec.js`: a promised list is refused, a list written out lands, both
  landings share one reader, and the three heal answers count as heals. It also records the **known
  gap**: the recorded Card Sharp row ("choosing from the options she has available") is not caught.
- `a-weapon-does-not-grapple.spec.js`: the owner's exact row; jaws untouched; the hold kept for
  Entomb; an unknown form left alone; print 0 of 94; and in the pipeline, Swallow keeps the hold.
- `six-templates-for-what-gms-asked.spec.js`: the six render, are pick-only, have the right hosts,
  and land in the pipeline (Turn of Fate, and Mist Form as "(2/Day)").
- `a-typed-request-picks-from-the-catalog.spec.js`: 6 Part 3 tests (exact, partial, none, no pick,
  a duplicate template, a request already credited) and 2 for one Recharge a sheet (a second Recharge
  refused and handed on, plus a control that places it on a sheet without one). Six mutations of
  Part 3 were run and each turned red.
- After the re-record, `a-heal-answer-none-stands.spec.js` lost "River-Mist Unbinding" from its tape.
  The row is now quoted from `828d89cc`, the same remedy as Troll Mending.

Suite (run after the last re-record): 306 suites, 6,332 passed, 26 skipped. Build clean.

## 3. The arms

Three fresh rolls before and after, live from the pick. Every number below is read off the
sheets' `judged` field and the `[reskin] repair:` trace lines (logs `ARMS-six-templates-2026-12-09.txt`
and `ARMS-pick-at-catch-up-2026-12-09.txt`).

**Part 2** (GM s06, s20, s21, s28, s37; canary s08). Judged yes, mean per roll: **6.3 before, 6.3 after.**
- Mist Form was picked for "turns to mist when hurt" on all 3 after-rolls.
- Turn of Fate was picked for Zolga's reroll on 2 of 3.
- "Steals hats lol" did worse: judged yes 2 of 3 before and 0 of 3 after. The template step
  refused the exact Light Fingers pick against the invented idea; Part 3 then places it, see below.
- Bloodlust never reached Gorrak: his request was credited to a weapon row.
- Siege Monster was never picked.

**Part 3** (GM s06, s19, s20, s22, s24, s26, s28; canary s08):

| | Roll 1 | Roll 2 | Roll 3 |
|---|---|---|---|
| before: yes | 11 | 11 | 11 |
| after: yes | 14 | 13 | 14 |
| before: yes + part | 15 | 13 | 14 |
| after: yes + part | 17 | 15 | 19 |
| before: requests handed to the catch-up writer | 8 | 9 | 11 |
| after: requests handed to the catch-up writer | 7 | 5 | 7 |

All three after-rolls of the familiar (s22) placed Blink Step (Recharge 4-6) beside its Recharge 5-6
row, which section 4 now refuses. So I rolled the familiar three more times with the fix in
(`smoke-out/gm40-2026-12-01T04-31-45`, `…04-32-43`, `…04-33-49`). Its yes + part went from 2/1/3 to
2/2/1. **With those rolls in place of the old ones, the after arm's yes + part is 17/16/17 against
15/13/14 before.** Every after roll is above the highest before roll.

Rows placed at the catch-up point on the after arm, judged at the end of the sheet:

| Sheet | Request | Template (fit) | Judged |
|---|---|---|---|
| s20 r1 | Lures people into the water | lure (exact) | part |
| s22 r1–r3 | Teleports short distances | blink (exact) | yes ×3. **Now refused** |
| s06 r2, r3 | steals one thing and runs | light-fingers (partial) | yes ×2 |
| s22 r3 | Hates being looked at | gaze-aura (partial) "Vile Appearance" | yes; audit high: a second copy of the sheet's fear aura |

## 4. One Recharge a sheet

The first forty after Part 3 had **one new FAIL**: the Scroll-Fed Familiar shipped Blink Step
(Recharge 4-6) beside Fifty-Year Purging (Recharge 5-6). Print never gives a monster two (0 of 329
blocks). The ship-time one-nova rule only looks at Actions with a saving throw and damage, so a
bonus-action teleport slipped past it. The placement now refuses it, and the request goes to the
catch-up writer.

On the re-recorded familiar, the writer then wrote **"Paper-Step": a 30-foot teleport as part of
its movement, every turn**, and the judge counted the request done. On the three fixed rolls it
wrote 15- and 20-foot versions of the same, with no limit. This is sound enough to run, but no gate
caps how often. Print's Blink Dog teleports on a Recharge, so I am reporting it, not fixing it.

## 5. The forties

Each sheet was re-recorded alone. The familiar was re-recorded again after the Recharge fix. **Both
strict replays reproduce exactly: GM 39 of 39, canary 38 of 38.** No call before the pick changed
(stop rule 1).

| | Judged yes | part | no |
|---|---|---|---|
| GM forty, last round (54 requests) | 32 | 6 | 16 |
| GM forty, now (53 requests) | 31 | 8 | 14 |
| Canary, last round | 19 | 9 | 6 |
| Canary, now | 19 | 9 | 6 |

The GM forty is one roll, and its request count dropped by one because the familiar's "Hates being
looked at" is now sorted as not a row. Compared block by block against the credit-check round:
**GM 32 identical, changed 19, 20, 22, 24, 26, 37, 38; canary 37 identical, changed 37.** FAIL
blocks: GM 12 (as last round, once the Recharge fix is in), canary 3.

Placed at the catch-up point on the GM forty:

| Sheet | Request | Template (fit) | Judged |
|---|---|---|---|
| 19 Warden Halvek | a lantern that shows the truth | truth-aura (partial) | part |
| 24 Rimewake Creeper | slows on hit | slowing-strike (exact), a rider on Slam | yes |
| 26 Bleeding Cuttings Vine | 2d6 poison at start of turn | crushing-hold (partial), a rider on Thorned Tendril | yes |
| 37 Cap-Snatch Monkey | steals hats lol | light-fingers (partial) | yes |
| 38 Hollow King | three phases | bloodied-burst (partial) | **no**: "only a single Bloodied burst" |

Refused at the catch-up point (the request went to the writer): s20 lure (already on the sheet),
s22 blink (a second Recharge), s26 hook-rider (no longer legal on the sheet).

**Stop rules:**
1. Nothing outside the pick changed, on the pick-as-taped replay or on the forties. Holds.
2. Yes + part rose by more than the before rolls differ (17/16/17 against 13–15). Holds.
3. Partial placements judged "no": 0 of 3 on the arms, 1 of 4 on the GM forty, so 1 of 7 overall.
   The rule is "more than one in four". It holds, **but the GM forty alone sits exactly at the edge.**
4. No placement removed or replaced a row. Holds.
5. No word rule was needed. Holds.

## 6. Found, not fixed

1. **Card Sharp still ships on Madame Zolga** ("3 legendary actions, choosing from the options she
   has available", with none listed). The Part 1 reader does not know that phrasing, and widening it
   is a word rule. The test records the gap.
2. **The heal-amount check does not run on reactions.** `healOk` is applied to traits only.
3. **A partial pick can duplicate a mechanic the sheet already has.** Vile Appearance (gaze-aura)
   was placed beside the familiar's fear aura with the same save, condition and immunity (audit
   high). The check is "the template is not already on the sheet", not "the mechanic is not".
4. **A flavor slot filled by a different call reads as nonsense.** On one fixed roll, Phobia was
   placed for "Hates being looked at" and reads "While the scroll-fed familiar can see being looked
   at within 30 feet". Its `{phobia}` fill came from an earlier template call's answer
   (`fillsT`), not from this request. Audit: high. Judge: yes.
5. **"Three phases" got Bloodied Burst** (partial) and was judged no. This is the one case behind
   stop rule 3's edge.
6. **The bugbear chief's Greataxe still grapples**, because Abduct needs a grappled target. This is
   the lead-pipe pass working as designed, but a greataxe holding someone reads oddly. If the owner
   would rather the hold move off the weapon (rename it, or give Abduct its own grab), that is a
   ruling.
7. **An unlimited teleport-as-movement** from the catch-up writer (section 4).
8. **Part 2's hats roll:** the template step refused an exact Light Fingers pick against the
   invented idea. Part 3 now places it (judged yes on 3 of 3 placements), so this is covered.

## Evidence

`BLOCKS-gm40-catalog-first-2026-12-09.md`, `BLOCKS-the-forty-catalog-first-2026-12-09.md`,
`CHECK-gm40-catalog-first-2026-12-09.md`, `CHECK-the-forty-catalog-first-2026-12-09.md`,
`BLOCKS-six-templates-arms-2026-12-09.md` and `BLOCKS-pick-at-catch-up-arms-2026-12-09.md` (every
arm sheet, block and trace), and `ARMS-six-templates-2026-12-09.txt` and
`ARMS-pick-at-catch-up-2026-12-09.txt`. The arms blocks files hold the familiar's Blink rolls from
before the Recharge fix. The three fixed rolls are in `smoke-out/` only, and are quoted above.

The previous round's GM blocks file and both its CHECK files, and the canary's previous blocks file
with its CHECK file, go in a separate commit. Older rounds since 29 November were never cleaned up;
I left them, as that is a call for Fable or the owner.
