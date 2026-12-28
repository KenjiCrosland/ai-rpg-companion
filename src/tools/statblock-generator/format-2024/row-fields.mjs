/**
 * ACTION ROWS AS FIELDS (action forms, stage 0: scripts/smoke-evidence/HANDOFF-action-forms-stage-0-report-2026-12-04.md; the proposal is
 * plans/PROPOSAL-action-forms-2026-12-03.md).
 *
 * The fields are the truth; the sentence is written from them. This module holds:
 *   - ids:     `ensureRowIds` gives every row a short id that never changes and is never reused on its sheet;
 *   - shapes:  attack, save, Multiattack, and the legendary "use an attack" (the closed lists below are the rules'
 *              and print's own: abilities, damage types, conditions, area shapes);
 *   - writer:  `writeRow` — fields + the sheet → the sentence, in print's wording for 2024 or 2014;
 *   - reader:  `readRow` — a sentence in one of print's own forms → fields, or nothing.
 *
 * THE READER NEVER GUESSES. It reads print's closed sentence forms. Words it cannot place go into the row's free text
 * (`also`), word for word, only where that keeps the printed order; otherwise the row is not read and stays a row
 * without fields, exactly as it is today. It reads no meaning from words: no word list decides what a GM meant.
 *
 * Numbers come from `row-numbers.mjs`, the one place both the writer and the balance check read them from.
 * Imports nothing from the page.
 */
import { inferAbilities } from './edit-help.mjs';
import { DAMAGE_TYPES, CONDITIONS } from '../reskin/facts.mjs';
import { ABILITY_KEYS, modOf, numbersContext, numbersOf } from './row-numbers.mjs';

// ---------------------------------------------------------------- the closed lists (the rules' and print's own)
export const ABILITY_NAMES = { STR: 'Strength', DEX: 'Dexterity', CON: 'Constitution', INT: 'Intelligence', WIS: 'Wisdom', CHA: 'Charisma' };
const ABILITY_BY_NAME = Object.fromEntries(Object.entries(ABILITY_NAMES).map(([k, v]) => [v.toLowerCase(), k]));
// the damage types and conditions are print's closed lists, held once in reskin/facts.mjs
export { DAMAGE_TYPES, CONDITIONS };
const TYPE_BY_LOWER = Object.fromEntries(DAMAGE_TYPES.map((t) => [t.toLowerCase(), t]));
export const AREA_SHAPES = ['Cone', 'Cube', 'Cylinder', 'Emanation', 'Line', 'Sphere'];
/**
 * HOW A CONDITION A SAVE IMPOSES ENDS, in print's own forms (the Save form, scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md,
 * section 4; counted on SRD 2024 by scripts/measure-save-rows.mjs):
 *   end-of-its-next-turn     "until the end of its next turn"
 *   start-of-its-next-turn   "until the start of its next turn"
 *   end-of-your-next-turn    "until the end of the cloaker's next turn"
 *   start-of-your-next-turn  "until the start of the dragon's next turn"
 *   save-ends                "and repeats the save at the end of each of its turns, ending the effect on itself on a success"
 *   none                     nothing written (print's Prone, which ends when the target stands)
 *   escape                   Grappled's "(escape DC 13)", the number in `condition.escape`
 */
export const CONDITION_ENDS = ['end-of-its-next-turn', 'start-of-its-next-turn', 'end-of-your-next-turn', 'start-of-your-next-turn', 'save-ends', 'none', 'escape'];
const TIMED_ENDS = ['end-of-its-next-turn', 'start-of-its-next-turn', 'end-of-your-next-turn', 'start-of-your-next-turn'];
/**
 * THE CONDITIONS THE SAVE FORM OFFERS, AND HOW EACH CAN END: rules facts, never read from the GM's words. Prone ends when
 * the target stands, so it is written with no end; Grappled ends by escaping, at its own DC. Exhaustion is left out:
 * print gives it in levels, never as "has the Exhaustion condition". 2014 print has no sentence for a save that grapples
 * (its grapples are attacks), and its "repeats the saving throw" rows always carry a duration the fields do not hold,
 * so the 2014 form offers neither (the order's section 8, in the Save form report).
 */
export const FORM_CONDITIONS = {
  '2024': CONDITIONS.filter((c) => c !== 'Exhaustion'),
  '2014': CONDITIONS.filter((c) => c !== 'Exhaustion' && c !== 'Grappled'),
};
export function endsFor(condition, edition = '2024') {
  if (!condition) return [];
  if (condition === 'Prone') return ['none'];
  if (condition === 'Grappled') return edition === '2014' ? [] : ['escape'];
  return edition === '2014' ? TIMED_ENDS : [...TIMED_ENDS, 'save-ends'];
}
export const ACTION_SECTIONS = ['Actions', 'Bonus Actions', 'Reactions', 'Legendary Actions'];
export const FIELD_KINDS = ['attack', 'save', 'multiattack', 'use-attack', 'spellcasting'];

const NUMBER_WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export const WORD_NUMBER = Object.fromEntries(NUMBER_WORDS.map((w, i) => [w, i]));
const word = (n) => NUMBER_WORDS[n] ?? String(n);
const esc = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/**
 * THE SHEET'S OWN NAME, MATCHED IN ANY LETTER CASE (the D&D Beyond homebrew order, part 3, 27 December): print writes "The
 * hydra makes…", and 14 of D&D Beyond's 40 top-rated homebrew monsters write "The Drachimera makes…". Each letter a
 * class of its two cases, so the rest of the pattern keeps its own case, without the `(?i:…)` syntax older browsers lack.
 */
const caseless = (s) => esc(s).replace(/[a-z]/gi, (c) => (c.toLowerCase() === c.toUpperCase() ? c : `[${c.toLowerCase()}${c.toUpperCase()}]`));
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
/** a row's name without its gate or cost: "Fire Breath (Recharge 5-6)" → "Fire Breath" */
export const bareName = (name) => String(name ?? '').replace(/\s*\([^)]*\)\s*$/, '').trim();
const article = (w) => (/^[aeiou]/i.test(w) ? 'an' : 'a');
const listAnd = (xs) => (xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')}, and ${xs[xs.length - 1]}`);
const listOr = (xs) => (xs.length < 3 ? xs.join(' or ') : `${xs.slice(0, -1).join(', ')}, or ${xs[xs.length - 1]}`);

// ---------------------------------------------------------------- ids
const LEGACY_LISTS = ['abilities', 'actions', 'bonus_actions', 'reactions', 'legendary_actions'];
/** every row of a sheet in either page shape */
export const rowsOfSheet = (sheet) => (sheet?.sections
  ? Object.values(sheet.sections).flat()
  : LEGACY_LISTS.flatMap((k) => sheet?.[k] ?? [])).filter(Boolean);
const LEGACY_LIST_OF = { Traits: 'abilities', Actions: 'actions', 'Bonus Actions': 'bonus_actions', Reactions: 'reactions', 'Legendary Actions': 'legendary_actions' };
/** the rows of one section, in either page shape */
export const rowsOfSection = (sheet, section) => ((sheet?.sections ? sheet.sections[section] : sheet?.[LEGACY_LIST_OF[section]]) ?? []).filter(Boolean);

/**
 * Gives every row without an id a short one ("r7"), unique on its sheet. An id never changes, and is never given
 * again on the same sheet: `row_seq` on the sheet keeps the next number, so a deleted row's id is not reused.
 * Calling it twice changes nothing. Mutates and returns the sheet.
 */
export function ensureRowIds(sheet) {
  if (!sheet) return sheet;
  const rows = rowsOfSheet(sheet);
  const numbers = rows.map((r) => /^r(\d+)$/.exec(String(r.id ?? ''))?.[1]).filter(Boolean).map(Number);
  let next = Math.max(Number(sheet.row_seq) || 1, numbers.length ? Math.max(...numbers) + 1 : 1);
  const seen = new Set();
  for (const r of rows) {
    if (!r.id || seen.has(r.id)) { r.id = `r${next}`; next += 1; }
    seen.add(r.id);
  }
  sheet.row_seq = next;
  return sheet;
}

// ---------------------------------------------------------------- the sheet a row is read and written against
/**
 * The phrase a sheet's rows use for the monster mid-sentence. The engine records it as `inline` ("Marta", "the
 * lady"); a sheet without one (a published monster) is read the way its own rows already say it: the subject its
 * rows open with ("The dragon makes…"). Else "the creature", the engine's own placeholder.
 */
export function inlineOf(sheet) {
  if (sheet?.inline) return String(sheet.inline);
  const counts = new Map();
  for (const r of rowsOfSheet(sheet)) {
    // the name in either case: "The Drachimera makes…" is the drachimera (the D&D Beyond homebrew order, part 3; print
    // writes it in lower case, 14 of D&D Beyond's 40 top-rated homebrew monsters capitalise it), kept in print's case
    for (const m of String(r.text ?? r.description ?? '').matchAll(/(?:^|[.:] )The ([A-Za-z][\w'-]*(?: [A-Za-z][\w'-]*)?) (?:makes|uses|can|moves|casts|exhales|targets|beats|emits|teleports)\b/g)) {
      const k = `the ${m[1].toLowerCase()}`; counts.set(k, (counts.get(k) ?? 0) + 1);
    }
  }
  const best = [...counts].sort((a, b) => b[1] - a[1])[0];
  return best ? best[0] : 'the creature';
}

/**
 * THE PAGE'S NAME FOR THE MONSTER IN A SENTENCE (stage 1, the owner's ruling of 4 December: a saved sheet is never named
 * by a word list). The sheet's own `inline`; else the subject of its Multiattack, read only from the Multiattack's own
 * fixed forms ("<subject> makes …", 2014's "<subject> can use its …"); else "the creature". The page asks the GM to
 * confirm it; `inlineOf` above is for the published-monster measurement and the page never reaches it.
 */
export function inlineForPage(sheet) {
  if (sheet?.inline) return String(sheet.inline);
  const multi = rowsOfSheet(sheet).find((r) => /^Multiattack$/i.test(bareName(r.name)));
  const m = /^(.+?) (?:makes|can use its) /.exec(String(multi?.text ?? multi?.description ?? '').trim());
  if (!m || m[1].split(' ').length > 5) return 'the creature';
  return /^The /.test(m[1]) ? `the${m[1].slice(3)}` : m[1];
}

/**
 * Everything a row is read and written against. `edition` is the sheet's: a sheet with `sections` that came from
 * `fromLegacyModel` passes '2014' explicitly. `inline`, when given, is the monster's name in a sentence and nothing
 * is inferred; the page always gives it (`inlineForPage`).
 */
export function rowContext(sheet, { edition = null, inline = null } = {}) {
  const ed = edition ?? (sheet?.format === '2014' ? '2014' : sheet?.sections ? '2024' : '2014');
  const rows = rowsOfSheet(sheet);
  const byName = new Map();
  for (const r of rows) { const k = bareName(r.name).toLowerCase(); if (k && !byName.has(k)) byName.set(k, r); }
  const byId = new Map(rows.filter((r) => r.id).map((r) => [r.id, r]));
  const num = numbersContext(sheet);
  // which ability each attack row is built on, by the page's own ladder (edit-help.mjs, Part E3)
  const textOf = (r) => String(r.text ?? r.description ?? '');
  const atkRows = rows.filter((r) => r.id && /Attack(?: Roll)?:/.test(textOf(r)));
  let abilities = new Map();
  try {
    abilities = inferAbilities({ rows: atkRows.map((r) => ({ id: r.id, text: textOf(r), recorded: r.ability ?? r.fields?.ability ?? null })), scores: num.stats ?? {}, pb: num.pb, hasSpellcasting: rows.some((r) => /^Spellcasting/i.test(r.name ?? '')) });
  } catch { abilities = new Map(); }
  return { ...num, edition: ed, inline: inline ?? inlineOf(sheet), byName, byId, abilityOf: (r) => abilities.get(r.id)?.ability ?? null };
}

// ---------------------------------------------------------------- damage, both ways
const SIGN = '[+\\-−–]';
const DMG_DICE = new RegExp(`^(\\d+) \\((\\d+)d(\\d+)(?: (${SIGN}) (\\d+))?\\) ([A-Za-z]+) damage`);
const DMG_FLAT = /^(\d+) ([A-Za-z]+) damage/;
const signOf = (s) => (s === '+' ? 1 : -1);

/**
 * A chain of damage at the start of `s`: "13 (1d10 + 8) Slashing damage plus 5 (2d4) Fire damage". A "plus …" that
 * is followed by "if"/"when"/"while" is conditional and is left in the rest, as the damage read leaves it out of the
 * round. A printed average that is not its dice's average is not read. Returns { lines, rest } or null.
 */
function parseChain(s) {
  const lines = []; let rest = s;
  for (;;) {
    const d = DMG_DICE.exec(rest); const f = d ? null : DMG_FLAT.exec(rest);
    const m = d ?? f; if (!m) break;
    const type = TYPE_BY_LOWER[(d ? d[6] : f[2]).toLowerCase()]; if (!type) return lines.length ? { lines, rest } : null;
    const line = d ? { n: Number(d[2]), die: Number(d[3]), flat: d[4] ? signOf(d[4]) * Number(d[5]) : 0, type } : { n: 0, die: 0, flat: Number(f[1]), type };
    const avg = line.n ? Math.floor((line.n * (line.die + 1)) / 2) + line.flat : line.flat;
    if (avg !== Number(m[1])) return { bad: 'average-not-the-dice' };
    const after = rest.slice(m[0].length);
    if (lines.length && /^ (?:if|when|while|on)\b/i.test(after)) break; // conditional rider: stays in the rest
    lines.push(line); rest = after;
    if (!/^ plus /.test(rest)) break;
    const next = rest.slice(6);
    if (!DMG_DICE.test(next) && !DMG_FLAT.test(next)) break;
    rest = next;
    // a "plus" whose line turns out conditional is put back
    const probe = DMG_DICE.exec(rest) ?? DMG_FLAT.exec(rest);
    if (probe && /^ (?:if|when|while|on)\b/i.test(rest.slice(probe[0].length))) { rest = ` plus ${rest}`; break; }
  }
  return lines.length ? { lines, rest } : null;
}

/**
 * DAMAGE THE FORM HAS NO FIELD FOR (4 December, found on the first measurement): dice left in the free text after the
 * damage the fields hold. A row with any is not read, so no damage is ever dropped from the check: "plus 7 (2d6)
 * damage of the type chosen for the Draconic Origin trait" (no type from the rules' list), the Stirge's drain "at the
 * start of each of the stirge's turns", a save rider's damage. The one exception is a conditional "plus N (dice) …
 * damage if/when …" rider, which the damage read leaves out of the round today as well.
 */
const CONDITIONAL_RIDER = new RegExp(`,? plus \\d+ \\(\\d+d\\d+(?: ${SIGN} \\d+)?\\) [A-Za-z]+ damage (?:if|when|while|on) [^.]*`, 'g');
const leftoverDamage = (text) => /\d+ \(\d+d\d+/.test(String(text ?? '').replace(CONDITIONAL_RIDER, ''));
const ALTERNATIVE = /^,? ?(?:or|[—–-]\s*or) \d+ \(/;

/** one damage line in print's form; `flat` is the resolved number */
function damageText(line, avg, flat, edition) {
  const type = edition === '2014' ? line.type.toLowerCase() : line.type;
  if (!line.n) return `${flat} ${type} damage`;
  const minus = edition === '2014' ? '−' : '-';
  const f = flat ? ` ${flat > 0 ? '+' : minus} ${Math.abs(flat)}` : '';
  return `${avg} (${line.n}d${line.die}${f}) ${type} damage`;
}
const chainText = (fields, numbers, edition) => numbers.damage.map((d, i) => damageText(fields.damage[i], d.avg, d.flat, edition)).join(' plus ');

// ---------------------------------------------------------------- reading each form
const MK = '\\*{0,2}';

/** the attack form, 2024: "*Melee Attack Roll:* +6, reach 5 ft. 10 (2d6 + 3) Slashing damage." */
const ATTACK_2024 = new RegExp(`^${MK}(Melee|Ranged|Melee or Ranged) Attack Roll:${MK} (${SIGN})(\\d+), (reach (\\d+) ft\\.)?(?: or )?(range (\\d+)(?:/(\\d+))? ft\\.)?([\\s\\S]*)$`);
/** the attack form, 2014: "*Melee Weapon Attack:* +6 to hit, reach 5 ft., one target. *Hit:* 10 (2d6 + 3) slashing damage." */
const ATTACK_2014 = new RegExp(`^${MK}(Melee|Ranged|Melee or ${MK}Ranged) (Weapon|Spell) Attack:${MK} (${SIGN})(\\d+) to hit, (reach (\\d+) ft\\.)?(?:,? or )?(range (\\d+)(?:/(\\d+))? ft\\.)?, ([^.]+)\\. ${MK}Hit:${MK} ([\\s\\S]*)$`);

function readAttack(text, row, ctx) {
  const is14 = ctx.edition === '2014';
  const m = (is14 ? ATTACK_2014 : ATTACK_2024).exec(text);
  if (!m) return null;
  const [formWord, signS, atkS, reachG, reachN, rangeG, r1, r2] = is14 ? [m[1], m[3], m[4], m[5], m[6], m[7], m[8], m[9]] : [m[1], m[2], m[3], m[4], m[5], m[6], m[7], m[8]];
  const form = /or/.test(formWord) ? 'either' : /Ranged/.test(formWord) ? 'ranged' : 'melee';
  if ((form === 'melee' && (!reachG || rangeG)) || (form === 'ranged' && (reachG || !rangeG)) || (form === 'either' && !(reachG && rangeG))) return { unread: 'attack: reach or range does not fit its form' };
  const atk = signOf(signS) * Number(atkS);
  let body = is14 ? m[11] : m[9];
  if (!is14) { if (!/^ /.test(body) && body !== '') return { unread: 'attack: text between the bonus and the damage' }; body = body.replace(/^ /, ''); }
  let damage = []; let tail = body;
  const chain = parseChain(body);
  if (chain?.bad) return { unread: `attack: ${chain.bad}` };
  if (chain) { damage = chain.lines; tail = chain.rest; }
  if (damage.length && ALTERNATIVE.test(tail)) return { unread: 'attack: an alternative damage ("or N if …")' };
  if (leftoverDamage(tail)) return { unread: 'attack: damage in the free text the form has no field for' };
  // the ability, by the page's ladder; never guessed: no fit leaves it empty and the bonus carries the number
  const ability = ctx.abilityOf(row);
  const mod = ability && ctx.stats?.[ability] != null ? modOf(ctx.stats[ability]) : 0;
  const bonus = atk - ctx.pb - mod;
  const dmgFields = damage.map((d, i) => (i === 0 && ability && d.n && d.flat === mod + bonus ? { ...d, flat: 'ability' } : d));
  const fields = { kind: 'attack', form, ability: ability ?? null, bonus, damage: dmgFields, also: damage.length ? (tail === '.' ? '' : tail) : tail };
  if (form !== 'ranged') fields.reach = Number(reachN);
  if (form !== 'melee') fields.range = r2 ? [Number(r1), Number(r2)] : [Number(r1)];
  if (is14) { fields.weapon = m[2].toLowerCase(); fields.target = m[10]; }
  return { fields };
}

function writeAttack(f, ctx) {
  const n = numbersOf(f, ctx); const is14 = ctx.edition === '2014';
  const sign = n.atk < 0 ? '-' : '+';
  const reach = `reach ${f.reach} ft.`; const range = `range ${(f.range ?? []).join('/')} ft.`;
  const where = f.form === 'melee' ? reach : f.form === 'ranged' ? range : `${reach} or ${range}`;
  const formWord = f.form === 'either' ? 'Melee or Ranged' : cap(f.form);
  const chain = chainText(f, n, ctx.edition);
  if (is14) {
    const head = `*${formWord} ${cap(f.weapon ?? 'weapon')} Attack:* ${sign}${Math.abs(n.atk)} to hit, ${where}, ${f.target ?? 'one target'}. *Hit:* `;
    return chain ? `${head}${chain}${f.also || '.'}` : `${head}${f.also ?? ''}`;
  }
  const head = `*${formWord} Attack Roll:* ${sign}${Math.abs(n.atk)}, ${where}`;
  return chain ? `${head} ${chain}${f.also || '.'}` : `${head}${f.also ? (/^[ .,]/.test(f.also) ? f.also : ` ${f.also}`) : ''}`;
}

// the area and target phrases print writes after a save's DC (2024)
const WHO_AREA = /^each creature in an? (\d+)-foot(?:(-radius)|-long, (\d+)-foot-wide|-radius, (\d+)-foot-high)? (Cone|Cube|Cylinder|Emanation|Line|Sphere)([\s\S]*)$/;
const WHO_WITHIN = /^each creature within (\d+) feet([\s\S]*)$/;
const WHO_ONE = /^one creature (?:(.+?) can see )?within (\d+) feet([\s\S]*)$/;

/**
 * THE WORDS A FORM WRITES AFTER AN AREA, and whether a target clause holds only those (the Save form; the unlimited-saves
 * order, scripts/smoke-evidence/HANDOFF-unlimited-saves-report-2026-12-07.md). A clause with any other words after the
 * area or range ("that has the Prone condition", "one Large or smaller creature") carries a limit the fields do not
 * hold. A check on the fields' shape against the form's own words; it reads no meaning.
 */
export const sphereTail = (inline, range) => ` centered on a point ${inline} can see within ${range} feet`;
export const emanationTail = (inline) => ` originating from ${inline}`;
export function isPlainWho(who, inlines) {
  const t = who?.tail ?? '';
  if (!t) return true;
  const at = / within (\d+) feet$/.exec(t);
  return inlines.some((n) => (who.shape === 'Emanation' && t === emanationTail(n)) || ((who.shape === 'Sphere' || who.shape === 'Cylinder') && !!at && t === sphereTail(n, at[1])));
}

function readWho(s, ctx) {
  let m = WHO_AREA.exec(s);
  if (m) {
    const who = { type: 'area', shape: m[5], size: Number(m[1]), tail: m[6] };
    if (m[2]) who.radius = true;
    if (m[3]) who.width = Number(m[3]);
    if (m[4]) { who.radius = true; who.height = Number(m[4]); }
    return who;
  }
  m = WHO_WITHIN.exec(s); if (m) return { type: 'within', range: Number(m[1]), tail: m[2] };
  m = WHO_ONE.exec(s);
  if (m) {
    if (m[1] && m[1].toLowerCase() !== ctx.inline.toLowerCase()) return null;
    return { type: 'one', range: Number(m[2]), sees: !!m[1], tail: m[3] };
  }
  return null;
}
function writeWho(w, ctx) {
  if (w.type === 'area') {
    const a = (n) => (/^(8|11|18)/.test(String(n)) ? 'an' : 'a');
    const size = w.width ? `${w.size}-foot-long, ${w.width}-foot-wide` : w.height ? `${w.size}-foot-radius, ${w.height}-foot-high` : w.radius ? `${w.size}-foot-radius` : `${w.size}-foot`;
    return `each creature in ${a(w.size)} ${size} ${w.shape}${w.tail ?? ''}`;
  }
  if (w.type === 'within') return `each creature within ${w.range} feet${w.tail ?? ''}`;
  return `one creature ${w.sees ? `${ctx.inline} can see ` : ''}within ${w.range} feet${w.tail ?? ''}`;
}

/** "the end of its next turn" and the rest, as both editions write them after "until" */
const untilOf = (ends, ctx) => ({
  'end-of-its-next-turn': 'the end of its next turn',
  'start-of-its-next-turn': 'the start of its next turn',
  'end-of-your-next-turn': `the end of ${ctx.inline}'s next turn`,
  'start-of-your-next-turn': `the start of ${ctx.inline}'s next turn`,
})[ends] ?? null;
const UNTIL = (ctx) => `the end of its next turn|the start of its next turn|the end of ${esc(ctx.inline)}'s next turn|the start of ${esc(ctx.inline)}'s next turn`;
const endsOfUntil = (phrase) => (phrase === 'the end of its next turn' ? 'end-of-its-next-turn' : phrase === 'the start of its next turn' ? 'start-of-its-next-turn'
  : /^the end/.test(phrase) ? 'end-of-your-next-turn' : 'start-of-your-next-turn');
const REPEATS_2024 = 'repeats the save at the end of each of its turns, ending the effect on itself on a success';
/** the words after "has the X condition" in 2024 */
function ending2024(c, ctx) {
  if (c.ends === 'escape') return ` (escape DC ${c.escape})`;
  if (c.ends === 'save-ends') return ` and ${REPEATS_2024}`;
  const until = untilOf(c.ends, ctx);
  return until ? ` until ${until}` : '';
}
/**
 * The condition sentence at the start of what follows a save's damage (`chained`: ", and the target has the …") or of
 * the whole failure ("The target has the …"), in the forms `ending2024` writes; words after it, from a new sentence,
 * are the failure's free text. Null when the text is not one of those forms (it then stays free text, as before).
 */
function readCondition(s, ctx, chained) {
  const lead = chained ? ', and the target has the ' : 'The target has the ';
  if (!s.startsWith(lead)) return null;
  const m = new RegExp(`^(\\w+) condition(?: \\(escape DC (\\d+)\\)| until (${UNTIL(ctx)})|( and ${REPEATS_2024}))?\\.(?: ([^]+))?$`).exec(s.slice(lead.length));
  if (!m || !CONDITIONS.includes(m[1])) return null;
  if (m[2] && m[1] !== 'Grappled') return null;
  const ends = m[2] ? 'escape' : m[3] ? endsOfUntil(m[3]) : m[4] ? 'save-ends' : 'none';
  return { condition: { name: m[1], ends, ...(m[2] ? { escape: Number(m[2]) } : {}) }, after: m[5] ? ` ${m[5]}` : '' };
}

/** the save form, 2024: "*Dexterity Saving Throw*: DC 14, each creature in a 30-foot Cone. *Failure:* … *Success:* Half damage." */
const SAVE_2024 = new RegExp(`^${MK}(Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma) Saving Throw${MK}:?${MK} DC (\\d+), ([^]*?)\\. ${MK}Failure:${MK}\\s+([^]*?)(?:\\s+${MK}Success:${MK}\\s+([^]*))?$`);

function readSave2024(text, row, ctx) {
  const m = SAVE_2024.exec(text);
  if (!m) return null;
  const who = readWho(m[3], ctx);
  if (!who) return { unread: 'save: who it targets is not one of the forms (an area, within N feet, one creature)' };
  const fields = { kind: 'save', save: ABILITY_BY_NAME[m[1].toLowerCase()], dc: dcFields(Number(m[2]), ctx), who, damage: [], half: false, condition: null, failureAlso: '', success: '' };
  const fail = m[4].replace(/\s+$/, '');
  const chain = parseChain(fail);
  if (chain?.bad) return { unread: `save: ${chain.bad}` };
  let rest = fail;
  if (chain) { fields.damage = chain.lines; rest = chain.rest; }
  if (chain && rest === '.') rest = '';
  if (leftoverDamage(rest)) return { unread: 'save: damage on a failure the form has no field for' };
  const cond = rest && readCondition(rest, ctx, !!chain);
  if (cond) { fields.condition = cond.condition; fields.failureAlso = cond.after; } else fields.failureAlso = rest;
  if (m[5] != null) {
    const succ = m[5].replace(/\s+$/, '');
    if (/^Half damage(?: only)?\.$/.test(succ) && fields.damage.length) fields.half = true;
    else if (leftoverDamage(succ)) return { unread: 'save: damage on a success the form has no field for' };
    else fields.success = succ;
  }
  return { fields };
}
function dcFields(dc, ctx) {
  const fits = ABILITY_KEYS.filter((k) => ctx.stats?.[k] != null && 8 + ctx.pb + modOf(ctx.stats[k]) === dc);
  return fits.length === 1 ? { ability: fits[0] } : { value: dc };
}

function writeSave2024(f, ctx) {
  const n = numbersOf(f, ctx);
  const chain = chainText(f, n, '2024');
  let fail = '';
  // the failure's free text follows the condition's sentence (it used to be dropped when a condition was set)
  if (f.condition) fail = `${chain ? `${chain}, and the target` : 'The target'} has the ${f.condition.name} condition${ending2024(f.condition, ctx)}.${f.failureAlso ?? ''}`;
  else fail = chain ? `${chain}${f.failureAlso || '.'}` : f.failureAlso;
  const more = !!(f.condition || f.failureAlso);
  const succ = f.half ? (more ? 'Half damage only.' : 'Half damage.') : f.success;
  return `*${ABILITY_NAMES[f.save]} Saving Throw*: DC ${n.dc}, ${writeWho(f.who, ctx)}. *Failure:* ${fail}${succ ? ` *Success:* ${succ}` : ''}${f.also ?? ''}`;
}

/**
 * THE SAVE IN 2014'S WORDING, from the same fields (stage 0, 4 December). 2014 print is not read: every one of its
 * 168 save rows puts the area in a free-written lead ("The dragon exhales fire in a 60-foot cone. Each creature in
 * that area…"), which no field holds. But every save the fields hold can be written in 2014's own idiom:
 *   damage, half on a success  → "…must make a DC 21 Dexterity saving throw, taking 59 (17d6) fire damage on a failed
 *                                 save, or half as much damage on a successful one."
 *   damage, nothing on success → "…must succeed on a DC 21 Dexterity saving throw or take 59 (17d6) fire damage."
 *   a condition only           → "…must succeed on a DC 13 Wisdom saving throw or be frightened until the end of its
 *                                 next turn."
 *   damage and a condition     → "…must make a DC 14 Dexterity saving throw. On a failed save, the target takes 21
 *                                 (6d6) poison damage and is restrained until the end of its next turn. On a
 *                                 successful save, the target takes half as much damage and isn't restrained."
 * Free text (`failureAlso`, `success`, `also`) is the GM's own words and is carried as written.
 */
const COND_2014 = { Prone: 'knocked prone', Exhaustion: 'exhausted' };
const condWord = (c) => COND_2014[c] ?? c.toLowerCase();
const lowerFirst = (t) => String(t ?? '').replace(/^\s*([A-Z])/, (m, c) => c.toLowerCase());
function who2014(w, ctx) {
  if (w.type === 'area') {
    if (w.shape === 'Emanation') return `Each creature within ${w.size} feet of ${ctx.inline}${/^ originating from /i.test(w.tail ?? '') ? '' : (w.tail ?? '')}`;
    const shape = w.width ? `${w.size}-foot line that is ${w.width} feet wide` : w.height ? `${w.size}-foot-radius, ${w.height}-foot-high cylinder` : w.radius ? `${w.size}-foot-radius ${w.shape.toLowerCase()}` : `${w.size}-foot ${w.shape.toLowerCase()}`;
    return `Each creature in ${/^(8|11|18)/.test(String(w.size)) ? 'an' : 'a'} ${shape}${w.tail ?? ''}`;
  }
  if (w.type === 'within') return `Each creature within ${w.range} feet of ${ctx.inline}${w.tail ?? ''}`;
  return w.sees ? `One creature ${ctx.inline} can see within ${w.range} feet of it${w.tail ?? ''}` : `One creature within ${w.range} feet of ${ctx.inline}${w.tail ?? ''}`;
}
/**
 * A CONDITION IN 2014'S WORDS: "restrained until the end of its next turn", "knocked prone", "grappled (escape DC 13)";
 * a save that ends the condition adds print's own sentence after it ("The target can repeat the saving throw…").
 */
const REPEATS_2014 = 'The target can repeat the saving throw at the end of each of its turns, ending the effect on itself on a success.';
function cond2014(c, ctx) {
  if (c.ends === 'escape') return { phrase: `${condWord(c.name)} (escape DC ${c.escape})`, after: '' };
  const until = untilOf(c.ends, ctx);
  return { phrase: `${condWord(c.name)}${until ? ` until ${until}` : ''}`, after: c.ends === 'save-ends' ? ` ${REPEATS_2014}` : '' };
}
function writeSave2014(f, ctx) {
  const n = numbersOf(f, ctx);
  const chain = n.damage.length ? chainText(f, n, '2014') : '';
  const save = `a DC ${n.dc} ${ABILITY_NAMES[f.save]} saving throw`;
  const cd = f.condition ? cond2014(f.condition, ctx) : null;
  const who = who2014(f.who, ctx);
  let s;
  if (chain && !cd && !f.failureAlso && f.half && !f.success) s = `${who} must make ${save}, taking ${chain} on a failed save, or half as much damage on a successful one.`;
  else if (chain && !cd && !f.failureAlso && !f.half && !f.success) s = `${who} must succeed on ${save} or take ${chain}.`;
  else if (!chain && cd && !f.failureAlso && !f.success) s = `${who} must succeed on ${save} or be ${cd.phrase}.${cd.after}`;
  else {
    // the failure's free text follows the condition's sentence (it used to be dropped when a condition was set)
    const fail = chain
      ? (cd ? `the target takes ${chain} and is ${cd.phrase}.${cd.after}${f.failureAlso ?? ''}` : `the target takes ${chain}${f.failureAlso || '.'}`)
      : cd ? `the target is ${cd.phrase}.${cd.after}${f.failureAlso ?? ''}` : lowerFirst(f.failureAlso);
    const succ = f.half ? ` On a successful save, the target takes half as much damage${f.condition ? ` and isn't ${condWord(f.condition.name)}` : ''}.` : f.success ? ` On a successful save, ${lowerFirst(f.success)}` : '';
    s = `${who} must make ${save}. On a failed save, ${fail}${succ}`;
  }
  return `${s}${f.also ?? ''}`;
}

/**
 * THE 2014 SAVE READER reads exactly the forms the 2014 writer writes, with the area in the same sentence. Print's own
 * 2014 saves never take them (their area is in a free-written lead); our 2014 sheets sometimes do. Words after the
 * sentence are the row's free text (`also`); in the longer form ("…must make a DC 14 Dexterity saving throw. On a
 * failed save, …") the words after the failure and its success are `also` as well.
 */
const COND_FROM_2014 = { 'knocked prone': 'Prone', exhausted: 'Exhaustion' };
/** a condition at the start of `s` as `cond2014` writes it, up to its full stop and any sentence `cond2014` adds */
function readCond2014(s, ctx) {
  const m = new RegExp(`^(knocked prone|[a-z]+)(?: \\(escape DC (\\d+)\\)| until (${UNTIL(ctx)}))?\\.`).exec(s);
  if (!m) return null;
  const name = COND_FROM_2014[m[1]] ?? cap(m[1]);
  if (!CONDITIONS.includes(name)) return { bad: true };
  if (m[2] && name !== 'Grappled') return null;
  let rest = s.slice(m[0].length);
  let ends = m[2] ? 'escape' : m[3] ? endsOfUntil(m[3]) : 'none';
  if (ends === 'none' && rest.startsWith(` ${REPEATS_2014}`)) { ends = 'save-ends'; rest = rest.slice(REPEATS_2014.length + 1); }
  return { condition: { name, ends, ...(m[2] ? { escape: Number(m[2]) } : {}) }, rest };
}
const SUCCESS_2014 = ' On a successful save, ';
function readSave2014(text, row, ctx) {
  const inl = esc(ctx.inline);
  // a sphere or a cylinder may say where it is centered, as \`who2014\` writes a 2024 Sphere's words after the shape
  const WHO = `Each creature in an? (?<size>\\d+)-foot(?<radius>-radius)?(?:, (?<height>\\d+)-foot-high)? (?<shape>cone|cube|sphere|cylinder)(?<tail> centered on a point ${inl} can see within \\d+ feet)?|Each creature in an? (?<line>\\d+)-foot line that is (?<width>\\d+) feet wide|Each creature within (?<within>\\d+) feet of ${inl}|One creature ${inl} can see within (?<sees>\\d+) feet of it|One creature within (?<one>\\d+) feet of ${inl}`;
  const m = new RegExp(`^(?:${WHO}) must (?<verb>make|succeed on) a DC (?<dc>\\d+) (?<save>Strength|Dexterity|Constitution|Intelligence|Wisdom|Charisma) saving throw(?<body>[^]*)$`).exec(text);
  if (!m) return { unread: 'save (2014): print writes the area in a free-written lead, which no field holds' };
  const g = m.groups;
  const who = g.size ? { type: 'area', shape: cap(g.shape), size: Number(g.size), tail: g.tail ?? '', ...(g.radius ? { radius: true } : {}), ...(g.height ? { height: Number(g.height) } : {}) }
    : g.line ? { type: 'area', shape: 'Line', size: Number(g.line), width: Number(g.width), tail: '' }
      : g.within ? { type: 'within', range: Number(g.within), tail: '' }
        : g.sees ? { type: 'one', range: Number(g.sees), sees: true, tail: '' } : { type: 'one', range: Number(g.one), sees: false, tail: '' };
  const fields = { kind: 'save', save: ABILITY_BY_NAME[g.save.toLowerCase()], dc: dcFields(Number(g.dc), ctx), who, damage: [], half: false, condition: null, failureAlso: '', success: '', also: '' };
  const verb = g.verb; const body = g.body;
  const plainChain = (t) => { const c = parseChain(t); return c && !c.bad && c.rest === '' ? c.lines : null; };
  let x;
  if (verb === 'make' && (x = /^, taking (.+?) on a failed save, or half as much damage on a successful one\.([^]*)$/.exec(body))) {
    const lines = plainChain(x[1]); if (!lines) return { unread: 'save (2014): the damage is not a plain chain' };
    Object.assign(fields, { damage: lines, half: true, also: x[2] });
  } else if (verb === 'succeed on' && (x = /^ or take (.+?)\.([^]*)$/.exec(body))) {
    const lines = plainChain(x[1]); if (!lines) return { unread: 'save (2014): the damage is not a plain chain' };
    Object.assign(fields, { damage: lines, also: x[2] });
  } else if (verb === 'succeed on' && body.startsWith(' or be ')) {
    const c = readCond2014(body.slice(' or be '.length), ctx);
    if (!c) return { unread: 'save (2014): not one of the forms the page writes' };
    if (c.bad) return { unread: 'save (2014): a condition outside the rules\' list' };
    Object.assign(fields, { condition: c.condition, also: c.rest });
  } else if (verb === 'make' && body.startsWith('. On a failed save, ')) {
    // the longer form: the failure, then its success, then the row's free text
    let r = body.slice('. On a failed save, '.length);
    const toSuccess = () => { const i = r.indexOf(SUCCESS_2014); const before = i < 0 ? r : r.slice(0, i); r = i < 0 ? '' : r.slice(i); return before; };
    if (r.startsWith('the target takes ')) {
      const c = parseChain(r.slice('the target takes '.length));
      if (!c || c.bad) return { unread: 'save (2014): the damage is not a plain chain' };
      fields.damage = c.lines; r = c.rest;
      if (r.startsWith(' and is ')) {
        const cd = readCond2014(r.slice(' and is '.length), ctx);
        if (!cd || cd.bad) return { unread: 'save (2014): a condition the form does not hold' };
        fields.condition = cd.condition; r = cd.rest;
      } else if (r.startsWith('.')) r = r.slice(1);
      else fields.failureAlso = toSuccess();
    } else if (r.startsWith('the target is ')) {
      const cd = readCond2014(r.slice('the target is '.length), ctx);
      if (!cd || cd.bad) return { unread: 'save (2014): a condition the form does not hold' };
      fields.condition = cd.condition; r = cd.rest;
    } else fields.failureAlso = cap(toSuccess());
    if (r.startsWith(SUCCESS_2014)) {
      const half = `the target takes half as much damage${fields.condition ? ` and isn't ${condWord(fields.condition.name)}` : ''}.`;
      const t = r.slice(SUCCESS_2014.length);
      if (fields.damage.length && t.startsWith(half)) { fields.half = true; fields.also = t.slice(half.length); } else fields.success = cap(t);
    } else fields.also = r;
  } else return { unread: 'save (2014): not one of the forms the page writes' };
  if (leftoverDamage(`${fields.also} ${fields.failureAlso} ${fields.success}`)) return { unread: 'save (2014): damage in the free text the form has no field for' };
  return { fields };
}

// ---------------------------------------------------------------- the Multiattack
/** a row on the sheet by the name a sentence uses; 2014 writes it lower case, and plural for more than one */
function rowByWord(w, ctx) {
  const k = String(w).toLowerCase().trim();
  return ctx.byName.get(k) ?? ctx.byName.get(k.replace(/es$/, '')) ?? ctx.byName.get(k.replace(/s$/, '')) ?? null;
}
const nameOfId = (id, ctx) => bareName(ctx.byId.get(id)?.name ?? '');
const isAttackRow = (r) => r?.fields?.kind === 'attack' || /Attack(?: Roll)?:/.test(String(r?.text ?? r?.description ?? ''));
const plural2014 = (w) => (/(s|sh|ch|x)$/.test(w) ? `${w}es` : `${w}s`);
/**
 * A MULTIATTACK THAT USES SPELLCASTING NAMES THE SPELL (Kenji, 15 December: "usually the multiattack replacement is
 * limited to a specific spell"). Print: 19 of 20 SRD 2024 swaps write "a use of Spellcasting to cast *Acid Arrow* (level
 * 3 version)"; the Oni writes none. The spell is kept as written, note and all; a name typed without italics gets them on
 * the spell's name, the note after it left as typed.
 */
const isSpellcastingRow = (r) => /^Spellcasting$/i.test(bareName(r?.name));
const castText = (t) => { const v = String(t ?? '').trim(); if (!v || v.includes('*')) return v; const m = /^(.+?)(\s*\(.*)?$/.exec(v); return `*${m[1].trim()}*${m[2] ?? ''}`; };
/** "Spellcasting to cast *Acid Arrow* (level 3 version)" → the row named and the spell, when the row is Spellcasting */
const splitCast = (words, ctx) => {
  const m = /^(.+?) to cast (.+)$/.exec(words);
  if (!m) return { row: rowByWord(words, ctx), cast: null };
  const row = rowByWord(m[1], ctx);
  return isSpellcastingRow(row) ? { row, cast: m[2].trim() } : { row: null, cast: null };
};

function readMultiattack(text, row, ctx) {
  const subj = caseless(cap(ctx.inline)); // the sheet's own name in any case (part 3)
  let t = text.trim(); const fields = { kind: 'multiattack', lines: [], replace: null, also: null };
  if (ctx.edition === '2014') {
    // the tail the 2014 writer writes after the routine (the same sentence 2024 uses)
    let rm = /\s+It can replace one attack with (?:a use of ([^.]+)|an? ([^.]+?) attack)\.$/.exec(t);
    if (rm) { const { row: r, cast } = rm[1] ? splitCast(rm[1], ctx) : { row: rowByWord(rm[2], ctx), cast: null }; if (!r) return { unread: 'multiattack (2014): "replace one attack with" a row not on the sheet' }; fields.replace = r.id; if (cast) fields.replaceCast = cast; t = t.slice(0, rm.index); }
    let m = new RegExp(`^${subj} can use its ([^.]+)\\. It then makes `).exec(t);
    if (m) { const { row: r, cast } = splitCast(m[1], ctx); if (!r) return { unread: 'multiattack (2014): the row it uses is not on the sheet' }; fields.also = r.id; if (cast) fields.alsoCast = cast; t = `${cap(ctx.inline)} makes ${t.slice(m[0].length)}`; }
    // A CHOICE OF ATTACKS (the owner, 6 December: "a distinct form: a choice of any attack in any combination"). Our 2014
    // sheets write it "makes three attacks, using Rapier, Kick, or Pistol." — the 2024 sentence with "in any combination"
    // taken out by the 2014 shaping — and stage 1's writer wrote "…with its a or b in any combination". All read as one
    // choice line, with or without the last three words, when every name is an attack on the sheet.
    m = new RegExp(`^${subj} makes (\\w+) attacks(?:, using| with its) (.+?)(?: in any combination)?\\.$`).exec(t);
    if (m) {
      const rows = m[2].split(/, or |, | or /).map((n) => rowByWord(n, ctx));
      if (WORD_NUMBER[m[1]] == null || rows.some((r) => !r || !isAttackRow(r))) return { unread: 'multiattack (2014): a choice names a row that is not an attack on the sheet' };
      fields.lines.push({ count: WORD_NUMBER[m[1]], rows: rows.map((r) => r.id) });
      return { fields };
    }
    m = new RegExp(`^${subj} makes (\\w+) attacks: (.+)\\.$`).exec(t);
    if (m) {
      const parts = m[2].split(/, and |, | and /);
      for (const p of parts) {
        const pm = /^(\w+) with its ([\w' -]+)$/.exec(p);
        const r = pm && rowByWord(pm[2], ctx);
        if (!pm || !r || WORD_NUMBER[pm[1]] == null) return { unread: 'multiattack (2014): a part is not "N with its X" for a row on the sheet' };
        fields.lines.push({ count: WORD_NUMBER[pm[1]], rows: [r.id] });
      }
      if (fields.lines.reduce((a, l) => a + l.count, 0) !== WORD_NUMBER[m[1]]) return { unread: 'multiattack (2014): the parts do not add up to the count' };
      return { fields };
    }
    m = new RegExp(`^${subj} makes (\\w+) ([\\w' -]+?) attacks?\\.$`).exec(t);
    const r = m && rowByWord(m[2], ctx);
    if (m && r && WORD_NUMBER[m[1]] != null) { fields.lines.push({ count: WORD_NUMBER[m[1]], rows: [r.id] }); return { fields }; }
    return { unread: 'multiattack (2014): not one of the forms ("makes N X attacks", "makes N attacks: N with its X and …")' };
  }
  // 2024: the tail sentences first
  let m = /\s+It can replace one attack with a use of ([^.]+)\.$/.exec(t);
  if (m) { const { row: r, cast } = splitCast(m[1], ctx); if (!r) return { unread: 'multiattack: "replace one attack with" a row not on the sheet' }; fields.replace = r.id; if (cast) fields.replaceCast = cast; t = t.slice(0, m.index); }
  m = !fields.replace && /\s+It can replace one attack with an? ([^.]+?) attack\.$/.exec(t);
  if (m) { const r = rowByWord(m[1], ctx); if (!r) return { unread: 'multiattack: "replace one attack with" a row not on the sheet' }; fields.replace = r.id; t = t.slice(0, m.index); }
  m = new RegExp(`^${subj} makes (.+?)(?:, and it can use ([^.]+? to cast .+?)| and uses ([^.]+?))?\\.$`).exec(t);
  if (!m) return { unread: 'multiattack: not "<the monster> makes …"' };
  if (m[2] || m[3]) { const { row: r, cast } = splitCast(m[2] ?? m[3], ctx); if (!r) return { unread: 'multiattack: "and uses" a row not on the sheet' }; fields.also = r.id; if (cast) fields.alsoCast = cast; }
  const body = m[1];
  const choice = /^(\w+) attacks, using (.+) in any combination$/.exec(body);
  if (choice) {
    const names = choice[2].split(/, or |, | or /);
    const rows = names.map((n) => rowByWord(n, ctx));
    if (WORD_NUMBER[choice[1]] == null || rows.some((r) => !r)) return { unread: 'multiattack: a choice names a row not on the sheet' };
    fields.lines.push({ count: WORD_NUMBER[choice[1]], rows: rows.map((r) => r.id) });
    return { fields };
  }
  for (const p of body.split(/, and |, | and /)) {
    const pm = /^(\w+) ([\w' -]+?) attacks?$/.exec(p);
    const r = pm && rowByWord(pm[2], ctx);
    if (!pm || !r || WORD_NUMBER[pm[1]] == null) return { unread: 'multiattack: a part is not "N X attacks" for a row on the sheet' };
    fields.lines.push({ count: WORD_NUMBER[pm[1]], rows: [r.id] });
  }
  return { fields };
}

/** "It can replace one attack with …": an attack row by its name ("a Bite attack"), anything else as a use of it */
function replaceText(id, ctx, lower = false, cast = null) {
  const r = ctx.byId.get(id); const n = bareName(r?.name); const w = lower ? n.toLowerCase() : n;
  if (cast && isSpellcastingRow(r)) return ` It can replace one attack with a use of ${n} to cast ${castText(cast)}.`;
  return isAttackRow(r) ? ` It can replace one attack with ${article(w)} ${w} attack.` : ` It can replace one attack with a use of ${n}.`;
}
const castOf = (id, cast, ctx) => (cast && isSpellcastingRow(ctx.byId.get(id)) ? castText(cast) : null);
function writeMultiattack(f, ctx) {
  const subj = cap(ctx.inline);
  const names = (l) => l.rows.map((id) => nameOfId(id, ctx));
  if (ctx.edition === '2014') {
    const alsoCast = f.also ? castOf(f.also, f.alsoCast, ctx) : null;
    const lead = f.also ? `${subj} can use its ${nameOfId(f.also, ctx)}${alsoCast ? ` to cast ${alsoCast}` : ''}. It then makes` : `${subj} makes`;
    if (f.lines.length === 1 && f.lines[0].rows.length === 1) return `${lead} ${word(f.lines[0].count)} ${names(f.lines[0])[0].toLowerCase()} attacks.${f.replace ? replaceText(f.replace, ctx, true, f.replaceCast) : ''}`;
    // a choice: 2014 print has no sentence for it, so it is written the way our 2014 sheets say it (6 December), names in
    // lower case as 2014 print writes them
    if (f.lines.length === 1) return `${lead} ${word(f.lines[0].count)} attacks, using ${listOr(names(f.lines[0]).map((w) => w.toLowerCase()))}.${f.replace ? replaceText(f.replace, ctx, true, f.replaceCast) : ''}`;
    const total = f.lines.reduce((a, l) => a + l.count, 0);
    const parts2 = f.lines.map((l) => { const w = listOr(names(l).map((x) => x.toLowerCase())); return `${word(l.count)} with its ${l.count > 1 && l.rows.length === 1 ? plural2014(w) : w}`; });
    return `${lead} ${word(total)} attacks: ${listAnd(parts2)}.${f.replace ? replaceText(f.replace, ctx, true, f.replaceCast) : ''}`;
  }
  let body;
  if (f.lines.length === 1 && f.lines[0].rows.length > 1) body = `${word(f.lines[0].count)} attacks, using ${listOr(names(f.lines[0]))} in any combination`;
  else body = listAnd(f.lines.map((l) => `${word(l.count)} ${names(l)[0]} attack${l.count > 1 ? 's' : ''}`));
  const alsoCast = f.also ? castOf(f.also, f.alsoCast, ctx) : null;
  let s = `${subj} makes ${body}${f.also ? (alsoCast ? `, and it can use ${nameOfId(f.also, ctx)} to cast ${alsoCast}` : ` and uses ${nameOfId(f.also, ctx)}`) : ''}.`;
  if (f.replace) s += replaceText(f.replace, ctx, false, f.replaceCast);
  return s;
}

// ---------------------------------------------------------------- a legendary action that uses an attack
function readUseAttack(text, row, ctx) {
  const subj = caseless(cap(ctx.inline)); // the sheet's own name in any case (part 3)
  const m = new RegExp(`^${subj} (?:([^.]+?) )?makes (one|two|three|a|an) ([\\w' -]+?) attacks?\\.$`).exec(text.trim());
  if (!m) return null;
  const r = rowByWord(m[3], ctx);
  if (!r || !isAttackRow(r)) return { unread: 'use an attack: the attack it names is not on the sheet' };
  const count = m[2] === 'a' || m[2] === 'an' ? 1 : WORD_NUMBER[m[2]];
  return { fields: { kind: 'use-attack', count, row: r.id, before: m[1] ?? '' } };
}
function writeUseAttack(f, ctx) {
  const name = nameOfId(f.row, ctx);
  const subj = cap(ctx.inline); const before = f.before ? `${f.before} ` : '';
  if (ctx.edition === '2014') return `${subj} ${before}makes ${f.count === 1 ? article(name) : word(f.count)} ${name.toLowerCase()} attack${f.count > 1 ? 's' : ''}.`;
  return `${subj} ${before}makes ${word(f.count)} ${name} attack${f.count > 1 ? 's' : ''}.`;
}

// ---------------------------------------------------------------- a spell block
/**
 * A SPELL BLOCK (the spell block order, 8 December; scripts/smoke-evidence/HANDOFF-spell-block-report-2026-12-07.md):
 *   { kind: 'spellcasting', ability: 'INT' | 'WIS' | 'CHA', groups: [{ uses: 0 | 1 | 2 | 3, spells: [names] }] }
 * `uses: 0` is at will; every per-day group is "each", as all 52 of SRD 2024's are. The sentence is print's 2024 opening
 * (with the bonus to hit, which print states on 13 of 48), then one line per group, as SRD 2024 stores them:
 *   "The dragon casts one of the following spells, requiring no Material components and using Charisma as the
 *    spellcasting ability (spell save DC 17, +9 to hit with spell attacks):\n\n- **At Will:** *Detect Magic*, *Fear*"
 * Our 2014 sheets write the same opening with 2014's lower-case labels ("At will", "1/day each"); the form writes each
 * group on its own line in both editions (the check prices a group only on a line of its own). Groups run at will
 * first, then by uses, most first; spells alphabetically.
 */
export const SPELL_ABILITIES = ['INT', 'WIS', 'CHA'];
const byName = (a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' });
/** the fields in the one order the writer writes and the reader reads: empty groups dropped */
export function canonicalSpellFields(f) {
  const groups = (f.groups ?? []).filter((g) => (g.spells ?? []).length)
    .map((g) => ({ uses: Number(g.uses) || 0, spells: [...g.spells].sort(byName) }))
    .sort((a, b) => (a.uses === 0 ? -1 : b.uses === 0 ? 1 : b.uses - a.uses));
  return { kind: 'spellcasting', ability: f.ability, groups };
}
const spellLabel = (uses, edition) => (edition === '2014' ? (uses ? `${uses}/day each` : 'At will') : (uses ? `${uses}/Day Each` : 'At Will'));
const spellLead = (f, n, ctx) => `${cap(ctx.inline)} casts one of the following spells, requiring no Material components and using ${ABILITY_NAMES[f.ability]} as the spellcasting ability (spell save DC ${n.dc}, ${n.atk < 0 ? '-' : '+'}${Math.abs(n.atk)} to hit with spell attacks):`;
/** the opening sentence alone, for a block with no spell yet (the form's head while it is empty) */
export const spellcastingLead = (f, ctx) => spellLead(f, numbersOf({ kind: 'spellcasting', ability: f.ability }, ctx), ctx);
function writeSpellcasting(f, ctx) {
  const c = canonicalSpellFields(f);
  if (!c.groups.length) return null;
  const n = numbersOf(c, ctx);
  return `${spellLead(c, n, ctx)}\n\n${c.groups.map((g) => `- **${spellLabel(g.uses, ctx.edition)}:** ${g.spells.map((s) => `*${s}*`).join(', ')}`).join('\n')}`;
}
/**
 * reads exactly what `writeSpellcasting` writes, on this sheet (its DC and bonus must be the ability's); anything else is
 * not a form this reader reads (null), and stays text word for word, as every Spellcasting row did before
 */
function readSpellcasting(text, row, ctx) {
  const m = new RegExp(`^${esc(cap(ctx.inline))} casts one of the following spells, requiring no Material components and using (Intelligence|Wisdom|Charisma) as the spellcasting ability \\(spell save DC (\\d+), ([+-]\\d+) to hit with spell attacks\\):\\n\\n([^]+)$`).exec(text);
  if (!m) return null;
  const fields = { kind: 'spellcasting', ability: ABILITY_BY_NAME[m[1].toLowerCase()], groups: [] };
  const n = numbersOf(fields, ctx);
  if (n.dc !== Number(m[2]) || n.atk !== Number(m[3])) return null;
  for (const line of m[4].split('\n')) {
    const g = /^- \*\*([^*]+):\*\* (\*[^*]+\*(?:, \*[^*]+\*)*)$/.exec(line);
    const uses = g && [0, 1, 2, 3].find((u) => spellLabel(u, ctx.edition) === g[1]);
    if (uses == null) return null;
    fields.groups.push({ uses, spells: g[2].split(', ').map((s) => s.slice(1, -1)) });
  }
  // only the writer's own order reads back: anything else stays text, word for word
  if (JSON.stringify(canonicalSpellFields(fields)) !== JSON.stringify(fields)) return null;
  return { fields };
}

// ---------------------------------------------------------------- the two entry points
const ONCE = (ctx) => new RegExp(`\\s*${esc(cap(ctx.inline))} can't take this action again until the start of its next turn\\.$`);
const TRIGGER = new RegExp(`^${MK}Trigger:${MK}\\s+([^]+?)\\s+${MK}Response:${MK}\\s+([^]*)$`);

/**
 * A row's fields, read from its sentence, or `{ unread: reason }` when the sentence is not one print's forms this
 * stage reads, or null when the row is not an attack, a save, a Multiattack or a legendary "use an attack".
 * @param row { name, text } (a 2014 legacy row's `description` is read the same)
 * @param section the row's section ('Actions', 'Legendary Actions', …)
 * @returns { fields, cost?, once?, trigger? } | { unread } | null
 */
export function readRow(row, section, ctx) {
  let text = String(row?.text ?? row?.description ?? '').trim();
  if (!text || !ACTION_SECTIONS.includes(section)) return null;
  const extra = {};
  if (section === 'Legendary Actions') {
    const cost = /\(Costs (\d+) Actions?\)/i.exec(row.name ?? '');
    extra.cost = cost ? Number(cost[1]) : 1;
    const once = ONCE(ctx).exec(text);
    extra.once = !!once; if (once) text = text.slice(0, once.index);
    // print's label before it on a 2024 save goes with it; the writer puts it back (writeRow)
    if (once) text = text.replace(/\s*\*{0,2}Failure or Success\*{0,2}:\*{0,2}\s*$/, '');
  }
  if (section === 'Reactions') {
    const t = TRIGGER.exec(text);
    if (t) { extra.trigger = t[1]; text = t[2]; }
  }
  let out = null;
  if (/^Multiattack$/i.test(bareName(row.name)) && section === 'Actions') out = readMultiattack(text, row, ctx);
  else if (/^Spellcasting$/i.test(bareName(row.name)) && section === 'Actions') out = readSpellcasting(text, row, ctx);
  else if (/Attack(?: Roll)?:/.test(text)) out = readAttack(text, row, ctx);
  else if (section === 'Legendary Actions' && /\bmakes (?:one|two|three|a|an) [\w' -]+? attacks?\.$/.test(text)) out = readUseAttack(text, row, ctx);
  else if (/Saving Throw|saving throw/.test(text)) out = ctx.edition === '2014' ? readSave2014(text, row, ctx) : readSave2024(text, row, ctx);
  if (!out) return null;
  if (out.unread) return out;
  return { ...out, ...extra };
}

/**
 * The sentence a row's fields stand for, in print's wording for `ctx.edition`, or null when the fields cannot be
 * written in that edition's form. `row` carries the fields and, beside them, a legendary row's `once` and a
 * reaction's `trigger`.
 */
export function writeRow(row, ctx) {
  const f = row?.fields; if (!f) return null;
  let s = null;
  if (f.kind === 'attack') s = writeAttack(f, ctx);
  else if (f.kind === 'save') s = ctx.edition === '2014' ? writeSave2014(f, ctx) : writeSave2024(f, ctx);
  else if (f.kind === 'multiattack') s = writeMultiattack(f, ctx);
  else if (f.kind === 'use-attack') s = writeUseAttack(f, ctx);
  else if (f.kind === 'spellcasting') s = writeSpellcasting(f, ctx);
  if (s == null) return null;
  if (row.trigger) s = `*Trigger:* ${row.trigger} *Response:* ${s}`;
  // ONCE A ROUND, AS PRINT WRITES IT: after a 2024 save, under its own label, "*Failure or Success*: The dragon can't take
  // this action again…" (all 19 of SRD 2024's once-a-round legendary saves); after anything else, the sentence alone
  // (the legendary actions order)
  if (row.once) s = `${s}${f.kind === 'save' && ctx.edition === '2024' ? ' *Failure or Success*:' : ''} ${cap(ctx.inline)} can't take this action again until the start of its next turn.`;
  return s;
}

/**
 * EVERY ROW WITH FIELDS GETS THE WRITER'S SENTENCE for `edition` (stage 1, 4 December): after a model rewrote the
 * sheet's text (the edition conversion), and after a rename. A row with fields never keeps a sentence a model wrote.
 * Works on either page shape; `inline` as `rowContext` takes it (the page passes `inlineForPage`).
 */
export function writeFieldRows(sheet, edition, inline) {
  const ctx = rowContext(sheet, { edition, inline: inline ?? inlineForPage(sheet) });
  for (const r of rowsOfSheet(sheet)) {
    if (!r.fields) continue;
    const t = writeRow(r, ctx);
    if (t == null) continue;
    if ('description' in r && !('text' in r)) r.description = t; else r.text = t;
  }
  return sheet;
}

/**
 * Reads every action row of a sheet into fields where it can, and writes each read row's sentence from its fields.
 * Gives ids first. A row that is not read is left exactly as it was. Mutates and returns the sheet, with a report:
 * [{ section, name, id, result: 'read' | 'unread' | 'none', reason? }].
 */
export function readSheet(sheet, { edition = null, write = true } = {}) {
  ensureRowIds(sheet);
  const ctx = rowContext(sheet, { edition });
  const report = [];
  const sections = sheet.sections ?? { Actions: sheet.actions, 'Bonus Actions': sheet.bonus_actions, Reactions: sheet.reactions, 'Legendary Actions': sheet.legendary_actions };
  // attacks and saves first, so a Multiattack or a legendary row can point at a row already read
  const order = (r) => (/^Multiattack$/i.test(bareName(r.name)) ? 1 : 0);
  for (const section of ACTION_SECTIONS) {
    for (const row of [...(sections[section] ?? [])].sort((a, b) => order(a) - order(b))) {
      const res = readRow(row, section, ctx);
      if (!res) { report.push({ section, name: row.name, id: row.id, result: 'none' }); continue; }
      if (res.unread) { report.push({ section, name: row.name, id: row.id, result: 'unread', reason: res.unread }); continue; }
      const next = { ...row, fields: res.fields, ...(res.cost != null ? { cost: res.cost } : {}), ...(res.once ? { once: true } : {}), ...(res.trigger ? { trigger: res.trigger } : {}) };
      const text = write ? writeRow(next, ctx) : null;
      if (write && text == null) { report.push({ section, name: row.name, id: row.id, result: 'unread', reason: 'cannot be written in this edition\'s form' }); continue; }
      Object.assign(row, { fields: res.fields }, res.cost != null ? { cost: res.cost } : {}, res.once ? { once: true } : {}, res.trigger ? { trigger: res.trigger } : {});
      delete row.ability; // the attack's fields hold the one copy of its ability
      if (write) { if ('text' in row || !('description' in row)) row.text = text; else row.description = text; }
      report.push({ section, name: row.name, id: row.id, result: 'read' });
    }
  }
  return { sheet, report };
}
