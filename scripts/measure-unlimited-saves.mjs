#!/usr/bin/env node
/**
 * WHAT WOULD COUNTING EVERY UNLIMITED SAVE DO TO DAMAGE PER ROUND? (the unlimited-saves order, 7 December.) On SRD 2024
 * and the recorded sheets of both forties: every row in Actions or Bonus Actions that the reader reads as a save, deals
 * damage, and has no Recharge or per-day limit in its name. Today none of them is counted unless a form made it. This
 * simulates the proposed rule on the page's own three best rounds and lists every sheet whose figure would move:
 *   - used by the Multiattack ("…and uses X", the reader's pointer): added to each attack round. The Multiattack says
 *     it is used, so it counts whatever its target clause says; a row the save reader cannot fit is priced as a gated
 *     save is priced from text today (its first printed average, twice for an area);
 *   - in Actions, not used by the Multiattack: a round the monster can take instead (in each of the three rounds);
 *   - in Bonus Actions: added to every round;
 *   - the Multiattack's "replace one attack with X": left as it is read today (already priced when X is an area).
 * The second and third count only a save whose target clause holds no words beyond the forms' own ("that has the Prone
 * condition" is a limit the fields do not hold; such a row keeps today's reading). Both readings are printed.
 * An area counts two targets, as everywhere else. Measurement only: nothing in the product reads these lines.
 * Usage: node --import ./scripts/alias-loader.mjs scripts/measure-unlimited-saves.mjs "$PWD"
 */
import fs from 'node:fs'; import path from 'node:path';
const R = process.argv[2];
const { readRow, rowContext, inlineOf, ensureRowIds, bareName } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/row-fields.mjs'));
const { numbersOf } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/row-numbers.mjs'));
const { balanceCheck, judgeValue } = await import(path.join(R, 'src/tools/statblock-generator/format-2024/balance-check.mjs'));
const { gateOf, avgOf } = await import(path.join(R, 'src/tools/statblock-generator/reskin/damage-read.mjs'));
const srd = JSON.parse(fs.readFileSync(path.join(R, 'src/data/srd52-monsters.json'), 'utf8'));
const REC = path.join(R, 'src/tools/statblock-generator/reskin/__tests__/fixtures/recordings');
const sources = {
  'SRD 2024': (Array.isArray(srd) ? srd : Object.values(srd)).filter((m) => m.sections).map((m) => ({ ed: '2024', sheet: m })),
  'GM forty': fs.readdirSync(path.join(REC, 'gm40-2026-11-25')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(REC, 'gm40-2026-11-25', f), 'utf8')).sheet).filter(Boolean).map((s) => ({ ed: s.sections ? '2024' : '2014', sheet: s })),
  'Canary forty': fs.readdirSync(path.join(REC, 'baseline-2026-11-25')).sort().map((f) => JSON.parse(fs.readFileSync(path.join(REC, 'baseline-2026-11-25', f), 'utf8')).sheet).filter(Boolean).map((s) => ({ ed: s.sections ? '2024' : '2014', sheet: s })),
};
const LEGACY = { Actions: 'actions', 'Bonus Actions': 'bonus_actions' };
const rowsIn = (sheet, sec) => (sheet.sections ? sheet.sections[sec] ?? [] : sheet[LEGACY[sec]] ?? []);
for (const [label, list] of Object.entries(sources)) {
  let rows = 0; const kinds = { alone: 0, uses: 0, replace: 0, bonus: 0 }; const moved = []; const verdicts = {}; let unreadSaves = 0; let extraWords = 0; const movedAll = [];
  for (const { ed, sheet: saved } of list) {
    const sheet = ensureRowIds(JSON.parse(JSON.stringify(saved)));
    const ctx = rowContext(sheet, { edition: ed, inline: sheet.inline ?? inlineOf(sheet) });
    let check; try { check = balanceCheck(sheet, { edition: ed }); } catch { continue; }
    const dpr = check.stats.find((s) => s.key === 'dpr');
    const rounds = (check.damageWorking?.rounds ?? check.working?.rounds ?? []).map((r) => ({ ...r }));
    if (!rounds.length || dpr?.value == null) continue;
    const leg = Math.round(rounds[0].rows?.find((x) => x.part === 'legendary')?.amount ?? 0);
    const multi = rowsIn(sheet, 'Actions').find((r) => /^Multiattack$/i.test(bareName(r.name)));
    const mf = multi ? (multi.fields ?? readRow(multi, 'Actions', ctx)?.fields) : null;
    const mtext = String(multi?.text ?? multi?.description ?? '');
    const found = [];
    for (const sec of ['Actions', 'Bonus Actions']) for (const row of rowsIn(sheet, sec)) {
      if (row === multi || gateOf(row)) continue;
      const res = row.fields ? { fields: row.fields } : readRow(row, sec, ctx);
      if (res?.unread && /^save/.test(res.unread) && /\d+ \(\d+d\d+/.test(String(row.text ?? row.description ?? ''))) unreadSaves++;
      const text = String(row.text ?? row.description ?? '');
      const used = sec === 'Actions' && mf?.also === row.id;
      let v = 0; let plain = true;
      if (res?.fields?.kind === 'save') {
        const n = numbersOf(res.fields, ctx); v = n.avg * (n.area ? 2 : 1);
        const w = res.fields.who ?? {}; const t = w.tail ?? '';
        // the target clause holds only what the forms write: nothing, an Emanation's origin, a Sphere's centre
        plain = !t || (w.shape === 'Emanation' && t === ` originating from ${ctx.inline}`) || (w.shape === 'Sphere' && new RegExp(`^ centered on a point ${ctx.inline.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')} can see within \\d+ feet$`).test(t));
      } else if (used && /Saving Throw/i.test(text) && !/Attack Roll:|Attack:/.test(text)) {
        v = avgOf(text) * (/each creature|Cone|Sphere|radius|Line|Emanation|Cube/i.test(text) ? 2 : 1); // as a gated save is read from text today
      } else continue;
      if (!v) continue;
      const named = mtext.includes(bareName(row.name));
      const kind = sec === 'Bonus Actions' ? 'bonus' : used ? 'uses' : (mf?.replace === row.id || named) ? 'replace' : 'alone';
      if (!plain && kind !== 'uses' && kind !== 'replace') extraWords++;
      rows++; kinds[kind]++; found.push({ name: row.name, kind, v, plain });
    }
    if (!found.length) continue;
    // the proposed rounds: `all` counts every such save; the rule counts an alone or bonus save only when its target clause is plain
    const propose = (all) => {
      let next = rounds.map((r) => ({ kind: r.kind, value: r.value }));
      for (const f of found.filter((x) => x.kind === 'uses')) next = next.map((r) => (r.kind === 'attacks' ? { ...r, value: r.value + f.v } : r));
      for (const f of found.filter((x) => x.kind === 'alone' && (all || x.plain))) next = [...next, ...[0, 1, 2].map(() => ({ kind: 'ability', value: f.v + leg }))].sort((a, b) => b.value - a.value).slice(0, 3);
      for (const f of found.filter((x) => x.kind === 'bonus' && (all || x.plain))) next = next.map((r) => ({ ...r, value: r.value + f.v }));
      return Math.round(next.reduce((a, r) => a + r.value, 0) / 3);
    };
    const after = propose(false); const afterAll = propose(true);
    const line = (to) => { const j = judgeValue(sheet, 'dpr', to, { edition: ed }); return { k: `${dpr.verdict} → ${j.verdict}`, text: `${sheet.name} (CR ${sheet.cr ?? sheet.challenge_rating}, ${ed}): ${dpr.value} → ${to}, typical ${Math.round(dpr.band?.typical ?? 0)}, ${dpr.verdict} → ${j.verdict} · ${found.map((f) => `${f.name} [${f.kind} ${f.v}${f.plain ? '' : ', extra target words'}]`).join(', ')}` }; };
    if (after !== dpr.value) { const l = line(after); verdicts[l.k] = (verdicts[l.k] || 0) + 1; moved.push(l.text); }
    if (afterAll !== dpr.value && afterAll !== after) movedAll.push(line(afterAll).text);
  }
  console.log(`\n${label}: ${list.length} sheets · ${rows} unlimited damaging saves the reader reads (alone in Actions ${kinds.alone} · the Multiattack "uses" it ${kinds.uses} · the Multiattack can replace an attack with it ${kinds.replace} · Bonus Actions ${kinds.bonus}) · save rows with dice the reader does not read: ${unreadSaves}`);
  console.log(`   alone or bonus saves with extra target words (kept as today): ${extraWords}`);
  console.log(`   sheets whose damage per round would move: ${moved.length} · verdicts: ${JSON.stringify(verdicts)}`);
  for (const m of moved) console.log('     ' + m);
  console.log(`   and these would ALSO move if extra target words were ignored: ${movedAll.length}`);
  for (const m of movedAll) console.log('     ' + m);
}
