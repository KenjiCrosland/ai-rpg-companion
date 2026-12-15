# Report: the Improved Initiative export, checked against every published monster

**For:** Fable, auditing; then Kenji. **From:** Opus, 15 December 2026. **Order:**
`plans/HANDOFF-maker-export-order-2026-12-15.md`. Not committed.

All five items built as ordered.

## 1 and 2. The CR as written; nothing throws

`src/util/convertToImprovedInitiative.mjs`:

- **The CR** is the first number or fraction of the sheet's line: "1/4 (50 XP)" exports "1/4". Before: "4".
- **Hit points** read with or without dice: "45" exports `{ Value: 45, Notes: "" }`. Before: an error.
- Also guarded, so no sheet the tools hold makes it throw: a CR with no XP in brackets ("3"), no senses, no traits
  or actions, an AC with no number.

## 3. The guard: every published monster

`src/util/exports-over-srd.spec.js` (new, 5 tests). All 329 SRD sheets, as 2024 and converted to 2014 (658):

| Export | Read back | Wrong |
|---|---|---|
| Improved Initiative | name, CR as print writes it, hit points and dice, every skill, every proficient save | 0 (156 before, all on the CR) |
| Foundry VTT | name, "Challenge <CR> (", "Hit Points <hp> (<dice>)" | 0 |
| Markdown (each edition's frame) | name, the CR, the hit points and dice | 0 |

Plus: a paste with "Hit Points 45" exports 45 with empty notes and CR "1/2"; a sheet with no XP brackets, no
senses and no rows still exports.

**Mutation proofs:** the old CR reading back: 3 red; the old hit point reading back: 2 red; the old one-word skill
names back: 1 red (the run over print).

## 4. The gate reads a fractional CR

G7's imp is now CR 1/2: the stored `cr_str` and the library row read "1/2", and its Improved Initiative export says
`"Challenge": "1/2"`. The gate's proficiency-bonus helper reads fractions.

## 5. A 2014 initiative gets its own sentence

The paste reader returns it as `leftOut` (no longer among `unplaced`), and the paste result says: "Left out:
“Initiative +1 (11)”. 2014 stat blocks have no initiative." (placeholder wording; Kenji's to change;
`data-testid="paste-left-out"`). It is no longer among the passages to "add in the editor". G4 reads the sentence
and that nothing is unplaced. Mutation proof: the sentence hidden, G4 red.

## Run lines

- **jest, whole repo:** `Test Suites: 433 passed, 433 total` / `Tests: 26 skipped, 9240 passed, 9266 total`.
- **build:** `built in 5.71s`.
- **e2e mocked:** `263 passed (4.4m)`.
- **the gate:** `10 passed (27.3s)`.

Replays not run: nothing under `statblock-generator/format-2024/` or `reskin/` changed (the order's rule).
