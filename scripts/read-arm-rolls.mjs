// READ THE ROLLS OF AN ARMS LOG (Fable, 5 Dec 2026): the ledger of each rolled sheet, the picks that
// landed, who wrote each answering row, and the audit's complaints, per sheet and as means per arm.
// Evidence: scripts/smoke-evidence/MEASURE-arms-2026-12-05.md. A rolled sheet that carries the judge's
// verdicts (`judged`, written by the harness since 7 December) is reported yes / part / no beside the ledger.
//   node scripts/read-arm-rolls.mjs <arms log>
// A log line is "<arm> <recording> <sheet number> r<roll> ok=<0|1> <smoke-out dir>", as written by a
// loop of `node scripts/smoke-statblock.mjs <batch> --replay <recording> --only N --live-from <call>`
// (the baseline) or `… --only N --arm <name>` (a change made at the harness, scripts/lib/arms.mjs).
import fs from 'fs'; import path from 'path';
const ROOT = process.cwd(); const lines = fs.readFileSync(process.argv[2], 'utf8').trim().split('\n').filter((l) => !l.startsWith('ARM_DONE'));
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();
const rows = []; 
for (const l of lines) { const [arm, rec, n, r, ok, dir] = l.split(' '); const key = `${rec.slice(0, 4)}/${String(n).padStart(2, '0')}`;
  const d = path.join(ROOT, dir ?? ''); const jf = dir && fs.existsSync(d) ? fs.readdirSync(d).find((x) => /^01-.*\.json$/.test(x)) : null;
  if (!jf) { rows.push({ arm, key, r, failed: true }); continue; }
  const sheet = JSON.parse(fs.readFileSync(path.join(d, jf))); const s = sheet.sections ? sheet : sheet.other_edition; const md = fs.readFileSync(path.join(d, jf.replace(/json$/, 'md')), 'utf8');
  const led = (sheet.generation?.ledger ?? s.generation?.ledger ?? []).filter((e) => e.status !== 'header' && e.kind !== 'fact');
  const all = Object.values(s.sections).flat();
  const c = { answered: 0, mismatch: 0, open: 0, not_a_row: 0 }; for (const e of led) c[e.status] = (c[e.status] ?? 0) + 1;
  const who = (row) => (!row ? '-' : row.picked ? 'pick' : row.print ? 'print' : row.repairWrote ? 'catch-up' : (row.authored || row.authoredSeat) ? 'freehand' : row.template ? 'catalog' : 'body');
  const detail = led.map((e) => { const row = e.row ? all.find((x) => bare(x.name) === bare(e.row)) : null; return `${e.status === 'answered' ? '✓' : e.status === 'mismatch' ? '≠' : e.status === 'open' ? '○' : '·'}${row ? `[${who(row)}${row.template ? `:${row.template}` : ''}]` : ''}`; });
  const defects = [...md.matchAll(/audit defect: [^\n]*? (high|medium|low) /g)].map((m) => m[1]);
  const confirmed = [...md.matchAll(/\[reskin\] (?:pick confirmed|picked from the catalog): \w+ — "([^"]+)" -> ([a-z0-9-]+)/g)].map((m) => m[2]);
  // THE JUDGED SCOREBOARD (7 December): present when the harness ran the judge on this sheet
  const jc = Array.isArray(sheet.judged) ? { jyes: sheet.judged.filter((j) => j.verdict === 'yes').length, jpart: sheet.judged.filter((j) => j.verdict === 'part').length, jno: sheet.judged.filter((j) => j.verdict === 'no').length, judged: true } : { jyes: 0, jpart: 0, jno: 0, judged: false };
  rows.push({ arm, key, r, name: s.name ?? sheet.name, ...c, ...jc, high: defects.filter((x) => x === 'high').length, defects: defects.length, rowsN: all.length, picks: [...new Set(confirmed)], detail: detail.join(' '), requests: led.map((e) => String(e.clause).slice(0, 22)) });
}
const keys = [...new Set(rows.map((x) => x.key))]; const arms = [...new Set(rows.map((x) => x.arm))];
for (const k of keys) { console.log(`\n== ${k} ${rows.find((x) => x.key === k && x.name)?.name ?? ''}`); console.log('   requests: ' + (rows.find((x) => x.key === k && x.requests)?.requests ?? []).join(' | '));
  for (const a of arms) for (const x of rows.filter((y) => y.key === k && y.arm === a)) console.log(x.failed ? `   ${a} ${x.r} FAILED` : `   ${a.padEnd(5)} ${x.r} answered ${x.answered} mismatch ${x.mismatch} open ${x.open} not-a-row ${x.not_a_row}${x.judged ? ` | judged yes ${x.jyes} part ${x.jpart} no ${x.jno}` : ''} | audit ${x.defects} (${x.high} high) | rows ${x.rowsN} | picks ${x.picks.join(',') || '-'} | ${x.detail}`); }
console.log('\nTOTALS over the rolls that finished (mean per roll of the six sheets):');
for (const a of arms) { const xs = rows.filter((y) => y.arm === a && !y.failed); const sum = (f) => xs.reduce((t, y) => t + y[f], 0); const perRoll = (f) => (sum(f) / xs.length * keys.length).toFixed(1);
  console.log(`   ${a.padEnd(5)} rolls ${xs.length} | answered ${perRoll('answered')} | mismatch ${perRoll('mismatch')} | open ${perRoll('open')} | not-a-row ${perRoll('not_a_row')}${xs.some((y) => y.judged) ? ` | judged yes ${perRoll('jyes')} part ${perRoll('jpart')} no ${perRoll('jno')} (rolls with a judge: ${xs.filter((y) => y.judged).length})` : ''} | audit complaints ${perRoll('defects')} (${perRoll('high')} high)`); }
