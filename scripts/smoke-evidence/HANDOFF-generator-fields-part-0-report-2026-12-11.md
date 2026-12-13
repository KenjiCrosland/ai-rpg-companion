# Report: stage 6, Part 0 (three small debts, tests only)

**For:** Fable, auditing; then Kenji. **From:** Opus, 11 December 2026. **Order:**
`scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md`, section 4. No product code changed.

1. **The Details test covers both mounts of the sheet bar.** `tests/lifecycle/statblock-edit-feedback.spec.js`: the
   wide-screen test now runs on a 2024 sheet (Tobias) and a 2014 sheet (Captain Iress Vane). Proof: unmutated, 2
   passed; with `:panel-shown` taken off the first mount in `StatblockGenerator.vue` (the one a 2014 sheet uses), 1
   failed, 1 passed (the 2014 case red, the 2024 case green, as expected). The second mount's proof was the original
   one (taken off both: red).
2. **The three skips without a test now have one each**, in `format-2024/__tests__/declared-damage.spec.js` ("counted
   once, the rest of the reads"). Each compares a declared row as written with the same declared row whose words no
   read fits; they read the same only if no read looks at the words.
   - the eye-ray table: a "fires three rays" row typed onto the Pit Fiend (no SRD monster has one);
   - the spell block: the 2024 Mage's Spellcasting row, on the page's read, and on the engine's (`sustainedOf().nova`
     becomes null);
   - an option under a limited breath: the 2014 Adult Brass Dragon's Fire Breath, under "Breath Weapons".
   Proofs: each filter unmutated PASS (1 passed); each guard removed RED (1 failed): the ray guard, the page's spell
   guard, the engine's spell guard, the menu-option guard.
3. **`scripts/measure-action-forms-roundtrip.mjs` runs again.** It crashed on the spell block's kind
   (`spellcasting`), added on 7 December; added to its list of kinds. Nothing it measures changed.

Jest: 348 suites, **7,104 passed** (4 new). `npm run test:e2e:mocked`: **214 passed** (1 new). Build and replays not
run: no file under `src/` other than a test changed.

The mutation helper in the scratchpad had been cleared; rewritten, and it now reports RED when the run prints a
failure even if the command exits 0 (a shell wrapper's exit code once hid one).
