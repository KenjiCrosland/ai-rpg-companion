// MEASURE: how much of what GMs type can the template catalog answer, and what is wrong with the
// catalog rows that get flagged? (Fable, 30 Nov 2026.) Evidence for
// plans/DIRECTION-typed-asks-pick-from-the-catalog-2026-11-30.md; results in
// scripts/smoke-evidence/MEASURE-catalog-coverage-2026-11-30.md.
//
//   node --import ./scripts/alias-loader.mjs scripts/measure-catalog-coverage.mjs asks  /tmp/asks.json
//   node --import ./scripts/alias-loader.mjs scripts/measure-catalog-coverage.mjs probe /tmp/asks.json /tmp/picks.json 2
//   node --import ./scripts/alias-loader.mjs scripts/measure-catalog-coverage.mjs proof /tmp/proof.txt
//
// asks:  every typed ask on the ledger of both forties, the row that answers it and who wrote it.
// probe: LIVE (dev server up). For each ask not answered by a print or built-in row, the model is
//        shown only what the GM typed and the whole catalog with each template's fixed text — no
//        invented idea — and asked whether a template does that thing. The prompt has no example.
// proof: every catalog row the end-of-sheet audit flagged, beside its template's fixed text.
import fs from 'fs';
import { TEMPLATES, templateMenuLines } from '@/tools/statblock-generator/reskin/templates.mjs';
const mode = process.argv[2]; process.argv.splice(2, 1);

if (mode === 'asks') {
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/'; const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();
const sets = [['gm40-2026-11-25', 'scripts/smoke-evidence/BLOCKS-gm40-typed-changes-2026-11-29.md', 'G'], ['baseline-2026-11-25', 'scripts/smoke-evidence/BLOCKS-the-forty-typed-changes-2026-11-29.md', 'C']];
const who = (r) => (!r ? 'none' : r.print ? 'print' : r.library ? 'catalog' : (r.authored || r.authoredSeat || r.repairWrote) ? 'freehand' : r.template ? 'catalog' : r.part || r.weapon ? 'weapon/part' : 'built-in');
const out = [];
for (const [dir, blocks, tag] of sets) { const md = fs.readFileSync(blocks, 'utf8').split(/\n---\n/);
  for (const f of fs.readdirSync(B + dir).sort()) { const t = JSON.parse(fs.readFileSync(B + dir + '/' + f)); const s = t.sheet?.sections ? t.sheet : t.sheet?.other_edition; if (!s?.sections) continue;
    const part = md.find((p) => new RegExp(`^## ${f.slice(0, 2)}-`, 'm').test(p)) ?? '';
    const defects = [...part.matchAll(/audit defect: (\w[\w ]*)\/"([^"]+)" \[([^\]]+)\] (\w+) (\w+) — ([^\n]*)/g)].map((m) => ({ name: bare(m[2]), sev: m[4], kind: m[5], why: m[6] }));
    const rows = Object.entries(s.sections).flatMap(([sec, rs]) => rs.map((r) => ({ ...r, sec })));
    const typed = [t.input?.name, t.input?.description].filter(Boolean).join(' — ');
    for (const e of (t.sheet.generation?.ledger ?? s.generation?.ledger ?? [])) { if (e.status === 'header' || e.kind === 'fact') continue;
      const r = e.row ? rows.find((x) => bare(x.name) === e.row) : null; const d = r ? defects.filter((x) => x.name === bare(r.name)) : [];
      out.push({ id: `${tag}${f.slice(0, 2)}`, sheet: s.name, cr: s.cr ?? null, type: s.type ?? null, body: t.sheet.generation?.pipeline?.print_body ?? s.generation?.pipeline?.print_body ?? null, typed, clause: e.clause, status: e.status, reason: e.reason ?? null, mechanic: e.asked?.mechanic ?? null, row: e.row ?? null, rowText: r ? String(r.text).slice(0, 400) : null, sec: r?.sec ?? null, writer: who(r), template: r?.template ?? null, flagged: d.map((x) => `${x.sev} ${x.kind}`), why: d.map((x) => x.why.slice(0, 260)),
        rowNames: rows.map((x) => `${x.sec}/${bare(x.name)}`) }); } } }
fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
const tally = {}; for (const a of out) { const k = `${a.status === 'open' ? 'open' : 'has a row'} · ${a.status === 'open' ? a.reason : a.writer}`; tally[k] ??= { n: 0, flagged: 0 }; tally[k].n += 1; if (a.flagged.length) tally[k].flagged += 1; }
console.log('typed asks:', out.length); for (const [k, v] of Object.entries(tally).sort()) console.log(`  ${k.padEnd(34)} ${String(v.n).padStart(3)}${k.startsWith('has') ? `   row flagged ${v.flagged}` : ''}`);

}

if (mode === 'probe') {
const asks = JSON.parse(fs.readFileSync(process.argv[2])).filter((a) => a.status === 'open' || a.writer === 'freehand' || a.writer === 'catalog');
const ROLLS = Number(process.argv[4] ?? 2); const OUT = process.argv[3];
const menuAt = (cr) => { const out = []; for (const t of TEMPLATES) { try { const l = templateMenuLines([t], { cr, concept: '', idea: '' }); out.push(...(Array.isArray(l) ? l : String(l).split('\n'))); } catch { /* one template has no frame at some CRs */ } } return out; };
const IDS = new Set(TEMPLATES.map((t) => t.id));
const buildPrompt = (a) => `A game master typed a monster. One thing they typed is named below. Decide whether one of the rules templates in the list already does THAT thing. You are not designing anything and you must not invent an ability: the only question is whether a template does what the GM typed.

MONSTER: ${a.sheet} (CR ${a.cr ?? '?'}${a.type ? `, ${a.type}` : ''})
THE GM TYPED — the only text a "quote" may draw on: "${a.typed.replace(/"/g, "'")}"
THE THING IN QUESTION: "${a.clause.replace(/"/g, "'")}"
ROWS ALREADY ON THE SHEET (names only): ${a.rowNames.filter((n) => !a.row || !n.endsWith('/' + a.row)).join(', ') || 'none'}

TEMPLATES — each one's rules text is fixed; the engine fills anything in {braces}:
${menuAt(Number(a.cr) || 5).join('\n')}

Answer with JSON only:
{"kind": "<ability | not_an_ability | already_on_sheet>", "template": "<one id from the list, or none>", "fit": "<exact | partial | none>", "quote": "<the GM's own words the template answers, or \\"\\">", "missing": "<when fit is partial or none: what the GM typed that the template does not do, in a few plain words; otherwise \\"\\">"}

- not_an_ability: the words are the creature's story, look, name, role in the adventure, or a fact for the top of the sheet. Nothing a row could do at the table.
- already_on_sheet: a row named above plainly already does it.
- ability: something the creature does or has at the table. Then name the template whose FIXED text does it. "exact" means the text does what was typed. "partial" means it does the main thing and leaves part out. If none does it, answer "none" for both — an honest none is the right answer when it is true, and a near miss is not a fit.`;
if (process.argv[5] === 'show') { const p = buildPrompt(asks[0]); console.log(p.slice(0, 900), '\n…\n', p.slice(-1500), '\nchars', p.length, 'asks', asks.length); process.exit(0); }
const ask = async (prompt) => { const res = await fetch('http://localhost:5173/api/ai/deepseek', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'deepseek-flash', messages: [{ role: 'system', content: 'You are an assistant Game Master.' }, { role: 'user', content: prompt }], thinking: { type: 'disabled' } }), signal: AbortSignal.timeout(120000) });
  const js = await res.json(); const text = js?.choices?.[0]?.message?.content ?? ''; const m = /\{[\s\S]*\}/.exec(text); try { return JSON.parse(m ? m[0] : text); } catch { return { _unparsed: text.slice(0, 100) }; } };
const results = []; const queue = asks.flatMap((a, i) => Array.from({ length: ROLLS }, (_, r) => ({ a, i, r })));
const worker = async () => { for (;;) { const it = queue.shift(); if (!it) return; let ans; try { ans = await ask(buildPrompt(it.a)); } catch (e) { ans = { _err: String(e) }; }
  const template = IDS.has(ans.template) ? ans.template : (ans.template && ans.template !== 'none' ? `?${ans.template}` : 'none');
  results.push({ i: it.i, roll: it.r + 1, id: it.a.id, clause: it.a.clause, status: it.a.status, writer: it.a.writer, nowRow: it.a.row, nowTemplate: it.a.template, kind: ans.kind ?? null, template, fit: ans.fit ?? null, quote: ans.quote ?? '', missing: ans.missing ?? '', err: ans._err ?? ans._unparsed ?? null });
  fs.writeFileSync(OUT, JSON.stringify({ done: results.length, total: asks.length * ROLLS, results }, null, 1)); } };
await Promise.all(Array.from({ length: 8 }, worker));
console.log('done', results.length, 'errors', results.filter((r) => r.err).length);

}

if (mode === 'proof') {
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/'; const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();
const sets = [['gm40-2026-11-25', 'scripts/smoke-evidence/BLOCKS-gm40-typed-changes-2026-11-29.md', 'G'], ['baseline-2026-11-25', 'scripts/smoke-evidence/BLOCKS-the-forty-typed-changes-2026-11-29.md', 'C']];
const fixed = (id) => { const t = TEMPLATES.find((x) => x.id === id); if (!t) return '(no such template: composed or retired)'; try { return String(templateMenuLines([t], { cr: 5, concept: '', idea: '' })).replace(/^- \S+ \[[^\]]*\]: /, '').replace(/ — (?:you fill|choose):.*$/, ''); } catch { return '(does not render)'; } };
const by = {};
for (const [dir, blocks, tag] of sets) { const md = fs.readFileSync(blocks, 'utf8').split(/\n---\n/);
  for (const f of fs.readdirSync(B + dir).sort()) { const t = JSON.parse(fs.readFileSync(B + dir + '/' + f)); const s = t.sheet?.sections ? t.sheet : t.sheet?.other_edition; if (!s?.sections) continue;
    const part = md.find((p) => new RegExp(`^## ${f.slice(0, 2)}-`, 'm').test(p)) ?? '';
    const defects = [...part.matchAll(/audit defect: (\w[\w ]*)\/"([^"]+)" \[([^\]]+)\] (\w+) (\w+) — ([^\n]*)/g)].map((m) => ({ name: bare(m[2]), sev: m[4], kind: m[5], why: m[6] }));
    for (const r of Object.values(s.sections).flat()) { if (!r.library || !r.template) continue; (by[r.template] ??= { rows: [] }).rows.push({ id: `${tag}${f.slice(0, 2)}`, sheet: s.name, name: r.name, text: r.text, typed: !!r.clause, d: defects.filter((x) => x.name === bare(r.name)) }); } } }
let out = '';
for (const [k, x] of Object.entries(by).sort((a, b) => b[1].rows.length - a[1].rows.length)) { const fl = x.rows.filter((r) => r.d.length); if (!fl.length) continue;
  out += `\n### ${k} — drawn ${x.rows.length}, flagged ${fl.length}\nTEMPLATE: ${fixed(k).slice(0, 420)}\n`;
  for (const r of fl) { out += `  ${r.id} ${r.sheet} / ${r.name}: ${String(r.text).replace(/\s+/g, ' ').slice(0, 330)}\n`; for (const d of r.d) out += `      [${d.sev} ${d.kind}] ${d.why.slice(0, 300)}\n`; } }
fs.writeFileSync(process.argv[2], out); console.log(out.length, 'chars;', Object.values(by).filter((x) => x.rows.some((r) => r.d.length)).length, 'templates with a flagged row;', Object.values(by).reduce((a, x) => a + x.rows.filter((r) => r.d.length).length, 0), 'flagged rows;', Object.values(by).reduce((a, x) => a + x.rows.reduce((b, r) => b + r.d.length, 0), 0), 'complaints');

}
