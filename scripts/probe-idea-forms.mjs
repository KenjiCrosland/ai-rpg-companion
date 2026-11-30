// PROBE: two changes to the invent ("idea") call, tried on the REAL recorded prompts of both
// forties by editing only the lines named below. (Fable, 4 Dec 2026.) Results:
// scripts/smoke-evidence/PROBE-idea-forms-2026-12-04.md.
//
//   node --import ./scripts/alias-loader.mjs scripts/probe-idea-forms.mjs trait  <out.json> [rolls=2]
//   node --import ./scripts/alias-loader.mjs scripts/probe-idea-forms.mjs taken  <out.json> [rolls=3]
//
// trait: the reply format asks the ACTION idea for the number of the request it answers and never
//        asks the TRAIT idea (0 of 41 recorded trait ideas carry the field). On every sheet with two
//        or more requests, the same field is added to the trait's reply format and nothing else.
// taken: a picked catalog row has taken the action seat. The picked request is withheld from the
//        numbered list, the picked row is shown on the sheet, the action idea is not asked for, and
//        the trait's reply format carries the request number. Cases are named below.
// LIVE (dev server up). Same model and settings as the engine.
import fs from 'fs'; import path from 'path';
import { familyOf } from './lib/tape.mjs';
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings';
const mode = process.argv[2]; const OUT = process.argv[3]; const ROLLS = Number(process.argv[4] ?? (mode === 'taken' ? 3 : 2));
const ask = async (prompt) => { const res = await fetch('http://localhost:5173/api/ai/deepseek', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'deepseek-flash', messages: [{ role: 'system', content: 'You are an assistant Game Master.' }, { role: 'user', content: prompt }], thinking: { type: 'disabled' } }) });
  const js = await res.json(); const text = js?.choices?.[0]?.message?.content ?? ''; const m = /\{[\s\S]*\}/.exec(text); try { return JSON.parse(m ? m[0] : text); } catch { return { _unparsed: text.slice(0, 120) }; } };
const tapes = ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(B, d)).sort().map((f) => ({ id: `${d.slice(0, 4)}/${f.slice(0, 2)}`, name: f.slice(3, -5), t: JSON.parse(fs.readFileSync(path.join(B, d, f))) })));
const ideaOf = (t) => t.calls.find((c) => familyOf(c.prompt) === 'idea');
const requestsIn = (p) => [...p.matchAll(/^(\d+)\. "(.*?)"( — an earlier call read this as asking for: .*)?$/gm)].map((m) => ({ n: Number(m[1]), text: m[2], tail: m[3] ?? '' }));
const TRAIT_CLOSE = '"trigger": "<...>", "effect": "<...>", "family": "<...>"}';
const clauseField = (n) => `, "clause": <required: the NUMBER 1-${n} of the ask this answers, or 0 for none>`;
// where the trait's reply object closes: the first TRAIT_CLOSE after `, "trait": {`
const traitSpan = (p) => { const ret = p.lastIndexOf('Return ONLY JSON: '); const start = p.indexOf(', "trait": {', ret); const close = p.indexOf(TRAIT_CLOSE, start); if (ret < 0 || start < 0 || close < 0) throw new Error('the reply format is not where it was'); return { ret, start, end: close + TRAIT_CLOSE.length }; };
export const withTraitField = (p) => { const n = requestsIn(p).length; const { end } = traitSpan(p); return `${p.slice(0, end - 1)}${clauseField(n)}}${p.slice(end)}`; };
// The picked row as it would read on the sheet, and the request it answers.
const TAKEN = [
  { id: 'gm40/22', request: 'Teleports short distances', row: '- [Bonus Actions] Blink Step (Recharge 4-6): The scroll-fed familiar teleports up to 60 feet to an unoccupied space it can see.' },
  { id: 'gm40/20', request: 'Lures people into the water', row: "- [Actions] River's Call: *Wisdom Saving Throw:* DC 15, one creature within 60 feet that can see or hear the lady. *Failure:* The target has the Charmed condition until the end of the lady's next turn. While Charmed this way, if the target is more than 5 feet from the lady, the target moves on its turn toward the lady by the most direct route, trying to get within 5 feet of the lady." },
  { id: 'gm40/27', request: 'frightens with a look', row: '- [Traits] Hollow Gaze: *Wisdom Saving Throw:* DC 17, any creature that starts its turn within 30 feet of the reeve and can see it. *Failure:* The target has the Frightened condition until the start of its next turn.', seat: 'trait' },
];
export const withSeatTaken = (p, { request, row, seat = 'action' }) => {
  const reqs = requestsIn(p); const left = reqs.filter((r) => r.text !== request); if (left.length === reqs.length) throw new Error(`"${request}" is not among the requests`);
  let q = p;
  // 1. the numbered list: the picked request is withheld and the rest renumbered
  const listStart = q.indexOf(`1. "${reqs[0].text}"`); const lastLine = `${reqs.at(-1).n}. "${reqs.at(-1).text}"${reqs.at(-1).tail}`; const listEnd = q.indexOf(lastLine) + lastLine.length;
  q = q.slice(0, listStart) + left.map((r, i) => `${i + 1}. "${r.text}"${r.tail}`).join('\n') + q.slice(listEnd);
  // 2. the picked row is on the sheet
  q = q.replace(/\nCONCEPT: /, `\n${row}\nCONCEPT: `);
  // 3. only the free seat is asked for
  const build = /BUILD THIS: the action idea builds "([^"]*)"; the trait idea makes "([^"]*)" true on the sheet\./.exec(q); if (!build) throw new Error('BUILD THIS is not in its two-seat form');
  q = q.replace(build[0], seat === 'action'
    ? `BUILD THIS: the ACTION seat is already filled by the row "${/\] ([^:]+):/.exec(row)[1]}" above, which answers something the GM typed — invent ONLY the trait. The trait idea makes "${build[2]}" true on the sheet.`
    : `BUILD THIS: the TRAIT seat is already filled by the row "${/\] ([^:]+):/.exec(row)[1]}" above, which answers something the GM typed — invent ONLY the action. The action idea builds "${build[1]}".`);
  const { ret, start, end } = traitSpan(q); const n = left.length;
  if (seat === 'action') { // drop the action object, keep the trait and give it the request number
    q = `${q.slice(0, ret)}Return ONLY JSON: {"trait": ${q.slice(start + ', "trait": '.length, end - 1)}${n ? clauseField(n) : ''}}${q.slice(end)}`;
  } else { // drop the trait object; the action's request number is renumbered to what is left
    q = `${q.slice(0, start)}${q.slice(end)}`.replace(/, "clause": <required: the NUMBER 1-\d+ of the ask this answers, or 0 for none>/, n ? clauseField(n) : '');
  }
  if (!n) q = q.replace(/THE GM'S OWN ASKS THAT NOTHING ON THE SHEET ANSWERS YET[\s\S]*?or 0 if it serves none of them\.\n/, '');
  return { prompt: q, left: left.map((r) => r.text) };
};
if (mode === 'show') { const c = TAKEN[Number(process.argv[3] ?? 0)]; const t = tapes.find((x) => x.id === c.id); const { prompt } = withSeatTaken(ideaOf(t.t).prompt, c); const i = prompt.indexOf("THE GM'S OWN ASKS"); console.log(prompt.slice(prompt.indexOf('THE SHEET SO FAR'), prompt.indexOf('THE SHEET SO FAR') + 200), '\n…\n', prompt.slice(i - 500, i + 900), '\n…\n', prompt.slice(prompt.indexOf('BUILD THIS'), prompt.indexOf('BUILD THIS') + 330), '\n…\n', prompt.slice(prompt.lastIndexOf('Return ONLY JSON')).slice(0, 300), '…', prompt.slice(-120)); process.exit(0); }
const jobs = [];
if (mode === 'trait') for (const x of tapes) { const idea = ideaOf(x.t); if (!idea) continue; const reqs = requestsIn(idea.prompt); if (reqs.length < 2) continue; for (let r = 1; r <= ROLLS; r += 1) jobs.push({ id: x.id, name: x.name, roll: r, requests: reqs.map((q) => q.text), prompt: withTraitField(idea.prompt) }); }
if (mode === 'taken') for (const c of TAKEN) { const x = tapes.find((y) => y.id === c.id); const { prompt, left } = withSeatTaken(ideaOf(x.t).prompt, c); for (let r = 1; r <= ROLLS; r += 1) jobs.push({ id: x.id, name: x.name, roll: r, requests: left, taken: c.seat ?? 'action', picked: c.request, prompt }); }
const results = []; const queue = [...jobs];
const worker = async () => { for (;;) { const j = queue.shift(); if (!j) return; let a; try { a = await ask(j.prompt); } catch (e) { a = { _err: String(e) }; }
  const pickOut = (o) => (o ? { clause: o.clause ?? null, answers: Number(o.clause) >= 1 ? j.requests[Number(o.clause) - 1] ?? `?${o.clause}` : null, section: o.section ?? null, trigger: o.trigger ?? null, effect: o.effect ?? null, idea: String(o.idea ?? '').slice(0, 260) } : null);
  results.push({ id: j.id, name: j.name, roll: j.roll, requests: j.requests, taken: j.taken ?? null, picked: j.picked ?? null, action: pickOut(a.action), trait: pickOut(a.trait), err: a._err ?? a._unparsed ?? null });
  fs.writeFileSync(OUT, JSON.stringify(results, null, 1)); } };
await Promise.all(Array.from({ length: 6 }, worker));
console.log('done', results.length, 'errors', results.filter((r) => r.err).length);
