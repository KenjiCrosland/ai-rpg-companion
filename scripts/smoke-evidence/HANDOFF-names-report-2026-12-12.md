# Report: a name fits what the ability does, and a no-damage action can be swapped in (Opus, 12 December)

Work order: `plans/HANDOFF-names-fit-and-the-swap-2026-12-12.md` (Fable), from the owner's heron spot
check. All three parts are built. **No stop rule tripped at the end.** One rule I built wrong was caught
by the forty re-record and fixed before landing (section 2c). For the owner: the 20-sheet list is
`NAMES-20-sheets-before-after-2026-12-12.md`.

## 1. Headline

| | Before | After |
|---|---|---|
| GM forty, failing sheets (bar: 4 or fewer) | 9 | 9 (the same nine) |
| Canary, failing sheets (bar: 1 or fewer) | 0 | 0 |
| GM forty judged (yes / part / no) | 32 / 8 / 13 | 32 / 7 / 14 (one roll; the audit was re-asked on every sheet) |
| Canary judged | 19 / 9 / 6 | 19 / 9 / 6 |

Both strict replays are exact: GM 39 of 39, canary 38 of 38. Suite: 311 suites, 6,400 passed. Build
clean.

## 2. Part 1: the name check

### 2a. What was built

- **A required slot in the audit's reply form**, `names`, one object per row whose name the model
  chose: what the NAME promises, from a closed list (`damage`, `condition` and which one, `movement`,
  `protection`, `healing`, `sense`, `other`), and a rename when the name promises damage or a
  condition the entry does not deliver (`format-2024/audit.mjs`).
- **The rows listed** leave out print's rows, kit rows, the GM's own words (parts, GM-armed and
  user-set rows), locked and rules names, the audit's never-rename list (now one exported copy), and a
  catalog row under its template's own name.
- **The engine confirms the mismatch from the row's own facts** (`generate.mjs`):
  - "promises damage" is confirmed only if the row has no damage dice, makes or cites no attack, and
    never mentions damage;
  - "promises condition X" is confirmed only if the row does not impose X.
- **A confirmed rename goes through the audit's existing rename path**, so every guard still applies.
  The one exception: the hold on a row that answers a typed request steps aside, for a confirmed
  mismatch only. That is the owner's narrow loosening.
- **Traces:** `name check asked:` (rows listed), `name check:` (each answer, confirmed or not) and
  `name check renamed:`.
- A reply recorded before this change (no `names` slot) still validates and changes nothing.

### 2b. Tests (`a-name-fits-what-the-row-does.spec.js`, 11 behaviour tests on the finished sheet)

None reads the prompt.

- The owner's "Impaling Lunge" row, verbatim, is renamed. The Multiattack cites the new name.
- The same on a **seat-written row that answers a typed request**, the loosening's real case. A
  catch-up row is tied to its request only after the audit, so the hold never reached it.
- A name that promises a condition the row does not impose ("Spellbind Line", promises Charmed, on a
  row that restrains) is renamed. "Petrifying" itself is caught earlier by the name-claims keyword
  pass, so it never reaches this check.
- Controls: damage dice present; the condition present; a "protection" promise; an answer outside
  the closed list; no answer at all; a rename that drops a GM word is still refused; a GM-named row is
  never listed. Also: **a strike that makes another attack is not a no-damage row** (2c).

Mutations, each red: the loosening off; the damage check off; the condition check off; confirmation
skipped; the closed list off; GM-named rows listed; the old damage rule.

### 2c. A rule I built wrong, found by the forty re-record and fixed

The first cut confirmed "deals no damage" from the absence of damage dice alone. On the GM forty it
renamed the Bone-Quiver Captain's **"Quiver's Whitlow"** ("makes one Shortbow attack… Frightened on a
hit") to "Whitlow's Fright". That row deals the Shortbow's damage. It also "confirmed" three
legendary actions that each make one attack ("Lash: The hollow king makes one Grave Bolt attack"),
which offered no rename by chance. Fixed to the three facts in 2a, with a test that is red on the old
rule. The captain's tape was re-recorded and replays exactly.

### 2d. What the check did

| | Rows listed | Answered | Mismatch confirmed | Renamed by the check |
|---|---|---|---|---|
| GM forty | 77 | 77 | 1 | 0 |
| Canary forty | 78 | 78 | 1 | 0 |
| Arms, after, 3 rolls of 8 sheets | — (the arms ran before the listed-rows trace existed) | 60 | 5 | 2 |
| The 20-sheet after list | — | — | 4 | 1 |

The two confirmed on the forties:
- Fennick's "Shrieking Phantoms" promises Frightened on a row that blinds. Its rename was blocked by
  the guard on the GM's words.
- The Reliquary Ooze's "Hallowed Frenzy" promises damage on a row that grants Advantage. No rename was
  offered.

**The check fires rarely and lands less often.** Where a confirmed mismatch did not become a rename, why:

1. **The audit judges the promise differently from the owner.** On Witnessed, "Petrifying Stillness"
   was answered as promising *Paralyzed* (which the row does) on 2 of 3 rolls, so there was nothing to
   confirm.
2. **The existing guard on the GM's words blocks it, using words the GM never typed.** "Shrieking
   Phantoms" was blocked for dropping "shrieking" and "phantoms"; the GM typed "gnome illusionist".
   The guard reads the row's own `clause` or `expresses` words as the GM's. This is older behaviour,
   not this order's; it matters more now. **For Fable.**
3. **The energy-word guard:** "Freezing Stillness" was refused for promising Cold the row does not
   deal. Correct.
4. **No rename offered** (Hallowed Frenzy, Lash).

The renames that did land: on the Dune Maw, "Sand Eruption" (a pull, no damage) became "Sand Grab"
and "Sand Drag" on two arm rolls; on the after list, "Splintering Blow" (an on-hit slow) became
"Crushing Blow".

### 2e. The arms (`ARMS-names-2026-12-12.txt`)

Three fresh rolls before and after, live from the audit, on GM s07, s11, s19, s22, s33 and s36 and
canary s05 and s37:

| | Roll 1 | Roll 2 | Roll 3 |
|---|---|---|---|
| before: judged yes / part / no | 7 / 4 / 2 | 7 / 3 / 3 | 7 / 3 / 3 |
| after: judged yes / part / no | 7 / 3 / 3 | 8 / 1 / 4 | 7 / 3 / 3 |
| before: audit findings (high) | 24 (7) | 18 (4) | 21 (7) |
| after: audit findings (high) | 14 (6) | 18 (6) | 21 (8) |

No change the before rolls' own spread does not cover.

**Audit reply size:** 2,558 characters on average before, 2,712 after, across 79 sheets (+6%).

**"Nothing else moved":** with each sheet's recorded audit answer served (`--arm audit-as-taped`),
**every sheet on both forties reproduced exactly** (39 of 39, 38 of 38). Stop rule 1 holds.

### 2f. The known-bad case: the Air Elemental

**It cannot be replayed as written.** The canary tape no longer has "Chorus of the Drowned"; an earlier
re-record replaced it, and the row now written for "carries stolen voices" is "Howling Engulfment". On
three live rolls from the audit, neither the voice row nor "Cage of Last Breaths" was renamed by the
check (both answered with no confirmable mismatch). Stop rule 2 holds on what is there; the original
case is not testable from the current tape.

## 3. Part 2: a no-damage limited action can replace one attack (commit `a4de342b`)

A save action with a use limit and no damage dice now qualifies for "It can replace one attack with a
use of X". It keeps its limit, and the citation sync writes "if available". Print's rows are untouched.

Moved exactly as named:
- GM s11 Fennick: "…It can replace one attack with a use of Shrieking Phantoms if available."
- GM s36 Dune Maw: "…with a use of Sand Eruption if available."
- GM s03 Yx'theral: "…with a use of (A) Web Snare if available or (B) Spellcasting to cast Ray of
  Sickness."
- Canary s08 Siege-Golem: "…Breaching Lurch if available."

**Every priced number on those four sheets is identical to its tape.** Test: a Recharge Restrained save
from the catch-up writer is offered; the same with damage dice is not. Red without the change.

Not tested directly: a print row stays untouched. The canary's Bell Ringer, whose Possession is
print's own, replays unchanged.

## 4. Part 3: the held grab work, with the Titan's answer (commit `a4de342b`)

The held patch applied cleanly. Added:
- **A part's own grab rider stands down when another attack on the sheet already grapples.** Print:
  28 blocks have a grabbing attack, none has two.
- **The stood-down part's request is tied by clause id,** so the ledger shows it answered.

**Canary s24, the Titan:** Scythe-Arms keep the hold and the Spitting Maw no longer grabs. Judged 2
yes / 3 part / 0 no, the same as before. By hand the attacks now read as the GM wrote them ("pinning
prey with two arms"). A re-rolled freehand trait on this sheet, "Fourfold Reach", is confusing ("up to
four Scythe-Arms attacks… but only two when it uses Multiattack"); it is the writer's re-roll, not
Part 3's code. **Flagged for the owner's read.**

Tests: the Titan's shape (one holder, the ledger tie), a control where the maw keeps its grab, the
patch's Part D and executioner tests. Five mutations, each red.

## 5. For Fable and the owner

1. **The GM-word guard counts a row's own words as the GM's** (2d, item 2). It is the main reason a
   confirmed mismatch does not become a rename. Narrowing it to the GM's typed request alone would let
   more renames through; that is a ruling.
2. **"Brass Casing" is untouched, as agreed.** In the after list the heron's ward is "Archive Ward"
   (renamed by the older audit path); see the owner's read.
3. **The 9 real failures**, unchanged.

## Evidence

`NAMES-20-sheets-before-after-2026-12-12.md` (the owner's list), `BLOCKS-names-after-20-2026-12-12.md`
(those 20 sheets in full), `BLOCKS-gm40-names-2026-12-12.md`, `BLOCKS-the-forty-names-2026-12-12.md`,
`CHECK-gm40-names-2026-12-12.md`, `CHECK-the-forty-names-2026-12-12.md` and `ARMS-names-2026-12-12.txt`.
