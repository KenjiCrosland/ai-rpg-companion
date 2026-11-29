/**
 * WHICH OF A PRINTED MONSTER'S OWN ROWS THE GM'S WORDS CHANGE (owner's ruling 3, 25 November;
 * work order plans/HANDOFF-typed-changes-to-print-2026-11-29.md, Part A).
 *
 * "A typed change to a printed monster rewrites print's own row, and 'instead of' removes it."
 * Which row the GM means, and what happens to it, is a reading of meaning, so a call answers it
 * and the engine validates the answer. Measured before it was built (scripts/smoke-evidence/
 * PROBE-print-changes-2026-11-29.md): the naming call's own `lacks` field answered the fire-
 * spitting spider 0 of 9; a field on the naming call stripped attacks from 7 of 21 monsters nobody
 * asked to change; this small call was right on 15 of 15 damage types and 18 of 18 removals, with
 * 0 changes kept in 89 rolls where nothing was typed.
 *
 * `buildPrintChangesPrompt` is the probe's prompt, moved unchanged — the numbers above are of this
 * text. It carries no example. Do not add one: an example becomes the answer.
 *
 * Nothing in this file reads the GM's words to decide what they meant. The validator checks enum
 * membership, that a quote is the GM's own span, the engine's existing "these words take something
 * away" receipt (`LACKS_RECEIPT`, unchanged), and closed facts from print's own block.
 */
import { vetQuote, LACKS_RECEIPT } from './generate.mjs';

export const PRINT_CHANGE_KINDS = ['remove', 'damage_type'];
export const DAMAGE_TYPES = ['Acid', 'Bludgeoning', 'Cold', 'Fire', 'Force', 'Lightning', 'Necrotic', 'Piercing', 'Poison', 'Psychic', 'Radiant', 'Slashing', 'Thunder'];
const PHYSICAL = ['Bludgeoning', 'Piercing', 'Slashing'];
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();

/**
 * Print's rows for the body, as the prompt lists them: without Multiattack and Legendary Action
 * Uses, each with its kind and the damage it DEALS. Only the dealt form `N (dice) Type damage` is
 * read — reading any "Fire damage" told the model the Giant Spider's Web deals Fire, off the web's
 * own vulnerability line (the probe's first run).
 */
export function printRowsFor(entry) {
  return Object.entries(entry?.sections ?? {}).flatMap(([sec, rs]) => (rs ?? [])
    .filter((r) => !/^Multiattack$|^Legendary Action Uses$/.test(bare(r.name)))
    .map((r) => {
      const types = [...new Set([...String(r.text ?? '').matchAll(/\d+ \([^)]*\) (Acid|Bludgeoning|Cold|Fire|Force|Lightning|Necrotic|Piercing|Poison|Psychic|Radiant|Slashing|Thunder) damage/g)].map((x) => x[1]))];
      const kind = sec === 'Traits' ? 'trait' : /Attack Roll/.test(r.text ?? '') ? 'attack' : sec === 'Actions' ? 'action' : sec.toLowerCase().replace(/s$/, '');
      return { name: bare(r.name), section: sec, kind, types, line: `- ${bare(r.name)} (${kind}${types.length ? `; deals ${types.join(' and ')}` : ''})` };
    }));
}

/** When the call is asked: a twist on a printed body, the GM typed more than its name, and print has a row to list. */
export function asksPrintChanges({ path = null, body = null, typed = '', rows = [] } = {}) {
  if (path !== 'twist' || !body || !rows.length) return false;
  const norm = (s) => String(s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  return !!norm(typed) && norm(typed) !== norm(body);
}

export function buildPrintChangesPrompt({ body, rows, typed }) {
  return `A game master asked for a printed D&D monster with a change of their own. Decide which of the printed monster's OWN abilities their words change. You are not designing anything.

THE PRINTED MONSTER: ${body}
ITS ABILITIES:
${rows.map((r) => r.line).join('\n')}

THE GM TYPED — the only text a "quote" may draw on: "${String(typed).replace(/"/g, "'")}"

Answer with JSON only:
{"changes": [{"row": "<one ability name from the list above, exactly>", "change": "<remove | damage_type>", "to": "<the new damage type when change is damage_type, otherwise \\"\\">", "quote": "<the GM's OWN WORDS that say so, a short phrase>"}]}

- remove: the GM's words say the creature does NOT have this ability, or does something else INSTEAD of it. A new weapon, a new trick, armour, a new size, a new look, a history or a mood removes nothing.
- damage_type: the GM's words give THIS ability a different damage type than the one listed.
- The quote must itself say the change. If you cannot quote words that take the ability away or name its new damage type, it is not a change.
- A GM who only ADDS something changes nothing here. Most do: answer {"changes": []} unless the words plainly say so.`;
}

/** The shape check `callLLM` retries on: an object with a `changes` array. */
export function validatePrintChangesResponse(jsonString) {
  try {
    const m = /\{[\s\S]*\}/.exec(String(jsonString ?? ''));
    const p = JSON.parse(m ? m[0] : String(jsonString));
    return !!p && Array.isArray(p.changes);
  } catch { return false; }
}

/**
 * The answer, validated. Anything unreadable is no changes — the conservative default, because
 * an exception (a row taken away, a type changed) that was not plainly answered does not happen.
 * @returns {{ kept: object[], refused: object[] }}
 */
export function validatePrintChanges(raw, { rows = [], typed = '', keptLacks = [] } = {}) {
  let parsed = raw;
  if (typeof raw === 'string') { try { const m = /\{[\s\S]*\}/.exec(raw); parsed = JSON.parse(m ? m[0] : raw); } catch { parsed = null; } }
  const list = Array.isArray(parsed?.changes) ? parsed.changes : [];
  const norm = (s) => String(s ?? '').toLowerCase().replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const lacks = (keptLacks ?? []).map(norm).filter(Boolean);
  const kept = []; const refused = [];
  for (const c0 of list) {
    if (!c0 || typeof c0 !== 'object') continue;
    const row = rows.find((r) => r.name.toLowerCase() === bare(c0.row).toLowerCase()) ?? null;
    const change = String(c0.change ?? '').trim();
    const to = DAMAGE_TYPES.find((t) => t.toLowerCase() === String(c0.to ?? '').trim().toLowerCase()) ?? null;
    const quote = String(c0.quote ?? '').trim();
    const c = { row: row?.name ?? bare(c0.row), change, ...(change === 'damage_type' ? { to: to ?? String(c0.to ?? '') } : {}), quote };
    // the whole quote must be a span of the GM's own words, by the engine's one definition of a quote
    const vetted = quote ? vetQuote(quote, typed) : '';
    const energies = (row?.types ?? []).filter((t) => !PHYSICAL.includes(t));
    const why = !row ? "the row is not one of print's"
      : !PRINT_CHANGE_KINDS.includes(change) ? `"${change}" is not a change this call answers`
      : !vetted || vetted !== norm(quote) ? "the quote is not the GM's own words"
      : change === 'remove' && !LACKS_RECEIPT.test(quote) ? 'the quote takes nothing away'
      // guard 1: a clause the absence answer already holds is the absence path's (the Hydra keeps Multiple Heads)
      : change === 'remove' && lacks.some((l) => l.includes(norm(quote)) || norm(quote).includes(l)) ? 'the absence answer already holds these words'
      // guard 2: the engine cannot take a rider off an attack, and a missing attack is worse than an unwanted one (the Ghoul's Claw)
      : change === 'remove' && row.kind === 'attack' ? 'a removal never takes an attack row'
      : change === 'damage_type' && !to ? `"${c0.to}" is not a damage type`
      : change === 'damage_type' && !new RegExp(`\\b${to}\\b`, 'i').test(quote) ? 'the quote does not name the damage type'
      : change === 'damage_type' && energies.length !== 1 ? `${row.name} does not deal exactly one energy type`
      : change === 'damage_type' && energies[0] === to ? `${row.name} already deals ${to}`
      : null;
    if (why) refused.push({ ...c, why });
    else kept.push({ ...c, section: row.section, ...(change === 'damage_type' ? { from: energies[0] } : {}) });
  }
  return { kept, refused };
}
