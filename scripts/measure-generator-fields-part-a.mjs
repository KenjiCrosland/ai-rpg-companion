/**
 * STAGE 6, PART A1 (scripts/smoke-evidence/HANDOFF-generator-fills-fields-order-2026-12-11.md, section 5): what moves if the page prices every
 * row its reader reads by its fields. No product code changes; the "after" is each sheet with `readSheet` run on a copy
 * (fields stamped on every row the reader reads; sentences untouched).
 *   node --import ./scripts/alias-loader.mjs scripts/measure-generator-fields-part-a.mjs [--out <file.md>]
 * For SRD 2024, SRD 2014 and the 80 recorded sheets: each sheet whose damage per round moves, before → after, its
 * verdict before (today's table) and after (the table rebuilt from the "after" figures), and the cause, read off the
 * damage read's own parts before and after. Then, per edition: monsters outside typical, and typical damage per round
 * at each CR, before and after.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readSheet, ensureRowIds } from '../src/tools/statblock-generator/format-2024/row-fields.mjs';
import { fromLegacyModel } from '../src/tools/statblock-generator/format-2024/generate.mjs';
import { PRINT_2014, PRINT_2014_RAW } from '../src/tools/statblock-generator/reskin/print-2014.mjs';
import { buildExpectedValues, readMonster, judge } from '../src/tools/statblock-generator/format-2024/expected-values.mjs';
import { sustainedOf, attackRowsOf, novasOf } from '../src/tools/statblock-generator/reskin/damage-read.mjs';
import { bestThreeRounds } from '../src/tools/statblock-generator/format-2024/spell-damage.mjs';

const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2); const outPath = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
const clone = (x) => JSON.parse(JSON.stringify(x));
const withFields = (m, ed) => { const c = ensureRowIds(clone(m)); try { readSheet(c, { edition: ed, write: false }); } catch { /* as it was */ } return c; };

const srdRaw = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const S24 = (Array.isArray(srdRaw) ? srdRaw : Object.values(srdRaw)).filter((m) => m.sections);
const type2014 = new Map(PRINT_2014_RAW.map((m) => [m.name, m.type_and_alignment]));
const before = buildExpectedValues({ print2024Raw: S24, print2014Blocks: PRINT_2014, type2014 });
const after = buildExpectedValues({ print2024Raw: S24.map((m) => withFields(m, '2024')), print2014Blocks: PRINT_2014.map((b) => withFields(b, '2014')), type2014 });

const REC = path.join(R, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const sources = {
  'SRD 2024': S24.map((m) => ({ who: m.name, ed: '2024', m: clone(m), type: m.type })),
  'SRD 2014': PRINT_2014.map((b) => ({ who: b.name, ed: '2014', m: clone(b), type: type2014.get(b.name) })),
  Recorded: ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => {
    const s = JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet; if (!s) return null;
    const ed = s.sections ? '2024' : '2014';
    return { who: `${d.slice(0, 4)}/${f.replace('.json', '')}`, ed, m: ed === '2014' ? { ...fromLegacyModel(s), inline: s.inline } : clone(s), type: s.type };
  }).filter(Boolean)),
};

/** the cause of a move, read off the damage read's parts before and after */
function causeOf(a, b, ed) {
  const sa = sustainedOf(a, ed); const sb = sustainedOf(b, ed);
  const out = [];
  const routineA = sa.sustained - (sa.legendary?.avg ?? 0); const routineB = sb.sustained - (sb.legendary?.avg ?? 0);
  if (Math.abs(routineA - routineB) > 0.01) {
    if (sb.lines && !sa.lines) {
      const distinct = new Set(sb.lines.map((l) => l.row.e.id)).size;
      const count = sb.lines.reduce((x, l) => x + l.count, 0);
      const attackMoved = attackRowsOf(b).some((r) => { const o = attackRowsOf(a).find((q) => q.e.id === r.e.id || q.e.name === r.e.name); return o && Math.abs(o.avg - r.avg) > 0.01; });
      if (distinct > 1) out.push('mixed Multiattack priced attack by attack');
      if (count !== sa.attacks) out.push(`Multiattack count read (${sa.attacks} → ${count})`);
      if (attackMoved) out.push('an attack priced from its fields');
      // "It can replace one attack with a Tail attack": the fields hold the row (`replace`), and the fields price leaves it out
      const multi = (b.sections?.Actions ?? []).find((e) => /^Multiattack/.test(e.name ?? ''));
      const rep = multi?.fields?.replace ? attackRowsOf(b).find((r) => r.e.id === multi.fields.replace) : null;
      if (rep) out.push('replace one attack with an attack: the fields price leaves the swap out');
      if (distinct <= 1 && count === sa.attacks && !attackMoved && !rep) out.push('Multiattack (other)');
    } else {
      const moved = attackRowsOf(b).filter((r) => { const o = attackRowsOf(a).find((q) => q.e.name === r.e.name); return o && Math.abs(o.avg - r.avg) > 0.01; });
      out.push(moved.length ? 'an attack priced from its fields' : 'the attack routine (other)');
    }
  }
  if (Math.abs((sa.legendary?.avg ?? 0) - (sb.legendary?.avg ?? 0)) > 0.01) out.push('a legendary action priced from its fields');
  const nv = (m) => novasOf(m).map((n) => `${n.name}:${n.avg}:${n.area}`).sort().join('|');
  if (nv(a) !== nv(b)) out.push('a limited ability priced from its fields');
  const un = (s) => JSON.stringify([s.unlimited.uses, s.unlimited.alone, s.unlimited.bonus].map((xs) => xs.map((x) => x.value)));
  if (un(sa) !== un(sb)) out.push('a save usable every round priced from its fields');
  return out.length ? out.join('; ') : 'none found in the parts';
}

const L = []; const summary = {};
for (const [src, list] of Object.entries(sources)) {
  const rows = []; const byCause = {};
  for (const x of list) {
    const b = withFields(x.m, x.ed);
    const d0 = bestThreeRounds(clone(x.m), x.ed).dpr; const d1 = bestThreeRounds(clone(b), x.ed).dpr;
    if (Math.round(d0) === Math.round(d1)) continue;
    const v0 = readMonster(clone(x.m), x.type, x.ed); const v1 = readMonster(clone(b), x.type, x.ed);
    const j0 = judge(v0, before[x.ed], v0.cr).stats.find((s) => s.key === 'dpr'); const j1 = judge(v1, after[x.ed], v1.cr).stats.find((s) => s.key === 'dpr');
    const cause = causeOf(clone(x.m), b, x.ed);
    for (const c of cause.split('; ')) byCause[c.replace(/ \(\d+ → \d+\)/, '')] = (byCause[c.replace(/ \(\d+ → \d+\)/, '')] ?? 0) + 1;
    rows.push({ who: x.who, cr: v0.cr ?? '—', from: Math.round(d0), to: Math.round(d1), v0: j0?.verdict ?? '—', v1: j1?.verdict ?? '—', cause });
  }
  summary[src] = { sheets: list.length, moved: rows.length, up: rows.filter((r) => r.to > r.from).length, verdicts: rows.filter((r) => r.v0 !== r.v1).length, byCause };
  L.push(`### ${src}: ${rows.length} of ${list.length} sheets move (${summary[src].up} up, ${rows.length - summary[src].up} down; ${summary[src].verdicts} change verdict)`, '');
  L.push('| By cause | Sheets |', '|---|---|', ...Object.entries(byCause).sort((p, q) => q[1] - p[1]).map(([c, n]) => `| ${c} | ${n} |`), '');
  L.push('| Sheet | CR | Damage per round | Verdict (today’s table → rebuilt table) | Cause |', '|---|---|---|---|---|');
  for (const r of rows) L.push(`| ${r.who} | ${r.cr} | ${r.from} → ${r.to} | ${r.v0} → ${r.v1} | ${r.cause} |`);
  L.push('');
}
const T = ['### The tables, before and after', ''];
for (const ed of ['2024', '2014']) {
  const a = before[ed].srd; const b = after[ed].srd;
  T.push(`**${ed}:** published monsters with a stat outside typical ${a.with_outside} → ${b.with_outside} of ${a.scored}; Overall ${JSON.stringify(a.overall)} → ${JSON.stringify(b.overall)}; damage width ${JSON.stringify(before[ed].widths.dpr)} → ${JSON.stringify(after[ed].widths.dpr)}`, '');
  T.push('| CR | Typical damage per round, today | After | Source |', '|---|---|---|---|');
  for (const k of Object.keys(before[ed].by_cr)) { const p = before[ed].by_cr[k]; const q = after[ed].by_cr[k]; if (p.source !== 'srd') continue; const x = p.typical.dpr; const y = q.typical.dpr; T.push(`| ${k} | ${x ?? '—'} | ${y ?? '—'}${x != null && y != null && x !== y ? ` (${y > x ? '+' : ''}${Math.round((y / x - 1) * 100)}%)` : ''} | SRD median, ${p.n} monsters |`); }
  T.push('');
}
const md = [...T, ...L].join('\n');
if (outPath) fs.writeFileSync(outPath, `${md}\n`);
for (const [src, s] of Object.entries(summary)) console.log(`${src}: ${s.moved} of ${s.sheets} move (${s.up} up), ${s.verdicts} change verdict · ${JSON.stringify(s.byCause)}`);
for (const ed of ['2024', '2014']) console.log(`${ed}: outside typical ${before[ed].srd.with_outside} → ${after[ed].srd.with_outside} of ${before[ed].srd.scored}; dpr width ${JSON.stringify(before[ed].widths.dpr)} → ${JSON.stringify(after[ed].widths.dpr)}`);
