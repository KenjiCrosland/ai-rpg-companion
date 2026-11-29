// MEASURE AND PROBE: which typed requests reach the catch-up (repair) call, and can one call sort
// the ones that have no row? (Fable, 30 Nov 2026.) Evidence for
// plans/HANDOFF-a-call-sorts-the-open-requests-2026-12-01.md; results in
// scripts/smoke-evidence/PROBE-sort-open-requests-2026-12-01.md.
//
//   node scripts/probe-sort-open-requests.mjs funnel
//   node scripts/probe-sort-open-requests.mjs sort /tmp/sort.json 3        LIVE, dev server up
//   node scripts/probe-sort-open-requests.mjs sort /tmp/sort.json 3 show   print one prompt and stop
//
// funnel: for each typed request still open on the ledger at the end, was it handed to the repair
//         call, and if not, was the call already full (it takes two) or was the request kept out
//         before that? Read off the committed blocks files and recordings.
// sort:   per sheet, the requests with no row tied to them by the engine's own join, and the sheet's
//         rows without the ones the repair call wrote; the model sorts each as on_sheet, not_a_row
//         or needs_row. The prompt has no example. `buildPrompt` is the prompt the work order asks
//         Opus to move into src unchanged.
import fs from 'fs';
const mode = process.argv[2]; process.argv.splice(2, 1);

if (mode === 'funnel') {
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/';
const sets = [['gm40-2026-11-25', 'scripts/smoke-evidence/BLOCKS-gm40-typed-changes-2026-11-29.md', 'G'], ['baseline-2026-11-25', 'scripts/smoke-evidence/BLOCKS-the-forty-typed-changes-2026-11-29.md', 'C']];
const T = { sheets: 0, exact: 0, ran: 0, handed: 0, openEnd: 0, openHanded: 0, openNotHandedCap: 0, openNotHandedWord: 0, owed: 0 }; const rows = []; const out = { answered: 0, wrote: 0, nothing: 0 };
for (const [dir, blocks, tag] of sets) { const md = fs.readFileSync(blocks, 'utf8').split(/\n---\n/);
  for (const f of fs.readdirSync(B + dir).sort()) { const t = JSON.parse(fs.readFileSync(B + dir + '/' + f)); const s = t.sheet?.sections ? t.sheet : t.sheet?.other_edition; if (!s?.sections) continue; T.sheets += 1;
    const part = md.find((p) => new RegExp(`^## ${f.slice(0, 2)}-`, 'm').test(p)) ?? ''; const g = t.sheet.generation ?? s.generation ?? {};
    const pathK = g.pipeline?.path ?? ''; if (pathK === 'exact') { T.exact += 1; continue; }
    const closed = pathK === 'twist' || pathK === 'class_npc';
    const owed = (g.clauses ?? []).filter((c) => (closed ? ['mechanical', 'descriptive'] : ['mechanical']).includes(c.kind) && !c.head && !c.polarity); T.owed += owed.length;
    const m = /\[reskin\] repair: (\d+) clause\(s\) with no row — (.*?); one targeted call/.exec(part); const handed = m ? [...m[2].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
    if (m) { T.ran += 1; T.handed += handed.length; const a = /repair answer: attacks (\d+), saves (\d+), traits (\d+), reactions (\d+), answered (\[.*?\]), unplaced/.exec(part); if (a) { const wrote = Number(a[1]) + Number(a[2]) + Number(a[3]) + Number(a[4]); out.wrote += wrote; out.answered += (a[5].match(/"clause"/g) ?? []).length; if (!wrote && a[5] === '[]') out.nothing += 1; } }
    const open = (g.ledger ?? []).filter((e) => e.status === 'open' && e.kind !== 'fact');
    for (const e of open) { T.openEnd += 1; const was = handed.includes(e.clause);
      if (was) T.openHanded += 1; else if (handed.length >= 2) T.openNotHandedCap += 1; else T.openNotHandedWord += 1;
      rows.push(`${tag}${f.slice(0, 2)} ${was ? 'handed, still open     ' : handed.length >= 2 ? 'kept out by the cap of 2' : 'kept out by the word match'} «${e.clause.slice(0, 60)}»${was ? '' : `   (repair got: ${handed.map((h) => h.slice(0, 28)).join(' | ') || 'nothing — it did not run'})`}`); } } }
console.log(JSON.stringify(T)); console.log('repair outcomes over', T.ran, 'runs: rows written', out.wrote, '| clauses it credited to an existing row', out.answered, '| runs that wrote and credited nothing', out.nothing);
for (const r of rows.sort()) console.log('  ' + r);

}

if (mode === 'sort') {
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/'; const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();
const ROLLS = Number(process.argv[3] ?? 2); const OUT = process.argv[2];
const jobs = [];
for (const [dir, tag] of [['gm40-2026-11-25', 'G'], ['baseline-2026-11-25', 'C']]) for (const f of fs.readdirSync(B + dir).sort()) {
  const t = JSON.parse(fs.readFileSync(B + dir + '/' + f)); const s = t.sheet?.sections ? t.sheet : t.sheet?.other_edition; if (!s?.sections) continue;
  const g = t.sheet.generation ?? s.generation ?? {}; const pathK = g.pipeline?.path ?? ''; if (pathK === 'exact') continue;
  const closed = pathK === 'twist' || pathK === 'class_npc';
  const rows = Object.entries(s.sections).flatMap(([sec, rs]) => rs.filter((r) => !r.repairWrote && !/^Legendary Action Uses/.test(r.name)).map((r) => ({ sec, name: bare(r.name), text: String(r.text).replace(/\s+/g, ' '), clause: r.clause ?? null, ids: [r.clauseId, ...(r.clauseIds ?? [])].filter(Boolean).map(String) })));
  const owed = (g.clauses ?? []).filter((c) => (closed ? ['mechanical', 'descriptive'] : ['mechanical']).includes(c.kind) && !c.head && !c.polarity);
  const unbound = owed.filter((c) => !rows.some((r) => r.clause === c.text || (c.id && r.ids.includes(String(c.id)))));
  if (!unbound.length) continue;
  jobs.push({ id: tag + f.slice(0, 2), name: s.name, cr: s.cr, typed: [t.input?.name, t.input?.description].filter(Boolean).join(' — '), rows, unbound: unbound.map((c) => c.text), owed: owed.length });
}
const buildPrompt = (j) => `A game master typed a monster and the sheet below was built from it. Some things they typed have no ability tied to them yet. Sort each one. You are not writing anything.

MONSTER: ${j.name} (CR ${j.cr})
THE GM TYPED — the only text a "quote" may draw on: "${j.typed.replace(/"/g, "'")}"

THE SHEET'S ABILITIES:
${j.rows.map((r) => `- ${r.name} [${r.sec}]: ${r.text.slice(0, 420)}`).join('\n')}

THE THINGS TO SORT:
${j.unbound.map((c, i) => `${i + 1}. "${c.replace(/"/g, "'")}"`).join('\n')}

Answer with JSON only:
{"sorted": [{"n": <the number>, "is": "<on_sheet | not_a_row | needs_row>", "row": "<when on_sheet: the name of the ability above that does it, exactly; otherwise \\"\\">", "why": "<a few plain words>"}]}

- on_sheet: an ability listed above already does this thing at the table. Name it. An ability that merely shares a word or a mood with it does not count.
- not_a_row: nothing an ability could do — the creature's story, look, name, kind, personality, its place in the adventure, advice to you about the encounter, or a fact that belongs at the top of the sheet.
- needs_row: something the creature does or has at the table that no ability above does yet.
Give one entry for every number.`;
if (process.argv[4] === 'show') { const j = jobs.find((x) => x.id === 'G22') ?? jobs[0]; console.log(buildPrompt(j)); console.log('\njobs', jobs.length, 'clauses', jobs.reduce((a, j) => a + j.unbound.length, 0)); process.exit(0); }
const ask = async (prompt) => { const res = await fetch('http://localhost:5173/api/ai/deepseek', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'deepseek-flash', messages: [{ role: 'system', content: 'You are an assistant Game Master.' }, { role: 'user', content: prompt }], thinking: { type: 'disabled' } }), signal: AbortSignal.timeout(120000) });
  const js = await res.json(); const text = js?.choices?.[0]?.message?.content ?? ''; const m = /\{[\s\S]*\}/.exec(text); try { return JSON.parse(m ? m[0] : text); } catch { return { _unparsed: text.slice(0, 100) }; } };
const results = []; const queue = jobs.flatMap((j) => Array.from({ length: ROLLS }, (_, r) => ({ j, r })));
const worker = async () => { for (;;) { const it = queue.shift(); if (!it) return; let ans; try { ans = await ask(buildPrompt(it.j)); } catch (e) { ans = { _err: String(e) }; }
  const sorted = Array.isArray(ans.sorted) ? ans.sorted : [];
  it.j.unbound.forEach((c, i) => { const e = sorted.find((x) => Number(x.n) === i + 1); const rowOk = e?.is === 'on_sheet' ? it.j.rows.some((r) => r.name.toLowerCase() === bare(e.row).toLowerCase()) : null;
    results.push({ id: it.j.id, roll: it.r + 1, clause: c, is: e?.is ?? (ans._err || ans._unparsed ? 'ERR' : 'MISSING'), row: e?.row ?? '', rowOk, why: e?.why ?? '' }); });
  fs.writeFileSync(OUT, JSON.stringify({ results }, null, 1)); } };
await Promise.all(Array.from({ length: 8 }, worker));
console.log('sheets', jobs.length, 'clauses', jobs.reduce((a, j) => a + j.unbound.length, 0), 'answers', results.length, 'errors', results.filter((r) => r.is === 'ERR' || r.is === 'MISSING').length);

}
