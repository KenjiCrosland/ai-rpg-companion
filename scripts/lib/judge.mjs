/**
 * THE SCOREBOARD JUDGE (work order of 7 December, plans/HANDOFF-the-scoreboard-is-judged-by-a-call-2026-12-07.md).
 *
 * Every round is judged by how many of the GM's typed requests the finished sheet does. The engine's
 * own ledger keeps that by shared words and a timing regex, and agreed with a hand read on 50 of 87
 * requests; this call, shown what the GM typed, the finished statblock and the requests, agreed on 66
 * to 69 and never called an undone request done (scripts/smoke-evidence/PROBE-ledger-judge-2026-12-07.md).
 *
 * IT IS A MEASURING INSTRUMENT, NOT PART OF THE PRODUCT (the owner's D1). The harness makes this
 * call after a sheet is finished; no generation a user runs makes it, and nothing it says changes a
 * row. Its answer is recorded on the tape like any other call, so a replay judges for free and alike.
 *
 * `buildJudgePrompt` is the probe's prompt, moved unchanged. Its examples are deliberately not from
 * the two forties it was measured on.
 */

/** The ledger entries a sheet's judge is asked about: not headers, not typed facts, not "not a row". */
export const requestsToJudge = (ledger) => (Array.isArray(ledger) ? ledger : [])
  .filter((e) => e && e.status !== 'header' && e.kind !== 'fact' && e.status !== 'not_a_row');

/** What the prompt is built from, read off a finished sheet and the harness's own Input line. */
export function judgeInput(monster, input) {
  const s = monster?.sections ? monster : monster?.other_edition;
  if (!s?.sections) return null;
  const requests = requestsToJudge(monster.generation?.ledger ?? s.generation?.ledger);
  if (!requests.length) return null;
  return {
    name: s.name, cr: s.cr, size: s.size, type: s.type, ac: s.ac, ac_gear: s.ac_gear ?? '', hp: s.hp, speed: s.speed,
    senses: s.senses ?? '', languages: s.languages ?? '', immunities: s.immunities ?? s.damage_immunities ?? '', resistances: s.resistances ?? s.damage_resistances ?? '',
    input,
    rows: Object.entries(s.sections).flatMap(([sec, es]) => (es ?? []).map((e) => ({ sec, name: e.name, text: String(e.text ?? '').replace(/\s+/g, ' ').trim() }))),
    requests: requests.map((e) => ({ text: e.clause, engine: e.status, boundBy: e.boundBy ?? null, engineRow: e.row ?? null })),
  };
}

export function buildJudgePrompt(a) {
  return `A game master typed a monster and a generator built the statblock below. For each numbered request, decide whether the FINISHED statblock does what the game master typed. You are not improving anything and you must not be generous: the only question is whether a game master running this block at the table would find the thing they asked for.

THE GM TYPED: "${String(a.input).replace(/"/g, "'")}"

THE STATBLOCK
${a.name} — CR ${a.cr}, ${a.size} ${a.type}
AC ${a.ac}${a.ac_gear ? ` (${a.ac_gear})` : ''} · HP ${a.hp} · Speed ${a.speed}
Senses ${a.senses || '—'} · Languages ${a.languages || '—'}${a.immunities ? ` · Immunities ${a.immunities}` : ''}${a.resistances ? ` · Resistances ${a.resistances}` : ''}
${a.rows.map((r) => `- ${r.name} [${r.sec}]: ${r.text}`).join('\n')}

THE REQUESTS:
${a.requests.map((q, k) => `${k + 1}. "${String(q.text).replace(/"/g, "'")}"`).join('\n')}

Answer with JSON only, one entry for every request, in order:
{"judged": [{"request": <its number>, "verdict": "<yes | part | no>", "row": "<the exact name of the one row that does it best, or none>", "missing": "<when the verdict is part or no: what the GM typed that the statblock does not do, in a few plain words; otherwise \\"\\">"}]}

- "yes" means a row on the statblock does what the request says, when and how often the request says, or close enough that the GM would not notice the difference at the table.
- "part" means the statblock does the main thing but in a different way than typed (a separate action where the request is an effect on a hit; a different trigger; a different amount or distance), or it does one half of a request that names two things.
- "no" means nothing on the statblock does it. A row that only shares a word or a name with the request, and does something else, is "no".
- A request for equipment or a weapon ("a trident", "bow and buckler") is "yes" when the statblock has that attack or wears that gear.
- A request that the monster LACKS something ("has no eyes", "cannot speak", "can't cross running water") is "yes" when the statblock honours it: for a lack that is a plain absence, the thing is absent; for a restriction, a row states the restriction.
- Name the row exactly as it is written above. If the statblock's header line answers it (languages, senses, speed, armour), answer "none" for the row and still give the verdict.`;
}

export const JUDGE_VERDICTS = ['yes', 'part', 'no'];

/** A row name as the call writes it, compared with the sheet's: the call copies the " [Section]" tag it is shown, and a use limit like "(2/Day)". */
export const bareRowName = (n) => String(n ?? '').replace(/ \[[A-Za-z ]+\]$/, '').replace(/ \(.*\)$/, '').trim();

/**
 * THE ENGINE'S CHECKS ON THE JUDGE'S ANSWER. One entry per request, in order. A verdict outside the
 * three is no verdict; a row not on the sheet is no row; a skipped request has no verdict; an
 * unreadable answer is no verdict for every request. Nothing is guessed.
 *
 * @returns {Array<{ request: string, verdict: 'yes'|'part'|'no'|null, row: string|null, missing: string }>}
 */
export function validateJudge(raw, { requests = [], rowNames = [] } = {}) {
  let parsed = raw;
  if (typeof raw === 'string') {
    let text = raw;
    try { const env = JSON.parse(raw); if (env?.choices?.[0]?.message?.content != null) text = env.choices[0].message.content; } catch { /* a bare answer */ }
    try { const m = /\{[\s\S]*\}/.exec(text); parsed = JSON.parse(m ? m[0] : text); } catch { parsed = null; }
  }
  const list = Array.isArray(parsed?.judged) ? parsed.judged : [];
  const names = new Set(rowNames.map(bareRowName));
  return requests.map((q, k) => {
    const j = list.find((x) => Number(x?.request) === k + 1);
    const verdict = JUDGE_VERDICTS.includes(j?.verdict) ? j.verdict : null;
    const named = j?.row && j.row !== 'none' ? String(j.row) : null;
    return { request: typeof q === 'string' ? q : (q.text ?? q.clause), verdict, row: named && names.has(bareRowName(named)) ? bareRowName(named) : null, missing: String(j?.missing ?? '').trim() };
  });
}

/** Counts for a scoreboard: yes / part / no / no verdict. */
export const judgedCounts = (judged = []) => ({
  yes: judged.filter((j) => j.verdict === 'yes').length,
  part: judged.filter((j) => j.verdict === 'part').length,
  no: judged.filter((j) => j.verdict === 'no').length,
  none: judged.filter((j) => !j.verdict).length,
});
