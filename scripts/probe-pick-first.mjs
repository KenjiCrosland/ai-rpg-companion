// PROBE: shown only what the GM typed and the whole template catalog — before any ability is
// invented — which template does the model name for each open request? (Fable, 3 Dec 2026.)
// Evidence for the work order "typed requests pick from the catalog before anything is invented".
//
//   node --import ./scripts/alias-loader.mjs scripts/probe-pick-first.mjs gather <out asks.json> <run dir> [<run dir> …]
//   node --import ./scripts/alias-loader.mjs scripts/probe-pick-first.mjs probe  <asks.json> <out picks.json> [rolls=2]
//   node --import ./scripts/alias-loader.mjs scripts/probe-pick-first.mjs show   <asks.json>            (prints one prompt)
//
// gather: reads finished sheets from smoke-out run directories. THE REQUESTS ARE THE ENGINE'S OWN
//         LIST — the trace line "open asks handed to the idea call", which is exactly what the
//         invent step is handed today — not a re-reading of the GM's text. Rows shown are the
//         body's own (nothing a template, the one-row writer or the catch-up call added), which is
//         what the sheet holds at that point in a real generation.
// probe:  LIVE (dev server up). One call per sheet. The catalog is every template at the sheet's
//         CR; the per-sheet legality gates are NOT applied (a limitation: see the write-up).
import fs from 'fs'; import path from 'path';
import { TEMPLATES, templateMenuLines } from '@/tools/statblock-generator/reskin/templates.mjs';
const mode = process.argv[2];
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();

if (mode === 'gather') {
  const out = [];
  for (const dir of process.argv.slice(4)) {
    const tag = path.basename(dir).replace(/-\d{4}-.*$/, '');
    for (const f of fs.readdirSync(dir).filter((x) => /^\d\d-.*\.json$/.test(x)).sort()) {
      const sheet = JSON.parse(fs.readFileSync(path.join(dir, f))); const s = sheet.sections ? sheet : sheet.other_edition; if (!s?.sections) continue;
      const md = fs.readFileSync(path.join(dir, f.replace(/json$/, 'md')), 'utf8');
      const line = /\[reskin\] open asks handed to the idea call: ([^\n]*)/.exec(md)?.[1] ?? '';
      if (!line || line.startsWith('none')) continue;
      const requests = [...line.replace(/\(\d+ descriptive head.*$/, '').matchAll(/"([^"]+)"(?: \[([a-z_-]+)\])?/g)].map((m) => ({ text: m[1], mechanic: m[2] ?? null }));
      const rows = Object.entries(s.sections).flatMap(([sec, rs]) => rs.map((r) => ({ ...r, sec })));
      const bodyRows = rows.filter((r) => !r.template && !r.authored && !r.authoredSeat && !r.repairWrote && !r.clauseId);
      const ledger = sheet.generation?.ledger ?? s.generation?.ledger ?? [];
      const now = requests.map((q) => { const e = ledger.find((x) => x.clause === q.text); const r = e?.row ? rows.find((x) => bare(x.name) === bare(e.row)) : null;
        return { status: e?.status ?? 'not on the ledger', reason: e?.reason ?? null, row: r ? bare(r.name) : null, writer: !r ? null : r.print ? 'print' : r.repairWrote ? 'catch-up' : (r.authored || r.authoredSeat) ? 'one-row writer' : r.template ? `catalog:${r.template}` : 'body', rowText: r ? String(r.text).replace(/\s+/g, ' ').slice(0, 260) : null }; });
      out.push({ id: `${tag}/${f.slice(0, 2)}`, sheet: s.name ?? sheet.name, cr: s.cr ?? sheet.cr ?? null, type: s.type ?? null, typed: /\*\*Input:\*\* `([^`]*)`/.exec(md)?.[1] ?? '', requests, now,
        bodyRows: bodyRows.map((r) => `- ${bare(r.name)} [${r.sec}]: ${String(r.text).replace(/\s+/g, ' ').slice(0, 220)}`) });
    }
  }
  fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
  console.log('sheets with a request handed to the invent step:', out.length, '| requests:', out.reduce((a, x) => a + x.requests.length, 0));
  process.exit(0);
}

const asks = JSON.parse(fs.readFileSync(process.argv[3]));
const menuAt = (cr) => { const out = []; for (const t of TEMPLATES) { try { const l = templateMenuLines([t], { cr, concept: '', idea: '' }); out.push(...(Array.isArray(l) ? l : String(l).split('\n'))); } catch { /* no frame at this CR */ } } return out; };
const IDS = new Set(TEMPLATES.map((t) => t.id));
export const buildPickPrompt = (a) => `A game master typed a monster. The numbered requests below are things they typed that no row on the sheet answers yet. For each one, decide whether one of the rules templates in the list already does THAT thing. You are not designing anything and you must not invent an ability: the only question is whether a template's fixed text does what the GM typed.

MONSTER: ${a.sheet} (CR ${a.cr ?? '?'}${a.type ? `, ${a.type}` : ''})
THE GM TYPED: "${String(a.typed).replace(/"/g, "'")}"
ROWS ALREADY ON THE SHEET:
${a.bodyRows.join('\n') || '(none yet)'}

THE REQUESTS:
${a.requests.map((q, k) => `${k + 1}. "${q.text.replace(/"/g, "'")}"`).join('\n')}

TEMPLATES — each one's rules text is fixed; the engine fills anything in {braces}:
${menuAt(Number(a.cr) || 5).join('\n')}

Answer with JSON only, one entry for every request, in order:
{"picks": [{"request": <its number>, "template": "<one id from the list, or none>", "fit": "<exact | partial | none>", "missing": "<when fit is partial or none: what the GM typed that no template does, in a few plain words; otherwise \\"\\">"}]}

- "exact" means the template's fixed text does what the request says, no more and no less that matters at the table.
- "partial" means it does the main thing and leaves part of the request out, or does it in a different way than the request says (a separate action where the request is an effect on a hit; the creature itself where the request is about its victims).
- If no template does it, answer "none" for both. An honest none is the right answer when it is true; a near miss is not a fit.
- If a row already on the sheet plainly does the request, answer "none" and say so in "missing".
- When two requests are two halves of one ability and one template does both together, name that template for both.
- Otherwise do not name the same template for two requests.`;

if (mode === 'show') { const p = buildPickPrompt(asks.find((a) => a.requests.length > 1) ?? asks[0]); console.log(p.slice(0, 1500), '\n…\n', p.slice(-1700), '\nchars', p.length, 'sheets', asks.length); process.exit(0); }

if (mode === 'probe') {
  const OUT = process.argv[4]; const ROLLS = Number(process.argv[5] ?? 2);
  const ask = async (prompt) => { const res = await fetch('http://localhost:5173/api/ai/deepseek', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'deepseek-flash', messages: [{ role: 'system', content: 'You are an assistant Game Master.' }, { role: 'user', content: prompt }], thinking: { type: 'disabled' } }) });
    const js = await res.json(); const text = js?.choices?.[0]?.message?.content ?? ''; const m = /\{[\s\S]*\}/.exec(text); try { return JSON.parse(m ? m[0] : text); } catch { return { _unparsed: text.slice(0, 120) }; } };
  const results = []; const queue = asks.flatMap((a, i) => Array.from({ length: ROLLS }, (_, r) => ({ a, i, r })));
  const worker = async () => { for (;;) { const it = queue.shift(); if (!it) return; let ans; try { ans = await ask(buildPickPrompt(it.a)); } catch (e) { ans = { _err: String(e) }; }
    const picks = it.a.requests.map((q, k) => { const p = (ans.picks ?? []).find((x) => Number(x?.request) === k + 1) ?? {}; const template = IDS.has(p.template) ? p.template : (p.template && p.template !== 'none' ? `?${p.template}` : 'none');
      return { request: q.text, template, fit: p.fit ?? null, missing: p.missing ?? '' }; });
    results.push({ i: it.i, roll: it.r + 1, id: it.a.id, picks, err: ans._err ?? ans._unparsed ?? null });
    fs.writeFileSync(OUT, JSON.stringify({ done: results.length, total: queue.length + results.length, results }, null, 1)); } };
  await Promise.all(Array.from({ length: 6 }, worker));
  console.log('done', results.length, 'errors', results.filter((r) => r.err).length);
}
