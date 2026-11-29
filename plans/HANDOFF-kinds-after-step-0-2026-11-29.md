# Round two, second half — after Step 0: two fixes, restated from the code

Nov 29, 2026 · from Fable, for Opus (Claude Code), on `statblock-enhancments-part-2` at `5738f38`.

This file amends the handoff "Round two, second half: four fixes from data the engine already
holds" (27 Nov). Where the two differ, this one wins. Your Step 0 answers are in
`scripts/smoke-evidence/TRACE-kinds-2026-11-28.md` and I have checked them against the code.

**The short version:** build B3 as written and B1 in a new form. B2 is parked. Nothing else changes.

---

## 1. What Step 0 settled, and what I measured after it

Stopping at Step 0 was right. Both stops were real.

**One correction to your Q1.** The path call does not run after the readers. It runs beside the
route call: `StatblockGenerator.vue:1466` awaits `Promise.all([routedP, pathCapped])`. So where
`readPath` resolves a body, no reader type exists at all. The first point where the path's answer
and the route's type are both known is line 1467, just after that `await`.

**My rule for B1 was unsound, and I measured it before handing it on.** The 27 Nov handoff said to
refuse a body when "the route call's type and the sketch call's type agree with each other and
differ from the entry's type". Two things are wrong with that.

1. *The two readers are not two witnesses.* The sketch call is told the route's type in its prompt
   (`buildIdentityPrompt(…, { resolvedType })`, line 1523), and its own type is used only when the
   route gave none (`readProse`, line 1196). On the 46 sheets that stand on a print body, the two
   types differ once (gm40 s11).
2. *A type mismatch does not mean the body is wrong.* On the 24 twists across both forties, the
   route's type differs from the printed monster's on four:

   | sheet | body | print's type | route's type | is the body right? |
   |---|---|---|---|---|
   | gm40 s17 | Young Black Dragon | Dragon | Undead | yes — the GM typed "undead" |
   | gm40 s22 | Cat | Beast | Monstrosity | yes — a spell-eating cat the size of a horse |
   | gm40 s30 | Wyvern | Dragon | Humanoid | yes — a knight riding it |
   | gm40 s26 | Assassin | Humanoid | Plant | **no** — the GM typed "assassin vine" |

   Three right bodies for one wrong one. The rule as written would have turned "an undead cave
   troll" into a homebrew with none of the Troll's rows. The goblinoids add to it: print's Bugbear
   Warrior, Goblin Boss and Hobgoblin Warrior are Fey and the route calls all three Humanoid.

So type alone cannot decide. Position can do most of the work, and type is kept for the one place
position cannot.

---

## 2. B1, restated: a body found inside a longer name (s26)

`corpusEntry` (`path.mjs:132`) has four ways to find a body: an exact name, a 2014 exact name, a
corpus name *inside* what the call named (the variant rule), and an alias (`printAliasFor`).
B1 touches only the third.

**The rule.**

1. **The printed name ends what the call named** ("Cave Troll", "Dire Cave Troll"): the body
   stands. No type check. English puts the kind last, so a cave troll is a troll whatever else the
   GM says about it.
2. **The printed name comes first or in the middle** ("Assassin Vine", "Stone Giant Exile"): the
   body stands only when the route call's creature type equals the entry's type. If they differ,
   the sheet has no print body. If the route gave no valid type, or the route call failed, the body
   stands as it does today.
3. **Exact names and aliases are untouched.** Do not type-check the alias branch: "Bugbear"
   resolves to the Bugbear Warrior, which print types Fey and the route types Humanoid.

This is not a word rule. It reads the position of a closed-fact name inside the call's own answer,
and compares an enum from a call with a field of the corpus. No code reads what the GM's words mean.

**Where it goes.**

- `readPath` records two more things on its result: what the call named, and how the body was
  found (exact, tail, head or alias). It refuses nothing new. The pins at `path.spec.js:86-89` and
  `gm-register.spec.js:20` must pass unchanged.
- One pure function in `path.mjs` takes that result and the route's type and returns the settled
  result: either unchanged, or with `print_body` and `relation` cleared and one line added to
  `refused` that says what was refused and why.
- `StatblockGenerator.vue` calls it once, after the `await` at line 1466 and **before** `chooseLine`
  at line 1468, because `chooseLine` reads the path. A cleared body is re-dispatched; `dispatch`
  already falls to `homebrew` with no body at `path.mjs:437`. I read that line: it does not stay a
  twist with nothing to twist.
- The route's type is `creature_type` as `route.mjs:418` validates it. Use that validation. Do not
  keep a second list of types.
- A path decided by code (`by: 'code'`), a pinned path and a failed path pass through untouched.

**The cost, measured.** In theory a name with the printed monster first and a typed change of
nature loses its body. In practice the path call does not answer that way. I ran it three times each
on six phrasings (29 Nov, the reader calls' own settings):

| the GM types | the call named |
|---|---|
| a Stone Giant Exile, now undead | Stone Giant ×3 |
| Undead Stone Giant Exile | Stone Giant ×3 |
| undead stone giant exile who guards a mountain pass | Stone Giant ×3 |
| an undead cave troll | Troll ×3 |
| skeletal cave troll that rots what it touches | Troll ×3 |
| ghost of a stone giant exile | Stone Giant ×2, Ghost ×1 |

Eighteen answers, eighteen exact printed names, which this rule never touches. The call strips the
GM's extra words itself. The rule only meets a body when the call answers with a longer name the
data does not hold, which on the recordings is once in 13 named bodies: "Assassin Vine", a monster
of the full Monster Manual that the SRD lacks. So the rule is a net under a rare case, and the
cost above has not been seen once.

**Expected.** s26 becomes a creature with no print body: a Plant, with none of the Assassin's rows.
It misses early by design and is re-recorded alone with `--only 26` from the first call that misses.
No other sheet on either forty reaches a body by the variant rule. If the new function clears a body
on any sheet but s26, stop and show me the list.

---

## 3. B2 is parked (s06)

The data holds no Pixie, only a Sprite, so the rule cannot reach the sheet it was written for.
Treating "pixie" as the Sprite would be a word rule, and that is the owner's to allow, not ours.
Nib waits with the dwarf (s07) for the round that changes the path call's prompt. Build nothing
for B2, and write none of its three tests.

---

## 4. B3 stands as written (s12), with three notes

Section 4 of the 27 Nov handoff describes it: `typedFactsIn` reads armour named as the book names
it behind a word that says the creature wears it, and AC is set from the table.

1. **One copy of the table.** It exists and is complete at `checker.mjs:1386`. Export it and use it.
   Do not write a second one. The two files already import each other.
2. **Names.** "full plate", "plate armor" and "plate mail" are the table's `plate`. "leather armor",
   "hide armor" and "padded armor" are its `leather`, `hide` and `padded`. The bare words "plate",
   "hide", "leather" and "padded" set nothing.
3. **The Ogre's only clause is the head of the concept** ("Ogre — wearing full plate looted from a
   knight", filed descriptive). Tell me whether its kind changes, whether any prompt misses, and at
   which call. If s12 misses, re-record it alone from that call.

The Ogre's AC 13 is the chassis's figure, as you found, so nothing of print's is being overruled.
Expected: AC 18, since plate allows no Dexterity. The canary's Vashka types "in lacquered plate",
which is a bare "plate", so her sheet must not move.

---

## 5. Tests

Each test goes through the function the real sheet calls, and each is shown red with its change
taken out. Say in the report which function that is.

**B1** — through `readPath`, then the new function, then `dispatch`:

| the call named | route's type | result |
|---|---|---|
| Assassin Vine | Plant | homebrew, no print body, and the refusal is in `refused` |
| Stone Giant Exile | Giant | twist on the Stone Giant |
| Cave Troll | Undead | still the Troll — a name at the end is not type-checked |
| Assassin Vine | none | the body stands |
| Bugbear | Humanoid | still the Bugbear Warrior — an alias is not type-checked |

**B3** — as section 5 of the 27 Nov handoff lists them: the three wearing phrases set AC from the
table; "plated hide", "leathery wings", "takes the Hide action" and "collects plate armor from its
victims" set nothing. Add one through the declared-field path so the test shows AC on a sheet, not
only a fact from the reader. Round two taught us that a reader test can be green while the sheet is
unchanged.

---

## 6. Proof, stop rules, report

**What may change.**

| series | rows or top line may change on | everything else |
|---|---|---|
| gm40 | s12 (AC), s26 (rebuilt) | identical, apart from ledger entries |
| canary | nothing | identical, apart from ledger entries |

Then, as before: the closing refresh with `scripts/refresh-recording.mjs`, both strict replays
exact (39 of 39 and 38 of 38), and new blocks files `BLOCKS-gm40-kinds-2026-11-28.md` and
`BLOCKS-the-forty-kinds-2026-11-28.md`, each with its CHECK file. The file names keep the date the
27 Nov handoff gave them. The two facts blocks files of 27 Nov stay.

**Stop rules.**

1. Any canary sheet changes in a row or its top line.
2. Any gm40 sheet other than s12 and s26 changes in a row or its top line.
3. B1 clears a body on any sheet other than s26.
4. A re-recorded sheet loses its answer to a typed clause it had before. Do not stop for this, but
   put it at the top of the report, not in a table.

**What to report.**

1. For B1 and B3: what changed, where, the test, the red check, and which function the real sheet
   calls.
2. s12 and s26 in full, before and after. For s26, what it lost and what it gained.
3. Whether s12's head clause changed kind, and the call each re-recorded sheet missed at.
4. The scoreboard for both forties, asks and facts apart, beside round two's.
5. Suite, lint by rule for both forties, both replay verdicts after the closing refresh.
6. The commits, in order, counted from `git log`, with deletions in a commit of their own.

---

## 7. Standing orders

Section 2 of the 27 Nov handoff stands in full: the evidence rules, the list of files that stay,
and the rules carried from round two. This file is named from outside the round's report, so it
stays too.

Security, unchanged: `.env.local` is not read, by any tool or script. No edits to
`.claude/settings.json` or `.claude/settings.local.json` without the owner's word. No edits to
`src/` while a live run is going.

When you report back, I will rerun the suite and both replays, repeat the red checks, and read s12
and s26 myself before the owner sees them.
