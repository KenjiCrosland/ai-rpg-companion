# Report: a weapon the GM typed wins, and an aura knows it is an aura (Opus, 10 December)

Work order: `plans/HANDOFF-a-typed-weapon-wins-2026-12-10.md` (Fable). All four parts are built, plus
one checker fix the round needed. **No stop rule tripped.** One bug outside the order turned up and is
reported in section 6.

## 1. What was built

| Part | What | Where |
|---|---|---|
| 4 | **A weapon does not grapple, even off the weapons table** (the owner's Pumpkin King Scythe). The naming call's answer to "which weapon is it?" is kept on the row as a weapon, "none", or no answer. The grapple pass reads that answer first, then the row's weapon label. The hold stays when the GM asked for it (the row answers a request the call tagged `grapple` or `snare`) or another row needs a grappled target. The kept answer is removed once the pass has run, so saved sheets do not carry it. | `generate.mjs` (`aWeaponDoesNotGrapple`), `weapons.mjs` (`weaponAnswerKind`) |
| 1 | **An improvised weapon the GM typed keeps its name on a printed body** (Halvek's ring of keys, the dock enforcer's lead pipe). Two receipts: the row answers a typed request the call shaped as an attack, or the row's whole name is quoted word for word from the GM's words. Either one marks the row `gmArmed`, which the class-weapon pass already respects. Both the melee and the ranged renames check it. | `generate.mjs` (print-canon renames) |
| 2 | **The named-parts pass leaves a slot the call armed with a weapon the GM typed** (Captain Vane's pistol). Only a part of the same weapon may take that slot. The left slot is marked `gmArmed`, so the "one weapon, one rule set" rule no longer evicts it as a spare chassis row; that rule had removed the Pistol on the first replay. | `generate.mjs` (named-parts placement) |
| 3 | **The five aura templates declare their family** (`energy-`, `noxious-`, `truth-`, `gaze-`, `fear-aura`), so the existing exclusion sees a fear or gaze aura and refuses a second aura. | `templates.mjs` (`FAMILY`) |
| — | **The checker counts a `gmArmed` row as the GM's own**, not as a stray row. Without this, Halvek's kept Key-Ring was his third row outside print, and the print-rows check turned FAIL on the very sheet the fix repaired. | `checker.mjs` (`ridesOn`) |

No word list was added or widened. Every decision reads the naming call's own answers (the weapon
answer, `askShape`, `askMechanic`), the tie test, the weapons table, or a quote check. The quote
check is the same test as elsewhere: the words must appear in the GM's text.

## 2. Tests

Every new test was shown red with its subject removed: 16 mutations across the four parts, each red.

- `a-weapon-does-not-grapple.spec.js` gained 10 tests:
  - the owner's exact Scythe row under the call answers "glaive", "scythe" and "a great scythe";
  - an off-table weapon with no table label;
  - controls: "none" keeps the hold, a body part is untouched, a `grapple`/`snare` ask keeps the
    hold, another mechanic does not;
  - in the pipeline, the call's answer "pitchfork" reaches the pass.

  Mutations, each red: reading the table only, not capturing the answer, dropping the GM-ask
  exception, ignoring "none".
- `a-typed-weapon-wins.spec.js` (new, 12 tests):
  - Part 1: the Lead Pipe kept on the fighter path, with a control and a whole-word check
    ("Pipe" is not in "bagpipes"); the Key-Ring kept when tied to an `attack` request, with
    controls for another shape and for no tie; the ranged rename on the Skeleton (a "Rib Launcher"
    kept against print's Shortbow, with a control).
  - Part 2: Vane gets Rapier, Pistol and Kick; controls where the slot is not a typed table weapon,
    and where the GM never typed one.
  - The checker test.

  Mutations, each red: six on Part 1 (no tie, no quote, no word boundary, any shape, melee off,
  ranged off) and five on Part 2 (no reservation, no GM check, no mark, eviction of an armed row,
  the second loop ignoring the reservation).
- `a-typed-request-picks-from-the-catalog.spec.js` gained 3 Part 3 tests: a truth aura refused beside
  a fear aura placed just before it, a control, and all five declare the family. That frame's pick
  menu offers fear and truth auras, not gaze. Removing the declarations turns two red.
- `body-requirements.spec.js`: the invariant "a declared family is an engine name `sheetEngines`
  already emits" now lists `aura`, which it already emitted from prose.

Suite, run after the re-record: 307 suites, 6,362 passed, 26 skipped. Build clean.

## 3. The forties

Strict replays first showed which tapes move. **GM: 04, 19, 23, and 35 by a saved field only.
Canary: 39, and 14, 16, 34 by a saved field only.** Each was re-recorded alone, then both replays ran
exact: **GM 39 of 39, canary 38 of 38.**

Tobias Crane's first re-record caught a timeout on the credit check (section 6), so its tape had no
answer for that call. It was re-recorded once more and now replays exactly.

| Sheet | Before | After | Judged |
|---|---|---|---|
| 19 Warden Halvek | Longsword (renamed from "Key-Ring" via the Gladiator's Spear) | **Key-Ring**; Aura of Truth still there | "Fights with a ring of keys": no → **yes** |
| 23 Captain Iress Vane | Rapier, Kick (Kick took the Pistol's slot) | **Rapier, Pistol, Kick** | "Rapier and pistol": part → **yes**. "kicks barrels": no → no |
| 04 Tobias Crane | Net on the ranged slot, Hand Crossbow cloned | **Hand Crossbow on its slot**, Net cloned | "nets and a hand crossbow": yes → yes |
| 39 Vellick (canary) | three Handaxe attacks, and Riposte struck with the Handaxe | Handaxe and Shortsword both on slots; three Shortsword attacks, one may be a Handaxe; Riposte strikes with the Shortsword | both requests: yes → yes |
| 35, 14, 16, 34 | — | no text change; `gmArmed` on the cultists' Thrown Knife, `family: "aura"` on three aura rows | — |

| | Judged yes | part | no | FAIL blocks |
|---|---|---|---|---|
| GM forty, last round | 31 | 8 | 14 | 12 |
| GM forty, now | 32 | 8 | 13 | 12 |
| Canary, last round | 19 | 9 | 6 | 3 |
| Canary, now | 19 | 9 | 6 | 3 |

**Stop rules:**
1. Part 1 kept only Halvek's row on the forties. Holds.
2. Part 2 moved only sheets where the GM typed a table weapon (Vane, Tobias, Vellick, the cultists). Holds.
3. Part 3 removed no row. Halvek's Aura of Truth stays, because his Aura of Authority is a kit row
   with no template. Holds.
4. Part 4 changed no forty sheet. No body part lost its hold: Vine-Hand and the Gaff Hook keep
   theirs (see section 4). Holds.
5. No word rule. Holds.

## 4. The feature run: `weapon-grab`, three rolls

All 24 sheets are in `BLOCKS-weapon-grab-rolls-2026-12-10.md`. The attack rows, with every grapple:

| # | Typed | Roll 1 | Roll 2 | Roll 3 |
|---|---|---|---|---|
| 01 | pumpkin king | Vine-Hand **grapples** | Scythe-Vine, Gourd-Cask | Burning Fist, Crownstone Hurl |
| 02 | The Pumpkin King … great scythe | Scythe | Scythe | Scythe |
| 03 | a dock enforcer with a lead pipe | **Lead Pipe** | **Lead Pipe** | **Pipe** |
| 04 | a reaper with a scythe that drags the dying down | Scythe | Scythe | Scythe |
| 05 | an executioner … who seizes prisoners | Headsman's Axe, Warder's Grip **grapples** | Headsman's Axe | Headsman's Axe, Prisoner's Hook **grapples** |
| 06 | a drowned fisherman with a gaff hook that hauls people under | Gaff Hook **grapples** | Gaff Hook | Gaff Hook **grapples** |
| 07 | a jailer who binds intruders with a length of chain | Chain | Chain | Chain |
| 08 | a scarecrow with a pitchfork that pins its victims | Pitchfork **grapples** | Pitchfork | Pitchfork **grapples** |

Why each grapple stands:
- **Vine-Hand:** the call answered "none"; it is a body part.
- **Warder's Grip and Prisoner's Hook:** the catch-up writer wrote them for "seizes prisoners", a
  request the naming call tagged `grapple`.
- **Gaff Hook:** the call answered "none", and "hauls people under" is tagged `grapple` anyway.
- **Pitchfork:** the trace says `weapon keeps its hold: … the GM asked for the hold ("pins its
  victims")`. On roll 3 the call answered "trident", which goes through the same path.

**No weapon grapples unless the GM asked.** The dock enforcer keeps its typed weapon on all three
rolls; on roll 3 the naming call named it just "Pipe", which the quote check still finds.

**The owner's exact case was not reproduced live.** A scythe only grapples when the sheet stands on
a body that grabs, and none of these 24 did. It is proven on his pasted row in the unit tests, under
three call answers.

## 5. Read by hand

- **Halvek's Key-Ring** is 26 (5d8 + 4) Bludgeoning. That is the budget's die, because a ring of
  keys is not on the weapons table; the order said not to invent one.
- **Vane:** "kicks barrels" is still judged no; the judge wants barrels. On one of two live replays
  the credit check reopened it and the catch-up writer wrote "Barrel Kick", a second copy of Kick
  (lint `duplicate-entry`, audit-renamed to "Barrel Bash"). The recorded roll does not have it. This
  is the catch-up writer copying a row, not this order's code, but Part 2 makes Kick a copy rather
  than a slot, so watch it.
- **Tobias:** his Net is now a copy beside the Hand Crossbow, rather than holding the ranged slot.
  The judge calls the request done on both versions.

## 6. Found, not fixed

1. **The AI client's timeout handler throws.** In `src/util/ai-client.mjs` (around line 321), a timed-out
   request raises a browser `AbortError`, whose `message` cannot be changed, and the handler assigns
   to it. So a timeout surfaces as `TypeError: Cannot set property message of … which has only a
   getter`, thrown from inside the `catch`. That probably skips the retry and the provider bookkeeping
   that follow. It is the shared client, so every tool is affected. Seen once this round (Tobias's
   credit check). The fix is small: throw a new `Error` that carries the old one, instead of
   assigning to it. Not in this order; for Fable or the owner.
2. **Card Sharp still ships on Madame Zolga**, as before.
3. The order's section 8 list is unchanged.

## Evidence

`BLOCKS-gm40-typed-weapon-2026-12-10.md`, `BLOCKS-the-forty-typed-weapon-2026-12-10.md`,
`BLOCKS-weapon-grab-rolls-2026-12-10.md`, `CHECK-gm40-typed-weapon-2026-12-10.md`,
`CHECK-the-forty-typed-weapon-2026-12-10.md`, and the probe from before the build,
`BLOCKS-weapon-grab-probe-2026-12-10.md`.
