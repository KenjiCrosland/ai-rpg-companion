/**
 * A MULTIATTACK IS THE SUM OF ITS PARTS (plans/HANDOFF-multiattack-routine-read-order-2026-12-28.md; Kenji, 28 December).
 *
 * The page prices a Multiattack by its lines (`sustainedOf`). On a published or pasted sheet the lines come from the
 * form's reader (`readMultiattack`), which reads only the sentences the Multiattack form can write back whole. When it
 * cannot, the price fell to the first count after "makes" times the strongest attack named: the 2014 Tarrasque read 180
 * for 148, the Roper 88 for 22, the 2024 Tarrasque 36 for 120.
 *
 * This read is for PRICING ONLY. It runs on the page's copy (`readRowsView`) when the form's reader returned no lines,
 * and the lines it finds go on that copy, never on the saved sheet. The form and the generator's reads are not touched.
 *
 *   - The routine is the sentence with "makes"; sentences before and after it do not block the read.
 *   - It is split on the sentence's own joiners into parts. A part is a count and an attack on the sheet, or a count and
 *     a choice of attacks (priced at the best, as `linesOf` does). A part that uses a row that is not an attack ("uses
 *     Reel") adds nothing and does not block. An alternative ("or it makes …") is read the same way; the better counts.
 *   - An attack is found by the sheet's own row names: the name, singular or plural; else the one attack row whose name
 *     contains the word ("stinger" → "Tail Stinger").
 *   - An alternative in a later sentence ("Alternatively, it makes two bomb attacks.") and "makes two attacks, only one of
 *     which can be a bite" are read too (the gaps order, plans/HANDOFF-multiattack-gaps-order-2026-12-28.md).
 *   - ALL OR NOTHING: a part that cannot be placed, or a 2014 total ("makes five attacks: …") that its parts do not add
 *     up to, fails the read, and the price stays as it was. Half a sentence is never priced.
 *
 * No list of attack words: count words (the reader's own), the sheet's row names and the sentence's joiners only.
 */
import { WORD_NUMBER, bareName } from './row-fields.mjs';

const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const countOf = (w) => { const k = String(w ?? '').toLowerCase(); const n = WORD_NUMBER[k] ?? (/^\d+$/.test(k) ? Number(k) : null); return n > 0 ? n : null; };
const POSSESSIVE = /^(?:either )?(?:with|using) (?:its|his|her|their) /;
/** a row's name as a sentence says it: no "(…)" note */
const spokenName = (name) => bareName(name).toLowerCase();

/** an attack row of the sheet for a word of the sentence: by name, singular or plural, else the one name containing it */
function attackFor(word, attacks) {
  const w = String(word).toLowerCase().replace(POSSESSIVE, '').replace(/^(?:its|his|her|their) /, '').replace(/ attacks?$/, '').trim();
  if (!w) return null;
  const forms = [...new Set([w, w.replace(/es$/, ''), w.replace(/s$/, '')])].filter(Boolean);
  const exact = attacks.filter((a) => forms.includes(spokenName(a.e.name)));
  if (exact.length === 1) return exact[0];
  if (exact.length > 1) return null;
  // the same name with its spaces removed (Roll20's own Tarrasque writes "tai l"), when exactly one attack is: never a
  // spelling guess, only spaces (the legendary attacks and Roll20 order, part 3)
  const squash = (x) => x.replace(/\s+/g, '');
  const flat = attacks.filter((a) => forms.some((f) => squash(f) === squash(spokenName(a.e.name))));
  if (flat.length === 1) return flat[0];
  if (flat.length > 1) return null;
  const inside = attacks.filter((a) => forms.some((f) => f.length > 2 && new RegExp(`\\b${esc(f)}\\b`).test(spokenName(a.e.name))));
  return inside.length === 1 ? inside[0] : null;
}
const choiceOf = (names, attacks) => {
  const rows = names.split(/, or |, | or | and /).map((n) => attackFor(n, attacks));
  return rows.length && rows.every(Boolean) ? rows : null;
};

/**
 * One part: { count, rows } for an attack part, 'skip' for a part that uses a row that is not an attack, null when it
 * cannot be read. `choices` holds the "using … in any combination" lists taken out before splitting.
 */
function partOf(raw, attacks, choices) {
  const p = raw.trim().replace(/^(?:and |then |it then |it )?makes? /, '').trim();
  if (!p) return null;
  if (/^(?:it )?(?:can )?uses? |^(?:it )?can use /.test(p)) return 'skip';
  let m = /^(\w+) (?:other )?(?:melee |ranged |weapon )?attacks? using ⟦(\d+)⟧$/.exec(p);
  if (m) { const n = countOf(m[1]); const rows = choiceOf(choices[Number(m[2])], attacks); return n && rows ? { count: n, rows } : null; }
  m = /^(\w+) (?:other )?(?:melee |ranged |weapon )?attacks? (?:either )?(?:with|using) (?:its|his|her|their) (.+)$/.exec(p);
  if (m) { const n = countOf(m[1]); const rows = choiceOf(m[2].replace(/ or (?:its|his|her|their) /g, ' or '), attacks); return n && rows ? { count: n, rows } : null; }
  m = /^(\w+) (?:with|using) (?:its|his|her|their) (.+)$/.exec(p);
  if (m) { const n = countOf(m[1]); const rows = choiceOf(m[2].replace(/ or (?:its|his|her|their) /g, ' or '), attacks); return n && rows ? { count: n, rows } : null; }
  m = /^(\w+) to (\w[\w' -]*)$/.exec(p);
  if (m) { const n = countOf(m[1]); const r = attackFor(m[2], attacks); return n && r ? { count: n, rows: [r] } : null; }
  m = /^(\w+) (.+?) attacks?$/.exec(p);
  if (m) { const n = countOf(m[1]); const rows = choiceOf(m[2], attacks); return n && rows ? { count: n, rows } : null; }
  // a count and an attack's own name with no "attack" after it ("makes one unarmed strike")
  m = /^(\w+) (.+)$/.exec(p);
  if (m) { const n = countOf(m[1]); const r = n && attackFor(m[2], attacks); return n && r ? { count: n, rows: [r] } : null; }
  return null;
}

/**
 * "makes two attacks, only one of which can be a bite attack": one attack chosen from every attack on the sheet and the
 * other N − 1 from every attack but X (`linesOf` prices a choice at its best). Null when X is not an attack on the
 * sheet, or there is no other attack to make the rest with.
 */
function onlyOneOf(t, attacks) {
  const m = /^(\w+) (?:melee |ranged |weapon )?attacks?,? only one of which can be (?:a |an )?(.+?)(?: attacks?)?$/.exec(t);
  if (!m) return undefined; // not this form
  const n = countOf(m[1]); const x = attackFor(m[2], attacks); const rest = attacks.filter((a) => a !== x);
  if (!n || n < 2 || !x || !rest.length) return null;
  return [[{ count: 1, rows: attacks }, { count: n - 1, rows: rest }]];
}

/** one routine (no "or it makes"): its alternatives, each a list of lines, or null */
function linesOfRoutine(body, attacks) {
  const only = onlyOneOf(body.trim(), attacks);
  if (only !== undefined) return only;
  // "using A and B in any combination" holds joiners of its own: taken out before the split, read whole by its part
  const choices = [];
  let t = body.replace(/,? using (.+?)(?: in any combination|$)/g, (_, names) => { choices.push(names); return ` using ⟦${choices.length - 1}⟧`; });
  t = t.trim();
  // 2014's "makes N attacks: one with its A and two with its B": a stated total its parts must add up to
  const header = /^(\w+) (?:melee |ranged |weapon )?attacks?: (.+)$/.exec(t);
  const total = header ? countOf(header[1]) : null;
  if (header && !total) return null;
  const list = header ? header[2] : t;
  // a 2014 list may hold its own alternative: "… and one with its hooves or two with its longbow", where "or" is
  // followed by a count and "with its" (an "or" between two names, "its claws or spear", is a choice, read by its part)
  const alts = header ? list.split(/ or (?=\w+ (?:with|using) (?:its|his|her|their) )/).filter((x) => countOf(x.split(' ')[0])) : [list];
  if (header && alts.length !== list.split(/ or (?=\w+ (?:with|using) (?:its|his|her|their) )/).length) return null;
  const out = [];
  for (const alt of alts) {
    // a part that uses another row runs to the next "makes" ("uses Fling, Lightning Strike, or Swallow")
    const parts = []; let using = false;
    for (const r of alt.split(/, and |, | and /)) {
      const s = r.trim();
      if (using && !/^(?:and |then |it )?makes? /.test(s)) continue;
      using = false;
      const part = partOf(s, attacks, choices);
      if (part === 'skip') { using = true; continue; }
      if (!part) return null;
      parts.push(part);
    }
    if (!parts.length) return null;
    if (total != null && parts.reduce((a, x) => a + x.count, 0) !== total) return null;
    out.push(parts);
  }
  return out;
}

/**
 * THE ROUTINE'S LINES, read from a Multiattack's sentence for pricing: `[{ count, rows: [id] }]` for the routine (the
 * better of its alternatives, by the attacks' own averages), or null when any part cannot be read.
 * `attacks` are the sheet's attack rows as the damage read sees them (`attackRowsOf`): `{ e, avg }`, with row ids.
 */
/**
 * AN ALTERNATIVE IN A LATER SENTENCE (the gaps order, part 1): "Alternatively, it makes two bomb attacks.", "…it can use
 * Hurl Moonlight twice.", "…it can throw two magma balls." Its alternatives as lines when it names a count and attacks on
 * the sheet, else null. A row that is not an attack is never priced here (a save is the damage read's own business), and
 * an alternative that cannot be read never fails the routine before it.
 */
function laterAlternative(sentence, attacks) {
  let t = sentence.trim().replace(/\.\s*$/, '');
  const lead = /^(?:alternatively|or),? (.+)$/i.exec(t); if (!lead) return null;
  t = lead[1].replace(/^(?:(?:it|he|she|they|the \w+) )?(?:can )?/i, '').trim();
  let m = /^makes? (.+)$/i.exec(t);
  if (m) return linesOfRoutine(m[1], attacks);
  m = /^uses? (?:(?:its|his|her|their) )?(.+?) (twice|(\w+) times)$/i.exec(t);
  if (m) { const n = m[2] === 'twice' ? 2 : countOf(m[3]); const r = attackFor(m[1], attacks); return n && r ? [[{ count: n, rows: [r] }]] : null; }
  m = /^\w+ (\w+) (.+)$/.exec(t); // another verb, a count and an attack's name ("throw two magma balls")
  if (m) { const n = countOf(m[1]); const r = n && attackFor(m[2], attacks); return n && r ? [[{ count: n, rows: [r] }]] : null; }
  return null;
}

export function routineLinesForPricing(text, attacks) {
  const sentences = String(text ?? '').split(/(?<=\.)\s+/);
  const at = sentences.findIndex((s) => /\bmakes\b/.test(s));
  const sentence = sentences[at];
  if (!sentence) return null;
  // when the first "makes" is the alternative's ("One Bite and two Claws or it makes three Psychic Bolts"), the words before it
  // are the first routine, read too
  const first = sentence.search(/\bmakes\b/);
  const body = /\bor (?:it )?$/.test(sentence.slice(0, first))
    ? sentence.replace(/\.\s*$/, '')
    : sentence.slice(first + 'makes '.length).replace(/\.\s*$/, '');
  let best = null; let bestSum = -1;
  for (const alt of body.split(/,? or (?:it )?makes /)) {
    const read = linesOfRoutine(alt, attacks);
    if (!read) return null; // every alternative must read, or the sentence is not read
    for (const parts of read) {
      const sum = parts.reduce((a, x) => a + x.count * Math.max(...x.rows.map((r) => r.avg)), 0);
      if (sum > bestSum) { best = parts; bestSum = sum; }
    }
  }
  // a later "Alternatively, …" sentence: the better routine counts; one that cannot be read leaves the routine above
  for (const later of sentences.slice(at + 1)) {
    for (const parts of laterAlternative(later, attacks) ?? []) {
      const sum = parts.reduce((a, x) => a + x.count * Math.max(...x.rows.map((r) => r.avg)), 0);
      if (sum > bestSum) { best = parts; bestSum = sum; }
    }
  }
  return best?.map((x) => ({ count: x.count, rows: x.rows.map((r) => r.e.id) })) ?? null;
}

/**
 * A LEGENDARY ACTION THAT MAKES AN ATTACK (the legendary attacks and Roll20 order, part 1): "The tarrasque makes one claw
 * attack or tail attack.", "…and it makes one Claw or Tail attack.", "The vampire makes one unarmed strike." Read as ONE
 * part, a count and an attack or a choice of attacks; `{ count, row }` with the best of the choice, else null. "…or uses
 * its Swallow" offers a row that is not an attack and is not part of the choice. More than one part ("one bite and one
 * claw") fails the part's own all-or-nothing read, and is left as it is priced today.
 */
export function legendaryAttackForPricing(text, attacks) {
  const sentence = String(text ?? '').split(/(?<=\.)\s+/).find((s) => /\bmakes?\b/.test(s));
  if (!sentence) return null;
  const body = sentence.slice(sentence.search(/\bmakes?\b/)).replace(/^makes? /, '').replace(/\.\s*$/, '').replace(/,? or (?:it )?uses? .+$/, '').trim();
  const part = partOf(body, attacks, []);
  if (!part || part === 'skip') return null;
  const best = part.rows.slice().sort((a, b) => b.avg - a.avg)[0];
  return { count: part.count, row: best.e.id };
}

/**
 * THE ROWS A MULTIATTACK USES BESIDE ITS ATTACKS (the uses-a-row order, plans/HANDOFF-uses-a-row-order-2026-12-28.md):
 * "…and uses Fling, Lightning Strike, or Swallow.", "…and can use Entangling Rope.", "…, and it uses Dreadful Glare.",
 * "…and uses either Consume Memories or Dominate Mind if available." The rows of `rows` the routine sentence names after
 * "and", a choice of which the monster uses one; null when there is no such clause or any name is not a row's own name.
 * Only "and …": "or uses Holy Burst twice" is an alternative routine, and "uses Reel," between two attack parts is a step
 * of the routine. Which of the rows counts, and what it is worth, is the damage read's answer (`readRowsView`).
 */
export function usedRowsForPricing(text, rows) {
  const sentence = String(text ?? '').split(/(?<=\.)\s+/).find((s) => /\bmakes\b/.test(s));
  if (!sentence) return null;
  const after = sentence.slice(sentence.search(/\bmakes\b/));
  const m = /,? and (?:it )?(?:can )?uses? (.+?)(?:,? and (?:it )?(?:then )?makes\b.*)?\.?$/.exec(after);
  if (!m) return null;
  const list = m[1].replace(/^(?:either )?(?:(?:its|his|her|their) )?/, '').replace(/ if available$/, '').trim();
  const found = list.split(/,? or |, /).map((n) => {
    const name = n.trim().replace(/^(?:its|his|her|their) /, '').toLowerCase();
    const hits = rows.filter((r) => spokenName(r.name) === name);
    return hits.length === 1 ? hits[0] : null;
  });
  return found.length && found.every(Boolean) ? found : null;
}

/**
 * A LEGENDARY ACTION THAT USES A ROW IN ACTIONS (the uses-a-row order, part 2): "The kraken uses Lightning Strike.",
 * "The mummy uses Dreadful Glare. The mummy can't take this action again …", "If the aboleth has at least one creature
 * Charmed or Grappled, it uses Consume Memories and regains 5 (1d10) Hit Points." The one row of `rows` named after
 * "uses" (its own name, whole), else null. Whether that row is a save it can be priced as is `readRowsView`'s answer.
 */
export function legendaryUsedRowForPricing(text, rows) {
  const sentence = String(text ?? '').split(/(?<=\.)\s+/).find((s) => /\buses\b/.test(s));
  const m = sentence && /\buses (?:(?:its|his|her|their) )?(.+?)(?: and |,|\.|$)/.exec(sentence);
  if (!m) return null;
  const hits = rows.filter((r) => spokenName(r.name) === m[1].trim().toLowerCase());
  return hits.length === 1 ? hits[0] : null;
}
