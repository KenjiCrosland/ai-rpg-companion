# Work order: the Multiattack read's three gaps

**From:** Fable, 28 December 2026, late. **For:** Opus. Kenji's word the same night: "we might as well fill the gaps
while we're at it." **He posts tomorrow morning.** Section 7 says what to cut if the night runs short.

This follows `8b560958` (a Multiattack the form's reader cannot read is priced part by part,
`format-2024/routine-read.mjs`). Its audit found three gaps. Each is measured below.

Everything here keeps that order's rules:
- **Pricing only, on the page's copy** (`readRowsView`). Do not touch `readMultiattack`, `routineFromSentence`,
  `sustainedOf` or the linter. Both replays must reproduce exactly.
- **No word list.** Count words, the sheet's own row names and the sentence's joiners. "Twice" is a count (2).
- **Fail safe.** What cannot be read leaves the price as it is today.

## 1. An alternative in a later sentence

**The problem.** "The sulsha makes three attacks: one with its bite, one with its slam, and one with its tail spur.
Alternatively, it makes two bomb attacks." The read prices the first routine only: 26. Two bombs make 42.

**Measured.** 27 of the 1,094 third-party Multiattacks are written this way, and three in SRD 5.1 (Barbed Devil,
Glabrezu, Bandit Captain). The later sentence takes these forms:

| Form | Count | Example |
|---|---|---|
| uses a row twice | 22 | "Alternatively, it can use Hurl Moonlight twice." |
| makes attacks | 4 | "Alternatively, it makes two bomb attacks." / "…it can make four attacks with its longsword." |
| a count and a row's name, another verb | 1 | "Alternatively, it can throw two magma balls." |

**The fix.** A sentence after the routine that begins "Alternatively" or "Or" is an alternative routine.
- It is read as a routine when it gives a count and names attacks on the sheet:
  - by the part grammar the read already has ("makes two bomb attacks", "four attacks with its longsword");
  - a count followed by an attack row's name, singular or plural ("two magma balls");
  - an attack row's name followed by "twice" or "N times" ("use Hurl Flame twice").
- **A row that is not an attack is not priced here.** "Use Scalding Jet twice" names a save, which the damage read
  prices its own way. The first routine stands.
- **An alternative that cannot be read never fails the first routine.** The first routine stands, as it does today.
- The routine priced is the better of the two.

## 2. "Only one of which can be a bite"

**The problem.** "The vampire makes two attacks, only one of which can be a bite attack." The old fallback prices two
bites: 34. A bite and an unarmed strike make 25.

**Measured.** Four SRD 5.1 monsters and eight in the third-party sample.

| SRD 5.1 monster | Today | By its text |
|---|---|---|
| Vampire | 34 | bite 17 + unarmed strike 8 = 25 |
| Vampire Spawn | 26 | bite 13 + claws 8 = 21 |
| Wererat | 8 | two shortswords × 5 = 10 (its bite, 4, is the weaker) |
| Wereboar | 20 | tusks 10 + maul 10 = 20 (no move) |

**The fix.** "makes N attacks, only one of which can be [a / an / with its] X [attack]", where X is an attack on the
sheet: the best N attacks from the sheet's Actions with X used at most once. As lines: one attack chosen from every
attack in Actions, and N − 1 chosen from every attack but X. `linesOf` already prices a choice at its best.

If X is not an attack on the sheet, or the sheet has no other attack, the read fails and today's price stands.

## 3. Two rows in the SRD 5.1 file that carry the next row's text

**The problem.** In `src/data/srd-monsters.json`:
- **Lamia, Claws:** "…*Hit:* 14 (2d10 + 3) slashing damage. Dagger. *Melee Weapon Attack:* +5 to hit, reach 5 ft., one
  target. *Hit:* 5 (1d4 + 3) piercing damage." The Dagger's text is repeated inside Claws, so claws read 19 for 14.
- **Stone Giant, Multiattack:** "The giant makes two greatclub attacks. Greatclub. *Melee Weapon Attack:* +9 to hit,
  reach 15 ft., one target. *Hit:* 19 (3d8 + 6) bludgeoning damage."

Both monsters have the proper row as well (Dagger; Greatclub). **Measured:** these are the only two rows in the file
that hold a second attack line, or a Multiattack that holds one.

**The fix.** Correct the two rows as text, to the SRD 5.1's own wording:
- Lamia, Claws: "*Melee Weapon Attack:* +5 to hit, reach 5 ft., one target. *Hit:* 14 (2d10 + 3) slashing damage."
- Stone Giant, Multiattack: "The giant makes two greatclub attacks."

Do it the way the 15 December data order did (`plans/HANDOFF-srd2014-data-order-2026-12-15.md`): edit the text, never
re-parse the file. Expected: the Lamia 24 → 19 (claws 14 + dagger 5). Report what the Stone Giant reads before and
after.

## 4. Optional: the 2014 Medusa

"The medusa makes either three melee attacks--one with its snake hair and two with its shortsword--or two ranged
attacks with its longbow." It reads 18; its text gives snake hair 18 + two shortswords × 5 = 28. It is the only
sentence of its kind in the SRD and there is none in the third-party sample. Read it only if "either A--list--or B"
falls out of the rule cleanly. Otherwise leave it in the census.

## 5. Proof

1. **Each monster by name** (unit, in `routine-read.spec.js`), its sum written by hand: the Vampire 25, the Vampire
   Spawn 21, the Wererat 10, the Wereboar 20, the Lamia 19, the 2014 Barbed Devil still 22 (its "Hurl Flame twice" is
   20, the weaker), and a sheet written like the Sulsha (first routine 26, "Alternatively, it makes two bomb attacks"
   42). Third-party text stays out of the repo: write the Sulsha case as a synthetic sheet with its own names.
2. **Fail safe** (unit):
   - an alternative that names a save ("use Scalding Jet twice") leaves the first routine's price;
   - an alternative that names nothing on the sheet leaves it too;
   - "only one of which can be a gore" with no Gore on the sheet leaves today's price.
3. **The published guard:** every move named, before and after. Expected: the Vampire, the Vampire Spawn, the Wererat
   and the Lamia, plus whatever the Stone Giant and the Medusa do. **Kenji has approved in advance any published move
   that lands on the sum its own text states** (section 6). A move that does not is a bug: stop and report.
4. **Typical and the bands:** rebuild `src/data/expected-values.json`; report every typical value and width that moves.
5. **The template cards.** Kenji's ruling of tonight: a card with one number slightly over is fine while its overall
   verdict is "on target". If the rebuilt band puts more cards at the edge, add them to the list in
   `templates-2014.spec.js` and name them in the report. **If any card's overall verdict leaves "on target", stop and
   report.**
6. **The older guards:** a new moves fixture in `LATER_ORDERS`; the data correction through the 2014 data order's own
   helpers if they pin the file.
7. **Third-party:** before and after counts, and ten moved monsters picked at random checked by hand. Name the Sulsha's
   new figure.
8. **The census, again:** every Multiattack still on the old fallback in both SRDs, and every later-sentence
   alternative in the SRDs that names a row that is not an attack.
9. Each new test red with its rule taken out.

## 6. Cadence and commit

`npx jest --maxWorkers=2 --silent` (a 2,400-second alarm, `pgrep -fl jest` afterwards) → `npm run build` →
`caffeinate -dims npm run test:e2e:mocked` → `caffeinate -dims npm run test:e2e:gate` → both replays, each
`REPLAY: … reproduced EXACTLY`. No `src/` edits while a run is going.

Report in `scripts/smoke-evidence/HANDOFF-multiattack-gaps-report-2026-12-28.md`, leading with the moves.

**Approval:** if Kenji has answered Fable's question by then, follow his answer. If he pre-approved moves that land on
their text's sum, Fable audits and commits without waiting. If not, the moves wait for him.

## 7. If the night runs short

Cut in this order and say so in the report:
1. The Medusa (section 4).
2. The third-party hand-check (keep the counts).
3. Section 1's "a count and a row's name, another verb" form (one monster in the sample).

Do not cut section 2, section 3, the published guard, the typical rebuild or the replays.
