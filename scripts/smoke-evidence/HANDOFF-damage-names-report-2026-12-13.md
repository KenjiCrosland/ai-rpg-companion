# Report: a damaging name gets a little damage, and the hot print rows (Opus, 13 December)

Work order: `plans/HANDOFF-damage-for-a-damaging-name-and-the-hot-print-rows-2026-12-13.md` (Fable), Parts 1
and 2 as trimmed. Both are built. **No stop rule tripped**, with one reading to check in section 4. For the
owner: `NAMES-20-sheets-before-after-2026-12-13.md`.

## 1. Headline

| | Before | After |
|---|---|---|
| GM forty, failing sheets | 9 | **8**: the Mimic and the Assassin are clear; the Bleeding Cuttings Vine is new (4c) |
| Canary, failing sheets | 0 | 0 |
| GM forty judged (yes / part / no) | 32 / 7 / 14 | 32 / 7 / 14 |
| Canary judged | 19 / 9 / 6 | 19 / 9 / 6 |

Both strict replays are exact: **GM 39 of 39, canary 38 of 38.** Suite: 313 suites, 6,418 passed. Build clean.
**Numbers moved on three sheets only**: GM s08 and s14 (Part 2) and GM s36 (paid, Part 1). Every other
difference against last round's blocks is a name the re-asked audit re-rolled.

## 2. Part 2: print's rows away from print's CR are priced with the round

- `priceTheRound` left out every row marked `print`. Now it leaves one out only where print's numbers are the
  right size: no printed head, or a printed head near print's CR.
- Its read of a hit counts an "—or N if …—" alternative once, as the larger. That read is now one exported
  function, `keepLargerAlternative` in `checker.mjs`, which the checker and the price pass both call.

| | Before | After |
|---|---|---|
| Mimic (CR 9, print CR 2): Bite | 22 —or 39— plus 13 Acid, three a round | 8 —or 16— plus 4 Acid; checker soft (reads CR 7) |
| Assassin (CR 6, print CR 8): Shortsword | 22 plus 17 Poison | 13 plus 9 Poison; checker clean |

The first replay with Part 2 alone moved exactly those two sheets; canary 38 of 38.

Tests: `print-rows-away-from-prints-cr-are-priced.spec.js`, on the finished sheet:
- The Mimic at CR 9 has a round within 85–120% of the card.
- At print's CR 2 the Mimic keeps print's Bite exactly.

Two mutations, each red.

## 3. Part 1: a damaging name is paid in damage, or renamed

### 3a. What was built

- **Three new slots in the audit's `names` form** (`format-2024/audit.mjs`):
  - `says_damage` (yes or no);
  - `damage_word`, quoted from the name and kept only if it is a word of the name;
  - `damage_type`, from the thirteen (`facts.mjs`, one list).
- **The two facts, corrected, in one exported function** (`nameCheckFacts`):
  - "Deals no damage" now means: no attack made or cited, does not fire on a hit, and never says "damage". No
    dice fact.
  - "Condition missing" now requires that the row does not even name the condition.
- **Remedy A, paid.** A row is paid half of the biggest whole hit the Multiattack offers, save for half, when
  all of these hold:
  - the name says damage, with a valid quote;
  - the row deals no damage;
  - it is an action the Multiattack offers in an attack's place;
  - it is a save with a Failure;
  - it is not print's;
  - no other limited save with damage stands (the checker's `novasOf`, imported).

  The damage type is the call's, or the replaced attack's if the call gave none. The arithmetic is one copy
  (`halfAHitOffered`, `payHalfAHit`), now shared with the older "idea about damage" floor.
- **Remedy B, renamed:**
  - A rename that keeps the quoted word is refused.
  - **Ruling R:** a confirmed rename is guarded by the GM's typed words only.
- **Traces:** `name check: … says damage ("…")`, `name check paid:`, `name check not paid:` (with why),
  `name check yes ignored:`, `name check rename refused —`.

### 3b. Tests

`a-damaging-name-is-paid-in-damage.spec.js`: 16 tests, on the finished sheet or the facts function. None reads
the prompt.

- **The owner's row, verbatim:** half the hit in Piercing; Restrained, Recharge and "if available" kept.
- "Skewering Hold" is paid.
- With no type given, the attack's own type is used.
- The 2014 shape carries the damage.
- **Controls:**
  - a quote not in the name;
  - an answer of "no";
  - a row that already deals damage;
  - a reply recorded before this change;
  - a body with no Multiattack;
  - a sheet that already has a damaging Recharge save (renamed, not paid);
  - a rename that keeps the word.
- **The three rows last round read wrong:** "Boiler Vent", "Splintering Blow" and "Welded Shut".

Ten mutations, each red. One survived at first (the "Multiattack offers it" check); I added the no-Multiattack
test, and it is now red too.

`the-checker-reads-prints-forms.spec.js` reads the Mimic's recorded tape, so its expected Bite was updated to
the re-recorded numbers (16 + 4).

### 3c. On the forties (re-recorded, then strict)

| | Rows asked | Answered | Says damage | Confirmed | Paid | Renamed by the check | Yes ignored |
|---|---|---|---|---|---|---|---|
| GM forty | 77 | 77 | 28 | 3 | **1** | 2 | 0 |
| Canary | 78 | 78 | 41 | 8 | 0 | 0 | 1 |

- **Paid:** GM s36, the Dune Maw: "Sand Eruption (Recharge 5-6) … *Failure:* 10 (3d6) Thunder damage, and the
  target is pulled up to 5 feet … Prone. *Success:* Half damage only." The price is half of the Bite (19). The
  checker reads the sheet clean, so the predicted checker cost of zero holds.
- **Renamed:**
  - GM s11: "Shrieking Phantoms" (blinds) became "Blinding Phantoms". Ruling R let it through.
  - GM s25: "Totem of Striking" (heals 19) became "Totem of Mending". Healing dice no longer count as damage.
- **The canary's 8 confirmed mismatches changed nothing:**
  - Six are traits or legendary actions, which are not payable: "Wave Slam" and "Seismic Stomp" (Prone, no
    damage), "Foundry Breaker", "Caustic Trail", "Death-Bell Toll" and "Hallowed Frenzy".
  - One, "Cut from the Herd" (the Dire Wolf), is on a body with no Multiattack.
  - One, "Fen Curse", promises Poisoned on a row that does not poison.
  - On all eight the call offered no rename. The guard did not block them; the call left the rename empty.
- **Yes ignored:** "Lightblade". The quote "blade" is half of a one-word name, so it is not a word of the name.
  The row deals damage anyway.

### 3d. The arms (`ARMS-damage-names-2026-12-13.txt`)

Three fresh rolls before (HEAD) and after, live from the audit.

**The eight forty sheets of last round's arms:**

| | Roll 1 | Roll 2 | Roll 3 |
|---|---|---|---|
| before: judged yes / part / no | 7 / 2 / 4 | 7 / 3 / 3 | 7 / 3 / 3 |
| after: judged yes / part / no | 7 / 4 / 2 | 7 / 3 / 3 | 7 / 3 / 3 |
| after: says damage / paid / renamed by the check | 7 / 1 / 1 | 7 / 1 / 1 | 6 / 0 / 1 |

- "Sand Eruption" was paid on 2 of 3 rolls, both in Bludgeoning; on the third the call read it as "other".
- "Petrifying Stillness" was renamed "Paralyzing Stillness" on 1 of 3. On the other 2 the call read it as
  promising Paralyzed.

**The four herons** used a new replayable tape (section 5). On this tape the herons' offered abilities are
strikes that make a Beak attack, so nothing could be paid. The judged counts are inside the before rolls'
spread.

**The model's judgement, for Fable's hand read:**
- Every no-damage save the Multiattack offers, with its answer, is listed at the end of each section of the
  arms file.
- On the after rolls, `says_damage: yes` fell on one such save, "Sand Eruption" ("Eruption"), 2 of 3 times.
  None of the other saves ("Shrieking Phantoms", "Lantern of True Names", "Petrifying Stillness", "Howling
  Engulfment", "Frightening Roar") got a yes. **Stop rule 4 holds: 0 unsupported yes on 18 answers.**
- On rows that cannot be paid, some yes answers look loose: "Hallowed Frenzy" ("Frenzy"), "Fen Curse"
  ("Curse"), "Death-Bell Toll" ("Toll"). They changed nothing, because none can be paid and no rename was
  offered.

**Audit reply size:** 2,712 characters on average last round, 2,939 now (+8%).

### 3e. The 20-sheet list (the owner's)

The same 20 prompts, beside last round's "After". **On this roll the check paid nothing and renamed nothing.**
Every name it read as saying damage ("Skewering Pin", "Wide Reaping Arc", "Gourd Scythe", "Chain") was on a row
that already dealt damage. The four renames on the list are the older audit's.

## 4. For Fable and the owner

1. **Stop rule 1, read strictly.** With the recorded audit answers served, 4 of 39 GM sheets differed:
   - s08 and s14, from Part 2;
   - s11 and s25, from ruling R and the corrected damage fact, applied to answers recorded last round.

   All four are this order's intended changes, so I read them as passing; canary 38 of 38. Your call if the
   rule meant something narrower.
2. **Only actions are paid.** The canary's legendary actions "Wave Slam" and "Seismic Stomp" (Prone, no
   damage) and the traits stay as they are unless the call offers a rename, and here it offered none. That is
   the order as written; whether legendary actions should be paid is a ruling.
3. **The Bleeding Cuttings Vine, GM s26, is new on the failing list.** The older audit rename re-rolled
   "Remembered Vein" into "Piercing Sap"; that path's element guard does not cover physical damage types, so
   the checker caught it. One instance. It is not this order's path, but the re-asked audit produced it.
4. **"Sand Eruption" was paid in Thunder on the forty roll** (Bludgeoning on the arm rolls). The type is the
   call's answer, so this is a judgement call, not a defect.
5. Deferred, as trimmed: alignment and languages (the Creeper and the Outrider), Bramwel's hammer, and the
   dragon's trait.

## 5. Files

- `reskin/generate.mjs`: the price pass; `nameCheckFacts`; `halfAHitOffered` and `payHalfAHit`; the name
  check's remedies and traces; ruling R in the word guard.
- `reskin/checker.mjs`: `keepLargerAlternative`, exported.
- `format-2024/audit.mjs`: the three new form slots and their reader.
- **Tests:** two new spec files, one updated.
- **Tapes:** 69 of 77 forty tapes re-recorded (8 came back identical).
- **New:** `scripts/smoke-batches/heron-cr4.json` and its tape `recordings/heron-cr4-2026-12-01T22-08-49`.
  The original `heron` batch leaves the CR unset, so it cannot be replayed; this copy fixes CR 4 so the
  herons can be armed. (Its first version used `concept`, which the harness reads as a blank form. Entries
  need `name`.)
- **Evidence:** `BLOCKS-gm40-damage-names-2026-12-13.md`, `BLOCKS-the-forty-damage-names-2026-12-13.md`,
  `CHECK-gm40-damage-names-2026-12-13.md`, `CHECK-the-forty-damage-names-2026-12-13.md`,
  `ARMS-damage-names-2026-12-13.txt`, `NAMES-20-sheets-before-after-2026-12-13.md`,
  `BLOCKS-names-after-20-2026-12-13.md`. Last round's forty BLOCKS and CHECK files are removed; nothing outside
  the folder names them.

## 6. Carried forward from the order (deferred by the owner's trim, 13 December)

Copied from the finished work order so its traces are not lost when the plan file goes.

### 6a. Part 3 (deferred, not in this order): alignment and languages agree (the Rimewake Creeper, the Cliffroad Outrider)

**Traced.** Two passes decide "does this creature think" and do not read each other.

- GM s24, the Creeper: `alignment by mind: "Neutral Evil" -> Unaligned — a Elemental the call reads
  as bestial at INT 3`. Its languages stay the donor's "Draconic".
- GM s30, the Outrider ("wyvern rider knight"): `print canon alignment: Neutral -> Unaligned — the
  Wyvern's`, then `languages defaulted for sapient: Common`.

Print, measured: of 124 Unaligned creatures, 120 have no language, 3 understand one and cannot
speak, 1 speaks.

Build, both from the mind read the call already gives (`options.mind`), no new question:

1. Where the alignment is made Unaligned by mind (line 6661), the languages become "None", unless
   the GM's typed words name a language.
2. Where the languages are defaulted for a sapient creature (line 10888) and the alignment is
   Unaligned, the alignment is lifted the way the existing rule lifts it for a thinking creature
   (line 6664). A creature the engine has just ruled can speak is not Unaligned.

Expected: both leave the failing list. The Outrider keeps "Large Dragon"; whether a knight on a
wyvern heads on the knight or the mount is a routing question, carried.

### 6b. Part 4 (deferred, not in this order): Bramwel's hammer (GM s07)

Carried from the grab report, not re-traced: the call answered "warhammer" for the slot, the
throw-and-return template then rewrote the row into a ranged-only throw, and the `warhammer` stamp
stayed. A template that writes its own weapon (`owns_weapon`) clears the stamp. Confirm on the trace
before building; if the cause is different, report it instead.

### 6c. Part 5 (deferred, not in this order): the Young Black Dragon's trait (GM s17)

"Carrion Wake" was written by the seat writer with its save as prose ("must succeed on a DC 15
Constitution save or spend its action retching"). The engine's own lint named it when the row was
written (`lint: save-unrollable`), the audit filed four findings on it, one high, and it shipped
unchanged. A second one shipped on the 20-sheet list (the Pumpkin King's "Rooted Harvest": "stab the
creature for Piercing damage" with no number). 2 of about 95 sheets.

The owner's standing ruling: a flagged free row is repaired, not dropped. Fable did not find a
repair line on this sheet and did not trace why. **Trace why no repair ran on a row with a high
audit finding and a lint finding, and report the cause and a proposed fix. Do not build it in this
order.**

### 6d. Carried forward, not in this order

- **The Gelatinous Cube at CR 5** fails three ways on one sheet: print's trait text keeps its own
  "DC 12" beside the sheet's DC 16; it reads CR 2.5 (AC 8, 94 Hit Points); and the donor's Amorphous,
  Corrosive Form and Spider Climb stay on print's cube. All three must go for the sheet to pass.
- **The Lady in the Reeds:** "Can't leave the river" is filed as an absence (`lacks asked:`), removes
  nothing, and the catalog's `bound` template, which says exactly this, is never offered.
- **Witnessed:** "Petrifying Stillness" paralyzes. The call read the name as promising Paralyzed on 2
  of 3 rolls, so the name check has nothing to confirm.
- **The grab on a printed body:** "a dock enforcer with a lead pipe who grabs people by the collar"
  on the Gladiator still ships a Lead Pipe that grapples (again on the 20-sheet list, sheet 15).
- **Owed for release and not in the code:** the owner's ruling of 13 November that a request with no
  effect becomes one line on the card naming what was not statted; a cold read (the last on record
  is 13 November, 11 rejects of 40).
- **Also owed:** the idea drift at the invent call; Madame Zolga's "Card Sharp"; the heal-amount
  check on reactions; a reroll or a teleport with no limit; the catch-up writer copying an existing
  attack ("Drag Below" on the 20-sheet list is a plain attack that drags nothing); an anchor the
  call names "Anchor Fluke"; "Grab" as a plain name; the Titan's "Fourfold Reach"; the judge calling
  nonsense rows "yes"; the free sentence (parked: last thing to try); evidence files from 29 November
  to 8 December never cleaned up.
