// MEASURE: on each recorded sheet with a pick call, which of the catalog templates did the pick NOT
// see, and what kind of gate withheld it? (Fable, 4 Dec 2026.) Results:
// scripts/smoke-evidence/PROBE-idea-forms-2026-12-04.md, section 3.
//   node --import ./scripts/alias-loader.mjs scripts/measure-pick-menu.mjs
// "the model said this body cannot" = the idea call was asked the template's body question and
// answered false. "never asked" is an UPPER bound: a template that needs a body judgement and got
// none may also have been withheld by another gate (style, CR, an engine it would double).
import fs from 'fs'; import path from 'path';
import { TEMPLATES, readBodyVerdicts } from '@/tools/statblock-generator/reskin/templates.mjs';
import { familyOf } from './lib/tape.mjs';
const B = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings';
const content = (r) => { try { return JSON.parse(r)?.choices?.[0]?.message?.content ?? r; } catch { return r; } };
const tot = { sheets: 0, offered: 0, bodyNo: 0, bodyUnasked: 0, other: 0 }; const unasked = {}; const perSheet = [];
for (const d of ['gm40-2026-11-25', 'baseline-2026-11-25']) for (const f of fs.readdirSync(path.join(B, d)).sort()) {
  const t = JSON.parse(fs.readFileSync(path.join(B, d, f))); const pick = t.calls.find((c) => familyOf(c.prompt) === 'pick'); if (!pick) continue;
  const idea = t.calls.find((c) => familyOf(c.prompt) === 'idea'); const verdicts = readBodyVerdicts(content(idea.response)) ?? {};
  const ids = new Set([...pick.prompt.matchAll(/^- ([a-z0-9:-]+) \[/gm)].map((m) => m[1]));
  const s = t.sheet.sections ? t.sheet : t.sheet.other_edition; const cr = Number(t.sheet.cr ?? s.cr);
  const row = { tag: `${d.slice(0, 4)}/${f.slice(0, 2)}`, offered: ids.size, bodyNo: 0, bodyUnasked: 0, other: 0 };
  for (const tp of TEMPLATES) { if (ids.has(tp.id)) continue;
    if (tp.needs_body && verdicts[tp.id] === false) row.bodyNo += 1;
    else if (tp.needs_body && typeof verdicts[tp.id] !== 'boolean') { row.bodyUnasked += 1; unasked[tp.id] = (unasked[tp.id] ?? 0) + 1; }
    else row.other += 1; }
  perSheet.push(row); tot.sheets += 1; for (const k of ['offered', 'bodyNo', 'bodyUnasked', 'other']) tot[k] += row[k];
}
const avg = (k) => (tot[k] / tot.sheets).toFixed(1);
console.log(`sheets ${tot.sheets} | of ${TEMPLATES.length} templates, mean per sheet: offered ${avg('offered')} | withheld — the model said this body cannot: ${avg('bodyNo')} | body question never asked, key words decided: ${avg('bodyUnasked')} | other gates: ${avg('other')}`);
console.log('templates that need a body judgement:', TEMPLATES.filter((t) => t.needs_body).length);
console.log('withheld with the body question never asked, sheets each:', Object.entries(unasked).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', '));
for (const tag of ['gm40/22', 'gm40/20', 'gm40/27', 'gm40/21']) console.log(JSON.stringify(perSheet.find((r) => r.tag === tag)));
