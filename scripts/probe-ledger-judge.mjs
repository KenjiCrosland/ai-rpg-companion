/**
 * PROBE: can a call say whether the finished sheet does what the GM typed? (Fable, 7 December.)
 *
 * The scoreboard every round is judged by is `generation.ledger`: each typed request is "answered",
 * "mismatch" or "open". Today a request is tied to a row mostly by shared words (`anchor`) and the
 * row's timing is then read off its wording by a regex (`rowWhen` / `rowOften`). The ledger changes
 * no row and nothing in the app reads it; it is our measuring instrument. This probe asks whether a
 * call, shown the typed text, the requests and the finished sheet, judges them better.
 *
 *   node scripts/probe-ledger-judge.mjs gather <out asks.json> <run dir> [<run dir> …]
 *   node scripts/probe-ledger-judge.mjs show   <asks.json>                       (prints one prompt)
 *   node scripts/probe-ledger-judge.mjs probe  <asks.json> <out answers.json> [rolls=2]   (dev server must be up)
 *   node scripts/probe-ledger-judge.mjs score  <asks.json> <answers.json> <labels.json>
 *
 * THE PROMPT'S EXAMPLES ARE NOT FROM THE MEASURED SET. The first draft quoted five of the requests
 * being judged, which would have handed the call their answers; they were replaced before any run.
 *
 * `labels.json` is a reader's own verdict per request id: "yes" (a row, or the sheet's facts, does
 * what was typed), "part" (does the main thing another way, or leaves part of it out), "no" (nothing
 * on the sheet does it). Evidence: scripts/smoke-evidence/PROBE-ledger-judge-2026-12-07.md.
 */
import fs from 'fs'; import path from 'path';
import { buildJudgePrompt } from './lib/judge.mjs'; // ONE COPY of the prompt: the harness's judge is this probe's, moved (7 December)
export { buildJudgePrompt };

const [mode, ASKS, ...rest] = process.argv.slice(2);
const bare = (n) => String(n ?? '').replace(/ \[[A-Za-z ]+\]$/, '').replace(/ \(.*\)$/, '').trim(); // the call copies the " [Section]" tag it was shown


if (mode === 'gather') {
  const OUT = ASKS; const out = [];
  for (const D of rest) for (const f of fs.readdirSync(D).filter((x) => /^\d\d-.*\.json$/.test(x)).sort()) {
    const sh = JSON.parse(fs.readFileSync(path.join(D, f), 'utf8')); const s = sh.sections ? sh : sh.other_edition; if (!s?.sections) continue;
    const led = (sh.generation?.ledger ?? s.generation?.ledger ?? []).filter((e) => e.status !== 'header' && e.kind !== 'fact');
    const asks = led.filter((e) => e.status !== 'not_a_row'); if (!asks.length) continue;
    const md = fs.readFileSync(path.join(D, f.replace(/json$/, 'md')), 'utf8');
    const tag = /gm40/.test(D) ? 'gm' : 'cn'; let n = 0;
    out.push({ sheet: `${tag}${f.slice(0, 2)}`, file: path.join(D, f), name: s.name, cr: s.cr, size: s.size, type: s.type, ac: s.ac, ac_gear: s.ac_gear ?? '', hp: s.hp, speed: s.speed, senses: s.senses ?? '', languages: s.languages ?? '', immunities: s.immunities ?? s.damage_immunities ?? '', resistances: s.resistances ?? s.damage_resistances ?? '',
      input: /^\*\*Input:\*\* `(.*)`$/m.exec(md)?.[1] ?? s.monsterDescription ?? '',
      rows: Object.entries(s.sections).flatMap(([sec, es]) => (es ?? []).map((e) => ({ sec, name: e.name, text: String(e.text ?? '').replace(/\s+/g, ' ').trim() }))),
      // ids number every ledger entry of the sheet, not_a_row included, so they match the hand labels
      requests: led.map((e, i) => ({ e, i })).filter(({ e }) => e.status !== 'not_a_row').map(({ e, i }) => ({ id: `${tag}${f.slice(0, 2)}.${i + 1}`, text: e.clause, engine: e.status, boundBy: e.boundBy ?? null, engineRow: e.row ?? null, detail: e.detail ?? e.reason ?? null })) });
    n += 1;
  }
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  console.log('sheets with requests', out.length, '| requests', out.reduce((t, a) => t + a.requests.length, 0));
}

if (mode === 'show') { const asks = JSON.parse(fs.readFileSync(ASKS, 'utf8')); const p = buildJudgePrompt(asks.find((a) => a.requests.length > 2) ?? asks[0]); console.log(p, '\nchars', p.length); }

if (mode === 'probe') {
  const asks = JSON.parse(fs.readFileSync(ASKS, 'utf8')); const OUT = rest[0]; const ROLLS = Number(rest[1] ?? 2);
  const ask = async (prompt) => { const res = await fetch('http://localhost:5173/api/ai/deepseek', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'deepseek-flash', messages: [{ role: 'user', content: prompt }], temperature: Number(process.env.JUDGE_TEMPERATURE ?? 1) }) });
    const js = await res.json(); const text = js?.choices?.[0]?.message?.content ?? ''; const m = /\{[\s\S]*\}/.exec(text); try { return JSON.parse(m ? m[0] : text); } catch { return { _unparsed: text.slice(0, 120) }; } };
  const results = []; const queue = asks.flatMap((a) => Array.from({ length: ROLLS }, (_, r) => ({ a, r })));
  const worker = async () => { for (;;) { const it = queue.shift(); if (!it) return; let ans; try { ans = await ask(buildJudgePrompt(it.a)); } catch (e) { ans = { _err: String(e) }; }
    const names = new Set(it.a.rows.map((r) => bare(r.name)));
    const judged = it.a.requests.map((q, k) => { const j = (ans.judged ?? []).find((x) => Number(x?.request) === k + 1) ?? {};
      const row = j.row && j.row !== 'none' ? String(j.row) : null;
      // THE ENGINE'S CHECKS, as the build would make them: a verdict from the three, a row that is on the sheet
      return { id: q.id, verdict: ['yes', 'part', 'no'].includes(j.verdict) ? j.verdict : null, row, rowOnSheet: row ? names.has(bare(row)) : null, missing: String(j.missing ?? '') }; });
    results.push({ sheet: it.a.sheet, roll: it.r + 1, judged, err: ans._err ?? ans._unparsed ?? null });
    fs.writeFileSync(OUT, JSON.stringify({ done: results.length, total: queue.length + results.length, results }, null, 1)); } };
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log('done', results.length, 'errors', results.filter((r) => r.err).length);
}

if (mode === 'score') {
  const asks = JSON.parse(fs.readFileSync(ASKS, 'utf8')); const { results } = JSON.parse(fs.readFileSync(rest[0], 'utf8')); const labels = JSON.parse(fs.readFileSync(rest[1], 'utf8'));
  const reqs = asks.flatMap((a) => a.requests.map((q) => ({ ...q, sheet: a.sheet })));
  const truth = (id) => labels[id]?.truth ?? null;
  // 1. the engine's ledger against the reader
  const tab = (rowsOf, colOf, rowsL, colsL, title) => { console.log(`\n${title}`); console.log(''.padEnd(22) + colsL.map((c) => c.padStart(7)).join('')); for (const r of rowsL) console.log(String(r).padEnd(22) + colsL.map((c) => String(reqs.filter((q) => rowsOf(q) === r && colOf(q) === c).length).padStart(7)).join('')); };
  tab((q) => q.engine, (q) => truth(q.id), ['answered', 'mismatch', 'open'], ['yes', 'part', 'no'], "THE ENGINE'S LEDGER (rows) against the reader (columns)");
  const engineRight = reqs.filter((q) => (q.engine === 'answered' && truth(q.id) === 'yes') || (q.engine === 'mismatch' && truth(q.id) === 'part') || (q.engine === 'open' && truth(q.id) === 'no')).length;
  const engineLoose = reqs.filter((q) => (q.engine === 'answered' && truth(q.id) === 'yes') || (q.engine !== 'answered' && truth(q.id) !== 'yes')).length;
  console.log(`engine agrees with the reader: ${engineRight} of ${reqs.length} three-way (answered=yes, mismatch=part, open=no); ${engineLoose} of ${reqs.length} two-way (answered=yes against anything else)`);
  // 2. the call against the reader, per roll
  const rolls = [...new Set(results.map((r) => r.roll))].sort();
  for (const roll of rolls) {
    const v = new Map(results.filter((r) => r.roll === roll).flatMap((r) => r.judged.map((j) => [j.id, j])));
    const got = (q) => v.get(q.id)?.verdict ?? 'none';
    tab(got, (q) => truth(q.id), ['yes', 'part', 'no', 'none'], ['yes', 'part', 'no'], `THE CALL, roll ${roll} (rows) against the reader (columns)`);
    const three = reqs.filter((q) => got(q) === truth(q.id)).length; const two = reqs.filter((q) => (got(q) === 'yes') === (truth(q.id) === 'yes')).length;
    const names = new Map(asks.map((x) => [x.sheet, new Set(x.rows.map((r) => bare(r.name)))]));
    const badRow = reqs.filter((q) => { const j = v.get(q.id); return j?.row && !names.get(q.sheet).has(bare(j.row)); }).length; const unanswered = reqs.filter((q) => !v.get(q.id)?.verdict).length;
    console.log(`call agrees with the reader: ${three} of ${reqs.length} three-way; ${two} of ${reqs.length} two-way | named a row not on the sheet: ${badRow} | no verdict: ${unanswered}`);
  }
  // 3. roll against roll, and where the call and the reader part
  if (rolls.length >= 2) { const a = new Map(results.filter((r) => r.roll === rolls[0]).flatMap((r) => r.judged.map((j) => [j.id, j.verdict]))); const b = new Map(results.filter((r) => r.roll === rolls[1]).flatMap((r) => r.judged.map((j) => [j.id, j.verdict])));
    console.log(`\nroll ${rolls[0]} and roll ${rolls[1]} give the same verdict on ${reqs.filter((q) => a.get(q.id) === b.get(q.id)).length} of ${reqs.length}`); }
  if (rolls.length >= 3) { const maj = (q) => { const c = {}; for (const r of results) for (const j of r.judged) if (j.id === q.id) c[j.verdict] = (c[j.verdict] ?? 0) + 1; const top = Object.entries(c).sort((x, y) => y[1] - x[1]); return top[0][1] >= 2 ? top[0][0] : 'part'; };
    tab(maj, (q) => truth(q.id), ['yes', 'part', 'no'], ['yes', 'part', 'no'], 'THE CALL, majority of the rolls (rows) against the reader (columns)');
    console.log(`majority agrees with the reader: ${reqs.filter((q) => maj(q) === truth(q.id)).length} of ${reqs.length} three-way; ${reqs.filter((q) => (maj(q) === 'yes') === (truth(q.id) === 'yes')).length} of ${reqs.length} two-way`);
    const by = {}; for (const q of reqs) { const k = `${q.engine}/${q.boundBy ?? '-'}`; (by[k] ??= { yes: 0, part: 0, no: 0 })[truth(q.id)] += 1; }
    console.log('\nTHE ENGINE\'S ENTRIES BY HOW THE ROW WAS TIED, against the reader:'); for (const [k, c] of Object.entries(by).sort()) console.log(`  ${k.padEnd(20)} yes ${c.yes}  part ${c.part}  no ${c.no}`); }
  console.log('\nWHERE THE CALL AND THE READER PART (any roll):');
  for (const q of reqs) { const vs = results.flatMap((r) => r.judged.filter((j) => j.id === q.id)); if (vs.every((j) => j.verdict === truth(q.id))) continue;
    console.log(`  ${q.id} "${q.text.slice(0, 60)}" reader ${truth(q.id)} | engine ${q.engine} | call ${vs.map((j) => `${j.verdict}${j.row ? `→${j.row.slice(0, 22)}` : ''}`).join(', ')}${vs.find((j) => j.missing)?.missing ? ` — "${vs.find((j) => j.missing).missing.slice(0, 90)}"` : ''}`); }
}

// SCORE THE JUDGE AS RECORDED ON THE TAPES (7 December, the scoreboard order's §5.2).
//   node scripts/probe-ledger-judge.mjs score-tapes <asks.json> <labels.json> <recording dir> [<recording dir> …]
// The hand labels are keyed by the probe's ids; a request is matched to its label by sheet and exact
// text, so a sheet whose requests changed since the labels were written is scored only where the text
// still matches, and the rest are reported as unlabelled rather than guessed.
if (mode === 'score-tapes') {
  const { validateJudge, judgeInput } = await import('./lib/judge.mjs');
  const { familyOf } = await import('./lib/tape.mjs');
  const asks = JSON.parse(fs.readFileSync(ASKS, 'utf8')); const labels = JSON.parse(fs.readFileSync(rest[0], 'utf8'));
  const labelOf = new Map(asks.flatMap((a) => a.requests.map((q) => [`${a.sheet}|${q.text}`, labels[q.id]?.truth ?? null])));
  const rows = []; let tapes = 0; let withJudge = 0; let unlabelled = 0;
  for (const dir of rest.slice(1)) for (const f of fs.readdirSync(dir).filter((x) => /^\d+-.*\.json$/.test(x)).sort()) {
    const r = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); tapes += 1;
    // THE LAST judge call is the scoreboard's: since 8 December the engine's credit check asks the same
    // question earlier in the generation, mid-pipeline, and its call is on the tape first.
    const call = [...(r.calls ?? [])].reverse().find((c) => familyOf(c.prompt) === 'judge'); if (!call) continue; withJudge += 1;
    const e = r.input ?? {}; const inp = judgeInput(r.sheet, `${e.name ? `name: ${e.name} | ` : ''}${e.concept ?? e.description ?? ''}${e.role ? ` | role: ${e.role}` : ''}`);
    if (!inp) continue;
    const sheetTag = `${/gm40/.test(dir) ? 'gm' : 'cn'}${f.slice(0, 2)}`;
    const v = validateJudge(call.response, { requests: inp.requests, rowNames: inp.rows.map((x) => x.name) });
    v.forEach((j, k) => { const truth = labelOf.get(`${sheetTag}|${j.request}`) ?? null; if (!truth) unlabelled += 1;
      rows.push({ sheetTag, request: j.request, verdict: j.verdict, truth, engine: inp.requests[k].engine, missing: j.missing, row: j.row }); });
  }
  const L = rows.filter((x) => x.truth);
  console.log(`tapes ${tapes} | with a judge answer ${withJudge} | requests judged ${rows.length} | with a hand label ${L.length} | unlabelled ${unlabelled}`);
  const tab = (key, title) => { console.log(`\n${title}`); console.log(''.padEnd(14) + ['yes', 'part', 'no'].map((c) => c.padStart(7)).join(''));
    for (const r of [...new Set(L.map(key))]) console.log(String(r).padEnd(14) + ['yes', 'part', 'no'].map((c) => String(L.filter((x) => key(x) === r && x.truth === c).length).padStart(7)).join('')); };
  tab((x) => x.verdict ?? 'none', 'THE RECORDED JUDGE (rows) against the reader (columns)');
  tab((x) => x.engine, "THE ENGINE'S LEDGER (rows) against the reader (columns)");
  const AG = { answered: 'yes', mismatch: 'part', open: 'no' };
  console.log(`\njudge agrees with the reader: ${L.filter((x) => x.verdict === x.truth).length} of ${L.length} | says yes where the reader says no: ${L.filter((x) => x.verdict === 'yes' && x.truth === 'no').length} | no verdict: ${rows.filter((x) => !x.verdict).length}`);
  console.log(`engine agrees with the reader: ${L.filter((x) => AG[x.engine] === x.truth).length} of ${L.length}`);
  console.log(`\nby the judge, all ${rows.length} requests: yes ${rows.filter((x) => x.verdict === 'yes').length}, part ${rows.filter((x) => x.verdict === 'part').length}, no ${rows.filter((x) => x.verdict === 'no').length}, none ${rows.filter((x) => !x.verdict).length}`);
  if (rows.filter((x) => !x.truth).length) console.log('unlabelled requests: ' + rows.filter((x) => !x.truth).map((x) => `${x.sheetTag} "${x.request.slice(0, 40)}" (${x.verdict})`).join('; '));
}
