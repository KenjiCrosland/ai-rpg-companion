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
