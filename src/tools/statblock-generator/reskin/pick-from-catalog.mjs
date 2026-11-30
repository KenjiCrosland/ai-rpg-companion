/**
 * A TYPED REQUEST PICKS FROM THE CATALOG BEFORE ANYTHING IS INVENTED (work order of 3 December,
 * plans/HANDOFF-typed-requests-pick-from-the-catalog-2026-12-03.md).
 *
 * The two signature seats invent an ability first and ask afterwards whether a catalog template
 * matches the invention. The live twelve of 3 December showed two faults in that order: the list a
 * seat is shown is chosen from labels on the invention, so the right template is sometimes never
 * offered (the golem's "charges up for a turn" never saw `wind-up`); and the invention grows extras,
 * so the right template is declined.
 *
 * This call is shown the GM's own requests and the whole legal catalog, with no invented idea, and
 * names a template for each request or none. Whether a template does what the GM typed is a
 * judgement of meaning, so the call answers it; the engine only validates the answer. A pick the
 * call calls `exact` is then put to the existing template step, which is the second judge and also
 * names the row. `buildPickPrompt` is the probe's prompt moved unchanged
 * (`scripts/probe-pick-first.mjs`; measured in scripts/smoke-evidence/PROBE-pick-first-2026-12-03.md).
 * It carries no example. An answer that cannot be validated is no pick: the sheet is built as before.
 */

import { templateMenuLines } from './templates.mjs';

export const PICK_FITS = ['exact', 'partial', 'none'];

/** Every template the call may name, one menu line each, printed with no idea so nothing is marked or ordered by an invention. */
export const pickMenuLines = (templates, cr) => templates.flatMap((t) => {
  try {
    const l = templateMenuLines([t], { cr, concept: '', idea: '' });
    return Array.isArray(l) ? l : String(l).split('\n');
  } catch { return []; } // a template with no frame at this CR is not offered
});

export function buildPickPrompt({ name, cr, type = '', typed, rows, requests, menuLines }) {
  return `A game master typed a monster. The numbered requests below are things they typed that no row on the sheet answers yet. For each one, decide whether one of the rules templates in the list already does THAT thing. You are not designing anything and you must not invent an ability: the only question is whether a template's fixed text does what the GM typed.

MONSTER: ${name} (CR ${cr ?? '?'}${type ? `, ${type}` : ''})
THE GM TYPED: "${String(typed ?? '').replace(/"/g, "'")}"
ROWS ALREADY ON THE SHEET:
${rows.map((r) => `- ${r.name} [${r.sec}]: ${r.text.slice(0, 420)}`).join('\n') || '(none yet)'}

THE REQUESTS:
${requests.map((q, k) => `${k + 1}. "${String(q).replace(/"/g, "'")}"`).join('\n')}

TEMPLATES — each one's rules text is fixed; the engine fills anything in {braces}:
${menuLines.join('\n')}

Answer with JSON only, one entry for every request, in order:
{"picks": [{"request": <its number>, "template": "<one id from the list, or none>", "fit": "<exact | partial | none>", "missing": "<when fit is partial or none: what the GM typed that no template does, in a few plain words; otherwise \\"\\">"}]}

- "exact" means the template's fixed text does what the request says, no more and no less that matters at the table.
- "partial" means it does the main thing and leaves part of the request out, or does it in a different way than the request says (a separate action where the request is an effect on a hit; the creature itself where the request is about its victims).
- If no template does it, answer "none" for both. An honest none is the right answer when it is true; a near miss is not a fit.
- If a row already on the sheet plainly does the request, answer "none" and say so in "missing".
- When two requests are two halves of one ability and one template does both together, name that template for both.
- Otherwise do not name the same template for two requests.`;
}

/** The shape check `callLLM` retries on: an object with a `picks` array. */
export function validatePickResponse(jsonString) {
  try { const m = /\{[\s\S]*\}/.exec(String(jsonString ?? '')); const p = JSON.parse(m ? m[0] : String(jsonString)); return !!p && Array.isArray(p.picks); } catch { return false; }
}

/**
 * THE ENGINE'S CHECKS. A pick is kept when its request number is one of the requests shown, its
 * template id is one of the templates shown, and its fit is `exact`. A template named for more than
 * one request is kept once, for the earliest. Everything else — partial, none, an unknown id, an
 * unreadable answer — is reported and not acted on.
 *
 * @returns {{ kept: Array<{ n: number, request: string, template: string }>, seen: Array<{ n: number, request: string, template: string|null, fit: string|null, missing: string, why: string|null }> }}
 */
export function validatePick(raw, { requests = [], templateIds = [] } = {}) {
  let parsed = raw;
  if (typeof raw === 'string') { try { const m = /\{[\s\S]*\}/.exec(raw); parsed = JSON.parse(m ? m[0] : raw); } catch { parsed = null; } }
  const list = Array.isArray(parsed?.picks) ? parsed.picks : [];
  const ids = new Set(templateIds);
  const kept = []; const taken = new Set();
  const seen = requests.map((request, i) => {
    const e = list.find((x) => Number(x?.request) === i + 1);
    const template = e?.template && e.template !== 'none' ? String(e.template) : null;
    const fit = PICK_FITS.includes(e?.fit) ? e.fit : null;
    const missing = String(e?.missing ?? '').trim();
    let why = null;
    if (!e) why = 'the call gave no answer for it';
    else if (!template) why = 'no template';
    else if (!ids.has(template)) why = `"${template}" is not one of the templates shown`;
    else if (fit !== 'exact') why = `called ${fit ?? `"${e.fit}"`}, not exact`;
    else if (taken.has(template)) why = `"${template}" was already kept for an earlier request`;
    if (!why) { taken.add(template); kept.push({ n: i + 1, request, template }); }
    return { n: i + 1, request, template, fit, missing, why };
  });
  return { kept, seen };
}

/**
 * WHICH SEAT A KEPT PICK IS TRIED IN (work order, 3c). `seats` is the seats the engine is going to
 * fit, in order: `{ seat, anchor, carries }` — `anchor` is the request the seat's invented idea
 * answers (or null), `carries` the template sections the seat can place. A pick goes to the seat
 * anchored to the same request; otherwise to a seat anchored to no request (the owner's D2: what
 * the GM asked for outranks a surprise row); never to a seat anchored to a different request. One
 * pick per seat.
 *
 * @returns {{ bySeat: Record<string, { n: number, request: string, template: string }>, unseated: Array<{ pick: object, why: string }> }}
 */
export function seatPicks(kept, seats, sectionOf) {
  const bySeat = {}; const unseated = [];
  for (const pick of kept) {
    const section = sectionOf(pick.template);
    const free = seats.filter((s) => !bySeat[s.seat] && s.carries.includes(section));
    const target = free.find((s) => s.anchor === pick.request) ?? free.find((s) => !s.anchor);
    if (target) { bySeat[target.seat] = pick; continue; }
    const why = !seats.some((s) => s.carries.includes(section)) ? `no seat on this sheet places a ${section} row`
      : !free.length ? 'every seat that could carry it is taken'
        : 'every seat that could carry it answers a different request';
    unseated.push({ pick, why });
  }
  return { bySeat, unseated };
}
