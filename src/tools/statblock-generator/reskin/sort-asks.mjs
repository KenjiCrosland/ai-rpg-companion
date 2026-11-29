/**
 * WHICH TYPED REQUESTS STILL NEED A ROW (work order of 1 December,
 * plans/HANDOFF-a-call-sorts-the-open-requests-2026-12-01.md).
 *
 * After the two signature slots, the catch-up ("repair") call writes rows for typed requests that
 * still have none. Which requests it was handed used to be a four-letter word match against the
 * catalog rows' text plus the first two in typed order. Measured on both forties: of 35 requests
 * still open at the end, 8 ever reached it; 15 were hidden by the word match ("reaction to parry")
 * and 10 were cut by places spent on "a cat" and "I need the thing that's been living in the
 * library". And rewording one template made it "answer" the Lady in the Reeds' "takes the shape of
 * whoever the victim misses most" through "takes" and "most".
 *
 * Whether a row answers a request is a judgement of meaning, so a call answers it and the engine
 * validates the answer. `buildSortPrompt` is the probe's prompt moved unchanged — the measurements
 * (39 of 48 unanimous over three rolls; "already on the sheet" 6 of 6 right) are of this text. It
 * carries no example. An answer that cannot be validated means the request needs a row: that is
 * what the engine did before the word match decided anything, so the sort can only add.
 */

export const SORT_VERDICTS = ['on_sheet', 'not_a_row', 'needs_row'];
const bare = (n) => String(n ?? '').replace(/ \(.*\)$/, '').trim();

export function buildSortPrompt({ name, cr, typed, rows, requests }) {
  return `A game master typed a monster and the sheet below was built from it. Some things they typed have no ability tied to them yet. Sort each one. You are not writing anything.

MONSTER: ${name} (CR ${cr})
THE GM TYPED — the only text a "quote" may draw on: "${String(typed).replace(/"/g, "'")}"

THE SHEET'S ABILITIES:
${rows.map((r) => `- ${r.name} [${r.sec}]: ${r.text.slice(0, 420)}`).join('\n')}

THE THINGS TO SORT:
${requests.map((c, i) => `${i + 1}. "${String(c).replace(/"/g, "'")}"`).join('\n')}

Answer with JSON only:
{"sorted": [{"n": <the number>, "is": "<on_sheet | not_a_row | needs_row>", "row": "<when on_sheet: the name of the ability above that does it, exactly; otherwise \\"\\">", "why": "<a few plain words>"}]}

- on_sheet: an ability listed above already does this thing at the table. Name it. An ability that merely shares a word or a mood with it does not count.
- not_a_row: nothing an ability could do — the creature's story, look, name, kind, personality, its place in the adventure, advice to you about the encounter, or a fact that belongs at the top of the sheet.
- needs_row: something the creature does or has at the table that no ability above does yet.
Give one entry for every number.`;
}

/** The sheet's rows as the prompt lists them: name without its bracketed suffix, section, text on one line. */
export const rowsForSort = (sections) => Object.entries(sections ?? {}).flatMap(([sec, es]) => (es ?? [])
  .filter((e) => e?.name && !/^Legendary Action Uses/.test(String(e.name)))
  .map((e) => ({ sec, name: bare(e.name), text: String(e.text ?? '').replace(/\s+/g, ' ') })));

/** The shape check `callLLM` retries on: an object with a `sorted` array. */
export function validateSortResponse(jsonString) {
  try { const m = /\{[\s\S]*\}/.exec(String(jsonString ?? '')); const p = JSON.parse(m ? m[0] : String(jsonString)); return !!p && Array.isArray(p.sorted); } catch { return false; }
}

/**
 * One verdict per request, in the order given. `on_sheet` stands only when the named row is on the
 * sheet; anything unanswered, unknown or unreadable is `needs_row`.
 * @returns {Array<{ request: string, is: 'on_sheet'|'not_a_row'|'needs_row', row: string|null, why: string, by: 'call'|'default' }>}
 */
export function validateSort(raw, { rows = [], requests = [] } = {}) {
  let parsed = raw;
  if (typeof raw === 'string') { try { const m = /\{[\s\S]*\}/.exec(raw); parsed = JSON.parse(m ? m[0] : raw); } catch { parsed = null; } }
  const list = Array.isArray(parsed?.sorted) ? parsed.sorted : [];
  return requests.map((request, i) => {
    const e = list.find((x) => Number(x?.n) === i + 1);
    const is = SORT_VERDICTS.includes(e?.is) ? e.is : null;
    const why = String(e?.why ?? '').trim();
    if (is === 'on_sheet') {
      const row = rows.find((r) => r.name.toLowerCase() === bare(e.row).toLowerCase());
      return row ? { request, is, row: row.name, why, by: 'call' } : { request, is: 'needs_row', row: null, why: `the call named "${bare(e?.row)}", which is not on the sheet`, by: 'default' };
    }
    if (is) return { request, is, row: null, why, by: 'call' };
    return { request, is: 'needs_row', row: null, why: e ? `"${e.is}" is not a verdict` : 'the call gave no verdict', by: 'default' };
  });
}
