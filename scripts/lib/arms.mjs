/**
 * EXPERIMENT ARMS — what the audit and repair do to a finished sheet (2026-11-16).
 *
 * Each arm is a plain function pair applied AT THE HARNESS BOUNDARY, to one named call:
 *
 *   `prompt(text)`  rewrites the outgoing prompt before the model sees it
 *   `answer(body)`  rewrites the raw response body before the page sees it
 *
 * No product code is touched: the harness already sits on every request and answer, and these are
 * the only two things an experiment needs to change. A new arm is a new entry here.
 *
 * The question this set asks: does the audit-and-repair step make a finished sheet better, and
 * which part does the damage — the prompt that nearly always finds something, or the rule that acts
 * on every finding whatever its confidence?
 */

/** The content of a provider envelope, with the model's ```json fence stripped. */
const inner = (rawBody) => {
  const env = JSON.parse(rawBody);
  const text = String(env?.choices?.[0]?.message?.content ?? '');
  const bare = text.replace(/^```(?:json)?\s*/, '').replace(/\s*```$/, '').trim();
  return { env, text, bare };
};

/** Put a transformed answer back in the envelope, keeping everything else the provider sent. */
const reseal = (env, obj) => {
  const copy = JSON.parse(JSON.stringify(env));
  copy.choices[0].message.content = JSON.stringify(obj);
  return JSON.stringify(copy);
};

/**
 * ARM "none": the audit's own answer with its findings emptied, EVERYTHING ELSE KEPT.
 *
 * `name_grade`, `type_correction` and `element_claims` stay, because they are not the thing under
 * test — only the findings are, and with none the repair has nothing to act on. So the sheet comes
 * out as the engine built it, before the audit and repair touched it.
 */
export const emptyFindings = (rawBody) => {
  const { env, bare } = inner(rawBody);
  const obj = JSON.parse(bare);
  return reseal(env, { ...obj, findings: [] });
};

/** ARM "high": the same answer with every finding not marked `high` removed. */
export const highOnly = (rawBody) => {
  const { env, bare } = inner(rawBody);
  const obj = JSON.parse(bare);
  const findings = (obj.findings ?? []).filter((f) => String(f?.confidence ?? '').toLowerCase() === 'high');
  return reseal(env, { ...obj, findings });
};

/**
 * ARM "no-look-again": the ONE sentence that tells the audit an empty array is probably a miss.
 *
 * format-2024/audit.mjs:311, in reskin mode only. It contradicts line 288 of the same prompt — "An
 * empty findings array is a correct and common output. Do not manufacture findings to appear
 * thorough." — and on the recorded forty 38 of 39 audits returned findings, 2.5 on average.
 *
 * Removed from the OUTGOING PROMPT, so the product still ships the sentence.
 */
export const LOOK_AGAIN = 'A typical reskin block carries 1-3 such findings; an empty array on a block with model-written traits usually means a MISSED finding, not a clean block — look again before returning empty.';
export const dropLookAgain = (prompt) => {
  const text = String(prompt ?? '');
  if (!text.includes(LOOK_AGAIN)) return text; // not a reskin-mode audit; nothing to remove
  return text.replace(`${LOOK_AGAIN} `, '').replace(LOOK_AGAIN, '');
};


/**
 * THE CLOSED LIST OF FIXES (owner's ruling, 2026-11-16). A fix is deterministic, hybrid or a drop:
 * the model is not relied on to write a fix alone. The audit must therefore NAME the fix, because
 * its seven principles do not map one to one onto repairs — one principle covers several.
 *
 * Part 1 only measures which fix the audit would choose. Nothing is applied: this arm is paired
 * with the None answer transform, so the engine sees no findings and the sheets equal the None
 * arm's. What is being measured is how much of the work is deterministic, how much is `clarify`,
 * and whether the model uses the list sensibly at all.
 */
export const FIX_FIELD = `

EVERY FINDING MUST ALSO NAME ITS FIX, from this closed list, with the one parameter that fix needs.
Choose the narrowest fix that resolves the issue you described. Add two keys to each finding:

  "fix": one of
    "rename"        the NAME is wrong; the rules text stays byte for byte.
                    "fix_param": the replacement name.
    "fill_number"   ONE quantity is missing (a bonus, Temporary Hit Points, a distance, a number of
                    uses). "fix_param": which quantity is missing, in two or three words.
    "add_duration"  an imposed state never says when it ends.
                    "fix_param": the clause, e.g. "until the end of its next turn".
    "swap_stat"     the saving throw's ability contradicts what the save represents; the DC stays.
                    "fix_param": the ability it should be, e.g. "Dexterity".
    "delete_span"   the span you quoted should simply be removed, and nothing put in its place.
                    "fix_param": null.
    "reformat"      the row's existing parts are right but rendered in the wrong form; no content
                    changes. "fix_param": null.
    "drop"          the row cites something that is not on the sheet, or cannot be run, and no fix
                    above reaches it. "fix_param": null.
    "clarify"       the row needs words rewritten to make sense, and no fix above reaches it.
                    "fix_param": null.
    "none"          an observation; nothing on the row should change. "fix_param": null.

Do not invent a fix name outside this list. If the issue needs new prose written, that is "clarify".`;

export const askForFix = (prompt) => `${dropLookAgain(prompt)}${FIX_FIELD}`;

/**
 * ANSWER THE AUDIT FROM THE TAPE, WHATEVER THE PROMPT SAYS (2026-11-17).
 *
 * The tape is keyed on the exact prompt, so the moment the audit's prompt changes every sheet
 * misses at the audit and strict comparison is lost on the branch that changed it. This arm looks
 * the audit's answer up by its CALL instead of by its text: the one audit answer recorded for that
 * generation is served, whatever the engine asked.
 *
 * It separates a change to the ENGINE from a change to the PROMPT. With it, the 38 sheets replay in
 * minutes with no model, and a difference is the engine's.
 *
 * Its limit is the mirror of its purpose: it says nothing about how the audit answers the new
 * prompt. That is what the live Typed run is for.
 */
/**
 * ARM "trait-request": the invent call's reply format asks the ACTION idea which request it answers
 * and never asks the TRAIT idea (0 of 41 recorded trait ideas carry the field), so the trait seat is
 * never tied to a typed request. This adds the same field to the trait's reply object in the OUTGOING
 * PROMPT and nothing else; the engine already reads it (`parseIdeas`). (Fable, 5 December 2026.)
 */
export const traitNamesItsRequest = (prompt) => {
  const p = String(prompt); const n = (p.match(/^\d+\. "/gm) ?? []).length; if (!n) return p; // no request, nothing to name
  const close = '"trigger": "<...>", "effect": "<...>", "family": "<...>"}';
  const ret = p.lastIndexOf('Return ONLY JSON: '); const start = p.indexOf(', "trait": {', ret); const end = start < 0 ? -1 : p.indexOf(close, start);
  if (ret < 0 || end < 0) return p;
  const at = end + close.length - 1;
  return `${p.slice(0, at)}, "clause": <required: the NUMBER 1-${n} of the ask this answers, or 0 for none>${p.slice(at)}`;
};

/**
 * ARM "heal-when": the freehand writer is asked WHEN a row it writes gives its own creature Hit Points
 * back, as one more field on its trait and reaction forms. Print's monsters heal themselves at the
 * start of their own turn, by an action they spend, or from damage of one type they take (329 blocks);
 * the writer also writes heals on things that happen to other creatures, which can fire many times a
 * round. The field is added to the OUTGOING PROMPT; the engine does not read it. (Fable, 6 December 2026.)
 */
export const HEAL_WHEN_LINE = '- "heal_when" ON A TRAIT OR REACTION: when the row gives THIS creature Hit Points back. Answer exactly one of: "none" (the row never does); "its_turn" (once on each of its own turns, at the start or the end); "damage_it_takes" (when this creature itself takes damage of a type the row names); "a_death" (when a creature dies, or this creature reduces one to 0 Hit Points); "other" (anything else: something that happens to another creature, each time it hits, a condition someone has, a spell being cast).';
export const askWhenItHeals = (prompt) => {
  const p = String(prompt); const i = p.indexOf('- "heals" ON A TRAIT OR REACTION:'); if (i < 0) return p;
  const j = p.indexOf('\n', i); return j < 0 ? `${p}\n${HEAL_WHEN_LINE}` : `${p.slice(0, j)}\n${HEAL_WHEN_LINE}${p.slice(j)}`;
};

/** The same question, also listed as a field of the trait and reaction forms themselves (beside "heals"), so the reply format carries it. */
export const HEAL_WHEN_SLOT = '"heal_when": one of none/its_turn/damage_it_takes/a_death/other — when the row gives this creature Hit Points back, ';
export const askWhenItHealsInTheForm = (prompt) => askWhenItHeals(prompt).split('"heals": true if it restores this creature Hit Points every round for free, ').join('"heals": true if it restores this creature Hit Points every round for free, ' + HEAL_WHEN_SLOT);

export const ARMS = {
  /** the sheet as the engine built it — the baseline every other arm is measured against */
  none: { call: 'audit', answer: emptyFindings, live: false,
    why: "the audit's answer with its findings emptied; everything else kept" },
  /** what ships now. The taped sheets already are this, so it generates nothing new */
  today: { live: false, why: 'the taped answer, untouched' },
  /** the freehand writer says when its row heals; live from the writer's call */
  'heal-when': { call: 'seat', prompt: askWhenItHeals, live: true,
    why: 'a live one-row writer whose trait and reaction forms also ask when the row heals its own creature' },
  /** the same question put to the catch-up call, which shares the forms; live from that call */
  'heal-when-catch-up': { call: 'repair', prompt: askWhenItHeals, live: true,
    why: 'a live catch-up call whose trait and reaction forms also ask when the row heals its own creature' },
  /** the question listed in the row forms too, so the reply format carries it */
  'heal-when-form': { call: 'seat', prompt: askWhenItHealsInTheForm, live: true,
    why: 'a live one-row writer whose trait and reaction forms list the heal question as a field of the row' },
  'heal-when-form-catch-up': { call: 'repair', prompt: askWhenItHealsInTheForm, live: true,
    why: 'a live catch-up call whose trait and reaction forms list the heal question as a field of the row' },
  /** the trait idea is asked which typed request it answers; live from the invent call */
  'trait-request': { call: 'idea', prompt: traitNamesItsRequest, live: true,
    why: 'a live invent call whose reply format asks the trait idea for its request number too' },
  /** the engine rule, with the audit's roll held still */
  high: { call: 'audit', answer: highOnly, live: false,
    why: 'the taped answer with every finding not marked high removed' },
  /** the prompt, with the audit re-rolled live */
  'no-look-again': { call: 'audit', prompt: dropLookAgain, live: true,
    why: 'a live audit whose prompt drops the one "look again" sentence' },
  /**
   * PART 1 OF THE TYPED FIXES: a live audit asked to name its fix from the closed list, with its
   * answer then EMPTIED before the page sees it. The findings are measured; none is applied, so
   * these sheets equal the None arm's and nothing about the engine is being tested here.
   */
  /**
   * the pick answered from the tape by its CALL (5 December). A catalog addition offered to the pick alone
   * changes only the pick's prompt; with the recorded pick answer served, every other prompt must
   * still match the tape and every sheet must come out the same. That is the proof.
   */
  'pick-as-taped': { call: 'pick', fromTapeByCall: true, live: false,
    why: 'the pick is answered from the tape by its CALL, so a change to the pick prompt alone cannot cost the comparison' },
  'audit-as-taped': { call: 'audit', fromTapeByCall: true, live: false,
    why: "the audit is answered from the tape by its CALL, not by its prompt text — so a prompt change does not cost the comparison" },
  'fix-kinds': { call: 'audit', prompt: askForFix, answer: emptyFindings, live: true,
    why: 'a live audit asked to name each finding\'s fix, with the findings then emptied so nothing is applied' },
};

export const ARM_NAMES = Object.keys(ARMS);
