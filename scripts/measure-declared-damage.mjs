/**
 * WHAT STAGE 5 (DECLARED DAMAGE) WOULD TOUCH, measured before the build (9 December).
 *   node --import ./scripts/alias-loader.mjs scripts/measure-declared-damage.mjs
 * For SRD 2024, SRD 2014 and the recorded sheets it prints:
 *   A. rows with dice the balance check does not count, by section: the rows that would get the link
 *      (Traits, Actions, Bonus Actions), and how many of them say "damage" right after a figure (the rest are
 *      healing, temporary hit points and the like: a measuring aid only, never a rule for the page);
 *   B. legendary rows with the note "the check does not price a legendary action like this": how many are in fact
 *      priced (another legendary action is stronger) and how many price at nothing;
 *   C. rows in Reactions with dice (no link is planned there);
 *   D. rows in Traits, Actions or Bonus Actions that deal a flat amount with no dice ("takes 5 Fire damage"):
 *      no note, so no link.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { balanceCheck } from '../src/tools/statblock-generator/format-2024/balance-check.mjs';
import { sustainedOf } from '../src/tools/statblock-generator/reskin/damage-read.mjs';
import { fromLegacyModel } from '../src/tools/statblock-generator/format-2024/generate.mjs';
import { PRINT_2014_RAW, legacyToBlock } from '../src/tools/statblock-generator/reskin/print-2014.mjs';

const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const srd = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const REC = path.join(R, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const rec = ['gm40-2026-11-25', 'baseline-2026-11-25'].flatMap((d) => fs.readdirSync(path.join(REC, d)).sort().map((f) => JSON.parse(fs.readFileSync(path.join(REC, d, f), 'utf8')).sheet).filter(Boolean));
const sources = {
  'SRD 2024': (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => ['2024', m]),
  'SRD 2014': PRINT_2014_RAW.map(legacyToBlock).filter((b) => Number.isFinite(b.cr) && b.hp > 0).map((m) => ['2014', m]),
  'Recorded sheets': rec.map((s) => [s.sections ? '2024' : '2014', s]),
};
const LINK = ['Traits', 'Actions', 'Bonus Actions'];
const clone = (x) => JSON.parse(JSON.stringify(x));
for (const [label, list] of Object.entries(sources)) {
  let sheets = 0; const link = {}; const linkSheets = new Set(); let saysDamage = 0; let linkRows = 0;
  const leg = { weaker: 0, nothing: 0 }; const legEg = []; let reactions = 0; let flat = 0; const flatEg = []; const eg = {};
  for (const [ed, s] of list) {
    let c; try { c = balanceCheck(s, { edition: ed }); } catch { continue; } sheets += 1;
    const model = s.sections ? s : fromLegacyModel(s);
    for (const rt of (c.rowTags ?? [])) {
      if (!rt.tags.some((t) => t.kind === 'not-counted' && t.reason === 'unpriced')) continue;
      const sec = rt.loc.section; const row = (model.sections?.[sec] ?? []).find((e) => e.name === rt.loc.entry);
      if (LINK.includes(sec)) {
        link[sec] = (link[sec] || 0) + 1; linkRows += 1; linkSheets.add(s.name);
        if (/\d+ \(\d+d\d+(?: [+-] \d+)?\) (?:\w+ )?damage/i.test(row?.text ?? '')) saysDamage += 1;
        (eg[sec] ??= []).length < 4 && eg[sec].push(`${s.name}: ${rt.loc.entry}`);
      } else if (sec === 'Legendary Actions') {
        const only = clone(model); only.sections['Legendary Actions'] = only.sections['Legendary Actions'].filter((e) => e.name === rt.loc.entry || /^Legendary Action Uses/.test(e.name ?? ''));
        let avg = 0; try { avg = sustainedOf(only, ed).legendary?.avg ?? 0; } catch { avg = 0; }
        if (avg > 0) leg.weaker += 1; else { leg.nothing += 1; legEg.length < 4 && legEg.push(`${s.name}: ${rt.loc.entry}`); }
      } else if (sec === 'Reactions') reactions += 1;
    }
    for (const sec of LINK) for (const e of model.sections?.[sec] ?? []) {
      const t = String(e.text ?? '');
      if (!/\d+\s*\(\d+d\d+/.test(t) && /\b\d+ \w+ damage\b/.test(t)) { flat += 1; flatEg.length < 4 && flatEg.push(`${s.name}: ${e.name}`); }
    }
  }
  console.log(`\n${label}: ${sheets} sheets`);
  console.log(`  A. rows that would get the link: ${linkRows} on ${linkSheets.size} sheets · ${JSON.stringify(link)} · ${saysDamage} say "damage" after a figure`);
  for (const [sec, xs] of Object.entries(eg)) console.log(`       ${sec}: ${xs.join(' | ')}`);
  console.log(`  B. legendary rows with the "does not price" note: ${leg.weaker} are priced and weaker · ${leg.nothing} price at nothing${legEg.length ? ` (${legEg.join(' | ')})` : ''}`);
  console.log(`  C. rows in Reactions with dice the check does not count: ${reactions}`);
  console.log(`  D. rows with a flat amount and no dice: ${flat}${flatEg.length ? ` (${flatEg.join(' | ')})` : ''}`);
}
