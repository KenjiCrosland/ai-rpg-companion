#!/usr/bin/env node
/**
 * ACTION FORMS, STAGE 0: THE MEASUREMENT THAT DECIDES (scripts/smoke-evidence/HANDOFF-action-forms-stage-0-report-2026-12-04.md, section 3).
 *
 * Every row under Actions, Bonus Actions, Reactions and Legendary Actions of SRD 2024, SRD 2014 and the 80 recorded
 * sheets: read into fields, written back, compared with the original.
 *   1. the round trip: exact / same but for markup or spacing / differs / not read (by reason);
 *   2. the numbers: every number in a read row's written sentence equals the original's (must be zero differences);
 *   3. the balance check before and after, with fields on every row that reads;
 *   4. what a form cannot say: the commonest unread reasons and difference shapes.
 *
 * Usage: node --import ./scripts/alias-loader.mjs scripts/measure-action-forms-roundtrip.mjs [--out <file.md>]
 */
import fs from 'node:fs';
import path from 'node:path';
import { readRow, writeRow, rowContext, ensureRowIds, readSheet, ACTION_SECTIONS } from '../src/tools/statblock-generator/format-2024/row-fields.mjs';
import { PRINT_2014_RAW, legacyToBlock } from '../src/tools/statblock-generator/reskin/print-2014.mjs';
import { fromLegacyModel } from '../src/tools/statblock-generator/format-2024/generate.mjs';
import { balanceCheck } from '../src/tools/statblock-generator/format-2024/balance-check.mjs';
import { sustainedOf, attackRowsOf } from '../src/tools/statblock-generator/reskin/damage-read.mjs';

const args = process.argv.slice(2);
const outPath = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const REC = path.join(ROOT, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');

// ---------------------------------------------------------------- the three sources, each sheet 2024-shaped with its edition
const srd24 = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/srd52-monsters.json'), 'utf8'));
const sources = {
  'SRD 2024': (Array.isArray(srd24) ? srd24 : Object.values(srd24)).filter((m) => m.sections).map((m) => ({ name: m.name, edition: '2024', sheet: structuredClone(m), raw: m })),
  'SRD 2014': PRINT_2014_RAW.map((x) => ({ name: x.name, edition: '2014', sheet: legacyToBlock(x), raw: x })).filter((s) => Number.isFinite(s.sheet.cr) && s.sheet.hp > 0),
  Forties: ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => {
    const s = JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet;
    if (!s) return null;
    const is14 = !s.sections;
    return { name: `${d.slice(0, 4)} ${f.slice(0, 2)} ${s.name}`, edition: is14 ? '2014' : '2024', sheet: is14 ? { ...fromLegacyModel(s), inline: s.inline } : structuredClone(s), raw: s };
  }).filter(Boolean)),
};

const norm = (t) => String(t ?? '').replace(/\*+/g, '').replace(/[−–]/g, '-').replace(/\s+/g, ' ').trim();
const numbersIn = (t) => (norm(t).match(/\d+/g) ?? []).map(Number).sort((a, b) => a - b).join(',');
const kindOf = (res, text) => (res.fields ? res.fields.kind : /^multiattack/i.test(res.unread) ? 'multiattack' : /^save/i.test(res.unread) ? 'save' : /^use an attack/i.test(res.unread) ? 'use-attack' : /^attack/i.test(res.unread) ? 'attack' : /Attack(?: Roll)?:/.test(text) ? 'attack' : 'save');

// ---------------------------------------------------------------- 1, 2 and 4: the round trip
const KINDS = ['attack', 'save', 'multiattack', 'use-attack', 'spellcasting']; // the spell block's kind came with its form (7 December); this script was written before it
const results = {};
const differs = []; const numberDiffs = []; const unread = new Map(); const markupWhat = new Map();
for (const [src, sheets] of Object.entries(sources)) {
  const t = results[src] = Object.fromEntries(KINDS.map((k) => [k, { exact: 0, markup: 0, differs: 0, unread: 0 }]));
  for (const s of sheets) {
    ensureRowIds(s.sheet);
    const ctx = rowContext(s.sheet, { edition: s.edition });
    for (const section of ACTION_SECTIONS) for (const row of s.sheet.sections?.[section] ?? []) {
      const res = readRow(row, section, ctx);
      if (!res) continue;
      const kind = kindOf(res, row.text);
      if (res.unread) { t[kind].unread += 1; const k = `${src} · ${res.unread}`; unread.set(k, [...(unread.get(k) ?? []), `${s.name}: ${row.name}`]); continue; }
      const out = writeRow({ ...row, ...res }, ctx);
      if (out == null) { t[kind].unread += 1; const k = `${src} · ${kind}: cannot be written in this edition's form`; unread.set(k, [...(unread.get(k) ?? []), `${s.name}: ${row.name}`]); continue; }
      if (out === row.text) t[kind].exact += 1;
      else if (norm(out) === norm(row.text)) {
        t[kind].markup += 1;
        const what = [/\*/.test(row.text) !== /\*/.test(out) || row.text.replace(/[^*]/g, '') !== out.replace(/[^*]/g, '') ? 'asterisks' : null, /\s{2,}/.test(row.text) ? 'double spaces' : null, /[−–]/.test(row.text) !== /[−–]/.test(out) ? 'minus sign' : null].filter(Boolean).join(' + ') || 'other spacing';
        markupWhat.set(`${src} · ${what}`, (markupWhat.get(`${src} · ${what}`) ?? 0) + 1);
      } else { t[kind].differs += 1; differs.push({ src, kind, who: `${s.name}: ${row.name}`, orig: row.text, out }); }
      if (numbersIn(out) !== numbersIn(row.text)) numberDiffs.push({ src, who: `${s.name}: ${row.name}`, orig: row.text, out });
    }
  }
}

// ---------------------------------------------------------------- the other edition, from the same fields (stop rule 5)
const cross = {}; const crossBad = [];
for (const [src, sheets] of Object.entries(sources)) {
  const c = cross[src] = { rows: 0, written: 0, sameNumbers: 0 };
  for (const s of sheets) {
    const ctx = rowContext(s.sheet, { edition: s.edition });
    const other = { ...ctx, edition: s.edition === '2014' ? '2024' : '2014' };
    for (const section of ACTION_SECTIONS) for (const row of s.sheet.sections?.[section] ?? []) {
      const res = readRow(row, section, ctx);
      if (!res || res.unread) continue;
      c.rows += 1;
      const mine = writeRow({ ...row, ...res }, ctx); const theirs = writeRow({ ...row, ...res }, other);
      if (theirs == null) { crossBad.push({ src, who: `${s.name}: ${row.name}`, why: 'cannot be written', mine }); continue; }
      c.written += 1;
      // the numbers the fields hold, in both: counts and names in words are allowed to differ ("a" for one)
      const nums = (t) => norm(t).match(/\d+/g)?.map(Number).sort((a, b) => a - b).join(',') ?? '';
      if (nums(mine) === nums(theirs)) c.sameNumbers += 1; else crossBad.push({ src, who: `${s.name}: ${row.name}`, why: 'numbers differ', mine, theirs });
    }
  }
}

// ---------------------------------------------------------------- 3: the balance check, before and after
const check = (sheet, edition) => { const r = balanceCheck(sheet, { edition }); const v = (k) => r.stats.find((x) => x.key === k)?.value ?? null; return { dpr: v('dpr'), atk: v('atk'), dc: v('dc') }; };
/** what moved, read off the parts of the damage read before and after (never guessed from the figure) */
function causeOf(a, b) {
  const sa = sustainedOf(a); const sb = sustainedOf(b);
  const out = [];
  const routine = (x) => Math.round(x.sustained - (x.legendary?.avg ?? 0));
  if (routine(sa) !== routine(sb)) {
    // an attack row whose own damage reads differently: flat damage the sentence read skips ("1 Piercing damage"), or
    // print's minus sign (U+2212, en dash) it does not take; else the Multiattack's lines
    const before = new Map(attackRowsOf(a).map((r) => [r.e.name, r]));
    const moved = attackRowsOf(b).filter((r) => before.get(r.e.name) && before.get(r.e.name).avg !== r.avg);
    const why = moved.map((r) => (/\d+d\d+ [−–] \d+/.test(before.get(r.e.name).e.text) ? 'print\'s minus sign ("1d4 − 1") the sentence read skips' : r.e.fields?.damage?.some((d) => !d.n) ? 'flat damage ("1 Piercing damage") the sentence read skips' : 'an attack row (other)'));
    if (why.length) out.push(...new Set(why));
    else out.push(sb.lines ? 'the Multiattack priced by its lines' : 'the attack routine (other)');
  }
  if (Math.round(sa.legendary?.avg ?? 0) !== Math.round(sb.legendary?.avg ?? 0)) out.push('the legendary option');
  if ((sa.nova?.avg ?? 0) !== (sb.nova?.avg ?? 0) || (sa.nova?.area ?? false) !== (sb.nova?.area ?? false)) out.push('the limited ability');
  return out.join(' + ') || 'other (spells or rounds)';
}
const changes = []; let compared = 0;
for (const [src, sheets] of Object.entries(sources)) {
  for (const s of sheets) {
    const before = check(structuredClone(s.sheet), s.edition);
    const withFields = structuredClone(s.sheet);
    readSheet(withFields, { edition: s.edition });
    const after = check(withFields, s.edition);
    compared += 1;
    for (const k of ['dpr', 'atk', 'dc']) if (before[k] !== after[k]) changes.push({ src, who: s.name, stat: k, before: before[k], after: after[k], multi: (withFields.sections?.Actions ?? []).find((e) => /^Multiattack/.test(e.name))?.text ?? '', cause: causeOf(s.sheet, withFields) });
  }
}

// ---------------------------------------------------------------- the report
const pct = (a, b) => (b ? `${Math.round((a / b) * 100)}%` : '–');
const L = [];
L.push('# Measurement: action forms, stage 0 — the round trip (Opus, 4 December)', '');
L.push(`Report: \`scripts/smoke-evidence/HANDOFF-action-forms-stage-0-report-2026-12-04.md\`, section 3. Script: \`scripts/measure-action-forms-roundtrip.mjs\`. Sources: SRD 2024 (${sources['SRD 2024'].length} monsters), SRD 2014 (${sources['SRD 2014'].length}), the recorded forties (${sources.Forties.length} sheets).`, '');
L.push('## 1. The round trip', '');
L.push('| Source | Kind | Rows | Exact | Same but for markup or spacing | Differs | Not read |', '|---|---|---|---|---|---|---|');
for (const [src, t] of Object.entries(results)) for (const k of KINDS) {
  const c = t[k]; const n = c.exact + c.markup + c.differs + c.unread; if (!n) continue;
  L.push(`| ${src} | ${k} | ${n} | ${c.exact} (${pct(c.exact, n)}) | ${c.markup} (${pct(c.markup, n)}) | ${c.differs} (${pct(c.differs, n)}) | ${c.unread} (${pct(c.unread, n)}) |`);
}
L.push('', '**What "same but for markup or spacing" ignored** (asterisks, runs of spaces, the minus sign\'s glyph):', '');
for (const [k, n] of [...markupWhat].sort((a, b) => b[1] - a[1])) L.push(`- ${k}: ${n}`);
L.push('', '## 2. The numbers', '');
L.push(`Rows read whose written sentence carries different numbers from the original: **${numberDiffs.length}**.`, '');
for (const d of numberDiffs.slice(0, 40)) L.push(`- ${d.src} · ${d.who}`, `  - original: ${norm(d.orig)}`, `  - written:  ${norm(d.out)}`);
L.push('', '## 2b. The other edition, from the same fields', '', 'Every row read, written in the other edition\'s wording (stop rule 5: a form whose 2014 wording cannot be written from the same fields).', '');
L.push('| Source | Rows read | Written in the other edition | Same numbers |', '|---|---|---|---|');
for (const [src, c] of Object.entries(cross)) L.push(`| ${src} | ${c.rows} | ${c.written} | ${c.sameNumbers} |`);
for (const d of crossBad.slice(0, 20)) L.push(`- ${d.src} · ${d.who}: ${d.why}`, `  - this edition: ${norm(d.mine)}`, ...(d.theirs ? [`  - the other:    ${norm(d.theirs)}`] : []));
L.push('', '## 3. The balance check, before and after', '');
L.push(`Sheets compared: ${compared}. Stats that change once every readable row carries fields: **${changes.length}**.`, '');
L.push('**By cause** (read off the damage read\'s own parts before and after):', '', '| Source | Cause | Stats |', '|---|---|---|');
const byCause = new Map(); for (const c of changes) { const k = `${c.src} | ${c.stat === 'dpr' ? c.cause : `${c.stat}: ${c.cause}`}`; byCause.set(k, (byCause.get(k) ?? 0) + 1); }
for (const [k, n] of [...byCause].sort()) L.push(`| ${k} | ${n} |`);
L.push('', '| Source | Sheet | Stat | Before | After | Cause | The Multiattack |', '|---|---|---|---|---|---|---|');
for (const c of changes) L.push(`| ${c.src} | ${c.who} | ${c.stat} | ${c.before} | ${c.after} | ${c.cause} | ${norm(c.multi).slice(0, 110)} |`);
L.push('', '## 4. What a form cannot say', '', '### Not read, by reason', '');
for (const [k, v] of [...unread].sort((a, b) => b[1].length - a[1].length)) L.push(`- **${v.length}** · ${k} — e.g. ${v.slice(0, 2).join('; ')}`);
L.push('', `### Differs (${differs.length}${differs.length > 40 ? ', the first 40' : ''})`, '');
for (const d of differs.slice(0, 40)) L.push(`- ${d.src} · ${d.kind} · ${d.who}`, `  - original: ${norm(d.orig)}`, `  - written:  ${norm(d.out)}`);
const md = L.join('\n');
if (outPath) fs.writeFileSync(outPath, `${md}\n`);
console.log(md.split('\n## 4.')[0]);
console.log(`\nnot read: ${[...unread.values()].reduce((a, v) => a + v.length, 0)} rows in ${unread.size} reasons; differs: ${differs.length}`);
