// THE LEDGER SCOREBOARD (Fable's round one, Part A, 2026-11-26). The owner reads one count each
// round: how many typed asks reached the finished sheet. It is read off generation.ledger, which
// the engine writes last, so it cannot be contradicted by a later pass.
/**
 * AND THE JUDGED SCOREBOARD FIRST, when the run carries one (work order of 7 December,
 * plans/HANDOFF-the-scoreboard-is-judged-by-a-call-2026-12-07.md). The harness asks a call, after the
 * sheet is finished, whether each typed request is done; it agreed with a hand read on 66 to 69 of
 * 87 requests where the engine's ledger agreed on 50. The engine's section is printed after it as
 * before, then every request where the two disagree, with the judge's own "missing" line.
 *
 * @param {Array<{ name: string, ledger: object[]|null, judged?: object[]|null }>} LEDGERS
 */
export function ledgerSection(LEDGERS) {
  return judgedSection(LEDGERS) + engineSection(LEDGERS);
}

const AGREE = { answered: 'yes', mismatch: 'part', open: 'no' };
function judgedSection(LEDGERS) {
  const withJ = LEDGERS.filter((x) => Array.isArray(x.judged) && x.judged.length);
  if (!withJ.length) return '';
  const all = withJ.flatMap((x) => x.judged);
  const c = { yes: 0, part: 0, no: 0, none: 0 }; for (const j of all) c[j.verdict ?? 'none'] += 1;
  const apart = [];
  for (const x of withJ) {
    const asks = (x.ledger ?? []).filter((e) => e.status !== 'header' && e.kind !== 'fact' && e.status !== 'not_a_row');
    for (const j of x.judged) {
      const e = asks.find((a) => a.clause === j.request);
      if (!e || AGREE[e.status] === j.verdict) continue;
      apart.push(`- ${x.name} · "${String(j.request).slice(0, 70)}" — engine ${e.status}${e.row ? ` (${e.row})` : ''}, judge ${j.verdict ?? 'no verdict'}${j.row ? ` (${j.row})` : ''}${j.missing ? ` — ${j.missing}` : ''}`);
    }
  }
  return '\n## The scoreboard, judged by the call\n\n'
    + `**${all.length} request(s) across ${withJ.length} sheet(s): ${c.yes} yes, ${c.part} part, ${c.no} no${c.none ? `, ${c.none} with no verdict` : ''}.**\n`
    + `\nWhere the judge and the engine's ledger disagree (answered = yes, mismatch = part, open = no): ${apart.length}\n\n${apart.join('\n')}${apart.length ? '\n' : ''}`;
}

function engineSection(LEDGERS) {
  const withL = LEDGERS.filter((x) => Array.isArray(x.ledger));
  if (!withL.length) return '';
  // ASKS AND FACTS APART (29 Nov). Round two's facts are ledger entries of their own kind; counting
  // them as asks put 69 "asks" on gm40 where there are 61 asks and 8 facts.
  // NOT A ROW IS ITS OWN LINE (1 Dec). The sort judges some typed words nothing a row could do ("a cat",
  // "Has a crew"); they are not asks, and counting them as open would read the sort's verdict as a miss.
  const all = withL.flatMap((x) => x.ledger.filter((e) => e.status !== 'header' && e.kind !== 'fact' && e.status !== 'not_a_row'));
  const notARow = withL.flatMap((x) => x.ledger.filter((e) => e.status === 'not_a_row'));
  const facts = withL.flatMap((x) => x.ledger.filter((e) => e.kind === 'fact'));
  const n = (f) => all.filter(f).length;
  const reasons = {};
  for (const e of all.filter((x) => x.status === 'open')) reasons[e.reason ?? 'unknown'] = (reasons[e.reason ?? 'unknown'] ?? 0) + 1;
  const answered = all.filter((e) => e.status === 'answered');
  const bySort = answered.filter((e) => e.boundBy === 'sort').length;
  const byPick = answered.filter((e) => e.boundBy === 'pick').length; // a catalog row the pick named before anything was invented (3 December)
  const byReceiptOrAnchor = answered.filter((e) => e.boundBy !== 'handed' && e.boundBy !== 'sort' && e.boundBy !== 'pick').length;
  return `\n## The ledger — typed asks that reached the sheet\n\n`
    + `**${all.length} ask(s) across ${withL.length} sheet(s): ${answered.length} answered `
    + `(${byReceiptOrAnchor} by receipt or anchor, ${answered.length - byReceiptOrAnchor - bySort - byPick} handed, ${bySort} by the sort${byPick ? `, ${byPick} by a picked catalog row` : ''}), `
    + `${n((e) => e.status === 'mismatch')} mismatch, ${n((e) => e.status === 'open')} open.**\n\n`
    + (notARow.length ? `${notARow.length} typed phrase(s) the sort judged not a row: ${notARow.map((e) => `"${String(e.clause).slice(0, 50)}"`).join(', ')}.\n\n` : '')
    + (Object.keys(reasons).length ? `Open by reason: ${Object.entries(reasons).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(', ')}.\n` : '')
    + (facts.length ? `\n**${facts.length} typed fact(s): ${facts.filter((e) => e.status === 'answered').length} the sheet agrees with, ${facts.filter((e) => e.status === 'mismatch').length} it does not.**${facts.filter((e) => e.status === 'mismatch').map((e) => ` ${e.field}: ${e.detail}.`).join('')}\n` : '')
    + (all.filter((e) => e.conditionUnchecked).length ? `\n${all.filter((e) => e.conditionUnchecked).length} entr(ies) name a condition the engine could not check against the row.\n` : '');
}
