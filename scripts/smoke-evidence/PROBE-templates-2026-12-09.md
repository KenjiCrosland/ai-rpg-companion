# Probe: templates before free writing (Fable, 9 December)

**The owner's direction, 9 December:** more templates and stay away from free writes; the free
sentence on the save and strike forms (`PROBE-writer-loss-2026-12-08.md`, section 3) is the last
thing to try, after the catalog has had its turn. And: a weapon the GM typed wins over a printed
body's own weapon list.

## 1. What the 37 unfinished requests need

The judged scoreboard has 37 typed requests on the two forties that are not fully done (22 no, 15
part). Sorted by what would fix each, by my reading:

| What it needs | About | Examples |
|---|---|---|
| A new template for something GMs ask for in many forms | 9 | steals one thing; a free bite when he drops someone; can reroll one attack against her; turns to mist when hurt; drowning; shoulders through walls |
| A template the catalog already has, which did not land | 5 | teleports short distances; slows on hit; can't leave the river; extra damage on a charge; pulls 10 ft |
| Not a row-writing matter | 16 | a missing second weapon; "not actually a skeleton"; "not a priest"; the ring of keys |
| One-off fiction no catalog will hold | 7 | carries stolen voices; digests reliquaries; collects the oaths of dying knights; kicks barrels |

The five in the second row have five different causes (traced one by one): `blink` was called exact
and no seat could take it; `slowing-strike` was called only partial; "can't leave the river" is
filed as a lack and never shown to the pick; the charge was credited to the Lance; `hook-rider` was
refused at the weld. No single plumbing fix lands them.

## 2. The pick names the right template and calls it "partial"

On the recorded forties the pick named a template for 23 requests: 7 exact, 16 partial. Only an
exact pick is acted on. Of the 16 partial ones:

- 7 ended done anyway, by another row (so a partial pick must not displace what works);
- **3 ended not done**, with the template named and unused: `slowing-strike` for "slows on hit",
  `truth-aura` for "a lantern that shows the truth", `trample` for "shoulders through walls";
- 4 ended partly done; 2 were not requests.

And one exact pick was lost for want of a seat: `blink` for "teleports short distances".

The pick's reasons for "partial" are often thin. For "slows on hit" → `slowing-strike`: "the row has
no slowness rider on Slam, so it must be added as a rider". For "steals hats lol" → a steal
template: "not specifically hats".

## 3. Six candidate templates, put to the pick

`scripts/probe-new-templates.mjs` with `PROBE-templates-candidates-2026-12-09.json`: each recorded
pick prompt of both forties with the six lines added to its list and nothing else changed, three
rolls (123 calls, 210 verdicts, no errors; answers in `PROBE-templates-answers-2026-12-09.json`).
Drafted as traits and reactions, because picked traits and reactions have landed 4 times in 4 and
picked riders have not.

| Candidate | From print? | The request it was written for | Three rolls |
|---|---|---|---|
| `turn-of-fate` (Reaction): hit by an attack → the attacker rerolls and must use the new roll | no; print's cousin is Parry | "can reroll one attack against her per round" | exact, exact, partial |
| `mist-form` (Reaction): takes damage → a cloud of mist until its next turn | the Vampire's mist form, sentence for sentence; the trigger is new | "turns to mist when hurt" | exact, exact, partial |
| `light-fingers` (Trait): once a turn on a melee hit, takes one object and may move half its Speed freely | no | "steals one thing and runs" / "steals hats lol" | partial ×3 / partial ×3 |
| `drowning-grip` (Trait): a creature it grapples is suffocating unless it can breathe water | Water Elemental's Whelm, Darkmantle's Crush | "drowning" | partial, partial, none |
| `siege-monster` (Trait): double damage to objects and structures | Earth Elemental, Kraken, Tarrasque, Treant | "shoulders through walls" | partial once |
| `bloodlust` (Trait): on reducing a creature to 0 with a melee attack, one attack as a Bonus Action | no | "gets a free bite when he drops someone" | not testable: the request was credited to a weapon row and never shown to the pick |

**No candidate was called exact for a request it was not written for.** Two are exact for theirs.
Three are named every time and called partial.

## 4. What follows

1. New templates help only if they land. An exact pick lands when a seat is free for it; a partial
   one is never used. So the same order that adds templates should let a pick the seats could not
   take, exact or partial, be placed **at the catch-up point, before the freehand catch-up writer is
   asked**, and only for a request that still needs a row there. That is the owner's direction at
   the one place freehand still runs.
2. On the forties as recorded that would give a catalog row to about six requests that now end
   undone or freehand: slows on hit, teleports, the lantern, through walls, and with the new
   templates the steal and the drowning; the reroll and the mist go to their seats when one is free
   and to the catch-up point when not.

## 5. A typed weapon against a printed body

The owner's ruling: the typed weapon wins. Measured on both forties: the engine built attacks from
the GM's own words on 15 sheets, and print canon replaced none of them. Warden Halvek's "ring of
keys" is different: it is not a weapon the weapon table knows ("weapons answered: Key-Ring = none"),
so it was never registered as the GM's, and the name the naming call gave it was replaced by the
Gladiator's Spear. One sheet in 77. The ruling is recorded; the fix (an improvised weapon the GM
typed is registered as theirs) is a lead, not ordered.
