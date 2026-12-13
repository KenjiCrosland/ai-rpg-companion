# Report: stage 6, Part E (a Multiattack that swaps in another attack, priced)

**For:** Fable, auditing; then Kenji. **From:** Opus, 11 December 2026. **Order:**
`scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md`, section 11, Part E. The owner said yes to the measured table
("ok keep going", 11 December; the table is `HANDOFF-generator-fields-part-e-measured-2026-12-11.md`). Not committed.

## 1. What changed

- **`reskin/damage-read.mjs`, `sustainedOf`:** where a Multiattack with fields is priced by its lines, a `replace` that
  points at an attack row is a swap: the routine adds what that attack does over the weakest single attack in the lines,
  when that is more than nothing. Returned as `swap: { row, gain }`. An area row the Multiattack lets replace an attack
  stays `replaceAoE`'s, read from the sentence as before.
- **`format-2024/spell-damage.mjs`:** the swapped-in attack carries its amount on the attack round's rows (`swap`), and
  its note; Part B's exception in `readRowsView` is gone, so these five are read like any other.
- **`components/balance-words.mjs`:** the note "The routine swaps one attack for this: 9 more a round."
- **`src/data/expected-values.json` rebuilt.**

## 2. What moved

Exactly the five the measurement named, to its figures: **Ice Devil 99 → 81, Werebear 34 → 31, Wererat 16 → 14,
Weretiger 24 → 23, Werewolf 24 → 23.** No other sheet of the 736. The Dragon Turtle, Roc and Wereboar (and the recorded
Hired Hand) swap in an attack no stronger than the one it replaces and read as before, with no swap note.

**The typical figures are now Part A's table exactly:** 2024 CR 2 back to 15 (Part B alone had made it 16), CR 5 34,
CR 6 45; the 2024 band 0.69 to 1.42. With CR 2 at 15 again, the Merrow and the Saber-Toothed Tiger (22) sit just outside
the band and the Sea Hag (11) just inside: the 2024 calibration count goes 217 → 216 inside (rich CRs 135 → 134). The
stored Overall tallies go back to Part A's (2024 on 259 → 258).

## 3. Tests

New, `format-2024/__tests__/swap-priced.spec.js` (7):

1. Exactly the five move, to their figures; every other sheet reads what it read before.
2. The Ice Devil reads 81 typed, read into fields, and with its Multiattack made by the form; the Tail's note says it
   adds 9 a round; the Ice Spear is priced three times at 24.
3. The Dragon Turtle, Roc and Wereboar read as before, with no swap note.
4. On the Pit Fiend's mixed routine (Bite 18, two Claws 26, Mace 43), swapping in a 60 swaps out the Bite: 113 + 42.
   **No SRD monster tests this**: each of the five makes one kind of attack, so "the weakest" and "the strongest" are
   the same row. The first mutation proof (swap out the strongest) stayed green until this case was added.

Mutation proofs (each filter unmutated first, all PASS): the gain not added, RED (tests 1 and 2); no swap note, RED
(test 2); a swap that adds nothing counted, RED (test 3, 3 failed); the strongest swapped out, RED (test 4).

Earlier tests updated with dated notes: the five specs that merge Part B's moves now merge Part E's too
(`fixtures/dpr-moves-swap-2026-12-11.json`); Part B's own test now expects the five at Part E's figures, CR 2 unchanged
and the high edge 1.42; the balance check's 2024 calibration count, with the three monsters named.

Jest: 350 suites, **7,122 passed** (and the mixed-routine case after it). Build clean. `npm run test:e2e:mocked`: **214 passed**. Replays, with the swap in the read the generator's checker shares: GM forty **39 of 39** exactly, canary forty **38 of 38** exactly, so it stays shared.
