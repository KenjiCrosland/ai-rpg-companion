/**
 * THE REPAIR CALL (step 7; was the authoring call of step 5). After the template path, the model authors one row per UNCLAIMED clause INTO THE FORMS (reskin/forms.mjs)
 * and never writes a number: damage types from the closed list, conditions from the closed list, targets from the closed
 * shapes, a save's DC and every die from the engine. The chassis contributes budget and shape only. Flavor is welcome as
 * its own field; mechanics are forms. One cross-row reference per sheet is asked for — a rider one row applies and another
 * row exploits — which is where the old blocks' interlock came from.
 */
/**
 * WHAT AN AURA MAY HAND OUT (2026-11-19). Print's own two, and two no stronger. A condition that
 * stops a creature acting is not offered as something that fires on everyone, every round, for
 * free — print does not write one and neither do we.
 */
/**
 * THE FIELDS A REACTION'S SAVE HAS — ONE LIST (fault 4, 2026-11-20).
 *
 * Three places told the model a Reaction's save carries `damage`, and none of them mentioned
 * `movement`, which the parse has accepted since 18 November. A Reaction's save deals no damage by
 * the owner's ruling, so the model was being offered a field the gate refuses and denied one it
 * accepts — and it learned the rule only from the last refusal, when there is no third ask. 9 of
 * the 18 seats that ended empty ended exactly there.
 *
 * The prompt and both redirects read this, so the three cannot drift again. Same cure as the
 * skeleton's.
 */
export const REACTION_SAVE_FIELDS = ['stat', 'trigger_by', 'target', 'condition', 'movement', 'success'];
export const reactionSaveSpec = () => `${REACTION_SAVE_FIELDS.join(', ')} — a Reaction's save hands out a condition or a forced movement and deals NO damage`;
/**
 * THE SAVE BOX ITSELF, written once (fix C, owner 2026-11-20). The first ask offered a Reaction
 * only `trigger` and `response`, with nowhere to put a saving throw — so a Reaction that forces
 * one was written as prose inside "response" and refused for exactly that. Three of the probe's
 * nineteen refusals were the warder's "Hold the Line", failing on every roll because the form had
 * no box for what the idea is. The redirect then showed the proper box, which is why the fix made
 * for fault 4 could only ever help on the second ask.
 *
 * The arrows are lazy, so STATS and CONDITIONS below are in scope by the time this is called.
 */
const REACTION_SAVE_FIELD_SPEC = {
  stat: () => `one of ${STATS.join('/')}`,
  // WHO SETS THE REACTION OFF (the owner's spot check, 13 December). The Headless Horseman's "The Quarry
  // Remembers" fired "when the headless horseman hits a creature" and aimed its save at "the triggering
  // creature" — the horseman. The hint below said the target is "usually" that, and the writer followed it
  // 37 times in 60 recorded reaction saves. A reaction answers ANOTHER creature's act; print has 19 reactions
  // with a trigger and none set off by the monster's own act. The call says which, and the engine acts on it.
  trigger_by: () => '"another" if another creature\'s act sets this reaction off, "itself" if this creature\'s own act does (its hit, its kill, its move)',
  target: () => 'as a save row writes it: "the triggering creature" is the creature whose act set the reaction off',
  condition: () => `one of ${CONDITIONS.join('/')} or null`,
  movement: () => '"pushed up to N feet" | "pulled up to N feet" | null',
  success: () => 'one sentence or null',
};
/**
 * THE WHOLE SENTENCES OF A TEXT THAT FIT ITS CAP (13 December). Text within the cap is kept as written; past it,
 * the sentences that fit are kept and the rest dropped; if not even the first fits, the field is empty. Never a
 * cut mid-word: "…until it finishes a Lon." shipped on a reaction when its Success text met a hard 120.
 */
export const wholeSentences = (v, max) => {
  const t = typeof v === 'string' ? v.trim() : '';
  if (t.length <= max) return t;
  const parts = t.match(/[^.!?]+[.!?]+(?:["”’)]+)?\s*/g) ?? [];
  let out = '';
  for (const p of parts) { if ((out + p).trim().length > max) break; out += p; }
  return out.trim();
};
export const reactionSaveObject = () => `{ ${REACTION_SAVE_FIELDS.map((f) => `"${f}": ${REACTION_SAVE_FIELD_SPEC[f]()}`).join(', ')} }`;
export const AURA_CONDITIONS = ['Poisoned', 'Frightened', 'Charmed', 'Prone'];
export const DAMAGE_TYPES = ['Acid', 'Bludgeoning', 'Cold', 'Fire', 'Force', 'Lightning', 'Necrotic', 'Piercing', 'Poison', 'Psychic', 'Radiant', 'Slashing', 'Thunder'];
export const CONDITIONS = ['Blinded', 'Charmed', 'Deafened', 'Frightened', 'Grappled', 'Paralyzed', 'Poisoned', 'Prone', 'Restrained', 'Stunned'];
// A TRAIT IS A POSITIVE OR NEGATIVE PASSIVE EFFECT ON THE CREATURE (owner's
// ruling, 2026-10-30). Measured against print's 324 traits before fixing this
// vocabulary: 210 land on a rules word (a save or DC 90, Advantage 57, movement
// 43, a condition 32, senses 22, damage 21), and the other 114 are capabilities
// or limitations in plain words — Amphibious "can breathe air and water", Flyby
// "doesn't provoke an Opportunity Attack", Siege Monster "deals double damage to
// objects", against Immutable Form "can't shape-shift" and Limited
// Amphibiousness "must be submerged at least once every 4 hours to avoid
// suffocating". So a rules-WORD test would reject a third of print; the question
// goes to the call, and the engine only checks the answer is in this list.
export const PASSIVE_EFFECTS = ['ability', 'bonus', 'protection', 'threat', 'limitation', 'none'];
export const STATS = ['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom', 'Charisma'];
// A SPHERE OR CUBE TARGET CARRIES ITS ORIGIN (R10 · H1, 2026-11-03). This enum accepted
// "each creature in a 10-foot Sphere" and the sheet shipped it (G09): print always says
// where a Sphere is centred, while a Cone, Line or Emanation comes from the creature by
// convention and needs nothing. The first fix for this read the RENDERED row for a
// Sphere with no "centered on" — which is class D, meaning read off engine text where a
// declared field exists. The declared field is this one, so the refusal belongs here.
// AN EMANATION NAMES WHAT IT COMES FROM (2026-11-17). Print writes "each creature in a 5-foot
// Emanation originating from the aboleth" — the tail is print's own wording and this pattern, being
// anchored, rejected it and fell back to a default target. It cost the area on a Reaction's save,
// which is where it was noticed; it was doing the same to a save row's.
const TARGET_OK = /^(?:one creature within \d+ feet|each creature in a \d+-foot (?:Cone|Line|Emanation)(?: originating from [\w' -]{2,40})?|each creature in a \d+-foot (?:Sphere|Cube) centered on a point within \d+ feet|each creature within \d+ feet|one creature it can see within \d+ feet)$/;
const HAS_NUMBER = /\d/;
/** a save target that names an AREA rather than one creature — one definition, read here and by the landing */
export const AN_AREA = /\beach creature\b|\d+-foot|\bEmanation\b|\bCone\b|\bLine\b|\bSphere\b|\bCube\b/i;
/**
 * MANY CREATURES SAVE, OR ONE — ONE DEFINITION (item 1.2, 2026-11-18).
 *
 * The Swarm of Funeral Bells shipped a Reaction whose save was aimed at a creature that had
 * already dropped: "*Trigger:* A creature within the swarm's reach drops to 0 Hit Points.
 * *Response—Constitution Saving Throw:* DC 17, the triggering creature." The call had answered
 * `target: "each other creature of the swarm's choice within 30 feet"` — many creatures — and the
 * engine replaced it with the one creature the trigger names, which is the one at 0 HP.
 *
 * It happened because this question had THREE answers in two files. `AN_AREA` wants "each creature"
 * adjacent or an "N-foot" shape, so "each OTHER creature … within 30 feet" failed it and the target
 * collapsed; meanwhile the pricing line in `generate.mjs` read `target.startsWith('each')` and
 * priced the very same row as an area. Price said many, text said one.
 *
 * So the determiner decides, because that is what makes a target plural in English rather than a
 * phrasing we happen to have listed: a target that begins "each" is many. `AN_AREA` stays exactly
 * as it is for the shapes it names, and this is the union, read by both files and by the price.
 *
 * (Print never writes "each other creature" — 0 of 329, against "each creature" 118 times — so the
 * model's phrasing is not print idiom. Keeping its words is still better than silently narrowing an
 * area to one creature, which is the rule the save-target fallback below already states.)
 */
export const manyTargets = (t) => AN_AREA.test(String(t ?? '')) || /^\s*each\b/i.test(String(t ?? ''));
// print's longest trait text is 714 characters (Loathsome Limbs); 240 refused 9% of print's 324
const RULES_TEXT_CAP = 720;

/**
 * THE FORMS, ONE DEFINITION (R4 step 2). Two calls author into these: the repair call below, which writes a
 * row per unanswered clause at the end of generation, and `buildSeatPrompt`, which writes the ONE row a
 * signature seat needs when the fit call refused every template the catalog offered. The forms are the
 * contract `parseAuthorResponse` validates, so a second copy of this text would drift from the parser that
 * reads it. `attackCap` of 0 omits the attack form entirely: the engine prices an attack row off one of the
 * creature's own weapon rows, so a caller with no such row to clone must not invite one.
 */
/**
 * WHEN A ROW HEALS ITS OWN CREATURE (work order of 6 December,
 * plans/HANDOFF-freehand-heals-follow-print-2026-12-06.md). Print heals a monster three ways in 329
 * blocks: at the start of its own turn (Regeneration), when it takes one named damage type (the
 * golems' Absorption), or by something it spends on one target (the Vampire's Bite, the
 * Will-o'-Wisp's Consume Life). The freehand writers also wrote heals on things that happen to other
 * creatures — "whenever a creature within 30 feet takes Fire damage" (the owner's Crown of Embers,
 * the catch-up call's fire spirit on 11 of 11 sheets) — which fire many times a round for nothing.
 * Which of those a sentence is, is a judgement of meaning, so the call answers it here and
 * `parseAuthorResponse` only validates the answer.
 *
 * THE WORDING IS THE MEASURED WORDING, MOVED UNCHANGED from the arm `heal-when-form`
 * (scripts/smoke-evidence/MEASURE-freehand-heals-2026-12-06.md, section 4). Listed as a slot in the
 * row form as well as a bullet below it, it was answered on 52 of 52 rows and right on all 32
 * healing rows; as a bullet alone it was skipped four times in ten.
 */
export const HEAL_WHEN = ['none', 'its_turn', 'damage_it_takes', 'a_death', 'other'];
export const HEAL_WHEN_SLOT = '"heal_when": one of none/its_turn/damage_it_takes/a_death/other — when the row gives this creature Hit Points back, ';
export const HEAL_WHEN_LINE = '- "heal_when" ON A TRAIT OR REACTION: when the row gives THIS creature Hit Points back. Answer exactly one of: "none" (the row never does); "its_turn" (once on each of its own turns, at the start or the end); "damage_it_takes" (when this creature itself takes damage of a type the row names); "a_death" (when a creature dies, or this creature reduces one to 0 Hit Points); "other" (anything else: something that happens to another creature, each time it hits, a condition someone has, a spell being cast).';

export function formsSpec({ name, inline, attackCap = 2 }) {
  return [`THE FORMS`,
    ...(attackCap > 0 ? [`- attack (a weapon or body part): { "key": null, "clause", "name", "mode": "melee"|"ranged"|"both", "type": one of ${DAMAGE_TYPES.join('/')}, "rider": one of ${CONDITIONS.join('/')} or null, "flavor": optional } — up to ${attackCap} new rows.`] : []),
    `- save (a curse, a breath, a shove, a gaze): { "clause", "name", "stat": one of ${STATS.join('/')}, "target": "one creature within N feet" | "each creature in a N-foot Cone|Sphere|Line|Emanation", "damage": true|false, "type": one of the damage types or null, "condition": one of the conditions or null, "movement": "pushed up to N feet"|"pulled up to N feet"|null, "success": "half"|"none", "recharge": true|false }.`,
    `- trait (a passive, a style, a resource — it costs the creature NOTHING; never write "uses its Reaction" here, that is the reaction form below): { "clause", "name", "trigger": a when/while/if clause or null, "effect": one sentence; write {dc} where a save DC belongs and {dmg} where damage belongs — never a number, "imposes": one of ${CONDITIONS.join('/')} or null, "condition_relation": one of inflicts/requires/immune/self/none, "acts": the name of another creature or object this row makes act, or null, "heals": true if it restores this creature Hit Points every round for free, ${HEAL_WHEN_SLOT}"mechanics": how many separate things a table must do, "quantities": how many numbers the row promises, "passive_effect": one of ${PASSIVE_EFFECTS.join('/')} }.`,
    `- A row that HEALS states the Hit Points as {dmg}, the action it costs, and a limit (a trigger, "1/Day", or "Recharge 5-6"): "restores hit points to the faithful" and "after minutes" are not rows a table can run.`,
    // {dmg} IS DAMAGE, NEVER A COUNT (the critic's fifth GM forty, 2026-11-09, their only
    // double-dagger): a trait came back reading "can take {dmg} Legendary Actions after another
    // creature's turn, choosing from the options below", and the engine filled the slot as it was
    // told — "can take 14 (4d6) Legendary Actions" — with no options anywhere on the sheet. The
    // call put a damage slot where a number of uses belongs, and promised a list it never wrote.
    // Both are told here; the deterministic arms in generate.mjs are the fallback for when this
    // is not heeded, not the rule itself.
    `- {dmg} IS DAMAGE AND {dc} IS A SAVE DC. Never write {dmg} where a COUNT belongs — a number of uses, attacks or legendary actions is a plain small integer you write yourself ("can take 3 legendary actions"), because a GM cannot take 4d6 of anything. If a row should be limited, say so with its limit ("1/Day", "Recharge 5-6") and not with a number in the sentence.`,
    `- NEVER PROMISE A LIST YOU DO NOT WRITE. "choosing from the options below", "one of the following" and "as listed below" each require the options to follow IN THIS SAME row's text; a row that promises them and stops is a dead row a GM cannot run.`,
    `- reaction: { "clause", "name", "trigger": one sentence, "response": one sentence, same tokens, "imposes": one of ${CONDITIONS.join('/')} or null, "condition_relation": one of inflicts/requires/immune/self/none, "acts": the name of another creature or object this row makes act, or null, "heals": true if it restores this creature Hit Points every round for free, ${HEAL_WHEN_SLOT}"mechanics": how many separate things a table must do, "quantities": how many numbers the row promises }. If the reaction forces a SAVING THROW, leave "response" out and answer "save": ${reactionSaveObject()} instead — a saving throw written as a sentence inside "response" is refused. A REACTION'S SAVE DEALS NO DAMAGE: it hands out a condition or a forced movement, and has no "damage" and no "type". The engine writes the DC and renders it after "Response", the way a published monster does.`,
    `- "acts" ON A TRAIT OR REACTION: name anything OTHER than this creature that your row makes act — attack, rise, move, carry, obey — exactly as the sheet above names it, or null. A table can only run it if that thing is a row on the sheet with rules of its own; if it is not, rewrite the row so this creature does the work. (A row that raises "a spore-puppet" needs a spore-puppet on the sheet.)`,
    `- "heals" ON A TRAIT OR REACTION: true if the row gives this creature Hit Points back on its own, every round, with no action spent; false otherwise. A one-off heal, a heal that costs an action, and a heal on another creature are all false.`,
    HEAL_WHEN_LINE,
    `- "quantities" ON A TRAIT OR REACTION: how many separate NUMBERS the row needs a table to know — every damage amount, every distance or area size, every bonus or penalty. Count them and answer the number. Then WRITE every one of them: {dmg} for damage the engine should fill, {dc} for a save DC, and a literal number for a distance or an area ("a 15-foot Emanation", "within 30 feet"). A row that promises a number and does not write it cannot be run at a table and is refused — "gains Temporary Hit Points" with no amount, "an Emanation" with no size, "deals extra Fire damage" with no amount. If the row needs no numbers at all, answer 0. A BONUS YOU ONLY DESCRIBE IS STILL A NUMBER: "deals extra Fire damage", "gains Temporary Hit Points", "is fiercer while Bloodied" each need an amount a table can read, so COUNT them. If you cannot give the amount as {dmg}, do not promise it.`,
    `- "mechanics" ON A TRAIT OR REACTION: how many separate things the row makes a table do — count them, and answer the number. One row, one mechanic: a row that turns a blow back AND steps in front of an ally is two, a row that hides it AND heals it is two. Write the one that matters and leave the other out; we take only rows that answer 1.`,
    `- "imposes" ON A TRAIT OR REACTION: name the condition the row involves, or null if it involves none. A row that requires one condition and inflicts another names the one it INFLICTS.`,
    `- "passive_effect" ON A TRAIT: a trait must change what this creature CAN or CANNOT do. Name which, exactly one of: ability (it can do something other creatures cannot — breathe water, fly past without being struck at, pinpoint metal through stone) | bonus (it rolls better or hits harder under a stated circumstance) | protection (it resists, is immune to, or cannot be given something) | threat (merely standing near it, or striking it, costs the other creature something) | limitation (it CANNOT do something, or pays a price others do not — it can't shape-shift, it must submerge every few hours, it suffers in sunlight) | none. Answer NONE when the row only DESCRIBES the creature — how it waits, watches, perches, stalks, broods or looks. That is prose, not a trait, and we will drop the row: a trait with no positive and no negative effect on the creature is a line a GM cannot run (owner's ruling, 2026-10-30; shipped as the Dayvault Warden's "Patience", which said it "waits motionless on its perch, watching its prey, without taking any action").`,
    `- "condition_relation" ON A TRAIT OR REACTION: how the row relates to that condition. Exactly one of: inflicts (the row APPLIES it to a target — the only value that hands the condition out) | requires (the target must ALREADY have it for the row to work: "a creature that has the Prone condition", "a creature it is grappling") | immune (the row says the creature CANNOT be given it) | self (it lands on THIS CREATURE, not a target) | none (no condition involved; answer null for "imposes" too). A word that merely DESCRIBES is not the condition: "a frightening ruin", "a horrifying stench", "a paralysing cold" are prose, not rules — answer none unless the row names the condition as a game effect.`,
    // THE TWO BOXES FOR A ROW THAT HANGS OFF THIS CREATURE'S OWN ATTACK (owner's ruling,
    // 18 November evening). Eleven seats ended empty on the last forty and three of them were
    // trying to write one of these; the form had no box, so the engine threw the answer away.
    //
    // A LIGHT effect welds onto the attack and adds no row — print's Dire Wolf Bite. One that needs
    // a SAVE becomes its own named row that Multiattack offers in place of one attack, which is the
    // once-a-turn limit: "once per turn is the creature can replace one attack with 'attack with
    // condition rider'". Print's Ghoul Claw is the shape.
    `- rider (something this creature's own attack does on a hit, light enough to need no save): { "clause", "attack": the EXACT name of an attack row on the sheet above, "condition": one of Prone/Grappled or null, "movement": "pushed up to N feet" | "pulled up to N feet" | null, "curse": true|false }. It adds no row: the engine writes it onto that attack.`,
    `- strike (something this creature's own attack does on a hit that NEEDS a saving throw): { "clause", "name", "attack": the EXACT name of an attack row on the sheet above, "save": one of ${STATS.join('/')}, "condition": one of ${CONDITIONS.join('/')} or null, "movement": "pushed up to N feet" | "pulled up to N feet" | null, "curse": true|false }. The engine writes it as its own row with that attack's numbers, and Multiattack offers it in place of one attack.`,
    // AN AURA IS PRINT'S OWN TRAIT THAT FORCES A SAVE (2026-11-19). Of 324 printed traits, 12 force
    // one: six are auras and six are bursts on death. Four auras hand out a condition, and three
    // read identically — the Ghast's Stench, the Pit Fiend's Fear Aura, the Sea Hag's Vile
    // Appearance. The model keeps writing this shape as a trait and the engine keeps refusing it.
    `- aura (creatures near this one save at the start of their turns): { "clause", "name", "stat": one of ${STATS.join('/')}, "radius": 5 | 10 | 20 | 30, "condition": one of ${AURA_CONDITIONS.join('/')} }. The engine writes the whole sentence, the DC, the ending and the immunity line. It deals no damage.`,
    `- "curse" ON A SAVE, A RIDER OR A STRIKE: true only if the creator asked for a curse. The engine writes the curse and chooses what it does; you only say that this row carries one.`,
    `- "response_kind" ON A REACTION: leave it out unless the response is the creature defending itself, in which case the only value is "parry" and the engine writes the sentence. You still write the name and the trigger.`,
    `WHICH FORM`,
    `- It happens when one of this creature's own attacks hits, and it needs a saving throw: a strike.`,
    `- It happens when one of this creature's own attacks hits, and it does not: a rider.`,
    `- It answers something another creature does: a reaction.`,
    `- It forces a saving throw on this creature's own turn: a save.`,
    `- It makes creatures near it save at the start of their turns: an aura.`,
    `- It is always true of the creature: a trait. A trait does not force a saving throw.`,
    `- A clause that is speech goes to "unplaced" with "where": "languages"; pure lore goes to "unplaced" with "where": "description". Never invent a clause the creator did not type. Never write "the ${String(name).toLowerCase()}" if ${name} is a person; write "${inline}".`,
  ].join('\n');
}

/** THE REPAIR PASS (step 6): the sheet exists; these clauses have no row. Same forms, same rules, new rows only. */
/**
 * ONE ENVELOPE FOR THE THREE AUTHORING CALLS (2026-11-11). The seat's copy was missing
 * `"answered"` — the key its own prose spends a paragraph asking for ("write NO row — put that
 * clause and that row's exact name in answered") — so the model answered the skeleton it was
 * SHOWN and wrote a row every time: `seat stands down:` fired 0 times across 249 sheets, and 39
 * of the 55 pull-at-range rows on the last 784 came from a seat answering a clause the creature's
 * own Bite already carried. The parser (`parseAuthorResponse`), the credit helper
 * (`creditAnsweredClauses`) and the stand-down arm were all correct, waiting on a key that never
 * arrived. A skeleton teaches the answer, and two copies of one skeleton is how one goes stale —
 * so there is ONE, parameterised only where the calls really differ: a seat prices no attack, and
 * only the clause-answering calls may answer `answered` (the free-row repair must never "answer"
 * its way out of repairing the row it was handed).
 */
/**
 * THE ARRAYS AN AUTHORING CALL MAY ANSWER IN — ONE LIST, read by the parser and printed in the
 * skeleton, so the two cannot drift (2026-11-19).
 *
 * This is the second time a key missing from the skeleton has made a whole feature unreachable.
 * On 11 November it was `answered`, and the stand-down fired 0 times in 249 sheets. This week it
 * was `riders` and `strikes`: both forms were described in `formsSpec`, with a guide saying when to
 * use each, and the model filled in the skeleton it was shown — which had no place for them — so
 * across 39 live rolls neither was used once. A skeleton teaches the answer.
 */
export const AUTHORED_ARRAYS = ['attacks', 'saves', 'traits', 'reactions', 'riders', 'strikes', 'auras'];
const ENVELOPE = ({ attacks = '[ ... ]', answered = false, unplaced = '[ ... ]', only = null } = {}) => {
  const keys = (only ?? AUTHORED_ARRAYS).map((k) => `"${k}": ${k === 'attacks' ? attacks : '[ ... ]'}`);
  return `{ ${keys.join(', ')}, "crossRef": null, ${answered ? '"answered": [ { "clause": "...", "row": "..." } ], ' : ''}"unplaced": ${unplaced} }`;
};

/**
 * WHAT EACH SEAT TAKES. A seat is a place on the sheet, and more than one form can fill it — the
 * ask used to say "IT IS a trait. Write exactly one row, OF THAT KIND, and leave the other arrays
 * empty", which no guide downstream could argue with.
 *
 * ONE TABLE, read by the ask here and by the landing in generate.mjs, so what the model is invited
 * to write is what the engine will take.
 */
export const SEAT_TAKES = {
  'a trait': ['trait', 'aura', 'reaction', 'rider', 'strike'],
  'an action': ['save', 'strike'],
  'a bonus action': ['save'],
  'a reaction': ['reaction'],
};
/** the same table with the Reaction dropped where the sheet has no room for one */
export const seatTakes = (kind, { reactionOpen = true } = {}) =>
  (SEAT_TAKES[kind] ?? ['save']).filter((f) => f !== 'reaction' || reactionOpen || kind === 'a reaction');

export function buildRepairPrompt({ name, inline, clauses, cr, sheet, attackCap = 2, lacks = [], taken = [], bodyFacts = [] }) {
  return `You are repairing the ABILITIES of a D&D monster: the sheet below is finished except that some of what its creator typed has no row yet. Write ONE row per listed clause, into closed forms, in the creator's own register. You never write a number: no attack bonus, no damage dice, no DC — the engine prices every row.

THE CREATURE: ${name} (${inline}), CR ${cr}.
THE SHEET SO FAR (keep every row; add to it — numbers are the engine's):
${sheet}

THE CREATOR'S CLAUSES WITH NO ROW:
${clauses.map((c, i) => `${i + 1}. ${c.text}`).join('\n')}${taken.length ? `\n\nNAMES ALREADY ON THE SHEET — never reuse one, every new row needs its own name: ${taken.map((n) => `"${n}"`).join(', ')}.` : ''}${lacks.length ? `\n\nTHE CREATOR SAID IT DOES NOT HAVE: ${lacks.map((l) => `"${l}"`).join(', ')}. No row you write may grant any of these in any wording — a creature that "never holds" gets no Grappled condition, one with "no magic at all" casts nothing.` : ''}

${formsSpec({ name, inline, attackCap })}${bodyFacts.length ? `\n\nWHAT THIS BODY IS — these are facts about the creature, not preferences:\n${bodyFacts.map((f) => `- ${f}`).join('\n')}` : ''}

Answer with ONE JSON object:
${ENVELOPE({ answered: true, unplaced: '[ { "clause": "...", "where": "languages"|"description", "text": "one line in the creator\'s register" } ]' })}

IF THE SHEET ALREADY ANSWERS A CLAUSE, SAY SO INSTEAD OF WRITING A ROW. Read THE SHEET SO FAR above. Where one of the clauses listed below is already carried by a row that is on it — the same mechanic in different words — put it in "answered" with that row's EXACT name, and write no new row for it. The words need not match: a row reading "cannot be moved against its will" answers "holds its ground", and one reading "its wounds close over" answers "knits itself back together". Answering twice is the defect this prevents. Use [] when every clause still needs a row, and never name a row that is not on the sheet.`;
}

/**
 * ONE ROW FOR ONE SEAT (R4, owner's decisions 2026-11-02). The fit call has been shown every template the
 * catalog holds for this seat and answered `none` with `declined_because: no_fit` — "nothing offered carries
 * the mechanic". Measured across three runs, 220 of 220 refusals that reached the nearest-template fallback
 * answered exactly that, so re-asking cannot help (the clause-first retry was measured at 34 calls for 6
 * successes and retired): the menu is missing the SHAPE. So the seat writes the row itself, into the same
 * closed forms the repair call above uses and through the same parser.
 *
 * No attack form is offered: the engine prices an attack row off one of the creature's own weapon rows, and a
 * seat has none to clone, so what a seat can hold is a save, a trait or a reaction. An empty answer is a real
 * answer — the caller still has the nearest template to fall back on.
 *
 * THE SAVE-STAT BLOCK MIRRORS `saveStatsFor` (templates.mjs), which is the table the checker's `save-fit`
 * gate enforces, because the first live run of this path shipped the Arrears Collector's Crushing Ledger — a
 * Strength save for 18 (4d8) Bludgeoning in an Emanation — and failed on it. One sentence of the handoff's
 * wording is deliberately NOT here: "a magical or mental effect saves by the faculty it attacks". Published
 * monsters do write those that way (11 of the 97 published rows that save, damage and impose nothing sit on
 * Strength, Wisdom or Intelligence — the Gold Dragon's Weakening Breath, the Sea Hag's Death Glare, the
 * Aboleth's Consume Memories), but those rows are EXEMPT from the gate (`e.print`) and ours are not. Telling
 * the call to write them that way would produce exactly the failure this block exists to prevent. The
 * discrepancy between the gate and its own corpus is the owner's open question, recorded in the R4 results
 * block; this prompt follows the gate.
 */
/**
 * ONE FREE ROW, RE-AUTHORED AGAINST WHAT THE AUDIT SAID (owner's ruling, 2026-11-05).
 *
 * A free row is a row nothing in the GM's words asked for — the engine offered it. The
 * owner ruled such a row is a FEATURE and is to be REPAIRED, not evicted: *"a free row
 * provides pleasant surprises. As long as it's sound and makes sense within the action
 * economy and is not a dead row it should go in. Repair call is fine, we may as well add
 * flavor which could prevent a new block generation."* A repair call is cheap; a GM who
 * finds the block flat and regenerates it is not.
 *
 * Why this is a re-AUTHOR and not a rewrite. The audit already has a rewrite actuator,
 * but it carries a rewrite only for principle 4 — copy-editing seams — so the defects
 * that prompted the ruling never get one: Vashka's Lacquered Line gave allies "the same
 * bonus to AC that Vashka's armor and shield provide" (a number the GM cannot compute),
 * and an Ordained Exile trait answered every speaker "with a Boulder attack" (unlimited,
 * no action cost). Those are principles 1-2.
 *
 * Sending it back through THESE forms is what fixes them, rather than any instruction to
 * be careful: the model writes no numbers here — the engine prices every `{dmg}` and
 * `{dc}` — so an uncomputable bonus cannot survive the round trip, and a form carries its
 * own action economy, so an effect must declare what it costs. The three tests in the
 * ruling map onto the forms: sound (the engine's numbers), action economy (the form's
 * kind and gate), not a dead row (the row must still be worth choosing).
 *
 * The row KEEPS ITS NAME. A name/text mismatch is the audit's rename actuator's job, and
 * it already works — nine sheets on the 2026-11-05 sweep took an audit rename.
 */
// THE SAVE'S STAT PAIRINGS, shared by both prompts that can write a save row (2026-11-10).
// This lived only in the seat prompt. The repair prompt had no save guidance at all, which cost
// nothing while 87% of repairs were declined — and the moment they started landing, the sweep
// forty came back with a repaired "Broken-Ground Slam" rolling a STRENGTH save for 6d6 in a cone
// and the checker's save-fit FAIL on it. One copy, read by both.
const SAVE_STAT_RULES = `THE SAVE'S STAT. Published monsters pair a save with the stat whose faculty the effect attacks, and the same pairings are held to here:
- the row deals damage — Dexterity, or Constitution. Not Strength and not Wisdom, whatever condition rides along with the damage.
- the row's whole effect is moving the target, a shove or a pull or a haul — Strength.
- the row applies a condition and deals no damage — Strength for Prone, Grappled or Restrained; Constitution for Poisoned, Blinded, Deafened, Stunned or Paralyzed; Wisdom for Frightened or Charmed.
- the row does none of those — whichever stat its own fiction asks for.`;

// THE ONE-ROW REPAIR PROMPT IS GONE (2026-11-17). `buildFreeRowFixPrompt` and its
// `REPAIR_BY_PRINCIPLE` classes stood here: a row the audit faulted was sent back through the
// authoring forms and re-written. The typed fixes replaced it on 2026-11-16 and from that commit
// nothing reached it — 25 calls on the forty before, 0 after. Deleted with its call site in
// generate.mjs; the tape still names the `free-row-fix` family so an older recording reads.
//
// `SAVE_STAT_RULES` above outlived it: `buildSeatPrompt` shares it, and it is the one copy.

/**
 * ONE MORE TRY, WITH THE REASON (owner's ruling, 2026-11-17).
 *
 * `refusedBefore` is `{ why, answer }` — the engine's own words for why the first answer was
 * refused, and the answer itself. It is APPENDED, so an absent `refusedBefore` leaves this prompt
 * byte for byte what it was and the tape still reproduces every sheet up to the point a row is
 * refused.
 *
 * It states the reason. It does not tell the call to get past a check: the second answer faces the
 * same parser and the same gates, and may still be refused, or declined.
 */
export function buildSeatPrompt({ name, inline, cr, sheet, idea, missing = '', kind = 'an action', taken = [], lacks = [], clause = '', bodyFacts = [], refusedBefore = null, takes = null }) {
  const forms = takes ?? seatTakes(kind);
  return `You are writing ONE ability for a D&D monster — the one ability it is still missing. Write it into the closed forms below, in the creature's own register. You never write a number: no attack bonus, no damage dice, no DC — the engine prices the row.

THE CREATURE: ${name} (${inline}), CR ${cr}.
THE SHEET SO FAR (complete but for this one ability; never restate a row it already carries, and never name a row that is not on it):
${sheet}

THE ABILITY TO WRITE, in the words it was described in:
${idea}${clause ? `

THE CLAUSE THIS ROW MUST ANSWER — the creator typed these words: **"${clause}"**. FIRST look at THE SHEET SO FAR above and ask whether a row already on it carries this, in different words: a bite that already grapples and holds IS "drags its prey under", a swallow IS "eats them whole". If one does, write NO row — put that clause and that row's exact name in "answered" and leave every form array empty. That is the better answer, not a failure: the creature already does what the creator asked, and a second row for it is the same mechanic told twice. Only when nothing on the sheet carries it, write the row, and the row you write is for this and nothing else. A row that is good in itself and answers something else is the wrong row.` : ''}${missing ? `\n\nWHY YOU ARE WRITING IT RATHER THAN PICKING A READY-MADE ONE — no ready-made ability could do this: ${missing}` : ''}

THE SEAT IS ${kind}, and more than one form can fill it. Write exactly one row, in whichever of these forms the ability actually is — ${((xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} or ${xs.at(-1)}` : xs[0]))(forms.map((f) => `${/^[aeiou]/.test(f) ? 'an' : 'a'} ${f}`))} — and leave every other array empty. WHICH FORM above tells you which it is: answer the form the ability IS, not the one the seat is named after.${taken.length ? `\n\nNAMES ALREADY ON THE SHEET — never reuse one, the new row needs a name of its own: ${taken.map((n) => `"${n}"`).join(', ')}.` : ''}${lacks.length ? `\n\nTHE CREATOR SAID IT DOES NOT HAVE: ${lacks.map((l) => `"${l}"`).join(', ')}. The row may not grant any of these in any wording — a creature that "never holds" gets no Grappled condition, one with "no magic at all" casts nothing.` : ''}

${formsSpec({ name, inline, attackCap: 0 })}${bodyFacts.length ? `\n\nWHAT THIS BODY IS — these are facts about the creature, not preferences:\n${bodyFacts.map((f) => `- ${f}`).join('\n')}` : ''}

${SAVE_STAT_RULES}

Answer with ONE JSON object, the row in the one array its form belongs to:
${ENVELOPE({ attacks: '[]', answered: true, unplaced: '[]' })}

IF THE ABILITY CANNOT BE WRITTEN AS ONE OF THESE FORMS — it is speech, or lore, or it needs a second row beside it to make sense — answer with every array empty and say where it belongs in "unplaced". That is a real answer and costs nothing: the sheet has a ready-made ability to fall back on, and a row that does not work at a table is worse than one that is merely close.${clause ? `

BEFORE YOU ANSWER, ONE LAST LOOK AT THE SHEET. Which row on it already does "${clause}"? If there is one — a bite that grapples and holds, a swallow, a tongue that reels — name it in "answered" with every form array empty, and write nothing. The sheet is not missing an ability in that case, and a second row for the same mechanic is the defect this question exists to catch.` : ''}${refusedBefore ? `

YOUR FIRST ANSWER WAS REFUSED. This is the second and last ask for this ability.

WHAT YOU WROTE:
${String(refusedBefore.answer ?? '').slice(0, 1200)}

WHY IT WAS REFUSED: ${String(refusedBefore.why ?? '').slice(0, 400)}

Write the ability again, in a form that does not have that fault. Keep what the ability DOES — the
fiction and the mechanic are not the problem — and change only what the reason names. The same
checks run on this answer, so an answer that repeats the fault is refused and the creature ships
without the ability.

IF THE REASON SENDS YOU TO A REACTION: answer in "reactions" with { "clause", "name", "trigger": one
sentence, "response": one sentence }. If the ability forces a saving throw, leave "response" out and
answer "save": ${reactionSaveObject()}. A REACTION'S SAVE DEALS NO DAMAGE — it hands out a condition
or a forced movement, and has no "damage" and no "type". The engine writes the DC and renders it after
"Response", the way a published monster does: *Trigger:* … *Response—Wisdom Saving Throw:* DC 15,
the triggering creature. *Failure:* … A saving throw written as a sentence inside "response" is
refused.

If the ability genuinely cannot be written as one of these forms, say so the way this prompt
already describes: name where it belongs instead of writing a row. That is an answer, and it is
better than a row that cannot be run.` : ''}`;
}

const CONDITION_RELATIONS = ['inflicts', 'requires', 'immune', 'self', 'none'];
// THE RECORD IS HONOURED ONLY WHEN THE CALL SAYS IT INFLICTS (owner's ruling,
// 2026-10-22: "the question"). One nullable `imposes` was being asked to carry
// five different relationships, and the call answered `imposes: Deafened` for the
// Drowned Choir's One Voice, which GRANTS IMMUNITY to Deafened — a false
// `condition-duration` FAIL on a correct row. The prompt already spelled out all
// five cases, so the fix is not more instruction: it is asking the relation as its
// own enum and validating by MEMBERSHIP (the engine's half of the split).
//
// Probed alone against 15 hand-labelled rows × 3 runs
// (scripts/probe-condition-relation.mjs): 42/45 exact and **45/45 on the only
// distinction the engine acts on** — inflicts vs not.
// THE CONDITION A ROW REQUIRES IS RECORDED, NOT DISCARDED (forty #2, 2026-11-02).
// `imposesFromRelation` correctly returns null when the call says `requires` — the
// row does not hand the condition out — and the NAME went nowhere, so a row that
// needs its target already Grappled left no trace of needing anything. The
// consumer in generate.mjs read `t.condition`, a field no trait or reaction form
// has ever carried, so `requireOn` has never once fired for an authored row: the
// Chalk-Hound's Daubing Cling shipped requiring a grapple no row on its sheet
// imposes, and the guard written for exactly that had nothing to read. The call's
// answer is kept here, validated by membership like everything else.
const requiredConditionFrom = (condition, relation) => (CONDITIONS.includes(condition) && relation === 'requires' ? condition : null);
const imposesFromRelation = (condition, relation) => {
  if (!CONDITIONS.includes(condition)) return null;
  if (relation == null) return condition;          // older answers carry no relation: unchanged behaviour
  if (!CONDITION_RELATIONS.includes(relation)) return condition; // not a value we know: fall back rather than guess
  return relation === 'inflicts' ? condition : null;
};

/**
 * A {dmg} THAT DEALS NOTHING IS NOT A MECHANIC, and is dropped ("granting it {dmg} or a defensive
 * benefit" — Meshrin, step 7 twelve). The token stands only where damage is dealt or taken, or
 * where it names a quantity this engine prices.
 *
 * ONE DEFINITION, used both here as an answer is parsed and by the landing in generate.mjs. They
 * were two copies with different verb lists, and only the second was widened: the parse still
 * stripped "gains {dmg} Temporary Hit Points" before the landing could keep it or the refusal
 * could see it, so neither row the widening was written for was ever reached.
 *
 * `gains` keeps the token because Temporary Hit Points are a quantity this engine already prices.
 * It cannot match inside "regains": the alternation is anchored with \b and that word has no
 * boundary there.
 */
export const stripUnplacedDmg = (eff) => String(eff ?? '')
  .replace(/\s*\{dmg\}(?:\s+damage)?/g, (tok, off, whole) => (/\b(?:takes?|deals?|dealing|taking|extra|additional|plus|gains?|regains?|suffers?|an extra)\s*$/i.test(whole.slice(0, off)) ? tok : ''))
  .replace(/\s{2,}/g, ' ');

/**
 * DOES THIS TRAIT FORCE A SAVING THROW? (2026-11-17.)
 *
 * The test was `/saving throw/` — true for ANY trait whose text contains the words. So the Steamclaw
 * Ascetic's "Pressure Without Pause", which gives the ascetic Advantage "on saving throws against
 * effects it imposes", was refused as a save row twice; and Meshrin's "Barbarian Rage", which gives
 * Advantage on Strength saving throws, was refused for the same reason. That is a barbarian with no
 * Rage.
 *
 * How wide it was: print has 324 traits. **85 mention a saving throw and only 12 force one** — the
 * auras (Stench, Gibbering, Mucus Cloud, Fear Aura, Vile Appearance) and the death bursts. The other
 * 73 are Legendary Resistance, Magic Resistance and their kin, so a model that wrote print's own
 * Magic Resistance was refused. Measured over both tapes and the live run: of 20 traits the old test
 * refused, 11 forced no save at all.
 *
 * THE RULE. A trait forces a save when a creature has to make one — the save form's own header, the
 * words that demand a roll, or a DC standing beside a saving throw. Two things are not that:
 *
 *   the creature's OWN save    print writes these as traits. The Zombie's Undead Fortitude makes the
 *                              zombie roll, and that is a trait, not a save row.
 *   a bonus to a save          Advantage, Disadvantage, or choosing the result changes a save that
 *                              something else forced; it forces nothing.
 *
 * Checked against print's own data rather than taste: it is true for exactly the 12 and false for
 * exactly the 73, and still true for each of the 12 when the save is rewritten as prose.
 */
const SAVE_STATS = 'Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma';
/** the save form's own header, which print writes only for a save against other creatures */
const SAVE_FORM_HEADER = new RegExp(`\\*?\\s*(?:${SAVE_STATS})\\s+Saving\\s+Throw\\s*\\*?\\s*:`, 'i');
/** the words that make something roll */
const DEMANDS_A_ROLL = /\b(?:must|has to|needs to)\s+(?:succeed on|make|attempt)\b[^.]{0,100}saving throw|\bsaving throw\b[^.]{0,60}\bor\b/i;
/** a DC standing beside a saving throw */
const DC_BESIDE_A_SAVE = /(?:\bDC\s*\d+|\{dc\})[^.]{0,60}saving throw|saving throw[^.]{0,60}(?:\bDC\s*\d+|\{dc\})/i;
/** the CREATURE ITSELF rolls — anchored to a clause start, or "that can hear it must succeed" matches */
const ROLLS_ITS_OWN = /(?:^|[.;,]\s*)it (?:makes|must make|must succeed on)\s+a\b[^.]{0,40}saving throw/i;
/** it only grants or changes a save someone else forced */
const ONLY_CHANGES_A_SAVE = /(?:Advantage|Disadvantage) on\b[^.]{0,80}saving throws?|fails? a saving throw[^.]{0,40}choose to succeed|saving throw to take only half damage|has Disadvantage on the saving throw/i;

export const traitForcesASave = (text) => {
  const t = String(text ?? '');
  if (!/saving throw/i.test(t)) return false;
  if (SAVE_FORM_HEADER.test(t)) return true;
  if (ROLLS_ITS_OWN.test(t)) return false;
  if (!(DEMANDS_A_ROLL.test(t) || DC_BESIDE_A_SAVE.test(t))) return false;
  // a mention that only grants or changes a save, with no demand left once it is removed, forces nothing
  if (ONLY_CHANGES_A_SAVE.test(t) && !DEMANDS_A_ROLL.test(t.replace(new RegExp(ONLY_CHANGES_A_SAVE.source, 'gi'), ''))) return false;
  return true;
};

/** A {dmg} written as a BONUS is a number this engine cannot price — it prices damage. */
export const dmgWrittenAsABonus = (text) => /[+＋]\s*\{dmg\}|\{dmg\}\s*bonus/i.test(String(text ?? ''));

/**
 * A BONUS TO AC, TO ATTACK ROLLS OR TO SAVING THROWS IS FILLED WITH A FLAT 2 (owner's ruling,
 * 2026-11-17).
 *
 * Refusing the row was the wrong trade. Vashka's GM typed "fights from a shield wall"; the seat call
 * answered "a +{dmg} bonus to its AC", the engine refused it, the call was asked again and wrote
 * "Vashka gains a +{dmg} bonus to its AC", that was refused too, and the sheet shipped with NO
 * shield-wall row. A sheet that ignores what the GM typed fails the same bar a blank number does.
 *
 * Only these three, because they are the only bonuses whose size this engine can state without
 * pricing anything: +2 is print's own step for a shield, for a Bless, for a cover bonus. A bonus to
 * damage, to a check, to speed, to HP — anything else — is still REFUSED exactly as before, because
 * its size depends on what the row is worth and that is the pricing this engine does not do here.
 *
 * Across every recording there are 51 authoring answers. Two write the token as a bonus, both on
 * s23 and both to AC. One answer writes a plain bonus itself ("+2 bonus to its Shackle-Flail attack
 * rolls", s17) — the same number, which is where this one comes from.
 */
// FLAT AT EVERY CR, deliberately. +2 is a fixed step in this game: a shield gives +2 at CR 1 and at
// CR 24, and Bless gives d4 at every level. Scaling it would make a defensive buff a damage-like
// quantity, which is the thing the refusal exists to prevent. Do not make this a function of CR.
const BONUS_FILL = 2;
/** the three a flat +2 can be stated for, written as the answer writes them */
const BONUS_TO_A_FILLABLE_THING = /\bbonus to (?:its |their |his |her |the )?(?:AC\b|Armor Class\b|attack rolls?\b|saving throws?\b)/i;

/**
 * Fill a bonus token this engine can state, and leave every other one exactly as it was so the
 * refusal still sees it. Runs where the answer is PARSED, before the strip — the strip would take
 * the token and leave the words ("a + bonus"), and the refusal needs the untouched text.
 */
export const fillBonusDmg = (text) => {
  const t = String(text ?? '');
  if (!dmgWrittenAsABonus(t) || !BONUS_TO_A_FILLABLE_THING.test(t)) return t;
  return t
    .replace(/([+＋])\s*\{dmg\}/g, `$1${BONUS_FILL}`)
    .replace(/\{dmg\}(\s*bonus)/gi, `+${BONUS_FILL}$1`);
};

/**
 * A FORCED MOVEMENT, IN THE ENGINE'S OWN WORDS — one definition, read by the save form and by a
 * Reaction's save. Returns "pushed up to N feet" / "pulled up to N feet", or null when the call
 * named no movement the engine can run.
 */
const moveForm = (v) => {
  const m = /\b(pushed|pulled|dragged|knocked back|moved) (?:up to )?(\d+) feet\b/i.exec(String(typeof v === 'string' ? v.trim().slice(0, 80) : ''));
  return m ? `${/pull|drag/i.test(m[1]) ? 'pulled' : 'pushed'} up to ${m[2]} feet` : null;
};
/** the one refusal that 0.1 swaps rather than drops */
export const REFUSED_FOR_DEAFENED_ALONE = /Deafened alone is too slight/;
/**
 * DEAFENED ALONE IS SWAPPED, NOT DROPPED (owner's ruling, 18 November evening).
 *
 * The bells' Knellsong was refused for Deafened alone, the second ask answered Deafened again, and
 * the swarm shipped with no Reaction. When the SECOND answer is refused for this and nothing else,
 * the engine makes the condition Frightened and keeps the row otherwise as the model wrote it.
 *
 * Returns the answer with every Deafened condition changed to Frightened, or null when there was
 * none to change or the answer will not parse.
 */
export const swapDeafenedToFrightened = (raw) => {
  let o; try { o = JSON.parse(String(raw).replace(/^```json\s*|```\s*$/g, '').trim()); } catch { return null; }
  if (!o || typeof o !== 'object') return null;
  let swapped = 0;
  // EVERY ARRAY, FROM THE ONE LIST (2026-11-20). This walked three by name and so returned null for
  // a strike, which is the form the Leviathan's Deafened answer came back in — the refusal fired
  // and the swap could not act on it. The same drift the skeleton had.
  for (const key of AUTHORED_ARRAYS) {
    for (const row of Array.isArray(o[key]) ? o[key] : []) {
      if (row?.condition === 'Deafened') { row.condition = 'Frightened'; swapped += 1; }
      if (row?.save?.condition === 'Deafened') { row.save.condition = 'Frightened'; swapped += 1; }
      if (row?.imposes === 'Deafened') { row.imposes = 'Frightened'; swapped += 1; }
    }
  }
  return swapped ? JSON.stringify(o) : null;
};

export function parseAuthorResponse(raw, { attackKeys = [], attackCap = 3, riderSlots = 2, traitSlots = 1, attackNames = [], declaredAsk = null, hasCurse = false, hasAura = false, reseated = false} = {}) {
  let p; try { p = JSON.parse(String(raw).replace(/^```json\s*|```\s*$/g, '').trim()); } catch { return null; }
  if (!p || typeof p !== 'object') return null;
  const str = (v, max = 80) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  // TEXT A GM READS IS NEVER CUT MID-WORD (the owner's spot check, 13 December). The Headless Horseman's reaction
  // shipped "…until it finishes a Lon." because `str` cut its Success sentence at exactly 120 characters. A field
  // a GM reads keeps the whole sentences that fit its cap, or is empty; names and the internal `clause` keep `str`.
  const sentences = (v, max) => wholeSentences(v, max);
  // RULES TEXT IS NEVER AMPUTATED (forty #2, 2026-11-02). This sliced at 240
  // characters MID-WORD and the renderer then put a full stop on the stump: the
  // Chalk-Hound's Daubing Cling came out "…a creature pulled into an o." — 288
  // characters of rendered text, which is exactly its 44-character trigger plus a
  // 240-character amputation. It is invisible from the output, because the stump
  // ends in a period like any finished sentence.
  //
  // The CAP was wrong too, not only the slicing. Measured against print
  // (srd52-monsters.json, 324 trait rows): median 95, p95 362, **max 714**
  // (Loathsome Limbs), and **28 of 324 — 9% — run past 240**. So a refusal at 240
  // would refuse rows print itself writes. The cap is print's own longest, and a
  // form past it is REFUSED with its reason rather than cut.
  const clean = (s) => String(typeof s === 'string' ? s.trim() : '').replace(/\d+ \(\d+d\d+(?: [+-] \d+)?\)/g, '{dmg}').replace(/\bDC \d+\b/g, 'DC {dc}');
  const attacks = (Array.isArray(p.attacks) ? p.attacks : []).map((a) => ({
    key: attackKeys.includes(a?.key) ? a.key : null, clause: str(a?.clause, 120), name: str(a?.name, 40), mode: ['melee', 'ranged', 'both'].includes(a?.mode) ? a.mode : 'melee',
    type: DAMAGE_TYPES.includes(a?.type) ? a.type : null, rider: CONDITIONS.includes(a?.rider) ? a.rider : null, flavor: sentences(a?.flavor, 160) || null,
  })).filter((a) => a.name && a.type && !HAS_NUMBER.test(a.name));
  // a noun that does not strike is not an attack row (the hermit's "Glass-Cut Stare" as a melee weapon attack — check-in 2026-10-11): it leaves the forms and its clause goes to the description
  const NON_STRIKING = /\b(?:stare|gaze|glare|look|eyes?|voice|aura|presence|scent|stench|smell|whisper|song|shadow|breath)\b/i;
  const refusedAttacks = attacks.filter((a) => NON_STRIKING.test(a.name));
  const attacksKept = attacks.filter((a) => !NON_STRIKING.test(a.name)).slice(0, attackCap);
  const savesAll = (Array.isArray(p.saves) ? p.saves : []).map((s) => ({
    clause: str(s?.clause, 120), name: str(s?.name, 40), stat: STATS.includes(s?.stat) ? s.stat : 'Dexterity', target: TARGET_OK.test(str(s?.target, 80)) ? str(s?.target, 80) : 'one creature within 30 feet',
    damage: !!s?.damage, type: DAMAGE_TYPES.includes(s?.type) ? s.type : null, condition: CONDITIONS.includes(s?.condition) ? s.condition : null, movement: (/\b(pushed|pulled|dragged|knocked back|moved) (?:up to )?(\d+) feet\b/i.exec(str(s?.movement, 80)) ?? null) && (([, verb, n]) => `${/pull|drag/i.test(verb) ? 'pulled' : 'pushed'} up to ${n} feet`)(/\b(pushed|pulled|dragged|knocked back|moved) (?:up to )?(\d+) feet\b/i.exec(str(s?.movement, 80))), success: s?.success === 'half' ? 'half' : 'none', recharge: !!s?.recharge,
    // A SAVE CARRIES ITS CURSE (fault 5, 2026-11-20). `formsSpec` has shown a "curse" field on the
    // save form since 18 November and this parse never kept it, so 3.2 set the flag on an object
    // nothing renders and the witch's row shipped as a hex that only bludgeons.
    curse: !!s?.curse && declaredAsk === 'curse' && !hasCurse,
  }));
  // A SAVE THAT NAMES NO EFFECT IS REFUSED, NOT FILLED (item 2.2, 2026-11-18).
  //
  // This line used to read `.map((s) => (s.damage || s.condition || s.movement ? s : { ...s, damage: true }))`
  // — a save that names no effect deals damage. On the marsh witch the seat's idea was "a lasting
  // curse mark that halves the victim's movement and lets her track it", and the call answered a
  // save with damage:false, condition:null, movement:null, because the form has no field for what
  // it wanted to say. The fill turned that into "Fen-Whisper Hex. 19 (3d12) Bludgeoning damage",
  // and the audit renamed it Fen-Whisper Blast, because a hex that only bludgeons is not a hex.
  //
  // The call is now told what is missing and asked again, like every other refusal. If the second
  // answer is empty too, the seat is empty and counted — which is honest, and is what R4 picks up.
  // DEAFENED IS NEVER A ROW'S ONLY EFFECT (owner's ruling, fix C, 2026-11-18). His words: "Deafened
  // is such a minor condition and not worth a gated recharge. I would prefer frightened or charmed
  // based on the monster and context. The condition is nice for flavor but basically a
  // nothingburger." On the forty 4 rows impose it across 3 sheets, and on 2 it is the whole row —
  // the Drowned Choir's hymn, on a Recharge, and the bells' Knellsong, a Reaction. The catalog's
  // own uses all ride on damage and are untouched.
  //
  // THE CHOICE IS THE MODEL'S, not a swap by rule: the Drowned Choir heals itself while a creature
  // is "deafened or frightened by it", and a deafened creature cannot hear a hymn, so Frightened is
  // right there — and on another creature Charmed will be.
  const DEAFENED_ALONE = (x) => String(x?.condition) === 'Deafened' && !x?.damage && !x?.movement;
  const saveWhy = (s) => (!s.damage && !s.condition && !s.movement
    ? 'the row does nothing on a failed save — say what the target suffers: a condition it gains, a forced movement, or damage'
    : DEAFENED_ALONE(s)
      // STUNNED IS OFFERED ONLY ON A GATED ROW (owner, 18 November evening). A row that costs a
      // Recharge can carry a turn-denying condition; an at-will one cannot.
      ? `Deafened alone is too slight to cost an action — choose Frightened${s.recharge ? ', Charmed or Stunned' : ' or Charmed'}, whichever fits this creature, or keep Deafened and add damage`
      : null);
  const refusedSaves = savesAll.filter((s) => s.name && saveWhy(s) !== null);
  const saves = savesAll.filter((s) => saveWhy(s) === null);
  // a damage-taken trigger with no frequency is permanent resistance phrased as a reaction (the hag's Cloud of Ash fired on every instance of damage — critic's step-5 read): once per turn
  const perTurn = (trig, eff = '') => (trig && /\b(?:takes? damage|would take damage|is hit|is damaged|is struck|is attacked)\b/i.test(trig) && /\{dmg\}|resistance|regains?|heals?|teleports?|dissolves?|moves?/i.test(eff) && !/\b(?:once per|the first time|on (?:its|her|his|their) turn|each turn|per round)\b/i.test(trig) ? `Once per turn, ${trig.replace(/^./, (c) => c.toLowerCase())}` : trig); // the hag's ash-cloud resistance is a resource; the bull's adamantine immunity is a rule
  // a trait is a RULE: it names a DC, damage, a number, a condition, or a rule verb — a sentence with none is flavor and goes to the description (the archlich's "Bound Dead of the Kingdom", check-in 2026-10-11)
  const scrubDmg = stripUnplacedDmg; // ONE rule, shared with the landing in generate.mjs
  const MECHANIC = /\{dc\}|\{dmg\}|\d|\b(?:Advantage|Disadvantage|Resistance|Immun\w*|Vulnerab\w*|condition|saving throw|attack roll|Hit Points|Temporary|Speed|reach|range|can't|cannot|ignores?|regains?|takes? (?:no|half|extra|double|additional)|deals? (?:extra|double|additional)|Blinded|Charmed|Deafened|Frightened|Grappled|Paralyzed|Poisoned|Prone|Restrained|Stunned|Incapacitated|Invisible|Difficult Terrain|indistinguishable|motionless|rather than|counts as)\b/i;
  const traitsAll = (Array.isArray(p.traits) ? p.traits : []).map((t) => ({ clause: str(t?.clause, 120), name: str(t?.name, 40), imposes: imposesFromRelation(t?.imposes, t?.condition_relation), requiresConditionNamed: requiredConditionFrom(t?.imposes, t?.condition_relation), acts: str(t?.acts, 60) || null, heals: t?.heals === true, heal_when: HEAL_WHEN.includes(t?.heal_when) ? t.heal_when : null, mechanics: Number.isFinite(Number(t?.mechanics)) ? Number(t.mechanics) : null, quantities: Number.isFinite(Number(t?.quantities)) ? Number(t.quantities) : null, condition_relation: CONDITION_RELATIONS.includes(t?.condition_relation) ? t.condition_relation : null, trigger: fillBonusDmg(perTurn(clean(t?.trigger) || null, clean(t?.effect))), effect: scrubDmg(fillBonusDmg(clean(t?.effect))), rawEffect: fillBonusDmg(clean(t?.effect)), /* the answer BEFORE the strip — the bonus refusal has to see a token the strip would remove (2026-11-17) */ flavor: sentences(t?.flavor, 160) || null,
    // AN EXPLICIT "none" DROPS THE ROW; A MISSING ANSWER DOES NOT. The call saying
    // "this only describes the creature" is an answer and we act on it. The field
    // absent means the call failed or is an older shape, and a failed call never
    // costs a row — the house rule's fallback direction (a word list, or here a
    // silence, "acts as a fallback only when the call fails, never as a tiebreaker
    // against it").
    passive_effect: PASSIVE_EFFECTS.includes(t?.passive_effect) ? t.passive_effect : null })).filter((t) => t.name && t.effect && t.passive_effect !== 'none');
  // a trait is not a save (a prose save belongs in the save form — the wyrm's "must succeed on a DC 21 Dexterity saving throw" trait, step 7 twelve), and {dc} stands only where a DC stands ("within {dc} feet" is not a DC)
  // an unquantified heal is refused: it must carry {dmg} and a trigger or a limit (critic A8, 2026-10-18 — Heal the Faithful, Harbour-Mud Rising, Gleeful Growth, Waxen Reknitting)
  // A ROW THAT DENIES HEALING IS NOT A HEAL (fix 3, 2026-11-18).
  //
  // This matched "regain ... hit points" and then asked for an amount, so the tollkeeper's trait
  // was refused twice: "When the tollkeeper hits a creature with Necrotic Clapper, the target is
  // marked as dying; until the end of the tollkeeper's next turn, the marked creature CANNOT regain
  // hit points." There is no amount to name, because nothing is healed. It is the Mummy's own
  // sentence, and since this morning it is also the owner's severe curse.
  //
  // The denial is read in the SENTENCE THE VERB SITS IN, so a denial elsewhere in a long trait does
  // not excuse a heal that names no amount. These words are the owner's own from the handoff.
  const DENIES_HEALING = /\b(?:can't|cannot|can not|won't|will not|doesn't|does not|unable to|no longer|never)\b|\bgains no benefit\b/i;
  // ONE READER FOR "THIS ROW'S TEXT GIVES HIT POINTS BACK", shared by `healOk` and the heal_when
  // check below (work order of 6 December, Part B). Lifted unchanged; it is not widened.
  const textHeals = (tx) => {
    const m = /\b(?:regains?|restores?|heals?|recovers?)\b[^.]*\bhit points\b/i.exec(tx);
    if (!m) return false;
    const from = tx.lastIndexOf('.', m.index) + 1;
    const to = tx.indexOf('.', m.index + m[0].length);
    return !DENIES_HEALING.test(tx.slice(from, to === -1 ? undefined : to));
  };
  // A ROW THE WRITER SAYS HEALS IS A HEAL, WHATEVER ITS WORDING (work order of 9 December). The text
  // reader knows "regains" and not "regaining", so "Oath Harvest … regaining Hit Points" shipped with
  // no amount. The call's own `heal_when` answer decides first; the reader is the fallback for a row
  // with no answer. It is not widened.
  const SAYS_IT_HEALS = ['its_turn', 'damage_it_takes', 'a_death'];
  const healOk = (t) => {
    const tx = `${t.trigger ?? ''} ${t.effect}`;
    if (!SAYS_IT_HEALS.includes(t.heal_when) && !textHeals(tx)) return true;
    return /\{dmg\}/.test(tx) && (!!t.trigger || /\b(?:\d\/Day|Recharge|once)\b/i.test(tx));
  };
  // A ROW HEALS ITS CREATURE ONLY THE WAYS PRINT DOES (work order of 6 December, Part B). The call
  // says when (`heal_when`, from the form); the engine refuses "other". Its own turn, a damage type
  // it takes and a death pass here and go on to every check that already exists.
  //
  // AN EXPLICIT "none" STANDS; ONLY A MISSING ANSWER IS CHECKED AGAINST THE TEXT (work order of
  // 7 December, plans/HANDOFF-heal-answer-none-stands-2026-12-07.md). The first cut also refused
  // "none" on a row whose text mentions regaining Hit Points. On the two forties that fired three
  // times and was wrong three times: the Lady in the Reeds' "until she regains Hit Points" ends a
  // duration, and Grumm's two rows heal ANOTHER troll — one of them what the GM typed, "3/day he can
  // heal another troll 2d8". The text reader cannot tell whose Hit Points come back, so it may stand
  // in for a call that did not answer and never overrule one that did. The reaction's save is read
  // too, since a Reaction can carry its whole effect there.
  const healWhenWhy = (x) => {
    if (x.heal_when === 'other') return 'it gives the creature Hit Points back on something no printed monster heals on (0 of 329) — print heals a monster at the start of its own turn, when it takes one named damage type, or when a creature dies; write one of those or leave the heal out';
    const tx = `${x.trigger ?? ''} ${x.effect ?? ''} ${x.response ?? ''} ${x.save?.success ?? ''}`;
    if (x.heal_when == null && textHeals(tx)) return 'the row gives the creature Hit Points back and the answer does not say when — answer "heal_when"';
    return null;
  };
  // AN ESCALATION NAMES ITS AMOUNT (critic's table read, 2026-10-25: Glacier's
  // Heart, "this bonus increases each time it applies" — no amount, unadjudicable
  // at the table; and "resets when the heart regains Hit Points" beside
  // Regeneration 15/turn, so it reset every turn). Same shape as healOk, same
  // class: this VALIDATES the model's own answer, it infers nothing about the
  // GM's words. An effect that says the bonus grows must carry {dmg} — the
  // engine's token for a stated amount — and a ceiling ("to a maximum of",
  // "up to"). What a call would catch that this will not: an escalation phrased
  // without these verbs. The audit cannot repair an authored row (rewrites touch
  // `entry.model` only), so refusing here is the only gate it has.
  const escalationOk = (t) => { const tx = `${t.trigger ?? ''} ${t.effect}`; if (!/\b(?:increases?|grows?|stacks?|doubles?|escalates?|compounds?)\b[^.]*\b(?:each|every) time\b|\b(?:each|every) time\b[^.]*\b(?:increases?|grows?|stacks?|doubles?)\b/i.test(tx)) return true; return /\{dmg\}/.test(tx) && /\b(?:to a maximum of|up to|at most|maximum)\b/i.test(tx); };
  // THE DECLARED ANSWER DECIDES, AND THE WORD LIST IS THE FALLBACK (roadmap R3.3,
  // 2026-11-01; measured against print). `MECHANIC` was the gate on whether a
  // trait has a mechanical effect at all — and it refuses **67 of print's own 324
  // trait rows, 21%**: Amphibious ("The dragon can breathe air and water"),
  // Spider Climb, the Bugbear Stalker's Abduct, the Aboleth's Probing Telepathy.
  // Not one of those carries a word on the list, and every one of them changes
  // what the creature can do.
  //
  // The form already asks the model that exact question — `passive_effect`, one of
  // ability/bonus/protection/threat/limitation/none — so the word list was a
  // second, worse answer overruling a declared one (§2's class D). An explicit
  // `none` still drops the row: that is the call saying "this only describes the
  // creature", and we act on it. `MECHANIC` now runs ONLY where the call answered
  // nothing, which is the direction the house rule sets for a failed call.
  //
  // The other three tests stay, because each is a specific SOUNDNESS rule rather
  // than a reading of meaning: a trait is not a save (a prose save belongs in the
  // save form, which is fields-in and rendered by the engine), `{dc}` stands only
  // where a DC stands, a heal names its amount and limit, an escalation names its
  // ceiling.
  // A CONDITION THE GAME DOES NOT HAVE IS NOT A CONDITION (forty #4, #13). The
  // Toll-Bell Wraith shipped "the toll-bell wraith is not subject to the sleep
  // condition and cannot be put to sleep" — there is no sleep condition in 5e, so the
  // sentence means nothing at a table. This reads the closed list the engine already
  // owns (`ALL_CONDITIONS`), on the one phrase that claims a condition exists: "the X
  // condition". Nothing is inferred about meaning — the row either names a real
  // condition or it names none.
  const bogusCondition = (t) => {
    for (const m of String(`${t.trigger ?? ''} ${t.effect ?? ''} ${t.response ?? ''}`).matchAll(/\bthe ([A-Za-z]+) condition\b/g)) {
      if (!ALL_CONDITIONS.some((c) => c.toLowerCase() === m[1].toLowerCase())) return m[1];
    }
    return null;
  };
  // PRINT NEVER WRITES "the first time each turn" (0 of 329, measured 2026-11-03).
  // It is not a style nit: the phrase means the row fires once on EVERY creature's
  // turn, so at a four-player table it resolves five times a round. The gate forty
  // shipped Brother Halric's Blood-Sworn Radiance — an area of damage plus a heal,
  // on every creature's turn, at CR 3. Print's once-a-round idiom is "once on each of
  // ITS turns", which names whose turn it is; `perTurn` above already writes that one.
  // The row is refused, never rewritten (the critic's top line, forty #4).
  const firstTimeEachTurn = (x) => /\bthe first time each turn\b/i.test(`${x?.trigger ?? ''} ${x?.effect ?? ''} ${x?.response ?? ''}`);
  // AND NO PRINT ROW BOTH DEALS DAMAGE AND HEALS (0 of 329). `heals` is the call's own
  // declared field and `{dmg}` is the engine's own token, so this reads no meaning off
  // prose. Halric's row did both in one pulse; print splits them across rows.
  // TWO tokens, not one: a heal writes its own amount as `{dmg}` too ("it regains {dmg}
  // Hit Points"), so testing for the token's presence refused every heal on the sheet.
  // The pair is what print never does — damage dealt AND hit points restored in one row.
  const damagesAndHeals = (x) => x?.heals === true && (`${x?.effect ?? ''} ${x?.response ?? ''}`.match(/\{dmg\}/g) ?? []).length >= 2;
  // A ROW STATES EVERY NUMBER IT PROMISES (the critic's top Fix cause all week,
  // 2026-11-03). Four rows across one forty and the Pumpkin set promised a quantity and
  // never gave it: the Hydra's Knitting Flesh "gains Temporary Hit Points" with no
  // amount; Cracked Candleflare's "an Emanation" with no size AND "fiercer while
  // Bloodied" with no number; Ember Regrowth's "extra Fire damage" with no amount.
  //
  // THE CALL COUNTS, THE ENGINE CHECKS — the `mechanics` contract, applied to numbers.
  // A word list was the alternative and was refused: two of those three rows DO carry a
  // number elsewhere ("10 (3d6) Fire damage"), so "does this row contain a number" passes
  // all three, and catching them by prose would mean a verb list for every way English
  // promises a quantity — the same open-ended list that let "recharges" walk past
  // `danglingRefIn` for weeks.
  //
  // Counting is on EXPRESSIONS, not digits: "10 (3d6) Fire damage" is one quantity and
  // three numerals. A missing answer passes, as every other declared field's does.
  /**
   * A SAVE IN FIELDS KEEPS ITS NUMBERS THERE (2026-11-17).
   *
   * This counted only the row's PROSE — trigger, effect, response — which is right for every form
   * that writes its numbers in a sentence. A Reaction whose save is in fields does not: its area
   * and range live in `save.target` ("each creature within 30 feet", "a 15-foot Emanation"), its DC
   * comes from the engine, and its dice come from the engine when `damage` is true. So a correct
   * row read as promising one number and writing none, and was refused for keeping its numbers
   * exactly where this round told it to put them. Three of three second answers that used the new
   * form were refused this way: s04 Toll of Her Own Death, s08 Splintering Breach, s10 Chorus of
   * Wounds.
   *
   * The engine's own two count as written because the engine writes them: a save always prints a
   * DC, and it prints dice whenever `damage` is true.
   */
  /** what the ENGINE will print for a save in fields: always a DC, dice when damage is true, and the target as it stands */
  const theEngineWrites = (sv) => (sv ? `${sv.target ?? ''} DC 1${sv.damage ? ' 1 (1d1) damage' : ''}` : '');
  // AN AMOUNT STATED BY RELATION IS STATED (item 0.2, 2026-11-18). The Oathbroken Warder's trait —
  // "the warder can deal maximum damage instead of rolling, but takes psychic damage equal to the
  // damage dealt" — declared one number and writes no numeral, so the gate refused it twice. The
  // amount is there: it is the damage dealt. A table can run it without a die.
  //
  // These relations are the owner's own list from the handoff. Measured on the baseline: the gate
  // would refuse 4 rows and 2 of them state their amount this way — the warder's, and the Well
  // Drowned Worm's "moves up to its speed toward the nearest body of water".
  const BY_RELATION = /\bequal to\b|\bhalf (?:of |the |its )?|\b(?:twice|double)\b|\bmaximum damage\b|\bits (?:Speed|reach|Hit Point maximum)\b/gi;
  // A PARRY'S BONUS IS THE ENGINE'S TOO (Box 2, 18 November evening). `response_kind: 'parry'` means
  // the engine writes the whole sentence, Proficiency Bonus and all, so the model's prose carries no
  // numeral and the gate refused a correct answer — the same shape as the save's fields below and as
  // the relational amounts above.
  const quantitiesStated = (x) => (String(`${x?.trigger ?? ''} ${x?.effect ?? ''} ${x?.response ?? ''} ${theEngineWrites(x?.save)}${x?.response_kind === 'parry' ? ' #' : ''}`)
    .replace(/\d+\s*\(\d+d\d+(?:\s*[+-]\s*\d+)?\)/g, '#')  // a filled damage expression
    .replace(/\{dmg\}|\{dc\}/g, '#')                        // an unfilled engine slot
    .replace(/\d+d\d+/g, '#')
    .replace(/\b\d+(?:-foot|\s*feet|\s*ft\.)/g, '#')
    .replace(/\b\d+\b/g, '#')
    .replace(BY_RELATION, '#')                              // an amount the table can read off something it knows
    .match(/#/g) ?? []).length;
  // A TRIGGER THAT IS ONE OF THIS CREATURE'S OWN ATTACKS LANDING. Print's own wording for it, and
  // the shape of every rider and strike: "when it hits", "on a hit", "when its Horn hits".
  /** a trigger that is a creature starting its turn near this one, or entering its space — print's aura */
  const STARTS_NEAR = /\b(?:starts? its turn|begins its turn)\b[^.]*\b(?:within|in a|near)\b|\benters? (?:its|the \w+'s) space\b/i;
  const OWN_ATTACK_HITS = /\b(?:when|whenever|if)\b[^.]*\b(?:it|the \w+|its \w+(?: \w+)?)\s+hits\b|\bon a hit\b|\bwhen (?:it|the \w+) hits\b/i;
  const quantitiesOk = (x) => !Number.isFinite(Number(x?.quantities)) || Number(x.quantities) <= quantitiesStated(x);
  // A SAVE'S OUTCOME IS A SAVE TOO (critic, 2026-11-04). This tested for the words
  // "saving throw", so a row that skipped the form and wrote only its RESULT slipped
  // through: the gate forty's Pit Fiend shipped "Collateral Word", whose effect turns on
  // "on a failed save" while naming neither the ability nor a DC — a GM cannot run it.
  // The outcome phrasings are the same defect as the form and refuse for the same
  // reason: a trait is not a save. 1 of 523 authored rows in the saved runs, and it is
  // that row, so the widening refuses the defect and nothing else.
  const traitIsSave = (t) => traitForcesASave(`${t.trigger ?? ''} ${t.effect}`);
  const dmgAsBonus = (t) => dmgWrittenAsABonus(`${t.trigger ?? ''} ${t.rawEffect ?? t.effect ?? ''}`);
  const dcMisused = (t) => /\{dc\}\s+(?:feet|ft)\b|within \{dc\}/i.test(`${t.trigger ?? ''} ${t.effect}`);
  // ONE DEFINITION FOR THE VERDICT AND ITS REASON (2026-11-01). The reason was
  // computed separately from the test and had drifted: every refusal that was not
  // a heal or an escalation reported "no mechanic in the effect", so a trait
  // refused for carrying a saving throw lied about why. A decline that lies is
  // worse than one that is silent — it sends the next reader to the wrong gate.
  const overCap = (x) => Math.max(String(x?.trigger ?? '').length, String(x?.effect ?? '').length, String(x?.response ?? '').length) > RULES_TEXT_CAP;
  // ONE ROW, ONE MECHANIC (the critic, forty #4: four run-on traits — Shallows Shroud
  // welded invisibility to regeneration in one 70-word sentence, Ringing Retort spliced
  // a reflect to an intercept). The call counts its own mechanics and the engine takes
  // only rows that answer 1. NOT a word count: print writes 714-character traits that
  // are one mechanic. A missing answer is an older shape and passes, the way every
  // other declared field's absence does.
  const tooManyMechanics = (x) => (x?.mechanics != null && x.mechanics > 1 ? x.mechanics : null);
  const traitWhy = (t) => (tooManyMechanics(t) ? `the call counts ${tooManyMechanics(t)} mechanics in one row — one row, one mechanic`
    : bogusCondition(t) ? `it names "the ${bogusCondition(t)} condition", which is not a condition in this game`
    : !quantitiesOk(t) ? `the call counts ${t.quantities} number(s) the row promises and only ${quantitiesStated(t)} are written — a promised amount, area or bonus with no number cannot be run`
    : firstTimeEachTurn(t) ? 'it fires "the first time each turn", which print never writes (0 of 329) — on every creature\'s turn is five times a round at a four-player table'
    : damagesAndHeals(t) ? 'it deals damage and heals in one row, which no printed block does (0 of 329)'
    : overCap(t) ? `the trigger or effect runs past ${RULES_TEXT_CAP} characters, longer than any trait print writes — it is refused rather than cut mid-word`
    // THE REASON NAMES THE FORM THE ABILITY BELONGS IN (2026-11-17). Read one by one, four of the
    // seven traits refused this way on the baseline tape were a response to being HIT, DAMAGED or
    // MOVED, which print writes as a Reaction. The second ask recovered 0 of 7 because the reason
    // said what was wrong and not where to put it.
    // AND A TRIGGER THAT IS THIS CREATURE'S OWN ATTACK HITTING GOES TO THE STRIKE FORM (Part 1,
    // 18 November evening). The handoff asked for the same redirect the Reaction already has, and
    // without it the second ask has nowhere to go: "a trait is not a save" was 11 of the 18
    // double refusals on Part 1's own probe, and not one of them reached the new boxes. The drake's
    // Deafening Peal is the case — "when its Horn hits a creature in its breath's wake, a save or
    // Stunned" — and it is a strike, offered in place of one attack.
    // AND A TRIGGER THAT IS A CREATURE STARTING ITS TURN NEAR THIS ONE GOES TO THE AURA (2026-11-19).
    // The strike redirect above wins where the trigger is this creature's own attack landing.
    : traitIsSave(t) && STARTS_NEAR.test(`${t.trigger ?? ''} ${t.effect ?? ''}`) ? `a trait is not a save, and this fires on creatures NEAR the creature at the start of their turns — that is an aura, which print writes as a trait (the Ghast's Stench). Answer in "auras" with "name", "stat", "radius" (5, 10, 20 or 30) and "condition" (one of ${AURA_CONDITIONS.join('/')}). The engine writes the sentence, the DC, the ending and the immunity line`
    : traitIsSave(t) && OWN_ATTACK_HITS.test(`${t.trigger ?? ''}`) ? `a trait is not a save, and this fires when one of the creature's OWN attacks hits — answer in "strikes" with "attack" (the exact name of the attack row), "save" (the ability), and "condition" or "movement". The engine writes it as its own row with that attack's numbers and Multiattack offers it in place of one attack. If the hit needs NO save, answer in "riders" instead, with "attack" and a light "condition" (Prone or Grappled) or a "movement"`
    : traitIsSave(t) ? `a trait is not a save — the save form takes stat, target and effect as fields and the engine renders the sentence${/\b(?:is hit|takes? damage|is damaged|is struck|would be moved|is moved|hits it)\b/i.test(`${t.trigger ?? ''} ${t.effect ?? ''}`) ? '. This fires in RESPONSE to something — being hit, damaged or moved — which print writes as a REACTION: answer in "reactions" with a trigger and a response, and put the save in the response\'s "save" object (${reactionSaveSpec()})' : ''}`
    // A TRAIT MAY NOT PUT A CONDITION ON ANOTHER CREATURE WITH NO SAVE (item 4, owner 2026-11-21).
    // The Vampire's Briar Blood: anyone who damages it with a melee weapon is Poisoned for a
    // round, no save. His words: "no save is bad. needs a con save." The cause is the form — a
    // trait may not hold a save, so the model wrote the condition without one and nothing refused
    // it. The Pit Fiend's Sulfurous Reek is the same idea done properly, as a Reaction with a save.
    //
    // Declared data on both sides: `imposes` is the condition the call says the row applies, and
    // `condition_relation: 'inflicts'` is the call saying it hands it OUT rather than requiring it.
    // A trait that imposes nothing on anyone else is untouched.
    //
    // AND A RE-SEATED IDEA IS LEFT ALONE. `traitWritesARider` turns an inflicting trait into a
    // rider on the creature's own attack — print's Dire Wolf bite — which gives the condition a
    // hit to hang on and needs no save. That path fires only on a re-seated idea, so the refusal
    // stands down there rather than killing a fix the engine already has.
    : t.imposes && t.condition_relation === 'inflicts' && !reseated ? `a trait cannot put the ${t.imposes} condition on another creature with no saving throw, and a trait has nowhere to hold one. Where it fires because the creature was HIT, answer in "reactions" with a trigger and a "save" object; where it fires on creatures NEAR it, answer in "auras"`
    : dcMisused(t) ? '{dc} is written where a distance belongs, not where a DC belongs'
    // A {dmg} USED AS A BONUS IS A NUMBER THIS ENGINE CANNOT PRICE (2026-11-16). It prices damage,
    // and a bonus to AC or to a roll is not damage — so the token is neither fillable nor safely
    // droppable: "a +{dmg} bonus to its AC" shipped as "a + bonus". Refused the way every other
    // unrunnable authored row is refused, rather than stripped and left as a hole.
    : dmgAsBonus(t) ? '{dmg} is written as a bonus, and this engine prices damage, not bonuses — the row promises a number nothing can fill'
      : healWhenWhy(t) ? healWhenWhy(t)
      : !healOk(t) ? 'heal names no amount or no limit'
        : !escalationOk(t) ? 'escalation names no amount or no ceiling'
          : !t.passive_effect && !MECHANIC.test(`${t.trigger ?? ''} ${t.effect}`) ? 'the call named no passive effect and the sentence states no rule'
            : null);
  const traitOk = (t) => traitWhy(t) === null;
  const refusedTraits = traitsAll.filter((t) => !traitOk(t));
  const traits = traitsAll.filter(traitOk).slice(0, traitSlots);
  // A REACTION'S REFUSAL CARRIES ITS REASON TOO (2026-11-02). Reactions were
  // filtered silently on `name && trigger && response`, so a reaction dropped for
  // any reason looked identical to a call that wrote none — the same blindness the
  // trait refusals were given a reason for on 2026-10-25.
  const reactionsAll = (Array.isArray(p.reactions) ? p.reactions : []).map((r) => ({ clause: str(r?.clause, 120), name: str(r?.name, 40), imposes: imposesFromRelation(r?.imposes, r?.condition_relation), requiresConditionNamed: requiredConditionFrom(r?.imposes, r?.condition_relation), acts: str(r?.acts, 60) || null, heals: r?.heals === true, heal_when: HEAL_WHEN.includes(r?.heal_when) ? r.heal_when : null, mechanics: Number.isFinite(Number(r?.mechanics)) ? Number(r.mechanics) : null, quantities: Number.isFinite(Number(r?.quantities)) ? Number(r.quantities) : null, condition_relation: CONDITION_RELATIONS.includes(r?.condition_relation) ? r.condition_relation : null, trigger: clean(r?.trigger), response: clean(r?.response),
    // A REACTION MAY FORCE A SAVE, IN THE SAVE FORM'S OWN FIELDS (2026-11-17). Print writes two:
    // the Chain Devil's Unnerving Gaze is the shape — "*Response—Wisdom Saving Throw:* DC 15, the
    // triggering creature. *Failure:* …". The fields are the save form's, read the same way, so one
    // renderer writes both and the model never writes a DC.
    ...(r?.save && typeof r.save === 'object' ? { save: {
      stat: STATS.includes(r.save.stat) ? r.save.stat : 'Dexterity',
      // AN AREA IS NEVER DEFAULTED TO A SINGLE CREATURE. `TARGET_OK` is anchored and narrow — it
      // rejected "each creature in a 15-foot Emanation centered on the breach" — and the fallback
      // then turned the ram-golem's whole breach into one creature saving. Silently narrowing an
      // area is worse than keeping a phrasing the pattern does not list, so an area keeps the
      // model's own words and only a non-area target falls back.
      trigger_by: ['another', 'itself'].includes(r.save.trigger_by) ? r.save.trigger_by : null,
      target: TARGET_OK.test(str(r.save.target, 80)) ? str(r.save.target, 80)
        : manyTargets(str(r.save.target, 80)) ? str(r.save.target, 80)
          : 'the triggering creature',
      damage: !!r.save.damage, type: DAMAGE_TYPES.includes(r.save.type) ? r.save.type : null,
      condition: CONDITIONS.includes(r.save.condition) ? r.save.condition : null,
      // THE MOVEMENT WAS A DEAD FIELD (fix B, 2026-11-18). `renderForm`'s reaction branch reads
      // `save.movement` and this parse never carried it, so a Reaction whose whole effect is a
      // forced movement had nowhere to put it: the Air Elemental's Engulfing Wake wanted the target
      // "dragged along in the elemental's wake", and the row reached the sheet as "*Failure:*" with
      // nothing after it and was cut at ship. Same validator as the save form's, one line over.
      movement: moveForm(r.save.movement),
      success: sentences(r.save.success, 160) || null, // print's longest Success clause is 151 characters (the Gelatinous Cube's Engulf)
    } } : {}),
    // A DEFENSIVE RESPONSE FROM A CLOSED LIST (Box 2, 18 November evening). Measured on
    // srd52-monsters.json: print writes PARRY four times — the Bandit Captain, the Warrior Veteran,
    // the Pirate Captain and the Mummy Lord — in one sentence, "adds N to its AC against that
    // attack, possibly causing it to miss".
    //
    // THE OTHER TWO VALUES ARE NOT OFFERED, because print has no row of either kind: 0 Reactions
    // halve the damage of the triggering attack and 0 impose Disadvantage on it. The nearest print
    // shape is the Stone Giant's Deflect Missile, which reduces the damage by a die rather than by
    // half, and that needs an amount the form has no field for. Reported rather than invented.
    ...(r?.response_kind === 'parry' ? { response_kind: 'parry' } : {}) }));
  const reactionWhy = (r) => (tooManyMechanics(r) ? `the call counts ${tooManyMechanics(r)} mechanics in one row — one row, one mechanic`
    : bogusCondition(r) ? `it names "the ${bogusCondition(r)} condition", which is not a condition in this game`
    : !r.name ? 'the call named no row'
    // A REACTION WHOSE SAVE IS THE WHOLE RESPONSE NEEDS NO PROSE RESPONSE (2026-11-17). The prompt
    // says to leave it out in that case, and this line refused exactly that — the Drowned Choir's
    // second answer came back as the Reaction the reason had asked for and was turned away for the
    // shape the prompt told it to use.
    : !r.trigger || (!r.response && !r.save) ? 'a reaction needs a trigger, and either a response or a save'
    // A REACTION'S SAVE SAYS WHAT THE TARGET SUFFERS (fix B, 2026-11-18). A Reaction's save deals
    // no damage by the owner's ruling, so a save with no condition and no forced movement has
    // nothing left: the Air Elemental's Engulfing Wake reached the sheet as "*Failure:*" with
    // nothing after it and was cut at ship as half a rule. Refused at the READ instead, so it never
    // spends a place in the free-row budget and then vanishes — which is how that sheet came to
    // ship with no signature row at all. The reason goes to the second ask like any other.
    : r.save && !r.save.condition && !r.save.movement
      ? "a reaction's save deals no damage here, so say what the target suffers as a condition or a forced movement, or write the response with no save"
      // DEAFENED ALONE, on the Reaction path (fix C). Damage is held on a Reaction, so the reason
      // offers the two conditions only.
      // ON A REACTION THE DAMAGE IS NEVER KEPT, so it cannot excuse Deafened (fix C, corrected).
      // The bells' Knellsong arrived with `damage: true`, passed this read, and the engine then set
      // the damage aside — "a Reaction's damage is not counted by the sheet's CR read" — so the row
      // shipped with Deafened as its whole effect, which is the row the owner named. The flag is
      // ignored here because the hold is unconditional.
      : r.save && DEAFENED_ALONE({ ...r.save, damage: false })
        ? 'Deafened alone is too slight to cost a Reaction — choose Frightened or Charmed, whichever fits this creature'
      : !quantitiesOk(r) ? `the call counts ${r.quantities} number(s) the row promises and only ${quantitiesStated(r)} are written — a promised amount, area or bonus with no number cannot be run`
      : firstTimeEachTurn(r) ? 'it fires "the first time each turn", which print never writes (0 of 329)'
      : damagesAndHeals(r) ? 'it deals damage and heals in one row, which no printed block does (0 of 329)'
      // A REACTION SET OFF BY THIS CREATURE'S OWN ACT, SAVED BY ONE CREATURE (13 December). The horseman's "The
      // Quarry Remembers" fired on his own hit and aimed its save at "the triggering creature" — himself. Print has
      // no reaction set off by the monster's own act (0 of 19); an effect on the creature it hit is a strike or a
      // rider on that attack. An area save on its own act (a roar when it kills) is kept. Unanswered: kept.
      : r.save && r.save.trigger_by === 'itself' && !manyTargets(r.save.target)
        ? "a Reaction answers another creature's act, and this one is set off by the creature's own act — write it as a strike (\"strikes\") or a rider on that attack (\"riders\"), which is how print writes an effect on the creature it hits"
      : healWhenWhy(r) ? healWhenWhy(r)
      : overCap(r) ? `the trigger or response runs past ${RULES_TEXT_CAP} characters, longer than any reaction print writes — it is refused rather than cut mid-word`
      // A SAVE WRITTEN AS PROSE IN A RESPONSE IS REFUSED (2026-11-17). `reactionWhy` had no save
      // check at all, so "The attacker must succeed on a {dc} Strength saving throw or take {dmg}
      // Piercing damage" passed and would have SHIPPED — the 2014 wording, which this engine does
      // not print. Print writes the save in the form: "*Response—Wisdom Saving Throw:* DC 15, the
      // triggering creature. *Failure:* …" (the Chain Devil). The reason says so.
        : (!r.save && traitForcesASave(`${r.trigger ?? ''} ${r.response ?? ''}`))
          ? `the response writes a saving throw as prose — put it in the "save" object (${reactionSaveSpec()}) and the engine renders it after "Response", as print does`
          : null);
  const refusedReactions = reactionsAll.filter((r) => reactionWhy(r) !== null);
  const reactions = reactionsAll.filter((r) => reactionWhy(r) === null).slice(0, 1);
  const crossRef = p.crossRef && typeof p.crossRef === 'object' && CONDITIONS.includes(p.crossRef.condition) ? { riderRow: str(p.crossRef.riderRow, 40), payoffRow: str(p.crossRef.payoffRow, 40), condition: p.crossRef.condition } : null;
  const answered = (Array.isArray(p.answered) ? p.answered : []).map((a) => ({ clause: str(a?.clause, 120), row: str(a?.row, 60) })).filter((a) => a.clause && a.row); // the engine checks the row is really on the sheet
  const unplaced = (Array.isArray(p.unplaced) ? p.unplaced : []).map((u) => ({ clause: str(u?.clause, 120), where: u?.where === 'languages' ? 'languages' : 'description', text: sentences(u?.text, 160) })).filter((u) => u.clause);
  for (const a of refusedAttacks) if (a.clause) unplaced.push({ clause: a.clause, where: 'description', text: a.flavor ?? a.name });
  for (const t of refusedTraits) if (t.clause) unplaced.push({ clause: t.clause, where: 'description', text: t.effect });
  // A DECLINE MUST SAY WHY (2026-10-25): a refused trait folded silently into
  // `unplaced`, so a sheet that lost its ramp to escalationOk and a sheet whose
  // call never wrote one looked identical from outside. The reason rides out
  // for the caller to trace; nothing about the refusal itself changes.
  // A RIDER ON THIS CREATURE'S OWN ATTACK, AND A STRIKE THAT NEEDS A SAVE (owner's ruling,
  // 18 November evening). Both name an attack already on the sheet; neither invents one.
  //
  // WHICH EFFECTS MAY RIDE WITH NO SAVE: Prone, Grappled, and a push or pull. That is print's own
  // line — the Dire Wolf's Bite and the Giant Crocodile's. Anything heavier needs a save, and the
  // refusal says to answer in the strike form, which Multiattack then offers in place of one
  // attack. That replacement IS the once-a-turn limit, and it is why a strike is a row and a rider
  // is not.
  const LIGHT_CONDITIONS = ['Prone', 'Grappled'];
  const onTheSheet = (nm) => attackNames.map((x) => String(x).replace(/ \(.*\)$/, '').trim().toLowerCase())
    .includes(String(nm ?? '').replace(/ \(.*\)$/, '').trim().toLowerCase());
  const curseAsked = declaredAsk === 'curse';
  const ridersAll = (Array.isArray(p.riders) ? p.riders : []).map((r) => ({
    clause: str(r?.clause, 120), attack: str(r?.attack, 40),
    condition: CONDITIONS.includes(r?.condition) ? r.condition : null,
    movement: moveForm(r?.movement),
    curse: !!r?.curse && curseAsked && !hasCurse,
  }));
  const strikesAll = (Array.isArray(p.strikes) ? p.strikes : []).map((r) => ({
    clause: str(r?.clause, 120), name: str(r?.name, 40), attack: str(r?.attack, 40),
    save: STATS.includes(r?.save) ? r.save : null,
    condition: CONDITIONS.includes(r?.condition) ? r.condition : null,
    movement: moveForm(r?.movement),
    curse: !!r?.curse && curseAsked && !hasCurse,
  }));
  const riderWhy = (r) => (!r.attack ? 'a rider names the attack it rides on'
    : !onTheSheet(r.attack) ? `"${r.attack}" is not an attack on this sheet — name one of: ${attackNames.join(', ') || '(none)'}`
    : !r.condition && !r.movement && !r.curse ? 'a rider says what the hit does: a condition, a forced movement, or a curse'
    : r.condition && !LIGHT_CONDITIONS.includes(r.condition)
      ? `${r.condition} is too heavy to ride on every hit with no saving throw — answer in the "strike" form instead, with "attack", "save" and "condition", and Multiattack will offer it in place of one attack`
      : null);
  const strikeWhy = (r) => (!r.name ? 'a strike needs a name'
    // DEAFENED IS NOT A STRIKE'S EFFECT (fault 3, 2026-11-20). The Leviathan's Brineplate
    // Detonation cloned Flukes and added a save against Deafened — and on a strike the save's
    // effect is the whole of what the row adds, so the owner's "never a row's only effect" rule
    // bites here exactly as it does on a save. Same predicate, and the same swap to Frightened on
    // the second ask.
    : DEAFENED_ALONE({ condition: r.condition, damage: false, movement: r.movement })
      ? 'Deafened alone is too slight to be what a strike adds — choose Frightened or Charmed, whichever fits this creature'
    : !r.attack ? 'a strike names the attack whose numbers it uses'
    : !onTheSheet(r.attack) ? `"${r.attack}" is not an attack on this sheet — name one of: ${attackNames.join(', ') || '(none)'}`
    : !r.save ? 'a strike forces a saving throw — name the ability, or answer in the "rider" form if the hit needs none'
    : !r.condition && !r.movement && !r.curse ? 'a strike says what the failed save costs: a condition, a forced movement, or a curse'
    : null);
  const RADII = [5, 10, 20, 30];
  const aurasAll = (Array.isArray(p.auras) ? p.auras : []).map((a) => ({
    clause: str(a?.clause, 120), name: str(a?.name, 40),
    stat: STATS.includes(a?.stat) ? a.stat : 'Constitution',
    radius: RADII.includes(Number(a?.radius)) ? Number(a.radius) : 10,
    condition: CONDITIONS.includes(a?.condition) ? a.condition : null,
  }));
  const auraWhy = (a) => (!a.name ? 'an aura needs a name'
    : !a.condition ? `an aura hands out one of ${AURA_CONDITIONS.join(', ')}`
      : !AURA_CONDITIONS.includes(a.condition)
        ? `${a.condition} is too strong to fall on everyone nearby every round for free — an aura hands out one of ${AURA_CONDITIONS.join(', ')}. If the idea is damage near the creature, it is not an aura: leave the arrays empty and the catalog will price it`
        : null);
  const refusedAuras = aurasAll.filter((a) => auraWhy(a) !== null);
  const auras = hasAura ? [] : aurasAll.filter((a) => auraWhy(a) === null).slice(0, 1);
  if (hasAura && aurasAll.some((a) => auraWhy(a) === null)) refusedAuras.push({ ...aurasAll.find((a) => auraWhy(a) === null), second: true });
  const refusedRiders = ridersAll.filter((r) => riderWhy(r) !== null);
  const refusedStrikes = strikesAll.filter((r) => strikeWhy(r) !== null);
  // ONE RIDER TO AN ATTACK, AND ONE STRIKE TO A SHEET.
  const riders2 = [];
  for (const r of ridersAll.filter((x) => riderWhy(x) === null)) {
    if (riders2.some((x) => x.attack.toLowerCase() === r.attack.toLowerCase())) { refusedRiders.push({ ...r, dup: true }); continue; }
    riders2.push(r);
  }
  const strikes = strikesAll.filter((r) => strikeWhy(r) === null).slice(0, 1);
  const refused = [...refusedTraits.map((t) => ({ name: t.name, why: traitWhy(t) })), ...refusedReactions.map((r) => ({ name: r.name || '(unnamed reaction)', why: reactionWhy(r) })),
    ...refusedSaves.map((s) => ({ name: s.name, why: saveWhy(s) })),
    ...refusedRiders.map((r) => ({ name: r.attack || '(unnamed rider)', why: r.dup ? `"${r.attack}" already carries a rider — one to an attack` : riderWhy(r) })),
    ...refusedStrikes.map((r) => ({ name: r.name || '(unnamed strike)', why: strikeWhy(r) })),
    ...refusedAuras.map((a) => ({ name: a.name || '(unnamed aura)', why: a.second ? 'this sheet already has an aura — one to a creature' : auraWhy(a) }))]; // one definition: the reason IS the test
  // the rider slots: a rider is an attack row's condition; past the slot count, later riders fold to flavor
  let riders = 0; for (const a of attacksKept) if (a.rider) { riders += 1; if (riders > riderSlots) { a.flavor = [a.flavor, `(${a.rider})`].filter(Boolean).join(' '); a.rider = null; } }
  return { attacks: attacksKept, saves: saves.slice(0, 1), riders: riders2, strikes, auras, refused, traits, reactions, crossRef: crossRef && crossRef.payoffRow !== crossRef.riderRow ? crossRef : null, answered, unplaced }; // a payoff on its own rider row is pointless (the bog hound's bite, check-in 2026-10-11)
}
/**
 * A CONDITION ON A HIT, WRITTEN AS A TRAIT — the second key (owner's ruling 2026-11-13).
 *
 * Returns the condition an authored TRAIT inflicts when the idea had already been
 * re-seated onto the rider path, or null. Both keys are the calls' own declared answers:
 *
 *   key one  `idea.reseated` — the idea call labelled this a condition on a hit, which is
 *            why `parseIdeas` moved it to the rider section in the first place
 *   key two  the fit call then refused every rider form, which is why we are in the
 *            authoring branch at all
 *
 * and this reads the AUTHOR call's `imposes`, which `imposesFromRelation` has already
 * narrowed to `inflicts`. A trait that REQUIRES a condition (`requiresConditionNamed`) or
 * grants an immunity is not a rider and keeps its trait — that is what saves the
 * mislabelled stance whose own text says "cannot be Frightened".
 *
 * EXTRACTED FOR A TEST at the item 2 review's request, 2026-11-14, and the extraction
 * immediately earned itself: inline, the condition read `form.section === 'trait'`, but a
 * trait form's section is `'Traits'`. The guard was dead code from the moment it was
 * written, and no block run could have told us — it simply never fired. `kind` is the
 * field that names the form.
 */
export function traitWritesARider(idea, form) {
  if (!idea?.reseated) return null;                 // key one: never re-seated, never a rider
  if (!form || form.kind !== 'trait') return null;  // the ruling is about a trait
  const inflicts = form.f?.imposes;
  return inflicts || null;                          // already narrowed to `inflicts` upstream
}

export function validateAuthorResponse(raw) { return !!parseAuthorResponse(raw); } // a well-formed answer with nothing to add is valid: "no row for this clause" is an answer, not a failure to retry (Meshrin's repair call, step 7 twelve)

/**
 * THE CONDITION A FINISHED ROW IMPOSES — one definition, every reader.
 *
 * The row's own `imposes` record is the truth when it has one: the call answered
 * it, validated against CONDITIONS above. Many rows have none, because a
 * condition reaches a row's text from more places than record it, and five
 * attempts to enumerate those places did not close the gap.
 *
 * So this reads the finished row as a FALLBACK. That is a parse of our own
 * canonical output, not a judgement about what a GM meant: print writes an
 * imposed condition as "has the X condition" in 220 of its 221 such phrases,
 * and the single exception sits inside an if-clause — which is the one real
 * distinction here and is excluded structurally. A condition the row merely
 * REQUIRES ("if the target is already Prone") is not one it imposes, and
 * confusing the two is what made the save pass pick the wrong stat.
 *
 * Two readers: the save-stat pass, which picks the stat print pairs with the
 * condition, and the 2014 condition gate, which decides whether that edition
 * wants a saving throw, an escape DC, or nothing.
 */
// TWO DIFFERENT LISTS, deliberately. CONDITIONS above is what the authoring
// call may CHOOSE from — a curated set the engine is happy to author. This is
// every condition the rules define, which is what a finished row might be
// carrying however it got there (print's Ghoul paralyzes; its Basilisk
// petrifies). Reading a row against the authoring list alone missed Unconscious
// and Petrified entirely.
export const ALL_CONDITIONS = ['Blinded', 'Charmed', 'Deafened', 'Exhaustion', 'Frightened', 'Grappled', 'Incapacitated', 'Invisible', 'Paralyzed', 'Petrified', 'Poisoned', 'Prone', 'Restrained', 'Stunned', 'Unconscious'];

// REQUIRED, NOT IMPOSED — three grammars, not two. "if the target has…" and
// "already…" were covered; a RELATIVE CLAUSE was not. The deciding word is the
// relative pronoun, not the noun: "one creature within 5 ft THAT has the Prone
// condition" selects a target, while "and THE TARGET has the Prone condition"
// inflicts one, and both end in a noun. Reading the first as an imposition put
// a false `imposes: Prone` on print's own Trample and made the
// duplicate-mechanic gate fail a sheet that imposes Prone only twice.
// A SIZE GATE IS NOT A PRECONDITION (2026-11-01). `PRECONDITION`'s first arm is
// "an `if` appears earlier in this sentence", and it earns its keep on exactly one
// print row — the Evasion-style "It can't use this trait if it has the
// Incapacitated condition". Measured against the corpus, 47 of the 49 `if` clauses
// standing before "has the X condition" are a SIZE restriction on the imposition
// ("If the target is a Large or smaller creature, it has the Prone condition", 24
// times; Medium 18; Huge 5) or an HP threshold, and every one of those is a real
// imposition. So that arm was suppressing 47 true readings to catch 1.
//
// The restriction clause is removed from the window before the guard runs, which
// leaves the guard's one real case intact. Both wordings are covered: print's "if
// the target is a Large or smaller creature" and our donors' "if it is Large or
// smaller". Closed vocabulary (print's six sizes), print's own grammar, no prose.
const SIZE_OR_HP_GATE = /\bif\s+(?:the target|it)\s+(?:is\s+(?:an?\s+)?(?:Tiny|Small|Medium|Large|Huge|Gargantuan)\s+or\s+(?:smaller|larger)(?:\s+creature)?|has\s+\d+\s+Hit\s+Points\s+or\s+(?:fewer|less))\s*,?\s*/gi;
const unguarded = (window) => String(window).replace(SIZE_OR_HP_GATE, '');
const PRECONDITION = /\bif\b[^.]*$|\balready\b\s*$|\b(?:that|which|who)\s*$|\b(?:can't|cannot|never|immune to being|resistance to being)\s*$/i;

// AFFLICTIONS: the conditions a row inflicts ON A TARGET, which is the subset
// the duplicate-mechanic gate counts. The four left out of ALL_CONDITIONS here
// describe a creature's own state rather than something done to a target —
// a row reading "the hull has the Invisible condition" is a self-buff, and
// three of those are not the repetition the gate is looking for.
// THE CONDITIONS THAT TAKE A CREATURE OUT OF THE FIGHT, ONE DEFINITION (2026-11-09).
// The engine's dead-control block and the checker's `gate-fit` rule each carried their own copy
// of this list, and they disagreed: the engine SKIPS a KO condition (a row that grapples or
// paralyses is worth an action by itself), the checker had no such exclusion — so it failed a
// grapple-and-drag row on three `typed40` runs running (Death Roll, Reel In, Debtor's Pin, all
// three imposing Grappled, all three ours rather than print's).
//
// Print's warrant for the shape: of 329 blocks, exactly 3 carry an at-will no-damage condition
// action on a sheet with no Multiattack — the Brass Dragon Wyrmling's Sleep Breath, the Harpy's
// Luring Song, the Homunculus's Bite — and ALL THREE impose a KO condition. Those rows do not
// fail the live gate, because a print row carries `print: true` and the rule skips it; they DO
// fail when print is scored as a sheet, which is how this was measured and how the release bar's
// print no-op check reads print.
//
// It lives here because `author.mjs` imports nothing and already owns the condition vocabulary
// (`AFFLICTIONS`, `CONDITIONS`), and both readers already import it. `sheet-lints.mjs` was the
// first attempt and is wrong: it imports FROM the checker, so the checker cannot import it back.
export const KO_CONDITIONS = /\b(?:Paralyzed|Stunned|Incapacitated|Unconscious|Petrified|Restrained|Grappled)\b/;

export const AFFLICTIONS = ['Grappled', 'Restrained', 'Prone', 'Incapacitated', 'Paralyzed', 'Stunned', 'Blinded', 'Poisoned', 'Frightened', 'Charmed', 'Deafened'];
// THE CONDITIONS THAT TAKE A TURN AWAY. Print never puts one of these on a Bonus
// Action: 0 of 329 blocks, measured 2026-11-03, where 15 bonus actions DO impose a
// condition (Behir/Swallow, Cloaker/Moan, Pirate Captain's Charm) and not one of them
// denies a turn. The gate forty shipped the Mirebind Witch stunning a target 60 feet
// away as a bonus action, every turn, with no limit — the critic's hottest sheet.
// NOT a ceiling on turn-denial itself: print imposes these at will from an ACTION 16
// times below CR 10 (Ghoul/Claw at CR 1, Harpy/Luring Song at CR 1, Chuul at CR 4),
// which is why the proposed "recharge or X/day below CR 10" rule was refused twice.
// The bonus action is the part print never does.
export const TURN_DENIAL = ['Stunned', 'Paralyzed', 'Incapacitated'];

/**
 * Is damage over an AREA the point of this row? ONE DEFINITION, EVERY READER —
 * the same reason `imposedConditions` lives here.
 *
 * Two copies of this grew: the engine's save-stat pass (generate.mjs) and the
 * checker's save-fit gate. They are the input to `saveStatsFor`, which decides
 * whether Strength and Wisdom are allowed on a row, so a drift between them is
 * the engine and its gate disagreeing about the same sheet — which is exactly
 * what the forty of 2026-10-27 found when one was updated for the owner's GM
 * read and the other was not.
 *
 * DECLARED FIRST, PROSE SECOND, like every reader in this file. `area` is
 * stamped by the sites that CHOOSE the geometry (renderTemplate resolves the
 * `{target}` clause from `area_shape`), and only about 1 row in 10 on a finished
 * sheet is template-built — print, donor and chassis rows carry no stamp and
 * never will, so the prose arm is not scaffolding to be removed later. What the
 * field buys is that a shape's own geometry is no longer re-derived from the
 * sentence the engine just wrote, and what this function buys is that there is
 * one grammar instead of two.
 */
/**
 * Is DAMAGE the point of this row? ONE DEFINITION, EVERY READER.
 *
 * `areaDamage` answers the narrower question the save table was built around —
 * an area that damages. But a SINGLE-TARGET row that deals dice and imposes
 * nothing is just as much a damage row, and the table had no opinion about it,
 * so the model's own `save_stat` stood unchallenged. The critic's find on the
 * forty of 2026-10-27: the Brass Tyrant's payoff carried a STRENGTH save for 71
 * Fire damage, and both grapple-payoffs on other sheets carried DEXTERITY — the
 * stat was tracking the condition the row REQUIRES rather than the damage it
 * deals ("the payload has to pick, not the precondition").
 *
 * Print never does this. Measured over its single-target, damage-only save rows:
 * Dexterity 11, Constitution 11, Wisdom 3, Charisma 2, Intelligence 1 —
 * STRENGTH 0 of 28. Strength is for a shove or a haul, which is why
 * `saveStatsFor` keeps it only for a displacement.
 *
 * A row that imposes a condition is unaffected: its condition still picks.
 */
// `referentsOf` IS WITHDRAWN (R10 · H1, 2026-11-03, owner's catch: "is this string
// matching? looks like string matching"). It was — class D in §2's table, meaning read
// off engine-written text where a declared field exists, three times over:
//   the Sphere origin  -> the declared field is `TARGET_OK` above, which was accepting
//                         an origin-less Sphere. Refused there now; the form cannot
//                         produce one, so no reader is needed.
//   the sense check    -> "within its tremorsense range" was matched out of the finished
//                         prose. No field declares which senses a row leans on, so the
//                         honest build is to ASK — a `senses` field on the trait and
//                         reaction forms, naming any sense the row relies on, validated
//                         against the header. Proposed, not built.
//   the amount and DC  -> already refused in this session at 75 false positives on
//                         print; they want the same treatment, a field at the call.
// Two further checks had reached 0 false positives on print's 1,291 rows, which is why
// they looked safe. A clean corpus is necessary and not sufficient: the test is whether
// a DECLARED answer already exists, and for two of these it did.

export function damageIsThePoint(row) {
  const t = String((typeof row === 'object' ? (row?.text ?? row?.description) : row) ?? '');
  if (!/\d+ \(\d+d\d+/.test(t)) return false;
  if (areaDamage(row)) return true;
  // A PAYOFF: the condition is its PREREQUISITE, so the damage is all it does.
  // Keyed on the declared `consumes`, not on "no condition imposed" — that wider
  // test was a FALSE POSITIVE on a displacement row (Mirelda Sedge's Mire Sink,
  // the balance twelve of 2026-10-27: "7 (2d6) Poison damage, and Mirelda drags
  // the target up to 15 feet through a wall … the target emerges Prone"). Its
  // point is the drag, Strength is print's save for a haul, and the shared
  // reader saw no condition only because the row says "emerges Prone" rather
  // than "has the Prone condition". A drag row is not a damage row.
  return !!(typeof row === 'object' && row?.consumes);
}

export function areaDamage(row) {
  const dice = /\d+ \(\d+d\d+/.test(String((typeof row === 'object' ? (row?.text ?? row?.description) : row) ?? ''));
  if (!dice) return false;
  if (typeof row === 'object' && row?.area != null) return !!row.area;
  return /each creature|Cone|Sphere|Line|Emanation|radius/i.test(String(row?.text ?? row?.description ?? row ?? ''));
}

/**
 * Every condition a finished row imposes. ONE DEFINITION, EVERY READER: the
 * duplicate-mechanic gate and the engine's stripping pass each grew a private
 * copy of this grammar, so widening the exclusion here fixed neither of them
 * and the gate failed a sheet the engine saw nothing wrong with.
 */
/**
 * A STRIKE THAT ADDS NOTHING TO THE ATTACK IT CLONES (fault 5, owner 2026-11-20).
 *
 * A strike is its host attack plus a saving throw, offered in place of one attack. When what the
 * save hands out is a condition the host ALREADY applies on a hit, the trade is a loss: the GM
 * gives up an attack that grapples outright for one that grapples only on a failed save.
 *
 *   s35  Tendril         — hit: Grappled, and while Grappled, Restrained
 *        Wellwater Drag  — hit, then a DC 13 Strength save: Grappled, and pulled 5 feet
 *   s36  Gray Coil       — hit: Grappled, and while Grappled, Restrained
 *        Granite Manacle — hit, then a DC 13 Strength save: Grappled, and nothing else
 *
 * A FORCED MOVEMENT DOES NOT RESCUE IT. s35 adds a 5-foot pull and is still the worse row, which
 * is why the predicate reads the condition alone. The refusal in `generate.mjs` and the
 * `strike-adds-nothing` lint both read this one function — if they had one each they would
 * disagree, and the lint would report a row the refusal had let through.
 *
 * Both halves are declared: the strike's own `condition` field off its form, and the host's
 * through `imposedConditions`.
 */
export const strikeAddsNothing = (strike, host) => {
  const cond = String(strike?.condition ?? '');
  if (!cond || !host) return false;
  return imposedConditions(host).includes(cond);
};

export function imposedConditions(row) {
  // the record may name one condition or several — hook-drag's victim is
  // Grappled AND Restrained, and masking the second would hide a real triple
  const rec = typeof row === 'object' ? row?.imposes : null;
  const recs = (Array.isArray(rec) ? rec : rec ? [rec] : []).map(String).filter((c) => ALL_CONDITIONS.includes(c));
  if (recs.length) return recs;
  const t = String((typeof row === 'object' ? (row?.text ?? row?.description) : row) ?? '');
  const out = new Set();
  // PRINT'S TWO-CONDITION FORM IS PLURAL (2026-10-23). "has the Blinded and
  // Restrained conditions" appears 13 times in the corpus — 8 of them the Swallow
  // row — and the singular-only pattern matched NEITHER condition, so print's own
  // swallow wording read as imposing nothing. This reader runs once and becomes the
  // field every consumer reads, so widening it here is less text-reading overall,
  // not more; it still misses a three-condition form and any wording print has not
  // used. The PRECONDITION guard below is what keeps Evasion's "can't use this
  // trait if it has the Incapacitated condition" out, and it still applies.
  for (const m of t.matchAll(/has the (\w+)(?: and (\w+))? conditions?/g)) {
    if (PRECONDITION.test(unguarded(t.slice(Math.max(0, m.index - 46), m.index)))) continue;
    for (const c of [m[1], m[2]]) if (c && ALL_CONDITIONS.includes(c)) out.add(c);
  }
  if (out.size) return [...out];
  // the 2014 printing says it differently: "is poisoned", "is knocked prone"
  for (const c of ALL_CONDITIONS) {
    // "or BE paralyzed" is standard 2014 phrasing for a save-or-suffer row, and it
    // was unreadable here: Ossuar's Paralyzing Touch imposed indefinite paralysis and
    // no reader saw a condition at all (critic, 2026-10-21). `be` is admitted, with
    // negation excluded below — "can't be paralyzed" and "immune to being paralyzed"
    // describe what CANNOT be done to the creature, the opposite of an imposition.
    const re = new RegExp(`\\b(?:is|are|becomes?|be)\\s+(?:knocked\\s+)?${c}\\b`, 'i');
    if (!re.test(t)) continue;
    if (PRECONDITION.test(unguarded(t.slice(Math.max(0, t.search(re) - 46), t.search(re))))) continue;
    out.add(c);
  }
  return [...out];
}

export function imposedCondition(row) {
  return imposedConditions(row)[0] ?? null;
}
