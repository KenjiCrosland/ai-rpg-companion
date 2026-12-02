/**
 * THE BALANCE CHECK (Release 1 of the maker brief, 13 December).
 *
 * One pure function for every balance verdict the page shows: the check line on a finished sheet, its Details
 * panel, and the hints in edit mode. A sheet is compared with what is typical at its own edition and CR
 * (`src/data/expected-values.json`, built by `scripts/build-expected-values.mjs`; the owner's brief, 2 December):
 * the median of the SRD monsters at a CR with 10 or more of them, Blog of Holding's business card at a CR with
 * fewer. The band around typical is the spread measured at the rich CRs, the same at every CR.
 *
 * Four stats: hit points, armor class, attack bonus, save DC. Damage per round is not judged here yet: the
 * reader undercounts print's "one X attack and one Y attack" Multiattack (Release 2).
 *
 * Arithmetic is facts, not judgments: the linter's existing rules that check a number against the numbers it is
 * made from. No new rule is written here.
 */
import EXPECTED from '@/data/expected-values.json';
import { bandFor, RICH_MIN } from './expected-values.mjs';
import { lintStatblock, maxAttackBonusOf, saveDcsOf } from './lint.mjs';
import { fromLegacyModel } from './generate.mjs';

/** the linter's rules that are arithmetic: a total against its dice, a bonus against its table, a DC against its stats */
export const ARITHMETIC_RULES = ['hp-formula', 'damage-dice', 'pb', 'xp', 'saves', 'initiative', 'spell-dc-ability', 'save-dc-unsupported'];
export const BALANCE_STATS = [
  { key: 'hp', label: 'Hit points' },
  { key: 'ac', label: 'Armor class' },
  { key: 'atk', label: 'Attack bonus' },
  { key: 'dc', label: 'Save DC' },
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
/** how far from typical, as the page says it: hit points in percent of typical, the others in points */
export function offsetOf(key, value, band) {
  if (value == null || !band || band.typical == null) return null;
  const unit = key === 'hp' ? 'percent' : 'points';
  const raw = unit === 'percent' ? Math.round(((value - band.typical) / band.typical) * 100) : value - band.typical;
  return { amount: Math.abs(raw), unit, direction: raw < 0 ? 'under' : raw > 0 ? 'over' : 'at' };
}
const num = (v) => { const n = Number(String(v ?? '').match(/-?\d+/)?.[0]); return Number.isFinite(n) ? n : null; };

/** The 2024-shaped model a check reads: a 2024 sheet as it is, a 2014 sheet (the legacy page shape) converted. */
const modelOf = (sheet) => (sheet?.sections ? sheet : fromLegacyModel(sheet));

/**
 * @param sheet a finished sheet in either page shape (2024 with `sections`, or the 2014 legacy shape)
 * @param opts.edition '2024' | '2014'; by default a sheet with `sections` is 2024 and one without is 2014
 * @returns {{ edition, cr, source, stats, arithmetic, counts }} — `source` ({ kind: 'srd' | 'card', n, monsters, widths })
 *   is null when the sheet's CR cannot be read
 */
export function balanceCheck(sheet, { edition = null } = {}) {
  const ed = edition ?? (sheet?.sections ? '2024' : '2014');
  let model = null;
  try { model = modelOf(sheet); } catch { model = null; }
  const cr = crKeyOf(model?.cr ?? sheet?.cr ?? sheet?.challenge_rating);
  const table = EXPECTED[ed] ?? null;
  const entry = cr ? table?.by_cr?.[cr] ?? null : null;
  const dcs = model ? saveDcsOf(model) : [];
  const values = {
    hp: num(model?.hp),
    ac: num(model?.ac),
    atk: model ? maxAttackBonusOf(model) : null,
    dc: dcs.length ? Math.max(...dcs) : null,
  };
  // A SHEET WITH NO ATTACK ROLL OR NO SAVING THROW HAS NOTHING TO JUDGE THERE: `none`, not `unknown`. `unknown`
  // is kept for a value that could not be read, or a CR with no published band (shown as "not enough info yet").
  // Measured: 193 of 329 official 2024 monsters have no save DC, which is not a gap in the check.
  const hasRows = !!model && Object.values(model.sections ?? {}).some((es) => (es ?? []).length);
  const stats = BALANCE_STATS.map(({ key, label }) => {
    const value = values[key]; const band = entry ? bandFor(key, entry.typical[key], table.widths[key]) : null;
    const none = value == null && hasRows && (key === 'atk' || key === 'dc');
    const verdict = none ? 'none' : value == null || !band ? 'unknown' : value < band.low ? 'below' : value > band.high ? 'above' : 'in';
    const judged = verdict !== 'none' && verdict !== 'unknown';
    return { key, label, value, band, verdict, position: judged ? positionOf(value, band) : null, offset: judged ? offsetOf(key, value, band) : null };
  });
  let arithmetic = null;
  if (model) {
    try {
      arithmetic = lintStatblock(model, { edition: ed }).findings
        .filter((f) => ARITHMETIC_RULES.includes(f.rule))
        .map((f) => ({ rule: f.rule, message: f.message, location: f.location ?? null }));
    } catch { arithmetic = null; }
  }
  const counts = {
    below: stats.filter((s) => s.verdict === 'below').length,
    above: stats.filter((s) => s.verdict === 'above').length,
    unknown: stats.filter((s) => s.verdict === 'unknown').length,
    none: stats.filter((s) => s.verdict === 'none').length,
    arithmetic: arithmetic ? arithmetic.length : null,
  };
  // where typical came from, for the page's one-line source and its "how we arrived at these numbers"
  const source = entry ? { kind: entry.source, n: entry.n, monsters: entry.monsters, richMin: RICH_MIN, widths: table.widths } : null;
  return { edition: ed, cr, source, stats, arithmetic, counts };
}
