# Audit: the maker's release gate

**For:** Kenji; then Opus for the fix order. **From:** Fable, 15 December 2026. **Audited:** `a9820543`. Report:
`HANDOFF-maker-release-gate-report-2026-12-15.md`.

**Verdict.** The gate is sound and does its job: it found two old bugs on its first run. Nothing in it is wrong. It
has three gaps against my order, and my own probes found three more small bugs, one of which loses data. Fix order:
`plans/HANDOFF-maker-gate-followups-order-2026-12-15.md`.

## 1. The gate holds

- **Stable.** Run three times in a row: `10 passed (24.0s)`, `10 passed (23.0s)`, `10 passed (22.4s)`.
- **Kept apart.** `test:e2e:mocked` and `test:e2e` list no gate test; the gate script lists its ten and nothing else
  (Opus's counts, which I did not re-derive: 263, 265, 10).
- **It would catch this session's bugs coming back.** I broke each fix and ran the whole gate
  (`scratchpad/audit3/mutate-gate.py`):

| Broken | Red journeys |
|---|---|
| The CR line follows the CR (the editor) | G1, G5, G9 |
| Skills, 2014 saves and Passive Perception follow a score | G1, G2 |
| Passive Perception follows a CR change | G1 |
| The Improved Initiative export's name | G1 |
| 2014 saves read in print's case | G4 |
| Free text added with Enter | none |
| The CR line on a new blank sheet | none |

  The two it misses are covered by the regular suite (`maker-picks.spec.js` checks Enter while the box has focus;
  `maker-blank.spec.js` reads a new blank's row). In the gate, G1's next click leaves the box, which adds the text
  anyway, and G1 sets a CR before any row is read.
- **Opus's two fixes are right.** The Improved Initiative name and the print-case saves are both real and old.

## 2. Three gaps against the order

1. **G5 never fills the template's signature slot.** The order named it ("the name, the signature attack, the
   'every' blanks"). The word "signature" does not occur in the gate. The regular suite tests the slot alone; no
   journey carries it through a save, a CR change and the encounter tool.
2. **G1 step 5 does not read the damage after STR rises.** The order said the to-hit and the damage follow; only the
   to-hit is read. And step 7's hit point check reads only "60" in each export, not the dice.
3. **Four journeys do not end on the balance check** (G5, G7, G8, G10). The order asked every journey to. G5 ends in
   the encounter tool, which is right for it; the other three could read it.

## 3. Found by my probes (none is the gate's fault)

### 3.1 A 2014 saving throws line with the abilities spelled out loses its saves (data loss)

A pasted or hand-typed line "Constitution +6, Wisdom +4":

| | Result |
|---|---|
| The save checkboxes | CON and WIS show unticked, at their plain modifiers |
| The balance check | Reads no saves at all |
| DEX ticked | The stored line becomes "DEX +4": Constitution and Wisdom are gone |
| CON raised 16 to 20 | "Constitution +8, Wisdom +4": this one reader knows the full names |

Print and the big sites write "Con +6", so this is a rare input. But one reader of the line knows the six full names
and the other three do not, and the result is a silent loss on Save.

### 3.2 A 2014 paste drops "Initiative +1 (11)" without a word

A 2014 sheet has no initiative, so there is nowhere to put it. It is neither kept nor named: not under "not read",
not under "unplaced". The paste reader's promise is to name what it does not keep.

### 3.3 The Improved Initiative export misnames two skills and drops negative numbers

- "Sleight of Hand +5" exports as the skill "Hand"; "Animal Handling" would export as "Handling".
- A negative save or skill ("Int -1") is left out.

Old code, the same file the gate found the missing name in.

## 4. For Kenji, unchanged

A pasted Spellcasting row is plain text and cannot be opened in the spell form (Opus's finding 3). A feature to
weigh, not a bug.

## 5. The follow-ups (`70ab4f86`): sound, and two more bugs in the Improved Initiative export

Report: `HANDOFF-maker-gate-followups-report-2026-12-15.md`. Gate rerun by me: `10 passed (24.9s)`.

**What holds**

| Checked | Result |
|---|---|
| Every 2014 saves line the SRD converts to (120), read and written back | 0 changed |
| "CON +6; WIS +4", "con+6,wis+4", "Constitution +6 and Wisdom +4", each with DEX then ticked | All saves kept, in the line's own words |
| The Improved Initiative export over all 329 SRD sheets in both editions (658): the name and every skill | 0 wrong |
| The Foundry and Markdown exports over the same sheets: crashes, and the CR | 0 and 0 |

**Two bugs, both old, both in `convertToImprovedInitiative.mjs`** (the same file the gate found the missing name
in, and my last audit two more):

1. **A fractional CR exports as a whole number.** CR 1/4 exports as "4", CR 1/2 as "2", CR 1/8 as "8". On print:
   156 of the 658 exports are wrong (every monster below CR 1, in both editions). A goblin-sized monster arrives in
   Improved Initiative as CR 4.
2. **The export throws when hit points have no dice.** A pasted block with "Hit Points 45" stores "45"; the export
   reads the dice with no check and stops with an error. Foundry and Markdown export the same sheet without
   trouble.

Four bugs in one small file in one day says it was never run against real sheets. The fix order asks for that run
as a test: every SRD sheet, both editions, name, CR, hit points, skills and saves.

**Small**

- The paste result says of a 2014 block's initiative: "Not placed in any ability: … Add it in the editor." A 2014
  sheet has nowhere to add it. It should say it was left out, and why.
- A note on a saves line ("Con +6 (+8 while raging)") is dropped when any save is ticked, because the line is
  written again from its saves. Print has no such line (0 of 120). No action asked.

## 6. The export build (uncommitted when audited): sound

Report: `HANDOFF-maker-export-report-2026-12-15.md`. Its three specs rerun by me: `Tests: 20 passed, 20 total`. The
gate: `10 passed (31.2s)`.

| Checked, with my own script and not the new test | Result |
|---|---|
| Improved Initiative over the 329 SRD 5.2 sheets in both editions (658): name, CR, hit points | 0 wrong (156 before, on the CR) |
| The same export over our 2014 SRD file (327 sheets, a corpus the new test does not run) | 0 threw, 0 CR wrong |
| A blank sheet in each edition, the caster template at CR 20, a pasted CR 1/8 creature | All export; "1/8" stays "1/8" |
| A 2014 paste's initiative | In `leftOut`, not among `unplaced` |

Our own sample of Improved Initiative's format (`src/data/improved-initiative-format.json`) names saves "Dex" and
"Con", so the change from "DEX" to "Dex" in the last build matches their format. Nothing to fix.
