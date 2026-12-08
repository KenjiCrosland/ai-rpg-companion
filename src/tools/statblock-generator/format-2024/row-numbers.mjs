/**
 * A ROW'S NUMBERS FROM ITS FIELDS (action forms, stage 0: scripts/smoke-evidence/HANDOFF-action-forms-stage-0-report-2026-12-04.md).
 *
 * The fields are the truth; the sentence is written from them (`row-fields.mjs`). Every number a row with fields
 * prints, and every number the balance check reads from it, comes from here: one place, so the card and the check
 * cannot disagree. Imports nothing, so the readers (`reskin/damage-read.mjs`, `lint.mjs`) can use it without pulling
 * in the writer.
 *
 * A row without `fields` is not read here at all: its sentence is read as before.
 */

export const ABILITY_KEYS = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
export const modOf = (score) => Math.floor((Number(score) - 10) / 2);

/** what the numbers of a row depend on: the sheet's scores and proficiency bonus */
export function numbersContext(sheet) {
  // a 2024 sheet's `stats`; the SRD 2014 record's `str`…`cha`; the 2014 page sheet's `attributes` ("STR 16 (+3), …")
  const fromAttributes = () => Object.fromEntries([...String(sheet?.attributes ?? '').matchAll(/\b(STR|DEX|CON|INT|WIS|CHA)\s+(\d+)/g)].map((m) => [m[1], Number(m[2])]));
  const stats = sheet?.stats ?? (sheet?.str != null ? { STR: sheet.str, DEX: sheet.dex, CON: sheet.con, INT: sheet.int, WIS: sheet.wis, CHA: sheet.cha } : fromAttributes());
  const pb = Number(sheet?.pb ?? String(sheet?.proficiency_bonus ?? '').replace(/[^\d-]/g, '')) || pbForCr(sheet?.cr ?? sheet?.challenge_rating);
  return { stats, pb };
}
const crNum = (cr) => { const t = String(cr ?? '0').trim().split(/\s/)[0]; return t.includes('/') ? Number(t.split('/')[0]) / Number(t.split('/')[1]) : Number(t); };
/** the rules' proficiency bonus by CR (2 at CR 0 to 4, +1 every four CRs) */
export const pbForCr = (cr) => { const n = crNum(cr); return Number.isFinite(n) ? Math.max(2, Math.floor((Math.max(n, 1) - 1) / 4) + 2) : 2; };

const abilityMod = (ability, ctx) => (ability && ctx.stats?.[ability] != null ? modOf(ctx.stats[ability]) : 0);

/** one damage line's average and its flat bonus; `flat` is 'ability' (the attack's ability modifier plus its bonus) or a number */
export function damageLine(line, flatAbility = 0) {
  const flat = line.flat === 'ability' ? flatAbility : Number(line.flat ?? 0);
  const n = Number(line.n ?? 0); const die = Number(line.die ?? 0);
  const avg = n > 0 ? Math.floor((n * (die + 1)) / 2) + flat : flat;
  return { n, die, flat, avg, type: line.type };
}

/**
 * The numbers a row's fields stand for.
 *   attack → { atk, damage: [lines], avg }
 *   save   → { dc, damage: [lines], avg, area }
 *   others → {}
 */
export function numbersOf(fields, ctx) {
  if (!fields) return null;
  if (fields.kind === 'attack') {
    const mod = abilityMod(fields.ability, ctx);
    const bonus = Number(fields.bonus ?? 0);
    const damage = (fields.damage ?? []).map((d) => damageLine(d, mod + bonus));
    return { atk: ctx.pb + mod + bonus, damage, avg: damage.reduce((a, d) => a + d.avg, 0) };
  }
  if (fields.kind === 'save') {
    const dc = fields.dc?.value != null ? Number(fields.dc.value) : 8 + ctx.pb + abilityMod(fields.dc?.ability, ctx);
    const damage = (fields.damage ?? []).map((d) => damageLine(d, 0));
    return { dc, damage, avg: damage.reduce((a, d) => a + d.avg, 0), area: fields.who?.type === 'area' || fields.who?.type === 'within' };
  }
  // a spell block (the spell block order): its spell save DC and bonus to hit, from the casting ability
  if (fields.kind === 'spellcasting') {
    const mod = abilityMod(fields.ability, ctx);
    return { dc: 8 + ctx.pb + mod, atk: ctx.pb + mod };
  }
  return {};
}

/** the free text a row with fields still carries (an attack's "also", a save's two), for readers that look for a DC in it */
export const freeTextOf = (fields) => [fields?.also, fields?.failureAlso, fields?.success].filter(Boolean).join(' ');
