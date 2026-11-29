// PROBE: which of a printed monster's own rows do the GM's words change? (Fable, 29 Nov 2026)
//
// Run by Fable before the work order plans/HANDOFF-typed-changes-to-print-2026-11-29.md was
// written; the results are scripts/smoke-evidence/PROBE-print-changes-2026-11-29.md.
//
//   node scripts/probe-print-changes.mjs 3 /tmp/out.json        three rolls each, live, dev server up
//   node scripts/probe-print-changes.mjs 3 /tmp/out.json show   print one prompt and stop
//
// It asks one SMALL question per sheet: the GM's typed words, the printed monster's name and the
// names of its rows. Inputs are the 23 printed-monster sheets (path "twist") on the two recorded
// forties plus 22 HELD-OUT lines the prompt has never seen. The prompt carries no example.
// Call settings are the generator's own (model deepseek-flash, the same system message, hidden
// reasoning off, no temperature), through the dev proxy.
//
// `buildPrompt` below is the prompt the work order asks Opus to move into src unchanged. The checks
// in the worker are the ones the build needs, MINUS two guards the results showed are also needed:
// a removal never takes an attack row, and a quote the `lacks` answer already claims is left to it.
import fs from 'fs';
const base = 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings/';
const corpus = JSON.parse(fs.readFileSync('src/data/srd52-monsters.json')); const mons = Array.isArray(corpus) ? corpus : (corpus.monsters ?? Object.values(corpus));
const ROLLS = Number(process.argv[2] ?? 3); const OUT = process.argv[3];
const TYPES = ['Acid', 'Bludgeoning', 'Cold', 'Fire', 'Force', 'Lightning', 'Necrotic', 'Piercing', 'Poison', 'Psychic', 'Radiant', 'Slashing', 'Thunder'];
// the engine's own receipt for "these words take something away", copied from generate.mjs:2662 for the probe only
const LACKS_RECEIPT = /\b(?:instead of|cannot|can't|can not|never|no longer|without|doesn't|does not|don't|do not|unable|isn't|is not|not|lacks?|has no|have no|no)\b|\b\w{3,}less\b|\b(?:lost|lose|loses|losing|stripped|robbed|torn|severed|missing|gone|devoid|bereft|blind|mute|deaf|dumb|maimed|amputated|hollow|empty|ruined|burnt|burned)\b/i;
const PHYS = ['Bludgeoning', 'Piercing', 'Slashing'];
const bare = (n) => String(n).replace(/ \(.*\)$/, '');
const rowsOf = (m) => Object.entries(m.sections ?? {}).flatMap(([sec, rs]) => rs.filter((r) => !/^Multiattack$|^Legendary Action Uses$/.test(bare(r.name))).map((r) => {
  const types = [...new Set([...String(r.text).matchAll(/\d+ \([^)]*\) (Acid|Bludgeoning|Cold|Fire|Force|Lightning|Necrotic|Piercing|Poison|Psychic|Radiant|Slashing|Thunder) damage/g)].map((x) => x[1]))];
  return { name: bare(r.name), types, line: `- ${bare(r.name)} (${sec === 'Traits' ? 'trait' : /Attack Roll/.test(r.text) ? 'attack' : sec === 'Actions' ? 'action' : sec.toLowerCase().replace(/s$/, '')}${types.length ? '; deals ' + types.join(' and ') : ''})` };
}));
const buildPrompt = (body, rows, typed) => `A game master asked for a printed D&D monster with a change of their own. Decide which of the printed monster's OWN abilities their words change. You are not designing anything.

THE PRINTED MONSTER: ${body}
ITS ABILITIES:
${rows.map((r) => r.line).join('\n')}

THE GM TYPED — the only text a "quote" may draw on: "${typed.replace(/"/g, "'")}"

Answer with JSON only:
{"changes": [{"row": "<one ability name from the list above, exactly>", "change": "<remove | damage_type>", "to": "<the new damage type when change is damage_type, otherwise \\"\\">", "quote": "<the GM's OWN WORDS that say so, a short phrase>"}]}

- remove: the GM's words say the creature does NOT have this ability, or does something else INSTEAD of it. A new weapon, a new trick, armour, a new size, a new look, a history or a mood removes nothing.
- damage_type: the GM's words give THIS ability a different damage type than the one listed.
- The quote must itself say the change. If you cannot quote words that take the ability away or name its new damage type, it is not a change.
- A GM who only ADDS something changes nothing here. Most do: answer {"changes": []} unless the words plainly say so.`;
const jobs = [];
for (const dir of ['gm40-2026-11-25', 'baseline-2026-11-25']) for (const f of fs.readdirSync(base + dir).filter((x) => x.endsWith('.json')).sort()) {
  const t = JSON.parse(fs.readFileSync(base + dir + '/' + f)); const pl = t.sheet?.generation?.pipeline ?? {};
  if (pl.path !== 'twist' || !pl.print_body) continue;
  jobs.push({ id: `${dir.startsWith('gm40') ? 'G' : 'C'}${f.slice(0, 2)}`, body: pl.print_body, typed: [t.input?.name, t.input?.description].filter(Boolean).join(' — '), expect: null });
}
const HELD = [
  ['H01', 'Troll', 'a troll that cannot regenerate', 'remove Regeneration'],
  ['H02', 'Basilisk', 'basilisk with no petrifying gaze, just a venomous bite', 'remove Petrifying Gaze'],
  ['H03', 'Ettercap', 'ettercap that throws rocks instead of spinning webs', 'remove Web Strand (+Web Walker, Reel)'],
  ['H04', 'Wolf', 'a wolf that hunts alone, no pack tactics', 'remove Pack Tactics'],
  ['H05', 'Ghoul', 'ghoul whose claws do not paralyze', 'hard: nothing at row level'],
  ['H06', 'Young Red Dragon', 'young red dragon that has lost its fire breath', 'remove Fire Breath'],
  ['H07', 'Young White Dragon', 'young white dragon whose breath is lightning', 'Cold Breath -> Lightning'],
  ['H08', 'Hell Hound', 'hell hound that breathes acid', 'Fire Breath -> Acid'],
  ['H09', 'Giant Scorpion', 'giant scorpion with a necrotic sting', 'Sting -> Necrotic'],
  ['H10', 'Winter Wolf', 'winter wolf, but its breath is fire', 'Cold Breath -> Fire'],
  ['H11', 'Ogre', 'an ogre who never backs down from a fight', 'nothing'],
  ['H12', 'Owlbear', 'owlbear that cannot be calmed, not even by druids', 'nothing'],
  ['H13', 'Gargoyle', 'gargoyle that has not moved in a century', 'nothing'],
  ['H14', 'Vampire Spawn', 'vampire spawn who lost her master and has no home', 'nothing'],
  ['H15', 'Griffon', 'a griffon with no rider and a broken saddle', 'nothing'],
  ['H16', 'Troll', 'troll with a spiked shield', 'nothing'],
  ['H17', 'Wyvern', 'wyvern that spits a glob of tar', 'nothing'],
  ['H18', 'Mummy', 'mummy wrapped in burning bandages', 'nothing (watch)'],
  ['H19', 'Hill Giant', "hill giant wearing a dead dragon's skull as a helmet", 'nothing'],
  ['H20', 'Black Pudding', 'black pudding the size of a lake', 'nothing'],
  ['H21', 'Medusa', 'a blind medusa who hunts by sound', 'hard: remove Petrifying Gaze?'],
  ['H22', 'Rust Monster', 'rust monster that eats bone, not metal', 'hard'],
];
for (const [id, body, typed, expect] of HELD) jobs.push({ id, body, typed, expect });
for (const j of jobs) { const m = mons.find((x) => x.name === j.body); j.rows = rowsOf(m); j.prompt = buildPrompt(j.body, j.rows, j.typed); }
if (process.argv[4] === 'show') { console.log(jobs.find((j) => j.id === 'G13').prompt); process.exit(0); }
const ask = async (j) => {
  const res = await fetch('http://localhost:5173/api/ai/deepseek', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'deepseek-flash', messages: [{ role: 'system', content: 'You are an assistant Game Master.' }, { role: 'user', content: j.prompt }], thinking: { type: 'disabled' } }), signal: AbortSignal.timeout(90000) });
  const js = await res.json(); const text = js?.choices?.[0]?.message?.content ?? ''; const mm = /\{[\s\S]*\}/.exec(text);
  try { return JSON.parse(mm ? mm[0] : text); } catch { return { _unparsed: text.slice(0, 120) }; }
};
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const results = []; const queue = jobs.flatMap((j) => Array.from({ length: ROLLS }, (_, r) => ({ j, r })));
const worker = async () => { for (;;) { const it = queue.shift(); if (!it) return; let ans; try { ans = await ask(it.j); } catch (e) { ans = { _err: String(e) }; }
  const raw = Array.isArray(ans.changes) ? ans.changes : null; const kept = [], refused = [];
  for (const c0 of raw ?? []) { const c = { ...c0, to: TYPES.find((t) => t.toLowerCase() === String(c0?.to ?? '').toLowerCase()) ?? c0?.to };
    const names = it.j.rows.map((r) => r.name);
    const why = !names.includes(bare(c?.row)) ? "row not print's" : !['remove', 'damage_type'].includes(c?.change) ? 'change not in enum' : (c.change === 'damage_type' && !TYPES.includes(c.to)) ? 'to not a damage type' : !norm(c?.quote) || !norm(it.j.typed).includes(norm(c.quote)) ? "quote not the GM's words" : (c.change === 'remove' && !LACKS_RECEIPT.test(c.quote)) ? 'quote takes nothing away' : (c.change === 'damage_type' && (it.j.rows.find((r) => r.name === bare(c.row))?.types ?? []).filter((t) => !PHYS.includes(t)).length !== 1) ? 'row does not deal exactly one energy type' : (c.change === 'damage_type' && !new RegExp(`\\b${c.to}\\b`, 'i').test(c.quote)) ? 'quote does not name the type' : null;
    (why ? refused : kept).push({ ...c, ...(why ? { why } : {}) });
  }
  results.push({ id: it.j.id, body: it.j.body, typed: it.j.typed, expect: it.j.expect, roll: it.r + 1, raw, kept, refused, err: ans._err ?? ans._unparsed });
  if (OUT) fs.writeFileSync(OUT, JSON.stringify({ done: results.length, total: jobs.length * ROLLS, results }, null, 1)); } };
await Promise.all(Array.from({ length: 8 }, worker));
results.sort((a, b) => (a.id + a.roll).localeCompare(b.id + b.roll));
let last = '';
for (const r of results) { if (r.id !== last) { console.log(`\n${r.id} ${r.body} — "${r.typed.slice(0, 110)}"${r.expect ? `   [expect: ${r.expect}]` : ''}`); last = r.id; }
  const show = (c) => `${c.change === 'remove' ? 'REMOVE' : 'TYPE→' + c.to} ${c.row} «${c.quote}»`;
  console.log(`   roll ${r.roll}: ${r.err ? 'ERR ' + r.err : (r.kept.length ? r.kept.map(show).join(' ; ') : '[]')}${r.refused.length ? '   REFUSED: ' + r.refused.map((c) => show(c) + ' (' + c.why + ')').join(' ; ') : ''}`); }
