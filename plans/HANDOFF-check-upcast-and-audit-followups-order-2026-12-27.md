# Work order: spells cast above their level, and the audit's four follow-ups

**From:** Fable, 27 December 2026. **For:** Opus. Kenji's yes of the same day to both spell rules below and to this
order. Follows `plans/HANDOFF-balance-check-homebrew-order-2026-12-27.md` (built, `92ad4325`) and its report's
section 10.

## 1. The rule: a spell is priced at the level it is cast at

Today every spell is priced at its own level, whatever the sheet says.

**Part A. The sheet writes the level.** "*Fireball* (level 4 version)" is priced as Fireball cast at level 4.
- Print's own notation: 30 of the 330 SRD 5.2.1 monsters write it, 57 times on damage spells the table prices. The
  Archmage's Cone of Cold is cast at level 9 and its Lightning Bolt at 7; the Ancient Red Dragon's Fireball at 6; the
  Mage's Fireball at 4.
- The reader drops the note today (`namesIn` in `format-2024/spell-damage.mjs` strips every parenthesis). Keep the
  level from a note of exactly this form, "(level N version)"; any other parenthesis is dropped as now.
- A level below the spell's own is ignored.

**Part B. The sheet lists slots.** "8th level (1 slot)" may be spent on any priced spell of that level or lower, as
today, and the spell is priced **at the slot's level**. Today it is priced at its own level, which borrows one half of
the rule. 12 SRD 5.1 monsters have slots (Acolyte, Androsphinx, Archmage, Cult Fanatic, Druid, Guardian Naga,
Gynosphinx, Lich, Mage, Mummy Lord, Priest, Spirit Naga).
- A spell with no "at higher levels" text gains nothing. Prismatic Spray is one: the archfey fixture keeps 72.
- Each slot is still used once; nothing else about the three best rounds changes.

**The numbers.** `src/data/spell-damage.json` gains, for each damage spell that scales, what one casting deals at each
higher level, per edition, from the spell's own SRD text. `scripts/srd-source/srd-api-spells-2014.json` already holds
`damage_at_slot_level` for most 2014 spells: a starting point, to be corrected by hand exactly where the base figures
were (Scorching Ray gains a ray, Magic Missile a dart, Flame Strike only its fire part, Flame Blade every two levels).
Read the 2024 figures from the SRD text. A spell whose text has no scaling has no entry. Cantrips are untouched.

**The page.** A round priced above the spell's level says so: "Fireball, level 5" in the damage working and the row's
tag. The spell form's note beside a spell (`spellNote`, `spell-edit.mjs`) must agree with the check for a spell that
carries a level note. If the form has no way to write a note, say so in the report; do not build one.

**Measure first.** Before any `src/` change, simulate both parts on all 647 published monsters and list every one
whose damage moves, with before and after, in the report. 2024 monsters can only rise. Kenji approves the list; it
goes in `published-check-guard.spec.js` as the last order's moves did.

**Then:** rebuild typical once (`scripts/build-expected-values.mjs`), report every typical number and band edge that
moves, and carry the moves to the older guards the way `fixtures/homebrew-order-moves-2026-12-27.json` and
`srd-data-orders.mjs` do.

**The generator.** Its own table (`SPELL_DAMAGE_AVG`, the base figures) must not change. Its checker reads the page's
three best rounds, and 35 recorded sheets in the two forties carry a "(level N version)" note, so this is the part
most likely to move a replay. Both replays must reproduce exactly. If one moves, stop and report which sheet and why;
do not re-record.

## 2. The audit's follow-ups

**F1. The left-out line names damage only.** `leftOut.rows` (`balance-check.mjs`) names any row with a dice figure
that no read counts. The 2014 Unicorn reads "Not counted: Charge and Healing Touch (3/Day). Edit the sheet to say what
each counts as", and Healing Touch heals. Name a row only when a dice figure in it is followed by "damage" (a damage
type between them allowed), on the reader's own copy, where bare dice already have their averages. Measured: 82 rows
named on published sheets, about 12 of them healing or temporary hit points. The row's tag in the editor and its
"Say what it counts as" link stay as they are.
- Test: the 2014 Unicorn names Charge and not Healing Touch; the emu still names Fiery Rejuvanation and Wing Flap.

**F2. The full check fits the side panel.** At 1280 × 720 in edit mode the archfey fixture scrolls 25 px: an
arithmetic finding and a left-out line together. The 3 December rule is no scrolling. In the narrow panel, shorten
the line to a count with the names in its tooltip ("6 spells not counted"), as the typical number carries its range.
- Test: the existing fit test in `tests/lifecycle/statblock-edit-feedback.spec.js`, run on the archfey fixture too.

**F3. Rendered tests.** Nothing mounts the new line or the tiles' tooltips; the words are tested as strings. Add to
`__tests__/BalanceDetails.spec.js`: a sheet with a left-out row shows `damage-left-out` with the check's own text, and
the Defense and Offense tiles carry `defense-leaves-out` and `offense-leaves-out` with theirs. One end-to-end
assertion on a pasted fixture that the line is visible in read mode.

**F4. Docs.** `src/tools/statblock-maker/CLAUDE.md`: under "Rules that stand", what the check counts from a pasted
sheet and what it names instead (bonus-action attacks counted, a bonus-action save named, "counts as 0", defense not
weighed by Kenji's ruling), and the two measuring scripts. `src/tools/statblock-generator/CLAUDE.md`: one paragraph
that the linter's attack and DC readers are the generator's gates and the check has its own (`expected-values.mjs`).

## 3. Not ordered

Waiting on Kenji, from the last report: his word on the 54 published moves; the five 2014 template cards at the band's
edge; 2014 Contagion priced at 2024's damage; "Recharge 4–6" with an en dash counted as one use; a legendary action's
healing dice counted as damage.

## 4. Proof and cadence

Behaviour on finished sheets, each test red with its subject taken out. For part A: the 2024 Mage, Archmage and
Ancient Red Dragon read their noted levels, and the wizard fixture's "Fireball (level 4 version)". For part B: a 2014
caster with a 5th-level slot and Fireball as its best spell reads Fireball at level 5; the archfey keeps 72.

`npx jest --maxWorkers=2 --silent` (perl alarm, never a head pipe) → `npm run build` → `npm run test:e2e:mocked` →
`npm run test:e2e:gate` → both replays → `scripts/measure-check-thirdparty.mjs`. No `src/` edits while any of them
runs. Report in `scripts/smoke-evidence/HANDOFF-check-upcast-and-audit-followups-report-2026-12-27.md`, with the
Details panel of the Mage and the archfey before and after. Kenji commits.
