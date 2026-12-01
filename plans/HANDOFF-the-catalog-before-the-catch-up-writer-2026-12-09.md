# Work order: the catalog before the freehand catch-up writer

**Fable to Opus, 9 December. Do not start until the owner says go.**
Read first: `scripts/smoke-evidence/PROBE-templates-2026-12-09.md` and
`scripts/smoke-evidence/PROBE-writer-loss-2026-12-08.md`.

**The owner's direction (9 December):** more templates, and stay away from free writes. This order
replaces the one that put a free sentence on the save and strike forms; that idea is parked as the
last thing to try (section 8).

Three parts, in this order, each committed before the next.

## Part 1 — two checks the catch-up call lacks (certain; no prompt changes)

1. **A row that promises a list it does not write.** Madame Zolga got "Card Sharp: … can take 3
   legendary actions, choosing from the options she has available", with no options anywhere. The
   one-row writer's landing refuses this (`listS`); the catch-up call's landing does not. One copy
   of the check, used in both places. A refused row does not ship and its request stays open.
2. **A row the writer says heals must name its amount.** "Oath Harvest" shipped "regaining Hit
   Points" with no amount: the amount check finds a heal by reading the text and knows "regains"
   but not "regaining". Do not widen the reader. In `healOk`, a row whose `heal_when` is `its_turn`,
   `damage_it_takes` or `a_death` **is** a heal whatever its wording, and must carry `{dmg}` and a
   trigger or limit. The text reader stays as the fallback for a row with no answer.

Tests, each red with its subject removed: the Card Sharp row as recorded on
`fixtures/recordings/gm40-2026-11-25/28-madame-zolga.json` is refused at the catch-up landing; a
list written out in the row passes; the Oath Harvest row (quote it from
`BLOCKS-credit-check-arms-2026-12-08.md`, with `heal_when: "a_death"`) is refused for naming no
amount and passes with `{dmg}`. Strict replays find the tapes that move (expect Madame Zolga);
re-record those alone.

## Part 2 — six templates, offered through the pick only

As the four of 6 December were: `pick_only`, no key words, in `shapes.mjs` with their tags and
mechanic stamps in `templates.mjs`. Texts as probed
(`scripts/smoke-evidence/PROBE-templates-candidates-2026-12-09.json`); the engine fills `{braces}`.

| id | Name | Section | Text | Print |
|---|---|---|---|---|
| `turn-of-fate` | Turn of Fate | reaction | *Trigger:* A creature the creature can see hits it with an attack roll. *Response:* The attacker rerolls the attack roll and must use the new roll. | invented; cousin of Parry |
| `mist-form` | Mist Form | reaction | *Trigger:* The creature takes damage. *Response:* The creature becomes a cloud of mist until the start of its next turn. While in mist form it can't take any actions, speak, or manipulate objects, it can enter an enemy's space and stop there, it can pass through any space air can pass through, and it has Resistance to all damage. | the Vampire's Shape-Shift mist form; the trigger is invented. Check the Resistance clause against print's full sentence and keep print's exceptions |
| `light-fingers` | Light Fingers | trait | Once on each of its turns when the creature hits a creature with a melee attack, it can take one object weighing 10 pounds or less that the target is wearing or carrying but isn't holding, and it can then move up to half its Speed without provoking Opportunity Attacks. | invented |
| `drowning-grip` | Drowning Grip | trait | A creature Grappled by the creature is suffocating unless it can breathe water. | Water Elemental's Whelm; Darkmantle's Crush. `host_imposes: 'Grappled'`, as `crushing-hold` |
| `siege-monster` | Siege Monster | trait | The creature deals double damage to objects and structures. | Earth Elemental, Kraken, Tarrasque, Treant, word for word |
| `bloodlust` | Bloodlust | trait | When the creature reduces a creature to 0 Hit Points with a melee attack on its turn, it can make one {melee_name} attack as a Bonus Action. | invented |

`mist-form` every round is strong. Give it a limit print would recognise (Recharge 5-6 in the name,
or 2/Day) and say which you chose and why; the reaction it costs is not enough of a price for
Resistance to all damage.

Tests as for the four: each renders at a low and a high band; all six are in the pick's list and in
no ordinary seat's list; `drowning-grip` is offered only where an attack row imposes Grappled;
`bloodlust` only where the sheet has a melee attack; the catalog-wide tests (provenance, invention
ledger, roles, mechanic stamps) by their designed paths.

## Part 3 — a pick the seats could not take is placed before the catch-up call writes

### The problem

The pick names a template for a request and then, most of the time, nothing uses it. Only an exact
pick is acted on, and only if one of the two signature seats is free for it. On the recorded
forties the pick named a template for 23 requests; 4 were placed. `blink` was called exact for
"teleports short distances" and no seat could take it. `slowing-strike` was called partial for
"slows on hit" for a reason that is not one ("it must be added as a rider"). Both requests end
undone, or go to the freehand catch-up writer.

### What to build

At the catch-up point, after the sort and the credit check and **before** the catch-up call:

1. For each request on the catch-up list (`catchUpList`), in order, look at what the pick said for
   it. If the pick named a template that was on its list, with fit **exact** (and it was not placed
   in a seat) **or partial**, try that template for the request.
2. "Try" is the engine's own rendering and landing, with no second call: the template must still be
   legal on the sheet as it now stands (the same legality the pick's list used, `host_imposes` and
   the rest), must not already be on the sheet, and must land where its section lands (a trait or
   reaction by the section's own rules; a rider by `riderLandingOn` and the weld). If any of that
   refuses, trace why and leave the request for the catch-up call, as today.
3. A request answered this way is **not** handed to the catch-up call. It does not use up one of
   the catch-up call's two places.
4. The row is the template's own text and name (one mechanic, one name). It carries the request as
   its `clause` and says how it was tied: `clauseBy: 'pick'` for an exact pick, **`clauseBy:
   'pick-partial'`** for a partial one, so the ledger, the scoreboard and the credit check can tell
   them apart. A `pick-partial` row is not exempt from anything.
5. Only requests that reach the catch-up list are touched. A partial pick for a request some other
   row already answers is never used: 7 of the 16 partial picks on the forties were for requests
   that ended done anyway.
6. Trace: one line per request tried, saying the template, the fit the pick gave, and placed or why
   not.

### Tests (each red with its subject removed)

- A request on the catch-up list with an exact pick no seat took: the template's row is on the
  sheet, tied by `pick`, and the catch-up call is not asked for it.
- The same with a partial pick: tied by `pick-partial`.
- A partial pick for a request that is not on the catch-up list changes nothing.
- A template that is illegal on the sheet, already on it, or refused at its landing: no row, the
  request goes to the catch-up call, and the trace says why.
- With no pick, or a pick of `none`, the catch-up list is what it is today.

## 5. How it is judged

By arms on the judged scoreboard, after each part.

- **Part 1**: no prompt changes; re-record only the tapes that move.
- **Part 2**: the pick's prompt changes on every sheet that has one, by the six lines only. Prove
  it as last time (`pick-as-taped`: with the recorded pick served, every sheet comes out the same).
  Then the sheets the candidates were written for (GM s06, s20, s21, s28, s37; canary s08), three
  fresh rolls before and after, live from the pick.
- **Part 3**: the sheets with a named and unused template (GM s06, s19, s20, s22, s24, s26, s28;
  canary s08), three fresh rolls before and after, live from the pick. Report per arm: judged yes /
  part / no; every row placed at the catch-up point, in full, with its fit and the audit's
  complaints; how many requests the catch-up call was asked for (it should be asked for fewer).
- Then both forties re-recorded one sheet at a time, blocks files, CHECK files, the report.

### Stop and report instead of pressing on if

1. (Part 2) Any prompt other than the pick's changes, or any sheet changes with the recorded pick
   served.
2. (Part 3) Judged "yes" plus "part" on its sheets does not rise by more than the before arm's
   rolls differ.
3. (Part 3) A `pick-partial` row is judged "no" for its request more than one time in four (then
   "partial" is too loose to act on, and I would rather know).
4. A row placed at the catch-up point removes or replaces a row already on the sheet.
5. The fix seems to need a word rule.

## 6. Owner's decision

**D1. May a "partial" pick be used?** A partial pick is a catalog row that does the main thing the
GM typed and misses a detail ("takes an object on a hit" for "steals hats"). It is sound and
priced, and it is not exactly what was typed. Today such a request goes to the freehand catch-up
writer or stays undone. Fable recommends yes: it is the owner's own order of preference, catalog
before freehand, and stop rule 3 holds it if the partial rows turn out wrong. If the owner says no,
Part 3 uses exact picks only.

## 7. Not in this order

- **The idea drift** at the invent call ("a lantern that shows the truth" invented as a fear
  effect): six of thirteen failed writer rows. To be measured.
- **A weapon the GM typed that is not a known weapon** (Warden Halvek's ring of keys became the
  Gladiator's Spear). The owner has ruled the typed weapon wins; recognised weapons already do (15
  sheets, none replaced). One sheet in 77; a lead.
- "Can't leave the river" filed as a lack and never shown to the pick, though `bound` does it. The
  charge credited to the Lance. The amount rule that strips `{dmg}` after "restores". A reroll with
  no limit. The name-match deletion.

## 8. Parked: the free sentence

One validated free sentence on the save and strike forms recovered the request on 4 of 5 form
losses in a probe (`PROBE-writer-loss-2026-12-08.md`). The owner's word: the last thing to try,
after templates. Its build notes are in this file's history (commit `56999ae7`,
`HANDOFF-the-form-carries-one-sentence-2026-12-09.md`).
