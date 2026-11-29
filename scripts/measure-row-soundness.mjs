// MEASURE: how sound are the rows each writer produces, and where do repeated rows come from?
// (Fable, 30 Nov 2026.) Evidence for plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md;
// the output is scripts/smoke-evidence/MEASURE-row-soundness-2026-11-30.md.
//
//   node --import ./scripts/alias-loader.mjs scripts/measure-row-soundness.mjs
//
// Reads only committed files: the two recordings and the two blocks files of 29 November. Three
// parts. 1: every row by who wrote it (the row's own markers on the saved sheet) against the
// end-of-sheet audit's defects and the lint's FAILs. 2: the same with catalog rows split out, how
// often a template was declined, and every open ask on the ledger. 3: repeated catalog rows, split
// by whether the row answers something the GM typed.
//
// The audit is a model's judgement, not ground truth. It flags print's own rows 2% of the time,
// which is what makes the gaps between writers meaningful.
import fs from 'fs';
import { TEMPLATES } from '@/tools/statblock-generator/reskin/templates.mjs';
import { execFileSync } from 'child_process';

// WHICH RUN TO MEASURE (1 December). The script first read the 29 November blocks files by name.
// Now: --blocks-gm, --blocks-canary, --check-gm, --check-canary name the files, and --tapes-at
// names the git ref the recordings are read from (default: the working tree). So a round can be
// measured before and after:
//   node --import ./scripts/alias-loader.mjs scripts/measure-row-soundness.mjs --tapes-at HEAD~3 \
//     --blocks-gm <old gm blocks> --blocks-canary <old canary blocks> --check-gm <old> --check-canary <old>
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const BLOCKS_GM = arg('--blocks-gm', 'scripts/smoke-evidence/BLOCKS-gm40-typed-changes-2026-11-29.md');
const BLOCKS_CANARY = arg('--blocks-canary', 'scripts/smoke-evidence/BLOCKS-the-forty-typed-changes-2026-11-29.md');
const CHECK_GM = arg('--check-gm', 'scripts/smoke-evidence/CHECK-gm40-typed-changes-2026-11-29.md');
const CHECK_CANARY = arg('--check-canary', 'scripts/smoke-evidence/CHECK-the-forty-typed-changes-2026-11-29.md');
const TAPES_AT = arg('--tapes-at', null);
const tapeFiles = (dirPath) => (TAPES_AT
  ? execFileSync('git', ['ls-tree', '--name-only', `${TAPES_AT}:${dirPath.replace(/\/$/, '')}`]).toString().trim().split('\n')
  : fs.readdirSync(dirPath));
const tapeText = (filePath) => (TAPES_AT ? execFileSync('git', ['show', `${TAPES_AT}:${filePath}`], { maxBuffer: 1e8 }).toString() : fs.readFileSync(filePath, 'utf8'));

console.log('\n===== 1. ROWS BY WHO WROTE THEM, AND BY FORM');
{
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/';
const sets = [['gm40-2026-11-25', BLOCKS_GM, CHECK_GM], ['baseline-2026-11-25', BLOCKS_CANARY, CHECK_CANARY]];
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();
const who = (r) => r.print ? 'print' : r.repairWrote ? 'written by the catch-up call' : r.authoredSeat || r.authored ? 'written by the one-row writer' : r.library ? 'stock row from the library' : r.template ? 'template row' : 'chassis / other';
const T = {}; const add = (k, f) => { T[k] ??= { rows: 0, defect: 0, high: 0, fail: 0, kinds: {} }; f(T[k]); };
const examples = [];
for (const [dir, blocks, check] of sets) {
  const md = fs.readFileSync(blocks, 'utf8').split(/\n---\n/); const lintFails = fs.readFileSync(check, 'utf8').split('\n').filter((l) => /· FAIL ·/.test(l));
  for (const f of tapeFiles(B + dir).sort()) {
    const t = JSON.parse(tapeText(B + dir + '/' + f)); const s = t.sheet?.sections ? t.sheet : t.sheet?.other_edition; if (!s?.sections) continue;
    const part = md.find((p) => new RegExp(`^## ${f.slice(0, 2)}-`, 'm').test(p)) ?? '';
    const defects = [...part.matchAll(/audit defect: (\w[\w ]*)\/"([^"]+)" \[([^\]]+)\] (\w+) (\w+) — ([^\n]*)/g)].map((m) => ({ sec: m[1], name: bare(m[2]), tag: m[3], sev: m[4], kind: m[5], why: m[6] }));
    for (const [sec, rs] of Object.entries(s.sections)) for (const r of rs) {
      if (/^Multiattack$|^Legendary Action Uses$/.test(bare(r.name))) continue;
      const form = sec === 'Traits' ? 'trait' : /Attack Roll/.test(r.text) ? 'attack' : /Saving Throw/.test(r.text) ? 'save' : sec === 'Reactions' ? 'reaction' : 'other action';
      const d = defects.filter((x) => x.name === bare(r.name)); const lf = lintFails.filter((l) => l.includes(`/${bare(r.name)}:`) || l.includes(`/${bare(r.name)} `));
      for (const k of [who(r), `${who(r)} · ${form}`]) add(k, (x) => { x.rows += 1; if (d.length) x.defect += 1; if (d.some((y) => y.sev === 'high')) x.high += 1; if (lf.length) x.fail += 1; for (const y of d) x.kinds[y.kind] = (x.kinds[y.kind] ?? 0) + 1; });
      if (who(r) === 'written by the one-row writer' && d.length) examples.push(`${dir.slice(0, 4)} ${f.slice(0, 2)} ${sec}/${bare(r.name)} [${form}] ${d[0].sev} ${d[0].kind}: ${d[0].why.slice(0, 150)}`);
    }
  }
}
const pct = (a, b) => (b ? Math.round((100 * a) / b) + '%' : '-');
for (const k of Object.keys(T).sort()) { const x = T[k]; console.log(`${k.padEnd(48)} rows ${String(x.rows).padStart(3)} | audit defect ${String(x.defect).padStart(2)} (${pct(x.defect, x.rows)}) | high ${String(x.high).padStart(2)} (${pct(x.high, x.rows)}) | lint FAIL ${x.fail} | ${Object.entries(x.kinds).sort((a, b) => b[1] - a[1]).map(([a, b]) => a + ':' + b).join(' ')}`); }
console.log('\none-row writer rows with a defect:'); for (const e of examples) console.log('  ' + e);

}

console.log('\n===== 2. CATALOG ROWS, THE TEMPLATE FUNNEL, AND THE OPEN ASKS');
{
const cite = new Map(TEMPLATES.map((t) => [t.id, !!t.cite]));
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/';
const sets = [['gm40-2026-11-25', BLOCKS_GM], ['baseline-2026-11-25', BLOCKS_CANARY]];
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();
const T = {}; const add = (k, d) => { T[k] ??= { rows: 0, flagged: 0, high: 0, rules: 0 }; T[k].rows += 1; if (d.length) T[k].flagged += 1; if (d.some((y) => y.sev === 'high')) T[k].high += 1; if (d.some((y) => !/^(weak|undelivered|misnamed)$/.test(y.kind))) T[k].rules += 1; };
const fit = { picked: 0, declined: 0, wroteInstead: 0, wroteNothing: 0, seats: 0 }; const open = [];
for (const [dir, blocks] of sets) {
  const md = fs.readFileSync(blocks, 'utf8').split(/\n---\n/);
  for (const f of tapeFiles(B + dir).sort()) {
    const t = JSON.parse(tapeText(B + dir + '/' + f)); const s = t.sheet?.sections ? t.sheet : t.sheet?.other_edition; if (!s?.sections) continue;
    const part = md.find((p) => new RegExp(`^## ${f.slice(0, 2)}-`, 'm').test(p)) ?? '';
    const defects = [...part.matchAll(/audit defect: (\w[\w ]*)\/"([^"]+)" \[([^\]]+)\] (\w+) (\w+) — /g)].map((m) => ({ name: bare(m[2]), sev: m[4], kind: m[5] }));
    for (const r of Object.values(s.sections).flat()) {
      if (/^Multiattack$/.test(bare(r.name))) continue; const d = defects.filter((x) => x.name === bare(r.name));
      const k = r.print ? '1 print' : r.template && !r.authored && !r.authoredSeat && !r.library ? (cite.get(r.template) ? '2 template with a print source' : String(r.template).startsWith('composed') ? '3b composed template' : '3 template invented for the engine') : r.library ? '4 stock library row' : (r.authored || r.authoredSeat || r.repairWrote) ? '5 written free by a call' : '0 body\'s built-in';
      add(k, d);
    }
    fit.seats += (part.match(/\[reskin\] signature idea \(/g) ?? []).length;
    fit.declined += (part.match(/closest refused/g) ?? []).length; fit.wroteInstead += (part.match(/seat authored the row:/g) ?? []).length; fit.wroteNothing += (part.match(/seat authored nothing:/g) ?? []).length;
    for (const e of (t.sheet.generation?.ledger ?? s.generation?.ledger ?? [])) if (e.status === 'open') open.push(`${dir.slice(0, 2)}${f.slice(0, 2)} [${e.reason}] ${String(e.asked?.mechanic ?? '-').padEnd(9)} "${e.clause}"`);
  }
}
const pct = (a, b) => (b ? Math.round((100 * a) / b) + '%' : '-');
for (const k of Object.keys(T).sort()) { const x = T[k]; console.log(`${k.slice(2).padEnd(34)} rows ${String(x.rows).padStart(3)} | flagged ${pct(x.flagged, x.rows).padStart(4)} | serious ${pct(x.high, x.rows).padStart(4)} | flagged for a rules reason ${pct(x.rules, x.rows).padStart(4)}`); }
console.log('\nseat ideas', fit.seats, '| fit declined a template', fit.declined, '| then the writer wrote a row', fit.wroteInstead, '| wrote nothing', fit.wroteNothing);
console.log('\nopen asks:', open.length); for (const o of open) console.log('  ' + o);

}

console.log('\n===== 3. REPEATED CATALOG ROWS: TYPED OR FILLER');
{
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/'; const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();
const by = {}; let typedRows = 0, fillerRows = 0, sheets = 0;
for (const d of ['gm40-2026-11-25', 'baseline-2026-11-25']) for (const f of tapeFiles(B + d).sort()) {
  const t = JSON.parse(tapeText(B + d + '/' + f)); const s = t.sheet?.sections ? t.sheet : t.sheet?.other_edition; if (!s?.sections) continue; sheets += 1;
  const ledger = t.sheet.generation?.ledger ?? s.generation?.ledger ?? []; const answering = new Set(ledger.filter((e) => e.row && (e.status === 'answered' || e.status === 'mismatch')).map((e) => e.row));
  for (const r of Object.values(s.sections).flat()) { if (!r.library || !r.template) continue;
    const typed = answering.has(bare(r.name)); (typed ? typedRows += 1 : fillerRows += 1);
    by[r.template] ??= { typed: 0, filler: 0, names: new Set(), texts: new Set() }; by[r.template][typed ? 'typed' : 'filler'] += 1; by[r.template].names.add(bare(r.name)); by[r.template].texts.add(String(r.text).replace(/\b(?:the|The) [a-z' -]{2,30}?(?= (?:has|can|makes|moves|regains|deals|is|targets|emits|exhales|lets|pulls|chooses|releases|gains)\b)/g, 'IT').replace(/\d+/g, 'N').slice(0, 80)); } }
console.log(`sheets ${sheets}; catalog rows ${typedRows + fillerRows}: answer something the GM typed ${typedRows}, filler nobody asked for ${fillerRows}`);
const rep = Object.entries(by).filter(([, x]) => x.typed + x.filler >= 2).sort((a, b) => (b[1].typed + b[1].filler) - (a[1].typed + a[1].filler));
let repTyped = 0, repFiller = 0; for (const [, x] of rep) { repTyped += x.typed; repFiller += x.filler; }
console.log(`templates that appear on 2+ sheets: ${rep.length}; their rows: typed ${repTyped}, filler ${repFiller}`);
for (const [k, x] of rep) console.log(`  ${k.padEnd(18)} on ${x.typed + x.filler} sheets (typed ${x.typed}, filler ${x.filler}) | names: ${[...x.names].slice(0, 4).join(' / ')}`);

}
