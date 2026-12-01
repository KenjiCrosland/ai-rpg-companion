// PROBE: would the pick take a NEW template for the request it is written for, and leave the other
// requests alone? (Fable, 5 Dec 2026.) Results: scripts/smoke-evidence/PROBE-new-templates-2026-12-05.md.
//
//   node --import ./scripts/alias-loader.mjs scripts/probe-new-templates.mjs <out.json> [rolls=2]
//
// The REAL recorded pick prompt of every sheet that has one (both forties), with the candidate
// lines below added to the end of its template list and nothing else changed. LIVE (dev server up).
// This measures the first judge only. It does not measure the template step, the landing, or the
// finished sheet: those need the templates built and are measured as arms.
import fs from 'fs'; import path from 'path';
import { familyOf } from './lib/tape.mjs';
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings';
// Print's own wording where print has the ability (the first three); SRD idiom otherwise.
// A LATER ROUND'S CANDIDATES come from a file (9 December): CANDIDATES_FILE=<json> runs the same probe on them.
export const CANDIDATES = process.env.CANDIDATES_FILE ? JSON.parse(fs.readFileSync(process.env.CANDIDATES_FILE, 'utf8')) : [
  { id: 'parry', print: 'Bandit Captain, Knight, Gladiator, Erinyes and three more', line: '- parry [Reactions]: Trigger: The creature is hit by a melee attack roll while holding a weapon. Response: The creature adds {pb} to its AC against that attack, possibly causing it to miss.' },
  { id: 'slowing-strike', print: 'Frost Giant/Great Bow, Merfolk Skirmisher/Ocean Spear', line: '- slowing-strike [Rider]: If the target is a creature, its Speed decreases by 10 feet until the end of its next turn.' },
  { id: 'crushing-hold', print: 'Shambling Mound/Engulf, Animated Rug of Smothering/Smother', line: '- crushing-hold [Rider]: Until the grapple ends, the target takes {burst} {damage_type} damage at the start of each of its turns.' },
  { id: 'kill-mend', print: null, line: '- kill-mend [Traits]: When the creature reduces a creature to 0 Hit Points, the creature regains {burst} Hit Points.' },
  { id: 'bloodied-dread', print: null, line: '- bloodied-dread [Traits]: The first time the creature is Bloodied in a fight, it frightens those around it. Wisdom Saving Throw: DC {dc}, each creature of the creature\'s choice in a 30-foot Emanation originating from the creature that can see or hear it. Failure: The target has the Frightened condition until the end of its next turn.' },
  { id: 'vanishing-step', print: null, line: '- vanishing-step [Reactions]: Trigger: The creature takes damage. Response: The creature teleports up to 30 feet to an unoccupied space it can see.' },
  { id: 'pilfer', print: null, line: '- pilfer [Actions]: Dexterity Saving Throw: DC {dc}, one creature within 5 feet. Failure: The creature takes one object weighing 10 pounds or less that the target is wearing or carrying and isn\'t holding.' },
];
const withCandidates = (p) => { const lines = p.split('\n'); let last = -1; lines.forEach((l, i) => { if (/^- [a-z0-9:-]+ \[/.test(l)) last = i; }); if (last < 0) throw new Error('no template list'); lines.splice(last + 1, 0, ...CANDIDATES.map((c) => c.line)); return lines.join('\n'); };
const ask = async (prompt) => { const res = await fetch('http://localhost:5173/api/ai/deepseek', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'deepseek-flash', messages: [{ role: 'system', content: 'You are an assistant Game Master.' }, { role: 'user', content: prompt }], thinking: { type: 'disabled' } }) });
  const js = await res.json(); const text = js?.choices?.[0]?.message?.content ?? ''; const m = /\{[\s\S]*\}/.exec(text); try { return JSON.parse(m ? m[0] : text); } catch { return { _unparsed: text.slice(0, 120) }; } };
if (process.argv[2] === 'show') { for (const c of CANDIDATES) console.log(c.line); process.exit(0); }
const OUT = process.argv[2]; const ROLLS = Number(process.argv[3] ?? 2); const jobs = [];
for (const d of ['gm40-2026-11-25', 'baseline-2026-11-25']) for (const f of fs.readdirSync(path.join(B, d)).sort()) {
  const t = JSON.parse(fs.readFileSync(path.join(B, d, f))); const pick = t.calls.find((c) => familyOf(c.prompt) === 'pick'); if (!pick) continue;
  const requests = [...pick.prompt.matchAll(/^(\d+)\. "(.*)"$/gm)].map((m) => m[2]); const offered = new Set([...pick.prompt.matchAll(/^- ([a-z0-9:-]+) \[/gm)].map((m) => m[1]));
  for (let r = 1; r <= ROLLS; r += 1) jobs.push({ id: `${d.slice(0, 4)}/${f.slice(0, 2)}`, name: f.slice(3, -5), roll: r, requests, offered: [...offered], prompt: withCandidates(pick.prompt) });
}
const NEW = new Set(CANDIDATES.map((c) => c.id)); const results = []; const queue = [...jobs];
const worker = async () => { for (;;) { const j = queue.shift(); if (!j) return; let a; try { a = await ask(j.prompt); } catch (e) { a = { _err: String(e) }; }
  results.push({ id: j.id, name: j.name, roll: j.roll, picks: j.requests.map((q, k) => { const p = (a.picks ?? []).find((x) => Number(x?.request) === k + 1) ?? {}; const tpl = p.template && p.template !== 'none' ? String(p.template) : null;
    return { request: q, template: tpl, fit: p.fit ?? null, isNew: !!tpl && NEW.has(tpl), known: !tpl || NEW.has(tpl) || j.offered.includes(tpl), missing: String(p.missing ?? '').slice(0, 140) }; }), err: a._err ?? a._unparsed ?? null });
  fs.writeFileSync(OUT, JSON.stringify(results, null, 1)); } };
await Promise.all(Array.from({ length: 6 }, worker));
console.log('done', results.length, 'errors', results.filter((r) => r.err).length);
