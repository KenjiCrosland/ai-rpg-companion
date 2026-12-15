# Order: the Improved Initiative export, checked against every published monster

**For:** Opus, building. **From:** Fable, 15 December 2026. **Audit:**
`scripts/smoke-evidence/AUDIT-maker-release-gate-2026-12-15.md`, section 5. Small. **Not committed; commit on
Kenji's word.**

## 1. A fractional CR exports as itself

**The problem.** `convertToImprovedInitiative.mjs` reads the CR with `(\d+)\s\(`, so "1/4 (50 XP)" gives "4". On
print 156 of 658 exports are wrong (every monster below CR 1, both editions).

**Build:** the CR exports as the sheet has it: "1/8", "1/4", "1/2", "0", "5".

## 2. The export never throws on a sheet the tools can hold

**The problem.** Hit points without dice ("45") make the export throw; so would a CR with no XP in brackets.

**Build:** hit points with no dice export their number and empty notes; a CR with no brackets exports its number.
Whatever the sheet lacks, the export still produces a creature.

## 3. The guard: every published monster, both editions

A unit test that runs the export over all 329 sheets of `srd52-monsters.json`, as 2024 and converted to 2014, and
reads back: the name; the CR as print writes it; the hit points and their dice; every skill with its number; every
proficient save with its number. 658 exports, 0 wrong. (My probe, to start from:
`scratchpad/audit3`'s last script; today it reports 156 wrong on the CR and 0 on the rest.)

Do the same for the Foundry and Markdown exports (name, CR, hit points): they are clean today, 0 of 329, and the
test keeps them so.

Mutation proofs: the fraction fix taken out, red; the no-dice guard taken out, red.

## 4. The gate reads a fractional CR

G7's imp is CR 1. Make it CR 1/2 and read "1/2" in its Improved Initiative export (and the listed CR in the
library). Any other journey is unchanged.

## 5. The paste result's sentence for a 2014 initiative

Today: "Not placed in any ability: 1 passage: “Initiative +1 (11)” (top of the block). Add it in the editor." A 2014
sheet has no initiative to add. Give the initiative its own short sentence on the paste result: it was left out
because 2014 stat blocks have none (placeholder wording; Kenji's to change). It no longer counts among the
passages to "add in the editor". Test: the paste result names it (by test id), and the not-placed list does not
hold it.

## What comes back

A short report: the 658-export line before and after; the proofs; jest, the mocked e2e line, the gate's line. The
replays only if something under `statblock-generator/format-2024/` or `reskin/` changes.
