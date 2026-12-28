#!/usr/bin/env node
/**
 * THE BALANCE CHECK ON MONSTERS WE DID NOT WRITE (plans/HANDOFF-balance-check-homebrew-order-2026-12-27.md, section 5).
 *
 *   node --import ./scripts/alias-loader.mjs scripts/measure-check-thirdparty.mjs [--examples N]
 *
 * 1. The four homebrew fixtures (format-2024/__tests__/fixtures/homebrew/), pasted and checked: damage, save DC, verdict.
 * 2. 1,527 third-party monsters (Kobold Press's Tome of Beasts 1-3 and Creature Codex) from the public Open5e API,
 *    downloaded once into scripts/.cache/open5e/ (git-ignored: OGL text, never committed), converted to the page's 2014
 *    sheet and checked. Its CONTROL is the SRD through the same API and the same converter, against our own file
 *    (310 of 317 the same damage on 27 December): a converter that drifts makes the rest worthless.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parseStatblockText } from '../src/tools/statblock-converter/statblock-text-parser.mjs';
import { balanceCheck } from '../src/tools/statblock-generator/format-2024/balance-check.mjs';
import { fromLegacyModel } from '../src/tools/statblock-generator/format-2024/generate.mjs';
import { attackRowsOf, gateOf, TEXT_GATE } from '../src/tools/statblock-generator/reskin/damage-read.mjs';

const CACHE = 'scripts/.cache/open5e';
const BOOKS = ['tob', 'cc', 'tob2', 'tob3'];
const FIXTURES = 'src/tools/statblock-generator/format-2024/__tests__/fixtures/homebrew';
const EXAMPLES = Number(process.argv[process.argv.indexOf('--examples') + 1]) || 0;
const log = console.log; console.log = () => {}; console.warn = () => {};
const clone = (x) => JSON.parse(JSON.stringify(x));

async function book(slug) {
  const file = path.join(CACHE, `${slug}.json`);
  if (!fs.existsSync(file)) {
    fs.mkdirSync(CACHE, { recursive: true });
    const res = await fetch(`https://api.open5e.com/v1/monsters/?document__slug=${slug}&limit=600`);
    if (!res.ok) throw new Error(`Open5e ${slug}: ${res.status}`);
    fs.writeFileSync(file, await res.text());
  }
  return JSON.parse(fs.readFileSync(file, 'utf8')).results;
}
const mod = (s) => { const m = Math.floor((s - 10) / 2); return m >= 0 ? `+${m}` : `${m}`; };
/** an Open5e v1 monster as the page's 2014 sheet; bonus actions as "Name (Bonus Action)" abilities, as the app writes them */
function sheetOf(x) {
  const row = (e) => ({ name: e.name, description: e.desc });
  return {
    name: x.name, type_and_alignment: `${x.size} ${String(x.type).toLowerCase()}, ${x.alignment}`,
    armor_class: `${x.armor_class}${x.armor_desc ? ` (${x.armor_desc})` : ''}`, hit_points: `${x.hit_points} (${String(x.hit_dice).replace(/\s*([+-])\s*/, ' $1 ')})`,
    speed: Object.entries(x.speed ?? {}).map(([k, v]) => (k === 'walk' ? `${v} ft.` : `${k} ${v} ft.`)).join(', '),
    attributes: ['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma'].map((k) => `${k.slice(0, 3).toUpperCase()} ${x[k]} (${mod(x[k])})`).join(', '),
    saving_throws: '', skills: '', damage_vulnerabilities: x.damage_vulnerabilities, damage_resistances: x.damage_resistances,
    damage_immunities: x.damage_immunities, condition_immunities: x.condition_immunities, senses: x.senses, languages: x.languages,
    challenge_rating: String(x.challenge_rating),
    abilities: [...(x.special_abilities ?? []).map(row), ...(x.bonus_actions ?? []).map((e) => ({ name: `${e.name} (Bonus Action)`, description: e.desc }))],
    actions: (x.actions ?? []).map(row), reactions: (x.reactions ?? []).map(row), legendary_actions: (x.legendary_actions ?? []).map(row),
  };
}
const stat = (b, k) => b.stats.find((s) => s.key === k);

// ---------------------------------------------------------------- 1. the homebrew fixtures
log('## The homebrew fixtures, pasted');
for (const f of fs.readdirSync(FIXTURES).filter((n) => n.endsWith('.md') && n !== 'README.md')) {
  const r = parseStatblockText(fs.readFileSync(path.join(FIXTURES, f), 'utf8'));
  const b = balanceCheck(clone(r.model), { edition: r.edition });
  const d = stat(b, 'dpr');
  log(`  ${f} (${r.edition}): damage ${d.value} ${d.verdict} (typical ${Math.round(d.band?.typical)}); save DC ${stat(b, 'dc').value ?? 'none'}; unplaced ${r.unplaced?.length ?? 0}; rounds ${b.damageWorking.rounds.map((q) => `${q.label} ${q.value}`).join(', ')}`);
  const named = [...(d.leftOut?.rows ?? []), ...(d.leftOut?.spells ?? []), ...(d.unpricedSpells ?? [])].filter((x, i, a) => a.indexOf(x) === i);
  if (named.length) log(`     named at the number: ${named.join(', ')}`);
}

// ---------------------------------------------------------------- 2. the control
const ours = new Map(JSON.parse(fs.readFileSync('src/data/srd-monsters.json', 'utf8')).map((m) => [m.name.toLowerCase(), m]));
let n = 0; let same = 0;
for (const x of await book('wotc-srd')) {
  const o = ours.get(x.name.toLowerCase()); if (!o) continue; n += 1;
  if (stat(balanceCheck(clone(o), { edition: '2014' }), 'dpr').value === stat(balanceCheck(sheetOf(x), { edition: '2014' }), 'dpr').value) same += 1;
}
log(`\n## Control: ${same} of ${n} SRD monsters read the same damage through the converter as from our file`);

// ---------------------------------------------------------------- 3. the third-party books
let total = 0; let zero = 0; let sheetsLeft = 0; const verdicts = {}; const kinds = {}; const ex = {};
for (const slug of BOOKS) for (const x of await book(slug)) {
  total += 1;
  const sheet = sheetOf(x); const b = balanceCheck(clone(sheet), { edition: '2014' });
  const d = stat(b, 'dpr'); verdicts[d.verdict] = (verdicts[d.verdict] ?? 0) + 1; if (!d.value) zero += 1;
  const m = fromLegacyModel(clone(sheet)); const atk = attackRowsOf(m); let left = false;
  for (const t of b.rowTags) for (const tag of t.tags) {
    if (tag.kind !== 'not-counted' || tag.reason !== 'unpriced') continue;
    left = true;
    const e = (m.sections[t.loc.section] ?? []).find((q) => q.name === t.loc.entry); const text = e?.text ?? '';
    const sec = t.loc.section; const save = /saving throw/i.test(text);
    const k = sec === 'Traits' ? (save ? 'trait: a save with damage' : 'trait: damage, no save')
      : sec !== 'Actions' && sec !== 'Bonus Actions' ? `${sec}: with damage`
        : `${sec}: ${gateOf(e) || TEXT_GATE.test(text) ? 'limited, ' : ''}${atk.some((a) => a.e === e) ? 'an attack' : save ? 'a save' : 'other damage'}`;
    kinds[k] = (kinds[k] ?? 0) + 1; (ex[k] ??= []).push(`${x.name} (CR ${x.challenge_rating}) / ${t.loc.entry}`);
  }
  if (left) sheetsLeft += 1;
}
log(`\n## ${total} third-party monsters: damage verdicts ${JSON.stringify(verdicts)}; damage 0 or none ${zero}; sheets with a damage row no read counts ${sheetsLeft}`);
for (const [k, c] of Object.entries(kinds).sort((a, b) => b[1] - a[1])) {
  log(`  ${String(c).padStart(4)}  ${k}`);
  for (const s of (ex[k] ?? []).slice(0, EXAMPLES)) log(`          ${s}`);
}
