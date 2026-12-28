# Work order: three small faults in the balance check

**From:** Fable, 27 December 2026. **For:** Opus. Kenji, the same day: "let's fix the small faults." The three were
listed in the homebrew report's section 7. Each was simulated on all 647 published monsters before this was written.

## 1. 2014 Contagion deals no damage

**The fault.** `src/data/spell-damage.json` has Contagion at 49.5 for 2024 only (11d8 Necrotic). The SRD 5.1 has the
spell too, and there it inflicts a disease and deals no damage. An edition the entry leaves out takes the other's
figure, so a 2014 sheet prices Contagion at 49.5.

**The fix.** 2014 Contagion is "deals no damage", not "unpriced": it must not be priced and must not be named as a
spell left out. The table needs a way to say a spell deals no damage in one edition (`_meta.not_damage` is for both).
Give it one, and check no other spell needs it: Contagion is the only entry priced in one edition whose other
edition's SRD has the spell without damage (the others are missing from that SRD, or deal the same damage).

**Measured.** One published number moves: the 2014 Mummy Lord, 155 → 145 (its Contagion round goes; Insect Plague
takes the slot). Kenji approved the published moves to date; this one is new and goes in the report for his word.

## 2. "Recharge 4–6" with an en dash is two uses, as with a hyphen

**The fault.** `gateFromName` (`reskin/damage-read.mjs`) returns the limit as written, and `novaUses` gives two uses to
exactly `'Recharge 4-6'`. The SRD 5.1 writes its Recharges with an en dash, so "Recharge 4–6" counts as one use.

**The fix.** The limit `gateFromName` returns has a hyphen whatever dash the name has (in `printCase`, where its
letter case is already made print's). The row's own name is untouched.

**Measured.** Three published rows carry it: the Air Elemental's Whirlwind, the Water Elemental's Whelm and the Blink
Dog's Teleport (no damage). No published damage figure moves, because neither Whirlwind nor Whelm beats its monster's
attacks twice. Homebrew copied from D&D Beyond always has the en dash, so it matters there.

**Watch.** `gateOf` is the generator's too (`reskin/templates.mjs`). Generated names use a hyphen, so nothing should
move; the replays prove it.

## 3. A legendary action's dice count only when they are damage

**The fault.** The legendary text read in `sustainedOf` sums every dice figure in the row. "The unicorn magically
regains 11 (2d8 + 2) hit points." counts as 11 legendary damage.

**The fix.** Count a figure only when it is damage: followed by "damage" (one word allowed between) or by one of the
thirteen damage types. That test already exists as `DAMAGE_FIGURE` in `format-2024/balance-check.mjs` (the left-out
line). Move it to `reskin/damage-read.mjs` and use the one definition in both places; do not write a second copy.

**Measured.** Three published rows are affected: the 2014 Unicorn's Heal Self, the 2024 Unicorn's Shimmering Shield
(temporary hit points) and the 2024 Aboleth's Psychic Drain. No published damage figure moves, since each monster has
a stronger legendary action. The 2014 count of "priced and weaker" legendary actions in `declared-damage.spec.js` (22)
will drop by one, and the 2024 count may move; say which rows.

**Not ordered:** the same test on an attack's hit ("Hit: 9 (2d8) Healing", one of D&D Beyond's 40). Leave it.

## 4. Proof and cadence

- One behaviour test a fault, on a finished sheet, each red with its subject taken out:
  - a 2014 caster whose only "damage" spell is Contagion: no spell round, and nothing named as left out; the same on a
    2024 sheet prices it
  - a row named "(Recharge 4–6)" with an en dash, which beats the attacks, is in two of the three rounds
  - a legendary "regains 11 (2d8 + 2) hit points" adds nothing; a legendary "takes 11 (2d8 + 2) fire damage" still does
- The Mummy Lord's move in `published-check-guard.spec.js` (its entry becomes `[50, 145]`) and in a moves fixture
  applied by `srd-data-orders.mjs`, as the last three orders did.
- Rebuild typical (`scripts/build-expected-values.mjs`). The Mummy Lord is at CR 15, which takes the business card, so
  nothing should move; report it if it does.
- `npx jest --maxWorkers=2 --silent` with a 2,400-second alarm and nothing else running; check `pgrep -fl jest`
  afterwards (an alarm leaves jest running) → `npm run build` → `npm run test:e2e:mocked` → `npm run test:e2e:gate` →
  both replays (parts 2 and 3 are in code the generator shares: if one moves, stop and report) →
  `scripts/measure-check-thirdparty.mjs`, with the third-party sheets that move listed.
- Report in `scripts/smoke-evidence/HANDOFF-check-three-small-faults-report-2026-12-27.md`. Kenji commits.

## 5. Also in this working tree, to commit with the build

Fable's bookkeeping of 27 December, no behaviour: Kenji's approval of every published move to date (the guard's
comment and a line at the foot of the three reports), and the one template card past the 2014 band's edge left as it
is, Fable's call at Kenji's word (`templates-2014.spec.js`).
