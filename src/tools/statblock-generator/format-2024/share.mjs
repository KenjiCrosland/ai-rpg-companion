/**
 * SHARING A CHECK, WITH NO ACCOUNT (plans/HANDOFF-checker-front-and-share-order-2026-12-27.md, part 4; Kenji, 27 December).
 *
 *   resultText  a short plain-text summary of a sheet's check, for anywhere text is pasted (Discord included)
 *   encodeShare / decodeShare  the sheet itself in a link, after a `#` (browsers never send it to a server): JSON,
 *               compressed with the browser's own CompressionStream('deflate-raw'), as base64url, behind a version
 *   sanitizeSheet  a decoded sheet rebuilt from an allow-list. A link is untrusted input: anyone can write one.
 *
 * Pure but for the two codecs, which need CompressionStream (every current browser; Node 18 and later).
 */
import { playsLikeText } from '../components/balance-words.mjs';

// ---------------------------------------------------------------- the text summary
const show = (key, v) => (v == null ? null : key === 'atk' ? `+${v}` : String(Math.round(v)));
const STAT_LINE = { hp: 'Hit points', ac: 'AC', atk: 'Attack', dc: 'Save DC', dpr: 'Damage' };

/**
 * Three lines: the name, CR and rules with what it plays like; each stat the sheet has beside its typical value; the
 * page it was checked on. A stat the sheet does not have is left out, and so is a typical the CR has none for.
 */
export function resultText(sheet, check, url) {
  const ed = check?.edition ?? (sheet?.sections ? '2024' : '2014');
  const roughly = ed === '2014' ? 'roughly ' : '';
  const pl = check?.playsLike ?? {};
  const sides = [pl.defense ? `defense ${roughly}CR ${pl.defense}` : '', pl.offense ? `offense ${roughly}CR ${pl.offense}` : ''].filter(Boolean).join(', ');
  const lead = playsLikeText(check);
  const line1 = `${sheet?.name || 'Unnamed monster'}, CR ${check?.cr ?? '?'} (${ed} rules).${lead ? ` ${lead}${sides ? ` (${sides})` : ''}.` : ''}`;
  const stats = (check?.stats ?? []).filter((s) => s.value != null).map((s) => {
    const typical = s.band?.typical != null ? ` (typical ${show(s.key, s.band.typical)})` : '';
    return `${STAT_LINE[s.key]} ${show(s.key, s.value)}${s.key === 'dpr' ? ' a round' : ''}${typical}`;
  });
  return [line1, stats.join(' · '), `Checked with Kenji's Stat Block Maker: ${url}`].filter(Boolean).join('\n');
}

// ---------------------------------------------------------------- what a link carries
/**
 * THE ALLOW-LIST. A header key is kept only when it is listed for the sheet's edition, and only as a string, a finite
 * number or a boolean; the 2024 scores and saves (`MAPS`) are flat maps of numbers, and no other key may be an object.
 * Rows are kept as their name, text and the few fields the check reads. Everything else is dropped, on the way out and
 * on the way in.
 */
const HEADER = {
  '2024': ['name', 'format', 'size', 'type', 'subtype', 'alignment', 'ac', 'ac_note', 'hp', 'hp_formula', 'speed', 'initiative_bonus',
    'initiative_score', 'stats', 'saves', 'skills', 'resistances', 'immunities', 'vulnerabilities', 'senses', 'languages', 'gear', 'cr',
    'cr_str', 'xp', 'pb', 'challenge_rating', 'inline', 'legendary_uses'],
  '2014': ['name', 'format', 'type_and_alignment', 'attributes', 'armor_class', 'hit_points', 'speed', 'str', 'dex', 'con', 'int', 'wis', 'cha',
    'saving_throws', 'skills', 'damage_vulnerabilities', 'damage_resistances', 'damage_immunities', 'condition_immunities', 'senses',
    'languages', 'challenge_rating', 'proficiency_bonus', 'inline'],
};
const MAPS = new Set(['stats', 'saves']);
const SECTIONS_2024 = ['Traits', 'Actions', 'Bonus Actions', 'Reactions', 'Legendary Actions'];
const LISTS_2014 = ['abilities', 'actions', 'bonus_actions', 'reactions', 'legendary_actions'];
// `inflated` sits above the largest sheet the allow-list keeps (60 rows of 4,000 characters), so no sheet this page
// writes is ever refused by it; it stops only a link written to inflate without end
export const LIMITS = { hash: 20000, inflated: 300000, rows: 60, rowText: 4000, field: 600, objectKeys: 30 };

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : null);
function headerValue(key, v) {
  if (MAPS.has(key)) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return null;
    const out = {};
    for (const [k, x] of Object.entries(v).slice(0, LIMITS.objectKeys)) {
      if (k.length <= 40 && typeof x === 'number' && Number.isFinite(x)) out[k] = x;
    }
    return out;
  }
  if (typeof v === 'string') return v.slice(0, LIMITS.field);
  if (typeof v === 'number') return Number.isFinite(v) ? v : null;
  if (typeof v === 'boolean') return v;
  return null;
}
function declaredValue(d) {
  if (!d || typeof d !== 'object') return null;
  const n = d.damage;
  if (!Number.isInteger(n) || n < 0 || n > 9999) return null;
  return { damage: n, area: d.area === true, ...(d.often === 'once' || d.often === 'round' ? { often: d.often } : {}) };
}
/** one row: its name and its text (`textKey`), and what the check reads beside them; nothing else */
function rowValue(r, textKey) {
  if (!r || typeof r !== 'object') return null;
  const name = str(r.name, LIMITS.field); const text = str(r[textKey], LIMITS.rowText);
  if (name == null && text == null) return null;
  const out = { name: name ?? '', [textKey]: text ?? '' };
  const d = declaredValue(r.declared); if (d) out.declared = d;
  if (typeof r.gate === 'string') out.gate = r.gate.slice(0, 60);
  if (r.once === true) out.once = true;
  if (Number.isInteger(r.cost) && r.cost >= 1 && r.cost <= 9) out.cost = r.cost;
  return out;
}
const rowsValue = (list, textKey) => (Array.isArray(list) ? list.slice(0, LIMITS.rows).map((r) => rowValue(r, textKey)).filter(Boolean) : []);

/** a sheet built back from the allow-list; null when it is not a sheet of either edition */
export function sanitizeSheet(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const ed = raw.sections && typeof raw.sections === 'object' ? '2024' : Array.isArray(raw.actions) || Array.isArray(raw.abilities) ? '2014' : null;
  if (!ed) return null;
  const out = {};
  for (const k of HEADER[ed]) { if (k in raw) { const v = headerValue(k, raw[k]); if (v != null) out[k] = v; } }
  out.format = ed;
  if (typeof out.name !== 'string' || !out.name.trim()) out.name = 'Shared monster';
  if (ed === '2024') {
    out.sections = {};
    for (const sec of SECTIONS_2024) { const rows = rowsValue(raw.sections[sec], 'text'); if (rows.length) out.sections[sec] = rows; }
  } else {
    for (const k of LISTS_2014) { const rows = rowsValue(raw[k], 'description'); if (rows.length || k === 'abilities' || k === 'actions') out[k] = rows; }
  }
  return out;
}

/**
 * WHAT A LINK CARRIES: the sheet as it shows and as the check reads it. Out: `generation` (what a GM typed into the
 * generator), `other_edition`, `origin`, row ids, `row_seq`, and every row's `fields` (the receiving page reads rows
 * from their sentences, as it reads a pasted sheet; a form-made row's sentence is written from its fields, so they agree).
 */
export const shareableSheet = (sheet) => sanitizeSheet(sheet);

// ---------------------------------------------------------------- the link
const VERSION = '1';
const toB64url = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 1) s += String.fromCharCode(bytes[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const fromB64url = (t) => { const b = atob(t.replace(/-/g, '+').replace(/_/g, '/')); const out = new Uint8Array(b.length); for (let i = 0; i < b.length; i += 1) out[i] = b.charCodeAt(i); return out; };
export const canShareLinks = () => typeof CompressionStream === 'function' && typeof DecompressionStream === 'function';

async function readAll(stream, max) {
  const reader = stream.getReader(); const chunks = []; let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.length;
    if (total > max) { await reader.cancel(); throw new Error('too large'); }
    chunks.push(value);
  }
  const out = new Uint8Array(total); let at = 0;
  for (const c of chunks) { out.set(c, at); at += c.length; }
  return out;
}

/** the part after `#`: "m=1.<data>" */
export async function encodeShare(sheet) {
  const json = JSON.stringify(shareableSheet(sheet));
  const stream = new Blob([new TextEncoder().encode(json)]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  return `m=${VERSION}.${toB64url(await readAll(stream, Infinity))}`;
}

/** a sheet from a link's hash ("#m=1.…" or "m=1.…"), sanitized; null for anything that cannot be read */
export async function decodeShare(hash) {
  const h = String(hash ?? '').replace(/^#/, '');
  if (!h.startsWith('m=') || h.length > LIMITS.hash) return null;
  const m = /^m=(\d+)\.([A-Za-z0-9_-]+)$/.exec(h);
  if (!m || m[1] !== VERSION) return null;
  try {
    const stream = new Blob([fromB64url(m[2])]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    const bytes = await readAll(stream, LIMITS.inflated);
    return sanitizeSheet(JSON.parse(new TextDecoder().decode(bytes)));
  } catch {
    return null;
  }
}
