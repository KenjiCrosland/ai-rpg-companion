# Check of two rounds, and a probe: requests credited to a row that does not do them (Fable, 7 December)

## 1. Fable's check of Opus's two rounds

Reports: `HANDOFF-heal-answer-none-stands-2026-12-07.md`, `HANDOFF-the-scoreboard-is-judged-2026-12-07.md`.
Both accepted.

- **Tapes, from git.** Of the 52 tapes that changed since `2c408794`, 49 gained exactly one call, the
  judge, and nothing else. The other three are accounted for: Lady in the Reeds and Grumm were
  re-recorded in the heal correction (the Lady's sheet changed, Grumm's did not), and one tape lost a
  fire-and-forget enrichment call that is not compared. The judge is the last call on all 52.
- **Suite** 6,286 passed. **Both strict replays exact** (39 of 39, 38 of 38), judged from the tape.
- **The recorded judge against the hand verdicts:** 68 of 87, and 0 "yes" where the reader says
  "no"; reproduced with `score-tapes`.
- **The heal correction is what was ordered**, one line: an explicit `none` stands.
- **Mutations of Fable's choosing:** three of four went red. One did not: in the lint report, mapping
  the engine's "mismatch" to the judge's "no" instead of "part" changed nothing a test sees. A small
  gap; in the next order's tests.
- Opus's finding stands: **an ally heal the GM typed still cannot ship**, because an older rule
  keeps a row's `{dmg}` amount only after a verb on its list ("regains" yes, "restores" no). A word
  list deciding meaning. Ranked below.

## 2. How a request comes to be credited to the wrong row

The judged scoreboard says 24 of 88 typed requests are not done and 17 partly. For the 77 requests
the engine had tied to a row, by the kind of row (`node scripts/measure-credited-requests.mjs`; the
judge's verdict):

| The row the request was tied to | yes | part | no |
|---|---|---|---|
| a row the pick placed | 3 | 1 | 0 |
| a body or print row | 8 | 1 | 2 |
| a row the catch-up call wrote for it | 9 | 0 | 1 |
| a catalog row (receipt or handed) | 8 | 2 | 2 |
| **a weapon or body part the GM named** (and its weapon feature) | 12 | 9 | 2 |
| **a row the one-row writer wrote for it** | 4 | 4 | 9 |

Two things go wrong, and neither is the timing regex.

**A named weapon takes the whole request.** "Lance attack does extra 3d8 on a charge" makes a Lance
attack, and the whole request is marked done; nothing on the sheet charges. The same for "totem
that gives allies +2 to hit within 30 ft. spear" (a Spear), "gets a free bite when he drops
someone" (a plain attack called Free Bite), "kicks barrels" (a Kick), "Rapier and pistol" (no
pistol).

**The one-row writer writes a row "for" a request its forms cannot express.** Asked for an action,
it must answer in fields: an attack, or a save with a damage type, a condition and a push or pull.
"A lantern that shows the truth" became Lantern of True Names, a cone that frightens. "Commands
lesser swarms" became a poison save. "Carries stolen voices" became a pull and a hold. The name
carries the request and the rules do something else; the row is then credited with the request
because it was written for it. **Of 17 such rows, 4 do what was typed.** The catch-up call, which
writes free-text traits, does what was typed 9 times in 10 — and its rows are the ones the audit
flags most.

A credited request is closed: it is never offered to the catch-up call. On 8 of the 14 sheets
below, the catch-up call never ran at all, because the engine believed everything was answered.

## 3. Could the existing sort call check the credits? No

`scripts/probe-sort-credited.mjs`: the sort call's prompt, unchanged, asked about every request of
each sheet (the sheet as finished, less the catch-up call's rows; an approximation of what the sort
sees, said so in the script). Three rolls, 52 sheets. Of the 63 requests the engine had tied to a
row without the pick or the catch-up call:

| | Roll 1 | Roll 2 | Roll 3 |
|---|---|---|---|
| it would keep (says a row does it) | 25 | 24 | 28 |
| … of which the reader says yes | 19 | 21 | 22 |
| it would reopen (says it needs a row) | 22 | 23 | 23 |
| … of which the reader says **yes, it is done** | 8 | 5 | 6 |
| it would call "not something a row does" | 16 | 16 | 12 |

**A quarter to a third of what it reopens is already done** ("halberd", "nets and a hand crossbow",
"spits fire instead of webs", "cone of cold breath recharge 5-6", "curses trespassers"), each of
which would send the catch-up call to write a second row for it. And it files 12 to 16 real
requests as not something a row does. It was written and measured for requests with no row; it is
the wrong tool for this.

## 4. The judge's question is the right tool

The judge's prompt, on the tapes: of the 77 tied requests it calls 16 "no", on 14 sheets.

| The judge says "no" on a tied request | 16 |
|---|---|
| the reader says no | 10 |
| the reader says part | 6 |
| the reader says **yes** | **0** |

On the recorded roll it called none of the reader's 49 done requests undone; over the probe's three
rolls it did so once in 147.
Its "part" is not safe to act on (7 of 17 are a reader's yes), so only "no" would reopen a request.

The sixteen: steals one thing and runs · should not kill them · fights with a ring of keys · a
lantern that shows the truth · turns to mist when hurt · has a pet hyena that fights next to him ·
gets a free bite when he drops someone · kicks barrels · can reroll one attack against her per
round · the shark is a ghost · tolls for the dying · carries stolen voices · shoulders through
walls · commands lesser swarms · collects the oaths of dying knights · digests reliquaries.

**That is 16 of 88 typed requests (18%) marked done and not done, which today get no second
chance.** What a second chance yields can only be measured in the pipeline: the catch-up call has
two places a sheet, its rows are freehand, and these are the requests the first writer could not
express. The work order measures it by arms on the judged scoreboard.

## 5. Reproduce

```
node scripts/measure-credited-requests.mjs <gm40 strict replay> <canary strict replay> out.json
node --import ./scripts/alias-loader.mjs scripts/probe-sort-credited.mjs score \
  scripts/smoke-evidence/PROBE-credited-requests-sort-2026-12-07.json \
  scripts/smoke-evidence/LABELS-ledger-2026-12-07.json scripts/smoke-evidence/PROBE-ledger-judge-asks-2026-12-07.json
```

The table behind section 2 is `PROBE-credited-requests-table-2026-12-07.json`.
