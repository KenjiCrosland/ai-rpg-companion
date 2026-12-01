/**
 * READ WHAT THE CREDIT CHECK DID (work order of 8 December, plans/HANDOFF-a-credit-is-checked-by-a-call-2026-12-08.md).
 *
 *   node scripts/read-credit-check.mjs <arms log>
 *
 * The log is read-arm-rolls.mjs's format: "<arm> <recording> <sheet number> r<roll> ok=<n> <run dir>".
 * For every rolled sheet it lists the requests the check reopened (from the trace), what the catch-up
 * call then wrote for each (the row in full, read off the finished sheet), how the ledger and the
 * end-of-sheet judge ended for that request, and the audit's complaints on those rows. Per arm it
 * totals the requests reopened, answered by a new row, and the judged verdicts on them.
 */
import fs from 'fs'; import path from 'path';
const lines = fs.readFileSync(process.argv[2], 'utf8').trim().split('\n').filter((l) => / r\d /.test(l));
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();
const tot = {};
for (const l of lines) {
  const [arm, rec, n, r, , dir] = l.split(' ');
  const t = (tot[arm] ??= { rolls: 0, reopened: 0, newRow: 0, judged: { yes: 0, part: 0, no: 0, none: 0 }, audit: 0, high: 0, checks: 0, checkFailed: 0 });
  const d = dir && fs.existsSync(dir) ? dir : null;
  const jf = d ? fs.readdirSync(d).find((x) => /^01-.*\.json$/.test(x)) : null;
  if (!jf) { console.log(`${arm} ${rec.slice(0, 4)}/${n} ${r}: NO SHEET`); continue; }
  t.rolls += 1;
  const sh = JSON.parse(fs.readFileSync(path.join(d, jf), 'utf8')); const s = sh.sections ? sh : sh.other_edition;
  const md = fs.readFileSync(path.join(d, jf.replace(/json$/, 'md')), 'utf8');
  if (/\[reskin\] credit check: /.test(md)) t.checks += 1;
  if (/\[reskin\] credit check failed/.test(md)) t.checkFailed += 1;
  const reopened = [...md.matchAll(/\[reskin\] credit check reopened: "([^"]+)" — ([^\n]*)/g)].map((m) => ({ text: m[1], rest: m[2] }));
  if (!reopened.length) continue;
  console.log(`\n== ${arm} ${rec.slice(0, 4)}/${String(n).padStart(2, '0')} ${r} ${s.name}`);
  const rows = Object.entries(s.sections).flatMap(([sec, es]) => es.map((e) => ({ sec, ...e })));
  const led = sh.generation?.ledger ?? s.generation?.ledger ?? [];
  for (const q of reopened) {
    t.reopened += 1;
    const e = led.find((x) => x.clause === q.text);
    const j = (sh.judged ?? []).find((x) => x.request === q.text);
    if (j) t.judged[j.verdict ?? 'none'] += 1;
    const row = e?.row ? rows.find((x) => bare(x.name) === bare(e.row)) : null;
    const fresh = row && row.repairWrote;
    if (fresh) t.newRow += 1;
    const defects = row ? [...md.matchAll(new RegExp(`audit defect: [^\\n]*"${bare(row.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^\\n]*`, 'g'))].map((m) => m[0]) : [];
    t.audit += defects.length; t.high += defects.filter((x) => / high /.test(x)).length;
    console.log(`   REOPENED "${q.text}" — ${q.rest.slice(0, 160)}`);
    console.log(`     ledger: ${e?.status ?? '?'}${e?.reason ? ` (${e.reason})` : ''}${e?.row ? ` -> ${e.row}` : ''} | judged at the end: ${j?.verdict ?? '-'}${j?.missing ? ` — ${j.missing.slice(0, 100)}` : ''}`);
    if (fresh) console.log(`     NEW ROW ${row.sec}/${row.name}: ${String(row.text).replace(/\s+/g, ' ')}`);
    for (const x of defects) console.log(`     ${x.replace('[reskin] ', '').slice(0, 260)}`);
  }
}
console.log('\nPER ARM:');
for (const [arm, t] of Object.entries(tot)) console.log(`  ${arm.padEnd(7)} rolls ${t.rolls} | checks made ${t.checks} (failed ${t.checkFailed}) | requests reopened ${t.reopened}, answered by a new catch-up row ${t.newRow} | judged at the end on the reopened: yes ${t.judged.yes}, part ${t.judged.part}, no ${t.judged.no}${t.judged.none ? `, none ${t.judged.none}` : ''} | audit complaints on their rows ${t.audit} (${t.high} high)`);
