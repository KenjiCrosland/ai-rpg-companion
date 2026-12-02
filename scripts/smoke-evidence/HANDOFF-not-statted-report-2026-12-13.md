# Report: say what was not statted, and a typed size survives a printed body (Opus, 13 December)

Work order: `plans/HANDOFF-say-what-was-not-statted-and-size-2026-12-13.md` (Fable), with Fable's amendment
after the first replay. Both parts are built. The first replay stopped on stop rule 3 (four sheets listed a
request the final judge had passed); Fable ruled on it and amended the order, and this report is the
finished round under the amendment. No prompt changed and no call was added.

## 1. Headline

| | Before | After |
|---|---|---|
| Requests the final judge did not pass, named on the card | 0 of 36 | **26 of 36** (GM 16 of 21, canary 10 of 15) |
| Sheets with a note | 0 | 23 (GM 13, canary 10); 30 entries |
| Sheets listing a request the final judge passed | — | 4: the four Fable read and accepted (2.1) |
| GM forty failing sheets | 8 | 8 (the same eight) |
| Canary failing sheets | 0 | 0 |

Both strict replays are exact: **GM 39 of 39, canary 38 of 38.** Unit suite: 315 suites, 6,434 passed. Build
clean. End-to-end, mocked: **82 of 82**, including the two new specs. **Cards changed on three sheets only**,
the three resized ones; every other difference is the note under the card.

## 2. Part 1: the note under the card

### 2.1 What it says

One or two lines under the sheet, in both editions, quoting the GM's own words only:

> Not statted: “kicks barrels”.
> May not fully match: “swings on ropes”.

- **"Not statted"** covers two cases:
  - no ability is tied to the request at the end (the ledger holds it open: the engine's own fact);
  - a "can't…" or "no…" request that removed nothing, which the credit check judged not done and gave a
    reason for.
- **"May not fully match"** means the credit check judged the request only partly done, and no ability was
  written for it afterwards.
- Four entries at most, "Not statted" first.

**The check's reason is never shown.** It is kept on the saved sheet (`generation.not_statted[].missing`) for
our reading. One reason on the first replay was checkably false: "no climbing" on a sheet reading "Climb 30
ft.".

**The four entries the final judge passed**, all "May not fully match", are the same four Fable read:
- "tabaxi assassin" (GM s08)
- "turns to mist when hurt" (GM s20)
- "drags fishermen under" (canary s02)
- "pinning prey with two arms" (canary s24)

Every entry is in section 5.

### 2.2 What was built (`reskin/generate.mjs`, `StatblockGenerator.vue`, `scripts/smoke-statblock.mjs`)

- **The credit check's verdicts are kept** (`generation.credit_check`), with the rows tied to each request at
  check time, so an ability written for it later can be told apart. Today only its counts were traced, and
  only a "no" was used.
- **An absence that removed nothing is recorded** (`generation.lacks_took_nothing`) where the flaw row is
  decided, beside the trace line that already said so.
- **One pure function, `notStattedFrom`,** runs last, after the ledger, and builds the list from those
  records and the ledger. It is saved on the sheet (`generation.not_statted`), so a sheet opened from the
  library shows it too.
- **The page shows it** under the card on both editions (`data-testid="not-statted"`).
- **The harness captures it with the card**, so blocks files and the critic see what a visitor sees.

### 2.3 One change to Fable's amendment, measured (please confirm)

The amendment listed every absence the engine recorded as removing nothing. On the canary forty that listed
two absences the sheet already honoured:
- "no magic at all" on a templar with no magic;
- "understands no Common".

Each removed nothing *because there was nothing to remove*. The Lady's "Can't leave the river" is the real
case: she flies at 60 feet. So an absence is now listed only when the credit check also judged it not done
and gave a reason:
- the Lady: "no", "…it has a 60 ft. fly speed". **Listed.**
- the templar: "no", with the reason "none". **Not listed.**
- Grumalk: never asked. **Not listed.**

A reason that is blank, "none" or "null" counts as no answer. That is a check on the answer's form, not a
reading of its meaning.

### 2.4 Tests

`what-was-not-statted-is-said.spec.js` has 13 tests.

- **On the builder's return values:**
  - an open request, a "part" and an absence are each listed;
  - a "part" answered later is not listed;
  - never listed: a "yes", the head, a descriptive clause, a lack still in the ledger, a typed fact;
  - an absence is not listed with a "none" reason, with no verdict, or with a pass;
  - the cap of four, and the order.
- **On the recorded sheets the critic read:**
  - the pixie (s06) names "steals one thing and runs";
  - the hunter (s31) names its request;
  - the Lady (s20) names "Can't leave the river";
  - Tobias (s04) names nothing;
  - s06's saved list equals what the builder makes from its records.

  Six mutations, each red.
- **End to end** (`tests/lifecycle/statblock-not-statted.spec.js`, two real recorded sheets as fixtures):
  - a sheet with both kinds shows both lines and keeps them after a reload;
  - a sheet with none shows no note.

No test reads copy or a prompt.

## 3. Part 2: a typed size survives a printed body

Print's size overrules the identity call's only near print's CR (`nearPrintCr`), or on a mounted body, whose
body is the mount. Moved, exactly as the order named:

| Sheet | Before | After | Checker |
|---|---|---|---|
| GM s14, the "whole house" Mimic, CR 9 | Medium, 130 (20d8 + 40) | **Huge**, 127 (15d12 + 30) | soft (reads CR 7) |
| GM s22, the familiar "the size of a horse", CR 6 | Small, 105 (30d6) | **Large**, 104 (19d10) | soft |
| GM s39, the crowned toad boss, CR 5 | Large | **Huge**, 97 (13d12 + 13); STR 16 → 18, so its attacks are +7 | clean |

- No canary sheet moved.
- Tests: `a-typed-size-survives-a-printed-body.spec.js` (3, on the finished sheet: the Mimic at CR 9 and at
  print's CR 2; the mounted wyvern rider keeps Large). Two mutations, each red.
- One older test in `generate.spec.js` changed: "a unicorn gone mad from grief" at CR 13 on the CR 5 Unicorn
  expected print's Large where the stub answered Huge. It now expects Huge, with a note pointing here.

## 4. Tapes

- 76 forty tapes were re-saved.
- **Only the three resized sheets changed a call** (their audit was asked live, because the size it reads
  changed). The other 73 gained only the new saved record.
- Three tapes were re-saved once more after the absence ruling in 2.3 (GM s20, canary s27 and s32), with no
  call changed.

## 5. Every entry on both forties

| Sheet | Line | The GM's words | Final judge | The check's reason (kept, never shown) |
|---|---|---|---|---|
| GM s06 Nib | May not fully match (part) | “steals one thing and runs” | no | Filch only makes a Needle attack and frightens the target; nothing steals an object, and nothing describes fleeing with it |
| GM s08 Sharptooth Whisper | May not fully match (part) | “tabaxi assassin” | yes | tabaxi traits (claws, climbing, cat's talents) not present |
| GM s16 Gelatinous Cube | Not statted (open) | “they fight for it” | no |  |
| GM s19 Warden Halvek | May not fully match (part) | “Now he's bound to the place and can't leave” | part | only restricts movement to 120 feet from the prison; doesn't actually prevent him from leaving the area |
| GM s20 Lady in the Reeds | Not statted (open) | “drowning” | no | no drowning or suffocation effect |
| GM s20 Lady in the Reeds | Not statted (lack) | “Can't leave the river” | no | no restriction against leaving the river; it has a 60 ft. fly speed |
| GM s20 Lady in the Reeds | May not fully match (part) | “turns to mist when hurt” | yes | reaction triggered by any damage, only 2/day, and the mist cannot pass through liquid |
| GM s21 Gorrak Splitjaw | May not fully match (part) | “Gets a free bite when he drops someone” | no | Bite is available anytime as a Multiattack option, not a free bite triggered when he drops someone |
| GM s22 Scroll-Fed Familiar | Not statted (open) | “casts random spells when it attacks” | no | spells aren't random and don't trigger on its attacks; it's a fixed force burst with a save |
| GM s22 Scroll-Fed Familiar | May not fully match (part) | “but it's been eating spell scrolls for 50 years” | part | eating spell scrolls has no effect on its attacks; the scroll-eating only shows as a burst attack |
| GM s23 Captain Iress Vane | Not statted (open) | “kicks barrels” | no | has no kick-a-barrel or terrain-use action |
| GM s23 Captain Iress Vane | May not fully match (part) | “swings on ropes” | part | climbing rigging, not swinging on ropes |
| GM s27 Oathfallen Reeve | May not fully match (part) | “lance attack does extra 3d8 on a charge” | part | extra 3d8 only on a charge, not triggered by charging |
| GM s28 Madame Zolga | Not statted (open) | “can reroll one attack against her per round” | no | no reroll of attacks against her |
| GM s30 Cliffroad Outrider | Not statted (open) | “mounted” | no | no separate mount presented; rider and wyvern merged into one creature |
| GM s30 Cliffroad Outrider | May not fully match (part) | “lance and shield” | part | lance present, but no shield/AC gear shown |
| GM s31 Skulktaker | May not fully match (part) | “invisible hunter with a shoulder cannon” | part | invisibility; Umbral Step only lets it Hide in dim light or darkness, and it has a Force Cannon rather than a shoulder-mounted one |
| GM s33 Witnessed | May not fully match (part) | “only moves when nobody is looking at it” | no | movement is Hidden/stealth-based rather than simply 'unwatched'; no rule that it cannot move while observed |
| canary s02 Bog Hound | May not fully match (part) | “drags fishermen under” | yes | does not drag the target underwater or pull it down; only knocks it prone |
| canary s04 Passing Bell Ringer | May not fully match (part) | “tolls for the dying” | no | Tolls as an area attack, not a bell toll that marks or foreshadows the dying; no dying/death trigger |
| canary s05 Air Elemental | Not statted (open) | “carries stolen voices” | no | The statblock has no stolen voices: nothing captures, stores, or replays voices; Cage of Last Breaths only heals and boosts damage on nearby deaths. |
| canary s08 Lashed Siege-Golem | May not fully match (part) | “shoulders through walls” | no | Lets it move through creature spaces, not break or pass through walls; no wall-breaking or object-damage row |
| canary s12 Plague Archon | May not fully match (part) | “commands lesser swarms” | no | It has no ability to command or summon lesser swarms; it only attacks with its own swarm attack. |
| canary s14 Heart of the Glacier | May not fully match (part) | “trailing a wake of killing cold” | part | The wake is only a 5-foot emanation at the end of its turn, not a trail left behind as it moves. |
| canary s23 Vashka the Red | May not fully match (part) | “fights from a shield wall” | part | Only a reaction pushing creatures back; no shield wall stance, shield wall allies, or defensive formation bonus |
| canary s24 Titan-Hollow Scythe | Not statted (open) | “a spitting maw” | part | a spitting maw that spits; Spitting Maw is a melee attack with no ranged spit |
| canary s24 Titan-Hollow Scythe | Not statted (open) | “carving with the others” | part | carving with the other arms while prey is pinned; no separate arms or attack against grappled foes |
| canary s24 Titan-Hollow Scythe | May not fully match (part) | “It fights by pinning prey with two arms” | yes | pinning with two arms specifically; grapple comes from the same arm that carves and only one attack |
| canary s29 Swarm of Funeral Bells | May not fully match (part) | “ring themselves over the dying” | part | no link to dying creatures; it's a ranged fear attack on any creature, not ringing over the dying |
| canary s30 Reliquary Ooze | Not statted (open) | “digests reliquaries” | no | nothing digests or destroys reliquaries; the ooze only senses consecrated relics and hurls acid, with no ability to consume or digest them |

## 6. Evidence

`BLOCKS-gm40-not-statted-2026-12-13.md`, `BLOCKS-the-forty-not-statted-2026-12-13.md`,
`CHECK-gm40-not-statted-2026-12-13.md` and `CHECK-the-forty-not-statted-2026-12-13.md`. Last round's two CHECK
files are superseded and removed. Its two BLOCKS files stay: they are the sheets the critic read
(`CRITIC-gm40-fable52-2026-12-13.md`).

## 7. Next

Per the order: Fable runs the same cold critic on the new GM forty once, and that read closes the generator
work. Then `plans/HANDOFF-generator-relaunch-release-1-2026-12-13.md`.
