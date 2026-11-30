/**
 * PROBE: would the sort call catch a request credited to a row that does not do it? (Fable, 7 December.)
 *
 * Today the sort call (reskin/sort-asks.mjs) is shown only the typed requests that have NO row tied
 * to them. A request the engine tied to a row when it wrote the row — a named weapon that took the
 * whole clause, a one-row writer's row written "for" it — is never judged by anyone, and the judged
 * scoreboard says many of those rows do not do the request. This asks the sort, with its prompt
 * UNCHANGED, about every request of a sheet, and compares its verdict with the judge's and the
 * reader's.
 *
 * THE SHEET IT IS SHOWN is the finished sheet minus the rows the catch-up call wrote (`repairWrote`),
 * which is close to what the sort sees in the pipeline (it runs just before the catch-up call) but
 * not identical: later passes can also change rows. Said here because a probe fed an approximate
 * context measures the question, not the pipeline.
 *
 *   node --import ./scripts/alias-loader.mjs scripts/probe-sort-credited.mjs probe <out.json> [rolls=2] <run dir> [<run dir> …]
 *   node --import ./scripts/alias-loader.mjs scripts/probe-sort-credited.mjs score <out.json> <labels.json> <asks.json>
 * The run dirs are strict replays that carry `judged` (the harness since 7 December).
 */
import fs from 'fs'; import path from 'path';
import { buildSortPrompt, validateSort, rowsForSort } from '@/tools/statblock-generator/reskin/sort-asks.mjs';
const [mode, OUT, ...rest] = process.argv.slice(2);
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();

if (mode === 'probe') {
  const ROLLS = /^\d+$/.test(rest[0]) ? Number(rest.shift()) : 2;
  const cases = [];
  for (const D of rest) for (const f of fs.readdirSync(D).filter((x) => /^\d\d-.*\.json$/.test(x)).sort()) {
    const sh = JSON.parse(fs.readFileSync(path.join(D, f), 'utf8')); const s = sh.sections ? sh : sh.other_edition; if (!s?.sections || !Array.isArray(sh.judged)) continue;
    const md = fs.readFileSync(path.join(D, f.replace(/json$/, 'md')), 'utf8');
    const all = Object.entries(s.sections).flatMap(([sec, es]) => es.map((e) => ({ sec, ...e })));
    const before = Object.fromEntries(Object.entries(s.sections).map(([sec, es]) => [sec, es.filter((e) => !e.repairWrote)]));
    const led = sh.generation?.ledger ?? s.generation?.ledger ?? [];
    const requests = sh.judged.map((j) => { const e = led.find((x) => x.clause === j.request); const r = e?.row ? all.find((x) => bare(x.name) === bare(e.row)) : null;
      const kind = !r ? 'none' : r.repairWrote ? 'catch-up' : r.picked ? 'pick' : r.print ? 'print' : (r.weapon || r.part || r.feature) ? 'named weapon' : r.authoredSeat ? 'one-row writer' : r.template ? 'catalog' : 'body';
      return { text: j.request, engine: e?.status ?? null, boundBy: e?.boundBy ?? e?.reason ?? null, engineRow: e?.row ?? null, kind, judge: j.verdict, judgeRow: j.row }; });
    cases.push({ sheet: `${/gm40/.test(D) ? 'gm' : 'cn'}${f.slice(0, 2)}`, name: s.name, cr: s.cr, typed: /^\*\*Input:\*\* `(.*)`$/m.exec(md)?.[1] ?? '', rows: rowsForSort(before), requests });
  }
  const ask = async (prompt) => { const res = await fetch('http://localhost:5173/api/ai/deepseek', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'deepseek-flash', messages: [{ role: 'user', content: prompt }], thinking: { type: 'disabled' } }) });
    const js = await res.json(); return js?.choices?.[0]?.message?.content ?? ''; };
  const results = []; const queue = cases.flatMap((c) => Array.from({ length: ROLLS }, (_, r) => ({ c, r })));
  const worker = async () => { for (;;) { const it = queue.shift(); if (!it) return; let raw = ''; try { raw = await ask(buildSortPrompt({ name: it.c.name, cr: it.c.cr, typed: it.c.typed, rows: it.c.rows, requests: it.c.requests.map((q) => q.text) })); } catch (e) { raw = ''; }
    const v = validateSort(raw, { rows: it.c.rows, requests: it.c.requests.map((q) => q.text) });
    results.push({ sheet: it.c.sheet, roll: it.r + 1, sorted: v.map((x, k) => ({ ...it.c.requests[k], is: x.is, row: x.row, why: x.why, by: x.by })) });
    fs.writeFileSync(OUT, JSON.stringify({ cases: cases.length, results }, null, 1)); } };
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log('sheets', cases.length, 'calls', results.length, 'requests', cases.reduce((t, c) => t + c.requests.length, 0));
}

if (mode === 'score') {
  const { results } = JSON.parse(fs.readFileSync(OUT, 'utf8')); const labels = JSON.parse(fs.readFileSync(rest[0], 'utf8')); const asks = JSON.parse(fs.readFileSync(rest[1], 'utf8'));
  const labelOf = new Map(asks.flatMap((a) => a.requests.map((q) => [`${a.sheet}|${q.text}`, labels[q.id]?.truth ?? null])));
  const rolls = [...new Set(results.map((r) => r.roll))].sort();
  for (const roll of rolls) {
    const rows = results.filter((r) => r.roll === roll).flatMap((r) => r.sorted.map((x) => ({ ...x, sheet: r.sheet, reader: labelOf.get(`${r.sheet}|${x.text}`) ?? null })));
    console.log(`\n=== roll ${roll}: ${rows.length} requests`);
    // the requests the engine had tied to a row before the catch-up call, by the kind of row
    for (const kind of ['named weapon', 'one-row writer', 'catalog', 'body', 'print', 'pick', 'catch-up', 'none']) {
      const xs = rows.filter((x) => x.kind === kind); if (!xs.length) continue;
      const cell = (is, j) => xs.filter((x) => x.is === is && x.judge === j).length;
      console.log(`  ${kind.padEnd(15)} (${String(xs.length).padStart(2)})  sort on_sheet: judge yes ${cell('on_sheet', 'yes')} part ${cell('on_sheet', 'part')} no ${cell('on_sheet', 'no')}  |  needs_row: yes ${cell('needs_row', 'yes')} part ${cell('needs_row', 'part')} no ${cell('needs_row', 'no')}  |  not_a_row: ${xs.filter((x) => x.is === 'not_a_row').length}`);
    }
    const tied = rows.filter((x) => ['named weapon', 'one-row writer', 'catalog', 'body', 'print'].includes(x.kind));
    const sameRow = tied.filter((x) => x.is === 'on_sheet' && bare(x.row) === bare(x.engineRow)).length;
    console.log(`  of ${tied.length} requests the engine tied to a row it did not get from the pick or the catch-up call: the sort says on_sheet ${tied.filter((x) => x.is === 'on_sheet').length} (the same row ${sameRow}), needs_row ${tied.filter((x) => x.is === 'needs_row').length}, not_a_row ${tied.filter((x) => x.is === 'not_a_row').length}`);
    const wouldReopen = tied.filter((x) => x.is === 'needs_row');
    console.log(`  REOPENED by the sort (${wouldReopen.length}): reader says yes ${wouldReopen.filter((x) => x.reader === 'yes').length}, part ${wouldReopen.filter((x) => x.reader === 'part').length}, no ${wouldReopen.filter((x) => x.reader === 'no').length}; judge says yes ${wouldReopen.filter((x) => x.judge === 'yes').length}, part ${wouldReopen.filter((x) => x.judge === 'part').length}, no ${wouldReopen.filter((x) => x.judge === 'no').length}`);
    const kept = tied.filter((x) => x.is === 'on_sheet');
    console.log(`  KEPT by the sort (${kept.length}): reader says yes ${kept.filter((x) => x.reader === 'yes').length}, part ${kept.filter((x) => x.reader === 'part').length}, no ${kept.filter((x) => x.reader === 'no').length}`);
    if (roll === rolls[0]) for (const x of wouldReopen) console.log(`     reopen ${x.sheet} [${x.kind}; reader ${x.reader}; judge ${x.judge}] "${x.text.slice(0, 50)}" (was ${x.engineRow}) — ${x.why.slice(0, 90)}`);
    if (roll === rolls[0]) for (const x of kept.filter((y) => y.reader !== 'yes')) console.log(`     KEPT but reader ${x.reader} ${x.sheet} [${x.kind}] "${x.text.slice(0, 50)}" -> ${x.row} — ${x.why.slice(0, 80)}`);
  }
}
