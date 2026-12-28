/**
 * THE BALANCE CHECK (Release 1 of the maker brief, 13 December).
 *
 * One pure function for every balance verdict the page shows: the check line on a finished sheet, its Details
 * panel, and the hints in edit mode. A sheet is compared with what is typical at its own edition and CR
 * (`src/data/expected-values.json`, built by `scripts/build-expected-values.mjs`; the owner's brief, 2 December):
 * the median of the SRD monsters at a CR with 10 or more of them, Blog of Holding's business card at a CR with
 * fewer. The band around typical is the spread measured at the rich CRs, the same at every CR.
 *
 * Five stats: hit points, armor class, attack bonus, save DC, and damage per round (2 December, read by the offense
 * read's own sum in reskin/damage-read.mjs). They add up to Defense, Offense and Overall through `judge`
 * (expected-values.mjs), the same scoring the build runs on every published monster.
 *
 * Arithmetic is facts, not judgments: the linter's existing rules that check a number against the numbers it is
 * made from. No new rule is written here.
 */
import EXPECTED from '@/data/expected-values.json';
import { RICH_MIN, RATIO_STATS, judge, hasLegendary, damageOf, checkAttackBonusOf, checkSaveDcsOf, checkAttackBonusRowsOf, checkSaveDcRowsOf } from './expected-values.mjs';
import { lintStatblock } from './lint.mjs';
import { damagePartsOf } from './spell-damage.mjs';
import { DECLARE_SECTIONS } from '../reskin/damage-read.mjs';
import { DAMAGE_TYPES } from '../reskin/facts.mjs';
import { fromLegacyModel } from './generate.mjs';

/** the linter's rules that are arithmetic: a total against its dice, a bonus against its table, a DC against its stats */
export const ARITHMETIC_RULES = ['hp-formula', 'damage-dice', 'pb', 'xp', 'saves', 'initiative', 'spell-dc-ability', 'save-dc-unsupported'];
export const BALANCE_STATS = [
  { key: 'hp', label: 'Hit points' },
  { key: 'ac', label: 'Armor class' },
  { key: 'atk', label: 'Attack bonus' },
  { key: 'dc', label: 'Save DC' },
  { key: 'dpr', label: 'Damage per round' },
];
const CR_KEYS = ['0', '1/8', '1/4', '1/2', ...Array.from({ length: 30 }, (_, i) => String(i + 1))];
const crValue = (k) => (k.includes('/') ? Number(k.split('/')[0]) / Number(k.split('/')[1]) : Number(k));
export const crKeyOf = (cr) => {
  const n = typeof cr === 'number' ? cr : (String(cr ?? '').trim().split(/\s/)[0].includes('/') ? crValue(String(cr).trim().split(/\s/)[0]) : Number(String(cr ?? '').trim().split(/\s/)[0]));
  return CR_KEYS.find((k) => crValue(k) === n) ?? null;
};
/**
 * WHERE A VALUE SITS ON THE BAR (the owner, 2 December: "center the ticks and scale the bars"). 0.5 is typical (the
 * median); 0 is the band's low end and 1 its high end, each half scaled on its own, so a dot left of centre always
 * means under and right of centre always means over, whatever the band's skew. A value outside the band sits at the
 * edge. A band whose typical equals its low (or high) end has no room on that side: any value past it is at the edge.
 */
export function positionOf(value, band) {
  if (value == null || !band || band.typical == null) return null;
  const { low, typical: t, high } = band;
  if (value === t) return 0.5;
  const p = value < t ? (t === low ? 0 : 0.5 * (value - low) / (t - low)) : (t === high ? 1 : 0.5 + 0.5 * (value - t) / (high - t));
  return Math.min(1, Math.max(0, p));
}
/** how far from typical, as the page says it: hit points and damage in percent of typical, the others in points */
export function offsetOf(key, value, band) {
  if (value == null || !band || band.typical == null) return null;
  const unit = RATIO_STATS.has(key) ? 'percent' : 'points';
  const raw = unit === 'percent' ? Math.round(((value - band.typical) / band.typical) * 100) : value - band.typical;
  return { amount: Math.abs(raw), unit, direction: raw < 0 ? 'under' : raw > 0 ? 'over' : 'at' };
}
const num = (v) => { const n = Number(String(v ?? '').match(/-?\d+/)?.[0]); return Number.isFinite(n) ? n : null; };

/** The 2024-shaped model a check reads: a 2024 sheet as it is, a 2014 sheet (the legacy page shape) converted. */
/**
 * A DICE FIGURE THAT IS DAMAGE: followed by "damage" (one word allowed between: "28 (8d6) fire damage", "14 (4d6) extra
 * damage"), or by one of the thirteen damage types alone, as shorthand homebrew writes it ("45 (10d8) lightning and is
 * blinded (DC 19 Dex half)"). Fable's audit, 27 December: with "damage" alone, 194 real damage rows on the 1,527
 * third-party sheets were neither counted nor named; no published sheet differs between the two. Healing ("regains 11
 * (2d8 + 2) hit points"), temporary hit points, summons and durations are neither.
 */
const DAMAGE_FIGURE = new RegExp(`\\d+ \\(\\d+d\\d+(?: [+-] \\d+)?\\)\\s+(?:(?:${DAMAGE_TYPES.join('|')})\\b|(?:[A-Za-z]+ )?damage\\b)`, 'i');
const modelOf = (sheet) => (sheet?.sections ? sheet : fromLegacyModel(sheet));

/**
 * ONE VALUE JUDGED AS THIS SHEET'S STAT (the Save form, scripts/smoke-evidence/HANDOFF-save-form-report-2026-12-06.md, the order's section 3): a new save's
 * own DC against the typical save DC for the sheet's CR, with the band, verdict and offset the check gives the sheet's
 * own figure, so the panel words it as the check does.
 */
export function judgeValue(sheet, key, value, { edition = null } = {}) {
  const ed = edition ?? (sheet?.sections ? '2024' : '2014');
  let model = null;
  try { model = modelOf(sheet); } catch { model = null; }
  const cr = crKeyOf(model?.cr ?? sheet?.cr ?? sheet?.challenge_rating);
  const j = judge({ [key]: value, legendary: model ? hasLegendary(model) : false }, EXPECTED[ed] ?? null, cr);
  const s = j.stats.find((x) => x.key === key);
  const verdict = s?.verdict ?? 'unknown';
  const judged = verdict !== 'unknown';
  return { key, label: BALANCE_STATS.find((b) => b.key === key)?.label ?? key, value: s?.value ?? value, band: s?.band ?? null, verdict, score: judged ? s.score : null, position: judged ? positionOf(s.value, s.band) : null, offset: judged ? offsetOf(key, s.value, s.band) : null };
}

/**
 * @param sheet a finished sheet in either page shape (2024 with `sections`, or the 2014 legacy shape)
 * @param opts.edition '2024' | '2014'; by default a sheet with `sections` is 2024 and one without is 2014
 * @returns {{ edition, cr, source, stats, arithmetic, counts, badges, unflagged }} — `source` ({ kind: 'srd' | 'card', n, monsters, widths })
 *   is null when the sheet's CR cannot be read
 */
export function balanceCheck(sheet, { edition = null } = {}) {
  const ed = edition ?? (sheet?.sections ? '2024' : '2014');
  let model = null;
  try { model = modelOf(sheet); } catch { model = null; }
  const cr = crKeyOf(model?.cr ?? sheet?.cr ?? sheet?.challenge_rating);
  const table = EXPECTED[ed] ?? null;
  const dcs = model ? checkSaveDcsOf(model) : [];
  let dmg = null;
  try { dmg = model ? damageOf(model, ed) : null; } catch { dmg = null; }
  const values = {
    hp: num(model?.hp),
    ac: num(model?.ac),
    atk: model ? checkAttackBonusOf(model) : null,
    dc: dcs.length ? Math.max(...dcs) : null,
    dpr: dmg?.dpr == null ? null : Math.round(dmg.dpr),
    legendary: model ? hasLegendary(model) : false,
    spellcaster: !!dmg?.spellsUnpriced,
  };
  const j = judge(values, table, cr);
  const entry = j.entry;
  // A SHEET WITH NO ATTACK ROLL OR NO SAVING THROW HAS NOTHING TO JUDGE THERE: `none`, not `unknown`. `unknown`
  // is kept for a value that could not be read, or a CR with no published band (shown as "not enough info yet").
  // Measured: 193 of 329 official 2024 monsters have no save DC, which is not a gap in the check.
  const hasRows = !!model && Object.values(model.sections ?? {}).some((es) => (es ?? []).length);
  const stats = BALANCE_STATS.map(({ key, label }) => {
    const { value, band, verdict: v, score, spellsNotCounted } = j.stats.find((x) => x.key === key);
    const none = value == null && hasRows && (key === 'atk' || key === 'dc');
    const verdict = none ? 'none' : v ?? 'unknown';
    const judged = verdict !== 'none' && verdict !== 'unknown';
    const out = { key, label, value, band, verdict, score: judged ? score : null, position: judged ? positionOf(value, band) : null, offset: judged ? offsetOf(key, value, band) : null };
    // a caster's damage under the band, its spells not priced: the reading stands with a caveat, and the spells the
    // read could not price, by name, from the read's own list (3 December)
    if (spellsNotCounted) { out.spellsNotCounted = true; out.unpricedSpells = dmg?.best?.unpriced ?? []; }
    return out;
  });
  let arithmetic = null;
  if (model) {
    try {
      arithmetic = lintStatblock(model, { edition: ed }).findings
        .filter((f) => ARITHMETIC_RULES.includes(f.rule))
        // a finding keeps its place (the linter's `loc`, { section, entry }) and its corrected number (`expected`), so the
        // card can show it beside the row and offer a fix (the owner, 2 December)
        .map((f) => ({ rule: f.rule, message: f.message, loc: f.loc ?? null, expected: f.expected ?? null }));
    } catch { arithmetic = null; }
  }
  const counts = {
    below: stats.filter((s) => s.verdict === 'below' || s.verdict === 'far-below').length,
    above: stats.filter((s) => s.verdict === 'above' || s.verdict === 'far-above').length,
    beyond: stats.filter((s) => s.verdict === 'far-below' || s.verdict === 'far-above').length,
    unknown: stats.filter((s) => s.verdict === 'unknown').length,
    none: stats.filter((s) => s.verdict === 'none').length,
    arithmetic: arithmetic ? arithmetic.length : null,
  };
  // where typical came from, for the page's one-line source and its "how we arrived at these numbers"
  const source = entry ? { kind: entry.source, n: entry.n, monsters: entry.monsters, richMin: RICH_MIN, widths: table.widths, beyond: table.beyond ?? null, hpFrom: entry.hp_from ?? null, srd: table.srd } : null;
  // the rounds that made the damage figure, for the page to show its working when spells or limited abilities count
  const damageWorking = dmg ? { rounds: dmg.rounds.map(({ label, value, area, kind, rows }) => ({ label, value: Math.round(value), area, kind, rows })), spells: dmg.spells } : null;
  // WHICH ROW EACH NUMBER CAME FROM (3 December): the readers say it, the page never works it out. Each row's tags:
  // sets-atk / sets-dc on the first row holding the value (with how many others tie), and its part in the damage.
  const rowTags = [];
  const tagRow = (loc, tag) => { if (!loc?.entry) return; const at = rowTags.find((x) => x.loc.section === loc.section && x.loc.entry === loc.entry); if (at) at.tags.push(tag); else rowTags.push({ loc, tags: [tag] }); };
  if (model) {
    const atk = checkAttackBonusRowsOf(model); const dc = checkSaveDcRowsOf(model);
    stats.find((s) => s.key === 'atk').rows = atk.rows;
    stats.find((s) => s.key === 'dc').rows = dc.rows;
    if (atk.rows.length) tagRow(atk.rows[0], { kind: 'sets-atk', others: atk.rows.length - 1, value: atk.value });
    if (dc.rows.length) tagRow(dc.rows[0], { kind: 'sets-dc', others: dc.rows.length - 1, value: dc.value });
    if (dmg?.best) for (const p of damagePartsOf(model, dmg.best)) tagRow(p.loc, { kind: p.part, ...p.detail });
  }
  // WHAT THE DAMAGE FIGURE LEFT OUT (the homebrew order's parts E and L, 27 December): the rows with damage that no read
  // counts, in Traits, Actions and Bonus Actions (the sections a GM can say what a row counts as), and every damage spell
  // the spell table has no figure for, whatever the verdict. The page names them beside the number, so a figure that
  // reads low says why. Read off the row tags and the spell read; the page works out nothing.
  const dprStat = stats.find((x) => x.key === 'dpr');
  // ONLY A ROW WHOSE DICE ARE DAMAGE (the audit's F1, 27 December): a dice figure followed by "damage", a damage type
  // between them allowed, on the read's own copy (where bare dice carry their averages). "Healing Touch … regains 11
  // (2d8 + 2) hit points" is not damage left out, and the line no longer names it (about 12 of 82 rows on published sheets).
  const readCopy = dmg?.best?.view ?? model;
  const isDamage = (loc) => DAMAGE_FIGURE.test((readCopy?.sections?.[loc.section] ?? []).find((e) => e.name === loc.entry)?.text ?? '');
  const leftRows = rowTags.filter((t) => DECLARE_SECTIONS.includes(t.loc.section) && t.tags.some((x) => x.kind === 'not-counted' && x.reason === 'unpriced') && isDamage(t.loc)).map((t) => t.loc.entry);
  const leftSpells = dmg?.best?.unpriced ?? [];
  if (leftRows.length || leftSpells.length) dprStat.leftOut = { rows: leftRows, spells: leftSpells };
  // WHAT DEFENSE LEAVES OUT (the homebrew order's part O; Kenji's ruling of 27 December): Defense is hit points and armor
  // class, and nothing else moves it. The sheet's own resistance and immunity lines and the names of its reactions are
  // returned for the page to name, from fields alone; no ability text is read and no feature is detected.
  const field = (v) => (String(v ?? '').trim() || null);
  const defenseLeftOut = model ? {
    resistances: field(model.resistances),
    immunities: field(model.immunities),
    reactions: (model.sections?.Reactions ?? []).map((e) => e.name).filter(Boolean),
  } : null;
  return { edition: ed, cr, source, stats, arithmetic, counts, badges: j.badges, unflagged: j.unflagged ? entry.unflagged : null, damageWorking, rowTags, defenseLeftOut };
}
