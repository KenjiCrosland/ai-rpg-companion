// PROBE 2 for the pick-first work order (Fable, 3 Dec 2026). Results:
// scripts/smoke-evidence/PROBE-pick-first-2026-12-03.md.
//   node --import ./scripts/alias-loader.mjs scripts/probe-fit-of-one.mjs          (LIVE, dev server up)
// The REAL recorded template-step prompt of a sheet, with the invented idea
// replaced by the GM's own request and the menu replaced by the one template the pick named.
// Does the existing step accept it, and does it still return a name and fills?
import fs from 'fs';
import { TEMPLATES, templateMenuLines } from '@/tools/statblock-generator/reskin/templates.mjs';
import { familyOf } from '/Users/kenjicrosland/Projects/ai-rpg-companion/scripts/lib/tape.mjs';
const R = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/gm40-2026-11-25';
const CASES = [['21', 'I want him to feel scary when he\'s low on health', 'bloodied-fury'], ['22', 'Teleports short distances', 'blink'], ['26', 'pulls 10 ft', 'hook-rider'], ['27', 'frightens with a look', 'gaze-aura'], ['27', 'reaction to parry', 'riposte'], ['22', 'casts random spells when it attacks', 'random-ray']];
const ask = async (prompt) => { const res = await fetch('http://localhost:5173/api/ai/deepseek', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ model: 'deepseek-flash', messages: [{ role: 'system', content: 'You are an assistant Game Master.' }, { role: 'user', content: prompt }], thinking: { type: 'disabled' } }) });
  const js = await res.json(); const text = js?.choices?.[0]?.message?.content ?? ''; const m = /\{[\s\S]*\}/.exec(text); try { return JSON.parse(m ? m[0] : text); } catch { return { _unparsed: text.slice(0, 120) }; } };
for (const [n, clause, id] of CASES) {
  const file = fs.readdirSync(R).find((x) => x.startsWith(`${n}-`)); const t = JSON.parse(fs.readFileSync(`${R}/${file}`));
  const tpl = TEMPLATES.find((x) => x.id === id); const base = t.calls.find((c) => familyOf(c.prompt) === 'fit').prompt; const cr = Number(t.input.cr);
  const idea = { idea: clause, section: tpl.section, trigger: tpl.trigger ?? null, effect: tpl.effect ?? null };
  const line = String(templateMenuLines([tpl], { cr, concept: t.input.description, idea }));
  let p = base.replace(/THE IDEA \([^)]*\): [^\n]*/, `THE IDEA (${idea.section} / ${idea.trigger} / ${idea.effect}): ${clause}`);
  p = p.replace(/\nTHE CLAUSE THIS ROW IS FOR[^\n]*/, '');
  p = p.replace(/(THE IDEA \([^)]*\): [^\n]*)/, `$1\nTHE CLAUSE THIS ROW IS FOR — the GM wrote it and nothing on the sheet answers it yet; pick the template that answers THIS, and answer "asked" with it: "${clause}"`);
  p = p.replace(/TEMPLATES:\n[\s\S]*?\nTHE CLASSIFICATION DECIDES/, `TEMPLATES:\n${line}\nTHE CLASSIFICATION DECIDES`);
  p = p.replace(/\(fires: [^,]*, does: [^)]*\)\. A template marked/, `(fires: ${idea.trigger ?? '—'}, does: ${idea.effect ?? '—'}). A template marked`);
  if (process.argv[2] === 'show' && n === '22' && id === 'blink') { console.log(p.slice(0, 2600)); process.exit(0); }
  const rolls = await Promise.all([1, 2, 3].map(() => ask(p)));
  console.log(`G${n} "${clause.slice(0, 40)}" -> ${id} [${tpl.section}/${tpl.trigger}/${tpl.effect}] | menu line: ${line.slice(0, 150)}`);
  for (const a of rolls) console.log(`    template=${a.template} | name="${a.name ?? ''}" | asked="${a.asked ?? ''}" | fills=${JSON.stringify(a.fills ?? {})} | declined=${a.declined_because ?? ''} | missing=${String(a.missing ?? '').slice(0, 110)}`);
}
