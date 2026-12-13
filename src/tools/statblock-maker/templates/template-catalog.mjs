/**
 * THE CREATURE TEMPLATE CATALOG'S CARDS (the maker, M3; plans/HANDOFF-maker-creature-templates-order-2026-12-13.md,
 * 3.5). One card per line of `LINES` at a CR, each computed from the sheet "Open in editor" will build, so a card can
 * never disagree with what opens: its AC, hit points and damage per round are the built sheet's as the page's balance
 * check reads them. The composition and the kit are plain functions of the template's declared fields; the words a GM
 * reads about each line are authored (`template-copy.mjs`), never derived from ability text.
 */
import { pickDonor } from '@/tools/statblock-generator/reskin/scale.mjs';
import { LINES, shelfFor } from '@/tools/statblock-generator/reskin/route.mjs';
import { balanceCheck } from '@/tools/statblock-generator/format-2024/balance-check.mjs';
import { scaleDonor } from '@/tools/statblock-generator/reskin/scale.mjs';
import { sheetFromTemplate } from './template-sheet.mjs';
import { FAMILY_LINES, FAMILY_NAMES, LINE_COPY, TEMPLATE_ORIGINS, ORIGINAL_DESIGN } from './template-copy.mjs';

/** the two jobs a card can also be filtered by; each is the set of lines `shelfFor` gives that job */
export const JOBS = [{ id: 'artillery', name: 'Artillery' }, { id: 'controller', name: 'Controller' }];
const JOB_LINES = Object.fromEntries(JOBS.map((j) => [j.id, shelfFor(j.id)]));

/** families in the order the catalog groups them: the order of `LINES` */
export const FAMILIES = [...new Set(LINES.map((l) => l.family))].map((id) => ({ id, name: FAMILY_NAMES[id] ?? id, line: FAMILY_LINES[id] ?? null }));

const pct = (x) => Math.round(Math.abs(x - 1) * 100);

/** "AC 2 below baseline, about 10% more hit points": the template's declared trades; parts under 5% are left out */
export function compositionOf(donor) {
  const aco = Number(donor.ac_offset ?? 0);
  const hps = Number(donor.hp_scale ?? 1);
  const dps = Number(donor.dpr_scale ?? 1);
  return [
    aco ? `AC ${Math.abs(aco)} ${aco < 0 ? 'below' : 'above'} baseline` : 'Baseline AC',
    pct(hps) >= 5 ? `about ${pct(hps)}% ${hps > 1 ? 'more' : 'fewer'} hit points` : null,
    pct(dps) >= 5 ? `about ${pct(dps)}% ${dps > 1 ? 'more' : 'less'} damage` : null,
  ].filter(Boolean).join(', ');
}

const SECTION_SUFFIX = { 'Bonus Actions': ' as a bonus action', Reactions: ' as a reaction' };
const listAnd = (xs) => (xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')}, and ${xs[xs.length - 1]}`);

/** "Multiattack · Melee Attack, which imposes Grappled and Restrained · Swallow as a bonus action, which imposes …": the rows by name */
export function kitOf(scaled) {
  const parts = [];
  let legendary = 0;
  for (const sec of ['Traits', 'Actions', 'Bonus Actions', 'Reactions', 'Legendary Actions']) {
    for (const r of scaled.sections?.[sec] ?? []) {
      if (r.wildcard_slot) continue;
      if (sec === 'Legendary Actions') { if (!/^Legendary Action Uses/.test(r.name)) legendary += 1; continue; }
      const imposes = [].concat(r.imposes ?? []).filter(Boolean);
      parts.push(`${r.name}${SECTION_SUFFIX[sec] ?? ''}${imposes.length ? `, which imposes ${listAnd(imposes)}` : ''}`);
    }
  }
  if (legendary) parts.push(`${legendary} legendary action${legendary === 1 ? '' : 's'}`);
  parts.push('one signature slot for you to write');
  return parts.join(' · ');
}

/**
 * Where a sheet came from, as the GM reads it (the owner, 13 December): "CR 5 template built from Hill Giant", and when
 * the template was scaled from another CR, "CR 5 template built from Spirit Naga (adjusted -3 CR from original CR 8)". An
 * original design names no adjustment ("CR 5 template, original design"): its own CR points at nothing a GM can look up.
 */
export function builtFromOf(origin, authoredCr, cr) {
  if (!origin || origin === ORIGINAL_DESIGN) return `CR ${cr} template, original design`;
  const by = cr - authoredCr;
  return `CR ${cr} template built from ${origin}${by ? ` (adjusted ${by > 0 ? '+' : '-'}${Math.abs(by)} CR from original CR ${authoredCr})` : ''}`;
}

/** one card: the line at a CR, with the numbers of the sheet it opens */
export function cardFor(lineId, cr) {
  const line = LINES.find((l) => l.id === lineId);
  const donor = pickDonor(cr, line.style ?? null, line.family);
  const scaled = scaleDonor(donor, cr, {});
  const sheet = sheetFromTemplate(lineId, cr);
  const check = balanceCheck(sheet, { edition: '2024' });
  const copy = LINE_COPY[line.id];
  return {
    id: line.id,
    family: line.family,
    familyName: FAMILY_NAMES[line.family] ?? line.family,
    name: copy.name,
    line: copy.line,
    playsLike: copy.playsLike,
    tags: copy.tags,
    jobs: JOBS.filter((j) => JOB_LINES[j.id].has(line.id)).map((j) => j.id),
    ac: sheet.ac,
    hp: sheet.hp,
    dpr: check.stats.find((s) => s.key === 'dpr')?.value ?? null,
    composition: compositionOf(donor),
    kit: kitOf(scaled),
    origin: TEMPLATE_ORIGINS[donor.id] ?? null,
    builtFrom: builtFromOf(TEMPLATE_ORIGINS[donor.id], donor.cr, cr),
    template: donor.id,
    authoredCr: donor.cr,
    scaled: donor.cr === cr ? null : donor.cr < cr ? 'up' : 'down',
  };
}

const memo = new Map();
/** the 24 cards at a CR, in `LINES` order */
export function catalogAt(cr) {
  if (!memo.has(cr)) memo.set(cr, LINES.map((l) => cardFor(l.id, cr)));
  return memo.get(cr);
}

/** a card matches what the GM typed when every word typed appears in what the card shows or its tags (case ignored) */
export function matchesSearch(card, query) {
  const words = String(query ?? '').toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const hay = [card.familyName, card.name, card.line, card.playsLike, card.composition, card.kit, card.builtFrom, ...(card.tags ?? [])].join(' ').toLowerCase();
  return words.every((w) => hay.includes(w));
}

/** a card is shown under a chip: "all", a family id, or a job id */
export function matchesChip(card, chip) {
  if (!chip || chip === 'all') return true;
  if (JOBS.some((j) => j.id === chip)) return card.jobs.includes(chip);
  return card.family === chip;
}
