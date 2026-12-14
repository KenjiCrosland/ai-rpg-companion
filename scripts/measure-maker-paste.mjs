/**
 * THE MAKER, M0.1 (plans/PLAN-statblock-maker-2026-12-11.md): the paste parser on real stat blocks. No product code.
 *   node --import ./scripts/alias-loader.mjs scripts/measure-maker-paste.mjs
 * 2024: every SRD 5.2.1 monster as its source text (scripts/srd-source/springbov-*.md), with the markdown taken off the
 *   way a copy from a rendered page would lose it. Compared with src/data/srd52-monsters.json.
 * 2014: every SRD 5.1 monster rendered as the classic printed block from print-2014's data. Compared with that data.
 * For each: read in full or not (and what was missing); name, AC, HP, CR and the six scores the same; the number of
 * rows per section the same; and damage per round through the page's own balance check the same.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseStatblockText } from '../src/tools/statblock-converter/statblock-text-parser.mjs';
import { PRINT_2014_RAW, legacyToBlock } from '../src/tools/statblock-generator/reskin/print-2014.mjs';
import { balanceCheck } from '../src/tools/statblock-generator/format-2024/balance-check.mjs';
import { fromLegacyModel } from '../src/tools/statblock-generator/format-2024/generate.mjs';

const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const clone = (x) => JSON.parse(JSON.stringify(x));
const dpr = (m, ed) => { try { return balanceCheck(clone(m), { edition: ed }).stats.find((s) => s.key === 'dpr').value; } catch { return 'error'; } };

// ---------------------------------------------------------------- 2024: the SRD's own text, markdown taken off
const unmark = (t) => t.replace(/^#+ /gm, '').replace(/\*\*\*([^*]+)\*\*\*/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')
  .replace(/^- /gm, '').replace(/^\|\s*-.*$/gm, '').replace(/^\|\s*STAT.*$/gm, '')
  .replace(/^\|\s*(STR|DEX|CON|INT|WIS|CHA)\s*\|\s*(\d+)\s*\|\s*([+-−–]?\d+)\s*\|\s*([+-−–]?\d+)\s*\|.*$/gm, '$1 $2 $3 $4');
const srd = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const byName = new Map((Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => [m.name, m]));
// a second 2024 source, laid out as a rendered page lays it out: "AC 17 Initiative +7 (17)", and the scores three to a row
// ("Str 21 +5 +5 Dex 9 −1 +3 Con 15 +2 +6"); it carries every Reactions section (the first source has three)
const unmark2 = (t) => t.replace(/^#+ /gm, '').replace(/^\|\s*:?-.*$/gm, '').replace(/^\|\s*\|\s*MOD.*$/gm, '')
  .replace(/\*\*\*([^*]+)\*\*\*/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')
  .replace(/^\|(.*)\|\s*$/gm, (m0, row) => row.split('|').map((c) => c.trim()).filter(Boolean).join(' '));
const blocksB = fs.readFileSync(path.join(R, 'scripts/srd-source/oldmanumby-monsters-A-Z.md'), 'utf8').split(/\n(?=# )/)
  .map((b) => ({ name: /^# (.+)$/m.exec(b)?.[1]?.trim(), text: unmark2(b) })).filter((b) => byName.has(b.name));
const blocks24 = ['springbov-12_MonstersA-Z.md', 'springbov-13_Animals.md'].flatMap((f) => fs.readFileSync(path.join(R, 'scripts/srd-source', f), 'utf8').split(/\n(?=## )/).slice(1))
  .map((b) => ({ name: /^## (.+)$/m.exec(b)?.[1]?.trim(), text: unmark(b) })).filter((b) => byName.has(b.name));

// ---------------------------------------------------------------- 2014: the classic printed block, from print-2014's data
const mod = (s) => { const m = Math.floor((s - 10) / 2); return m >= 0 ? `+${m}` : `${m}`; };
const line = (label, v) => (String(v ?? '').trim() ? `${label} ${String(v).trim()}` : null);
const render14 = (x) => [
  x.name, x.type_and_alignment, line('Armor Class', x.armor_class), line('Hit Points', x.hit_points), line('Speed', x.speed),
  ['str', 'dex', 'con', 'int', 'wis', 'cha'].map((k) => `${k.toUpperCase()} ${x[k]} (${mod(x[k])})`).join(' '),
  line('Saving Throws', x.saving_throws), line('Skills', x.skills), line('Damage Vulnerabilities', x.damage_vulnerabilities),
  line('Damage Resistances', x.damage_resistances), line('Damage Immunities', x.damage_immunities), line('Condition Immunities', x.condition_immunities),
  line('Senses', x.senses), line('Languages', x.languages), line('Challenge', x.challenge_rating),
  ...(x.abilities ?? []).map((e) => `${e.name}. ${e.description}`),
  ...(x.actions?.length ? ['Actions', ...x.actions.map((e) => `${e.name}. ${e.description}`)] : []),
  ...(x.legendary_actions?.length ? ['Legendary Actions', ...x.legendary_actions.map((e) => `${e.name}. ${e.description}`)] : []),
].filter(Boolean).join('\n');

function compare(label, cases) {
  const t = { n: 0, full: 0, numbers: 0, rows: 0, dpr: 0 }; const missing = {}; const bad = { numbers: [], rows: [], dpr: [] };
  for (const c of cases) {
    t.n += 1;
    const r = parseStatblockText(c.text);
    if (r.ok) t.full += 1; else for (const k of r.missing) missing[k] = (missing[k] ?? 0) + 1;
    const s = c.source;
    if (!r.model) continue;
    const m = r.model.sections ? r.model : fromLegacyModel(r.model); // a 2014 paste comes back in the page's 2014 shape
    const same = m.name === s.name && Number(m.ac) === Number(s.ac) && Number(m.hp) === Number(s.hp) && Number(m.cr) === Number(s.cr)
      && ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'].every((k) => Number(m.stats?.[k]) === Number(s.stats?.[k]));
    if (same) t.numbers += 1; else if (bad.numbers.length < 6) bad.numbers.push(`${s.name}: ${JSON.stringify([m.ac, m.hp, m.cr])} vs ${JSON.stringify([s.ac, s.hp, s.cr])}`);
    const counts = (x) => Object.entries(x.sections ?? {}).filter(([k]) => !(c.noReactions && k === 'Reactions')).map(([k, v]) => `${k}:${(v ?? []).filter((e) => !/^Legendary Action Uses/.test(e.name ?? '')).length}`).filter((p) => !/:0$/.test(p)).sort().join(' ');
    if (counts(m) === counts(s)) t.rows += 1; else if (bad.rows.length < 8) bad.rows.push(`${s.name}: ${counts(m)} | source ${counts(s)}`);
    const a = dpr(r.model, c.ed); const b = dpr(s, c.ed);
    if (a === b) t.dpr += 1; else if (bad.dpr.length < 10) bad.dpr.push(`${s.name}: ${a} vs ${b}`);
  }
  console.log(`\n${label}: ${t.n} monsters · read in full ${t.full} · name/AC/HP/CR/scores the same ${t.numbers} · rows per section the same ${t.rows} · damage per round the same ${t.dpr}`);
  console.log(`  missing: ${JSON.stringify(missing)}`);
  for (const [k, xs] of Object.entries(bad)) if (xs.length) console.log(`  ${k} differ, e.g.\n    ${xs.join('\n    ')}`);
}
compare('SRD 2024, source A (springbov; its text has no Reactions, so they are not counted)', blocks24.map((b) => ({ ed: '2024', text: b.text, source: byName.get(b.name), noReactions: true })));
compare('SRD 2024, source B (oldmanumby; laid out as a rendered page)', blocksB.map((b) => ({ ed: '2024', text: b.text, source: byName.get(b.name) })));
compare('SRD 2014 (rendered as printed)', PRINT_2014_RAW.map((x) => ({ ed: '2014', text: render14(x), source: legacyToBlock(x) })).filter((c) => Number.isFinite(c.source.cr) && c.source.hp > 0));

// ---------------------------------------------------------------- the sites' layouts (the paste order, Part A)
// Each SRD monster written as a site lays it out (src/tools/statblock-converter/paste-layouts.mjs), parsed, and compared
// with the data it was written from. One table: per layout, blocks, read in full, name right, AC/HP/CR/scores right,
// rows per section right, damage per round the same.
const L = await import('../src/tools/statblock-converter/paste-layouts.mjs');
const { namesFromHtml } = await import('../src/tools/statblock-converter/paste-names.mjs');
const { JSDOM } = await import('jsdom');
const domParser = new (new JSDOM('').window.DOMParser)();
const srd24 = [...byName.values()];
const raw14 = PRINT_2014_RAW.filter((x) => Number.isFinite(legacyToBlock(x).cr) && legacyToBlock(x).hp > 0);
const countsOf = (x) => Object.entries(x.sections ?? {}).map(([k, v]) => [k, (v ?? []).filter((e) => !/^Legendary Action Uses/.test(e.name ?? '')).length])
  .filter(([, n]) => n).sort().map(([k, n]) => `${k}:${n}`).join(' ');
export function layoutRow(label, cases) {
  const t = { n: 0, full: 0, name: 0, numbers: 0, rows: 0, dpr: 0 };
  const per = [];
  for (const c of cases) {
    t.n += 1;
    const r = parseStatblockText(c.text, c.opts);
    if (r.ok) t.full += 1;
    const m = r.model ? (r.model.sections ? r.model : fromLegacyModel(r.model)) : null;
    const s = c.source;
    const ok = {
      name: !!m && m.name === s.name,
      numbers: !!m && Number(m.ac) === Number(s.ac) && Number(m.hp) === Number(s.hp) && Number(m.cr) === Number(s.cr) && STATS.every((k) => Number(m.stats?.[k]) === Number(s.stats?.[k])),
      rows: !!m && countsOf(m) === countsOf(s),
      dpr: !!r.model && dpr(r.model, c.ed) === dpr(s, c.ed),
    };
    for (const k of Object.keys(ok)) if (ok[k]) t[k] += 1;
    per.push({ name: s.name, ...ok });
  }
  console.log(`| ${label} | ${t.n} | ${t.full} | ${t.name} | ${t.numbers} | ${t.rows} | ${t.dpr} |`);
  return per;
}
const STATS = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
const block14 = (x) => legacyToBlock(x);
console.log('\n| Layout | Blocks | Read in full | Name right | AC, HP, CR, scores right | Rows right | Damage per round the same |\n|---|---|---|---|---|---|---|');
layoutRow('D&D Beyond, 2024 free rules', srd24.map((m) => ({ ed: '2024', text: L.ddb2024(m), source: m })));
layoutRow('D&D Beyond, 2014 monster page', raw14.map((x) => ({ ed: '2014', text: L.ddb2014(x), source: block14(x) })));
layoutRow('Printed 2014, tab table (aidedd, dandwiki, 5esrd)', raw14.map((x) => ({ ed: '2014', text: L.printed2014(x), source: block14(x) })));
layoutRow('5e.d20srd.org', raw14.map((x) => ({ ed: '2014', text: L.d20srd2014(x), source: block14(x) })));
layoutRow('Roll20, no damage averages', raw14.map((x) => ({ ed: '2014', text: L.roll20_2014(x), source: block14(x) })));
layoutRow('open5e 2024 (measured, not fixed)', srd24.map((m) => ({ ed: '2024', text: L.open5e2024(m), source: m })));
layoutRow('Homebrewery, our 2014 export', raw14.map((x) => ({ ed: '2014', text: L.homebrewery2014(x), source: block14(x) })));
layoutRow('Homebrewery, our 2024 export', srd24.map((m) => ({ ed: '2024', text: L.homebrewery2024(m), source: m })));
layoutRow('Homebrewery, blockquote form (2014)', raw14.map((x) => ({ ed: '2014', text: L.homebreweryQuote2014(x), source: block14(x) })));
layoutRow('5e.tools, 2024', srd24.map((m, i) => ({ ed: '2024', text: L.fiveEtools2024(m, i), source: m })));
layoutRow('5e.tools, 2014 (the 2024 top over 2014 rows)', raw14.map((x, i) => ({ ed: '2014', text: L.fiveEtools2014(x, i), source: block14(x) })));
layoutRow('PDF, SRD 5.2 (labels split on every other)', srd24.map((m, i) => ({ ed: '2024', text: L.pdf2024(m, { split: i % 2 === 0 }), source: m })));
layoutRow('PDF, SRD 5.1', raw14.map((x) => ({ ed: '2014', text: L.pdf2014(x), source: block14(x) })));

// hand-typed homebrew: no data to compare with, so the rows each block has (as a GM would count them)
for (const withHtml of [false, true]) {
  let right = 0; const got = [];
  for (const h of L.HOMEBREW) {
    const opts = withHtml ? { names: namesFromHtml(L.homebrewHtml(h), domParser) } : undefined;
    const r = parseStatblockText(h.text, opts);
    const sheet = r.model ? (r.model.sections ? r.model : fromLegacyModel(r.model)) : null; // a block in 2014 wording comes back in the 2014 shape
    const counts = Object.fromEntries(Object.entries(sheet?.sections ?? {}).map(([k, v]) => [k, (v ?? []).filter((e) => !/^Legendary Action Uses/.test(e.name ?? '')).length]).filter(([, n]) => n));
    const same = JSON.stringify(Object.entries(counts).sort()) === JSON.stringify(Object.entries(h.rows).sort());
    if (same) right += 1;
    got.push(`${h.name} ${JSON.stringify(counts)}${same ? '' : ` (a GM counts ${JSON.stringify(h.rows)})`}`);
  }
  console.log(`\nHand-typed homebrew, ${withHtml ? 'pasted with its formatted copy' : 'plain text'}: rows right on ${right} of ${L.HOMEBREW.length}\n  ${got.join('\n  ')}`);
}
