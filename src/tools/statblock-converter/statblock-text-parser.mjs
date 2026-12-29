/**
 * Statblock text parser for the converter tool (owner design, 2026-07-28):
 * paste any 5e statblock, detect the edition, and build the model the
 * conversion pipeline consumes. Deterministic parsing handles clean pastes
 * (site renders, exports, typical web copies) for a FREE preview; when the
 * parse is incomplete, the metered Convert action runs an LLM normalization
 * call first (up to two calls per quota unit, the same shape as a
 * generation's resolve + main call).
 */
import { crNumberFor, crKeyFor } from '@/tools/statblock-generator/format-2024/generate.mjs';
import challengeRatings from '@/data/challengeRatings.json';
import srd52 from '@/data/srd52-monsters.json';
import { namesFromMarks } from './paste-names.mjs';

// THE SRD'S OWN SPELLING OF A MONSTER'S NAME, by its capitals (fix 4 of the maker's paste order): a name copied in
// capitals ("ADULT RED DRAGON", D&D Beyond's 2024 pages) is shown as the SRD spells it. Print names, a closed fact.
const SRD_NAME_BY_UPPER = new Map((Array.isArray(srd52) ? srd52 : Object.values(srd52)).filter((m) => m?.name).map((m) => [m.name.toUpperCase(), m.name]));

const STAT_ORDER = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
const SIZES = ['Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan'];
const SECTION_HEADERS = ['Traits', 'Actions', 'Bonus Actions', 'Reactions', 'Legendary Actions'];

// THREE CLOSED LISTS OF HOW A PAGE IS LAID OUT (plans/HANDOFF-maker-paste-5etools-pdf-order-2026-12-14.md, section 3;
// Kenji's yes, 14 December). Facts about print and one site, like the section headings above; none reads what a GM meant.
/** 5e.tools' foot under a stat block (T1): the line and everything after it are not abilities */
export const PAGE_FOOT = /^(?:Habitat|Treasure|Source):/;
/** what follows a stat block (T2): a heading that ends the rows; each found is named as not read */
export const AFTER_THE_BLOCK = /^(?:Lair Actions|Regional Effects|Mythic Actions|Variant:.*)$/; // Mythic Actions: Kenji's yes, 14 December
/** print's labels inside an ability (P2): a line that opens with one continues the ability above it */
export const PRINT_LABELS = [
  'Hit', 'Miss', 'Hit or Miss', 'Failure', 'Success', 'Failure or Success', 'First Failure', 'Second Failure', 'Subsequent Failures',
  'Trigger', 'Response',
  ...['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom', 'Charisma'].map((a) => `${a} Saving Throw`),
  'Melee Attack Roll', 'Ranged Attack Roll', 'Melee or Ranged Attack Roll',
  'Melee Weapon Attack', 'Ranged Weapon Attack', 'Melee or Ranged Weapon Attack', 'Melee Spell Attack', 'Ranged Spell Attack',
];
const LABEL_SET = new Set(PRINT_LABELS.map((l) => l.toLowerCase()));
/** the words of the SRD's own ability text (P3: is a word hyphenated at a line's end one word, or a compound?) */
let srdWords = null;
const wordsOfSrd = () => (srdWords ??= new Set((Array.isArray(srd52) ? srd52 : Object.values(srd52))
  .flatMap((m) => Object.values(m.sections ?? {}).flat().flatMap((e) => [e.name, e.text])).join(' ').toLowerCase()
  .match(/[a-z0-9’']+(?:-[a-z0-9’']+)*/g))); // with digits, so "15-foot" is a word of the SRD's
const modOf = (score) => Math.floor((score - 10) / 2);

// ---------------------------------------------------------------------------
// Edition detection
// ---------------------------------------------------------------------------
export function detectEdition(rawText) {
  const text = rawText.replace(/[\u2013\u2014\u2212]/g, '-');
  let score = 0; // positive → 2024, negative → 2014
  if (/Attack Roll:/.test(text)) score += 3;
  if (/^Initiative\s*[+-]?\d+\s*\(\d+\)/m.test(text)) score += 3;
  if (/\bMOD\b[\s\S]{0,12}\bSAVE\b/.test(text)) score += 2;
  if (/\(XP [\d,]+; PB [+-]\d+\)/.test(text)) score += 2;
  if (/^Immunities\b/m.test(text) && !/Damage Immunities/i.test(text)) score += 2;
  if (/\bSaving Throw:\s*DC \d+/.test(text)) score += 2;
  if (/\bFailure:/.test(text)) score += 1;
  // 2024 MM chrome absent from every 2014 block (corpus-checked 0 FP on 327
  // srd-monsters). Line form only — "Treasure Sense." trait names have a
  // sentence period, detail lines don't.
  if (/^Habitat\s*:?\s+[^.\n]+$/m.test(text)) score += 2;
  if (/^Treasure\s*:?\s+[^.\n]+$/m.test(text)) score += 2;
  if (/^Gear\s*:?\s+[^.\n]+$/m.test(text)) score += 2;
  if (/Trigger:/.test(text) && /Response:/.test(text)) score += 2;

  if (/to hit\b/.test(text)) score -= 3;
  if (/Weapon Attack:/.test(text)) score -= 2;
  if (/Damage Immunities|Condition Immunities|Damage Resistances/i.test(text)) score -= 2;
  if (/^Challenge\b/m.test(text)) score -= 2;
  if (/must (?:make|succeed on) a DC \d+/.test(text)) score -= 1;
  // T3, THE ROWS DECIDE (5e.tools draws a 2014 monster under the 2024 top): rows written only in 2014's grammar make a
  // 2014 sheet, rows only in 2024's a 2024 sheet, whatever the top looks like. Rows in both (D&D Beyond's 2025 Knight:
  // 2014 attack lines and a 2024 Parry) and rows in neither are left to the score above. A Treasure line is the 2025
  // Monster Manual's own: a block that carries one is left to the score even when its rows read 2014 (the Knight with
  // no Parry; the audit of 14 December, 2.2). No 2014 page measured carries one.
  const rows2014 = /\bto hit\b|(?:Weapon|Spell) Attack:|must (?:make|succeed on) a DC \d+/.test(text);
  const rows2024 = /Attack Roll:|\bTrigger:|Saving Throw:\s*\*?\s*DC \d+|\bFailure:/.test(text);
  if (rows2014 && !rows2024 && !/^Treasure\s*:?\s+[^.\n]+$/m.test(text)) return '2014';
  if (rows2024 && !rows2014) return '2024';
  return score >= 0 ? '2024' : '2014';
}

// ---------------------------------------------------------------------------
// Deterministic parse
// ---------------------------------------------------------------------------
function matchLine(text, res) {
  for (const re of res) {
    const m = re.exec(text);
    if (m) return m;
  }
  return null;
}

function parseStats(text) {
  const stats = {};
  const saves = {};
  const compact = text.replace(/[|\t]/g, ' ');

  // Adjacent forms: "STR 22 (+6)" (2014 inline) and the 2024 grid rows
  // "STR 24 +7 +12" (score, mod, save — whitespace-joined table cells).
  for (const stat of STAT_ORDER) {
    // Case-insensitive: official 2024 copies print "Str"/"Dex".
    // P1: a PDF's small capitals copy as "D ex", "I nt", "C ha": a space after the label's first letter is allowed
    const label = `${stat[0]} ?${stat.slice(1)}`;
    const grid = new RegExp(`(?<![A-Za-z])${label}(?=[\\s\\d])\\s*(\\d{1,2})\\s*([+-]\\d+)\\s*([+-]\\d+)`, 'i').exec(compact);
    if (grid) {
      stats[stat] = Number(grid[1]);
      saves[stat] = Number(grid[3]);
      continue;
    }
    const inline = new RegExp(`(?<![A-Za-z])${stat}(?=[\\s\\d:(])\\s*:?\\s*(\\d{1,2})\\s*\\(([+-]?\\d+)\\)`, 'i').exec(compact);
    if (inline) stats[stat] = Number(inline[1]);
  }

  // Positional 2014 table: a header row of the six abbreviations, then a
  // values row of six "N (+M)" cells.
  if (Object.keys(stats).length < 6) {
    const lines = text.split('\n');
    const headerIdx = lines.findIndex((l) => {
      const toks = l.trim().split(/[\s|]+/).filter(Boolean);
      return toks.length === 6 && toks.every((t, i) => t.toUpperCase() === STAT_ORDER[i]);
    });
    if (headerIdx !== -1) {
      for (let i = headerIdx + 1; i < Math.min(headerIdx + 4, lines.length); i++) {
        const cells = [...lines[i].matchAll(/(\d{1,2})\s*\(([+-]\d+)\)/g)];
        if (cells.length === 6) {
          STAT_ORDER.forEach((stat, j) => { stats[stat] = Number(cells[j][1]); });
          break;
        }
      }
    }
  }
  return { stats, saves };
}

function detailValue(text, labels) {
  for (const label of labels) {
    const m = new RegExp(`^${label}\\s*:?\\s*(\\S.*)$`, 'mi').exec(text);
    if (m) return m[1].trim();
  }
  return undefined;
}

function splitSections(text, edition, names = null) {
  // Locate standalone section-header lines; 2014 pastes often omit the
  // Traits header, so everything between the stat/detail block and the
  // first header is treated as Traits.
  const all = text.split('\n').map((l) => l.trim());
  // T1, T2: after the first section heading, the page's foot ("Habitat:", "Source:") or a heading of what follows the
  // stat block ("Lair Actions", "Variant: …") ends the rows; nothing from there on is read into a section
  const firstHead = all.findIndex((l) => SECTION_HEADERS.some((h) => l.toLowerCase() === h.toLowerCase()));
  const endAt = firstHead < 0 ? -1 : all.findIndex((l, i) => i > firstHead && (PAGE_FOOT.test(l) || AFTER_THE_BLOCK.test(l)));
  const lines = endAt < 0 ? all : all.slice(0, endAt);
  const headerAt = new Map();
  lines.forEach((l, i) => {
    const name = SECTION_HEADERS.find((h) => l.toLowerCase() === h.toLowerCase());
    if (name && !headerAt.has(name)) headerAt.set(name, i);
  });

  const sections = {};
  const unplaced = [];
  const unplacedOf = (section) => { const passages = []; unplaced.push({ section, passages }); return passages; };
  const ordered = [...headerAt.entries()].sort((a, b) => a[1] - b[1]);
  const detailEnd = (() => {
    // Last line that looks like a labelled stat/detail line.
    let last = 0;
    lines.forEach((l, i) => {
      if (/^(CR|Challenge|Proficiency Bonus|Languages|Senses|Habitat|Treasure|Gear)\b/i.test(l)) last = i;
    });
    return last;
  })();

  const firstHeaderIdx = ordered.length ? ordered[0][1] : lines.length;
  const implicitTraits = lines.slice(detailEnd + 1, firstHeaderIdx).filter(Boolean);
  if (implicitTraits.length && !headerAt.has('Traits')) {
    const entries = parseEntries(implicitTraits, names, unplacedOf('Traits'));
    if (entries.length) sections.Traits = entries;
  }

  ordered.forEach(([name, start], idx) => {
    const end = idx + 1 < ordered.length ? ordered[idx + 1][1] : lines.length;
    const body = lines.slice(start + 1, end).filter(Boolean)
      // Legendary boilerplate/uses lines are structural, not entries.
      // Roll20 writes the first without "The" ("Tarrasque can take 3 legendary actions, …"; the Roll20 order, 28 December)
      .filter((l) => !/^(?:(?:The )?[\w' -]+ can take \d+ legendary actions|Legendary Action Uses:|Only one legendary action)/i.test(l));
    const entries = parseEntries(body, names, unplacedOf(name));
    if (entries.length) sections[name] = entries;
  });
  return {
    sections,
    after: endAt < 0 ? [] : all.slice(endAt).filter((l) => AFTER_THE_BLOCK.test(l)),
    unplaced: unplaced.flatMap(({ section, passages }) => passages.map((p) => ({ section, text: p.join('\n') }))),
  };
}

/**
 * A SPELL LIST'S OWN LINE (fix 1 of the maker's paste order): print writes a 2014 Spellcasting trait's levels and an
 * innate list's uses each on a line of its own ("Cantrips (at will): …", "1st level (4 slots): …", "At will: …",
 * "3/day each: …"; 2024's "At Will: …", "1/Day Each: …"). Such a line belongs to the row above it, on a line of its
 * own as print has it (the balance check prices a group only on its own line). Print's labels, a closed form.
 */
const SPELL_TIER_LINE = /^(?:Cantrips?(?:\s*\(at will\))?|At will|Constant|\d+\/day(?: each)?|\d+(?:st|nd|rd|th)[- ]level(?:\s*\(\d+ slots?\))?)\s*:/i;

/**
 * P2, A PRINT LABEL AT A LINE'S START: a line that opens with one of print's labels inside an ability ("Hit:",
 * "Failure:", "Wisdom Saving Throw:"), or whose opening words complete one begun at the end of the line above ("Wisdom
 * Saving" / "Throw:", "Melee Weapon" / "Attack:"), continues the ability above. It never starts a new one. Not after a
 * name standing alone on its line ("Hand Crossbow (Humanoid or Hybrid Form Only)." then "Ranged Attack Roll: …", a
 * layout that puts the text under the name): there the patterns read it as they always have.
 */
function continuesRow(line, prev) {
  const m = /^([A-Z][A-Za-z’']*(?:\s+(?:or|[A-Z][A-Za-z’']*)){0,4}):/.exec(line);
  if (!m || isBareName(prev)) return false;
  const head = m[1].toLowerCase();
  if (LABEL_SET.has(head)) return true;
  const tail = String(prev ?? '').trim().split(/\s+/);
  for (let k = 1; k <= 4 && k <= tail.length; k += 1) if (LABEL_SET.has(`${tail.slice(-k).join(' ')} ${head}`.toLowerCase())) return true;
  return false;
}

/** an ability's name in the shape the patterns read one (at most six words, each capitalised or a small word) */
// "or" added on Kenji's ruling (28 December: "yes add 'or'"): the SRD 5.1 Kraken's legendary "Tentacle Attack or Fling"
// was read as text of the row above. Measured first: every 2014 layout reads one more monster's rows, nothing falls.
const NAME_SMALL_WORDS = ['of', 'the', 'and', 'from', 'a', 'in', 'or'];
const nameWordsOk = (name) => { const w = name.replace(/\(.*\)/, '').trim().split(/\s+/); return w.length <= 6 && w.every((x) => /^[A-Z0-9]/.test(x) || NAME_SMALL_WORDS.includes(x)); };
/** a line that is only a name and its full stop ("Hand Crossbow (Humanoid or Hybrid Form Only).") */
function isBareName(prev) {
  const m = /^([A-Z][\w'’ -]{0,60}?(?:\s*\([^)\n]{1,40}\))?)\.$/.exec(String(prev ?? '').trim());
  return !!m && nameWordsOk(m[1]);
}

function parseEntries(lines, names = null, unplaced = null) {
  const entries = [];
  let orphan = null; // the passage being collected: lines before the section's first ability (the messy-block order, part 3)
  // NAMES THE PASTE ITSELF DECLARED (fix 6): the formatted copy of a web page marks each ability's name in bold, and a
  // line that opens with one starts a row with exactly that name. The patterns below judge only where no name was
  // declared. Longest first, so "Bite Attack" wins over "Bite".
  const hinted = names?.length ? [...names].sort((a, b) => b.length - a.length) : null;
  // An entry opens with a short Title-Case name ending in "." or ":".
  // Any short parenthetical tag is allowed — official suffixes (Recharge,
  // X/Day, Costs N Actions) but also homebrew tags like "(Primary)".
  const OPEN_RE = /^([A-Z][\w'’ -]{0,60}?(?:\s*\([^)\n]{1,40}\))?)\s*[.:]\s+(\S.*)$/;
  let prev = '';
  for (const line of lines) {
    const hint = hinted?.find((n) => line.startsWith(n) && /^(?:[.:]\s*|\s+|$)/.test(line.slice(n.length)));
    if (hint) {
      entries.push({ name: hint.replace(/[.:]\s*$/, '').trim(), text: line.slice(hint.length).replace(/^[.:]?\s*/, '').trim() });
      prev = line;
      continue;
    }
    if (entries.length && continuesRow(line, prev)) {
      entries[entries.length - 1].text += ` ${line}`;
      prev = line;
      continue;
    }
    if (entries.length && SPELL_TIER_LINE.test(line)) {
      entries[entries.length - 1].text += `\n${line}`;
      prev = line;
      continue;
    }
    // Roll20 writes a legendary action with no space after its name ("Attack.The tarrasque makes…"; the Roll20 order,
    // 28 December): the same name shape, then a full stop and a capital with nothing between
    const m = OPEN_RE.exec(line) ?? /^([A-Z][\w'’ -]{0,60}?(?:\s*\([^)\n]{1,40}\))?)\.(?=[A-Z])(\S.*)$/.exec(line);

    // a spell list's label is followed by a colon ("At will: …"); "Cantrip. The lich casts a cantrip." is a legendary action
    const tierLabel = m && line.slice(m[1].length).trimStart().startsWith(':') && /^(At Will|Cantrips?|\d+\/Day(?: Each)?|Constant)$/i.test(m[1].trim());
    const looksLikeName = m && !tierLabel && nameWordsOk(m[1]);
    if (looksLikeName) {
      entries.push({ name: m[1].trim(), text: m[2].trim() });
    } else if (entries.length) {
      entries[entries.length - 1].text += ` ${line}`;
    } else if (unplaced) {
      if (!orphan) unplaced.push(orphan = []);
      orphan.push(line);
    }
    prev = line;
  }
  return entries;
}

/**
 * HOMEBREWERY MARKDOWN AS PLAIN LINES (fix 2 of the maker's paste order): what our own exports write, and the older
 * blockquote form. Only when the paste carries Homebrewery's own marks; every other paste is untouched.
 */
const HOMEBREWERY = /\{\{monster|^>\s*##\s|^\*\*(?:Armor Class|AC|Hit Points|HP)\*\*\s*::/m;
function fromHomebrewery(text) {
  return text.split('\n')
    .map((l) => l.replace(/^>\s?/, ''))
    .filter((l) => !/^\s*(?:\{\{.*|\}\}|_{3,}|:|\\column|\\page)\s*$/.test(l))
    .filter((l) => !/^\s*\|[\s:|-]+\|\s*$/.test(l))
    .map((l) => l
      .replace(/^#{2,3}\s+/, '')
      .replace(/^\s*-\s+(?=\*\*)/, '')
      .replace(/^\*\*([^*]+)\*\*\s*::\s*/, '$1 ')
      .replace(/^\*\*([^*]+)\*\*\s+/, '$1 ')
      .replace(/^\*\*\*([^*]+?)\*\*\*\s*/, '$1 ')
      .replace(/^\s*\|(.*)\|\s*$/, (m0, cells) => cells.split('|').map((c) => c.trim().replace(/^--(\d+)$/, '-$1')).filter(Boolean).join('\t')) // Homebrewery writes a minus as "--"
      .replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')
      .replace(/^\s*-\s+/, ''))
    .join('\n');
}

/**
 * @param rawText the paste as text
 * @param opts.names ability names the paste's formatted copy declared (`namesFromHtml`); none, and the patterns judge
 * @returns { ok, missing, edition, model, read: { [section]: rows }, unread: [declared names no row was made for],
 *   unplaced: [{ section, text }]: passages of the abilities' text that became part of no ability }
 */
export function parseStatblockText(rawText, { names = null } = {}) {
  // no formatted copy: the names a markdown paste marks itself (`namesFromMarks`, part C of the homebrew order)
  if (!names?.length) { const marked = namesFromMarks(rawText); if (marked.length) names = marked; }
  // A DECLARED NAME IS NORMALISED AS THE TEXT IS (the D&D Beyond homebrew order, part 2, 27 December): D&D Beyond writes
  // "Breath of Truth (Recharge 5–6)" with an en dash; the text below turns it into a hyphen, so the declared name never
  // matched the row it made and the paste screen called a read row unread (4 of D&D Beyond's 40 top-rated monsters)
  if (names?.length) names = names.map((n) => String(n).replace(/[\u2013\u2014\u2212]/g, '-').replace(/\u00a0/g, ' '));
  // Real-world copies (D&D Beyond, PDFs) use en/em dashes for negative
  // modifiers and non-breaking spaces; normalize before any matching.
  const unmarked = HOMEBREWERY.test(rawText) ? fromHomebrewery(rawText) : rawText;
  const text = unmarked.replace(/\r/g, '').replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/\u00a0/g, ' ')
    .replace(/\)(?=(?:AC|HP|Initiative|Speed)\b)/g, ')\n')
    .trim();
  // nothing left to read (a paste that is only a Homebrewery frame's first line): the same shape as any other result, so
  // the paste screen reads its lists as it types (it threw on `unread`; 29 December)
  if (!text) return { ok: false, missing: ['everything'], unread: [], unplaced: [], read: {}, edition: '2024', model: null };
  return parseNormalized(joinWrappedWords(text), { names });
}

/**
 * P3, A WORD HYPHENATED AT A LINE'S END (a PDF's column wrap): joined to the next line's start. The hyphen goes when the
 * joined word is in the SRD's ability text and the hyphenated form is not ("with-" "out", "El-" "dritch"); it stays
 * otherwise ("Shape-" "Shift"). Measured on 25 in 20 PDF blocks: all 25 right. When neither is a word of the SRD's,
 * the two lines are left as they are: a dash at a line's end is often not a wrap at all ("Languages—" above the CR
 * line, the dash already turned into a hyphen; the audit of 14 December, 2.1).
 */
function joinWrappedWords(text) {
  if (!/[A-Za-z0-9]-\n[A-Za-z]/.test(text)) return text;
  return text.replace(/([A-Za-z0-9’']+)-\n([A-Za-z’']+)/g, (m0, a, b) => {
    const words = wordsOfSrd();
    const joined = words.has(`${a}${b}`.toLowerCase());
    const hyphenated = words.has(`${a}-${b}`.toLowerCase());
    if (!joined && !hyphenated) return m0;
    return joined && !hyphenated ? `${a}${b}` : `${a}-${b}`;
  });
}

function parseNormalized(text, { names = null } = {}) {
  const edition = detectEdition(text);
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);

  // a name copied in capitals is shown in ordinary case: the SRD's spelling when it is an SRD monster's, else each word
  // capitalised (the GM can change it in the editor)
  const firstLine = lines[0] ?? '';
  const name = /[A-Z]/.test(firstLine) && !/[a-z]/.test(firstLine)
    ? (SRD_NAME_BY_UPPER.get(firstLine) ?? firstLine.toLowerCase().replace(/(^|[\s(-])(\p{L})/gu, (m0, a, c) => a + c.toUpperCase()))
    : firstLine.normalize('NFKC'); // ornamental letters ("𝕾𝖎𝖊𝖌𝖋𝖗𝖎𝖊𝖉") saved as ordinary ones; ordinary letters, accents and other scripts unchanged (Kenji's yes, 14 December)
  const typeMatch = matchLine(text, [
    // the type may hold commas inside its brackets ("Humanoid (Barbarian, Sorcerer), Chaotic Good"): split at the first comma outside them
    new RegExp(`^((?:${SIZES.join('|')})(?:\\s+or\\s+(?:${SIZES.join('|')}))?)\\s+((?:[^,(\\n]|\\([^)\\n]*\\))+?),\\s*(.+)$`, 'mi'),
  ]);
  const size = typeMatch
    ? typeMatch[1].split(/\s+/)
        .map((w) => (w.toLowerCase() === 'or' ? 'or' : w[0].toUpperCase() + w.slice(1).toLowerCase()))
        .join(' ')
    : 'Medium';
  const type = typeMatch ? typeMatch[2].trim() : '';
  const alignment = typeMatch ? typeMatch[3].trim() : 'Unaligned';

  const acMatch = matchLine(text, [/^(?:Armor Class|AC)\s*:?\s*(\d+)\s*(?:\(([^)\n]+)\))?/mi]);
  const hpMatch = matchLine(text, [/^(?:Hit Points|HP)\s*:?\s*(\d+)\s*(?:\(([^)\n]+)\))?/mi]);
  const speed = detailValue(text, ['Speed']);
  // Initiative wherever it stands on its line: D&D Beyond writes "AC 17 Initiative +7 (17)" (the messy-block order, part 1)
  const initMatch = /(?:^|[ \t])Initiative\s*:?\s*([+-]?\d+)\s*\((\d+)\)/m.exec(text); // a colon after the label, as every other label allows

  const { stats, saves } = parseStats(text);
  const savesLine = detailValue(text, ['Saving Throws']);
  if (savesLine && !Object.keys(saves).length) {
    for (const m of savesLine.matchAll(/\b(STR|DEX|CON|INT|WIS|CHA)\b\s*([+-]\d+)/gi)) {
      saves[m[1].toUpperCase()] = Number(m[2]);
    }
  }

  const crMatch = matchLine(text, [/^(?:CR|Challenge)\s*:?\s*([\d/]+)\s*(?:\(([^)\n]*)\))?/mi]);
  const crToken = crMatch?.[1] ?? null;
  const cr = crToken ? crNumberFor(crToken) : null;
  const pbMatch = /(?:Proficiency Bonus\s*:?\s*|PB\s+)\+(\d+)/.exec(text);
  const pb = pbMatch ? Number(pbMatch[1]) : (cr != null ? (challengeRatings[crKeyFor(cr)]?.proficiency_bonus ?? 2) : 2);

  const { sections, after, unplaced } = splitSections(text, edition, names);

  const missing = [];
  if (!name) missing.push('name');
  if (!acMatch) missing.push('AC');
  if (!hpMatch) missing.push('HP');
  if (Object.keys(stats).length < 6) missing.push('ability scores');
  if (cr == null) missing.push('CR');
  if (!Object.values(sections).flat().length) missing.push('abilities/actions');

  const base = {
    name, size, type, alignment,
    ac: acMatch ? Number(acMatch[1]) : null,
    ac_note: acMatch?.[2],
    hp: hpMatch ? Number(hpMatch[1]) : null,
    hp_formula: hpMatch?.[2],
    speed, stats, saves,
    initiative_bonus: initMatch ? Number(initMatch[1]) : (stats.DEX != null ? modOf(stats.DEX) : 0),
    initiative_score: initMatch ? Number(initMatch[2]) : undefined,
    skills: detailValue(text, ['Skills']),
    senses: detailValue(text, ['Senses']),
    languages: detailValue(text, ['Languages']),
    gear: detailValue(text, ['Gear']),
    cr, cr_str: crToken ?? undefined, pb,
    crParen: crMatch?.[2],
    saving_throws_line: savesLine,
    damage_resistances: detailValue(text, ['Damage Resistances']),
    damage_immunities: detailValue(text, ['Damage Immunities']),
    damage_vulnerabilities: detailValue(text, ['Damage Vulnerabilities']),
    condition_immunities: detailValue(text, ['Condition Immunities']),
    resistances_2024: detailValue(text, ['Resistances']),
    immunities_2024: detailValue(text, ['Immunities']),
    vulnerabilities_2024: detailValue(text, ['Vulnerabilities']),
    sections,
  };

  // WHAT WAS READ, IN COUNTS (fix 7): the paste screen says "2 traits, 4 actions", never "in full" from the top of the
  // block alone; and a name the paste declared that no row was made for is named, so the GM sees the loss
  const read = Object.fromEntries(Object.entries(sections).map(([k, v]) => [k, v.filter((e) => !/^Legendary Action Uses/i.test(e.name)).length]));
  const made = new Set(Object.values(sections).flat().map((e) => e.name));
  // a declared name that opens a line above the first section is a label of the block's top (AC, HP), not an ability
  const firstSection = lines.findIndex((l) => SECTION_HEADERS.some((h) => l.toLowerCase() === h.toLowerCase()));
  const top = firstSection < 0 ? lines : lines.slice(0, firstSection);
  const unread = (names ?? []).map((n) => n.replace(/[.:]\s*$/, '').trim())
    .filter((n) => n && !made.has(n) && !/^Legendary Action Uses/i.test(n) && !top.some((l) => l.startsWith(n))
      && !SECTION_HEADERS.some((h) => h.toLowerCase() === n.toLowerCase())) // a bolded section heading is not an ability
    .concat(after.filter((h) => !(names ?? []).includes(h))); // T2: what followed the stat block, named so the GM sees it was not read
  return {
    ok: missing.length === 0,
    missing,
    read,
    unread,
    unplaced, // text of the abilities that became part of no ability: [{ section, text }]
    // what the sheet has no place for at all, named rather than dropped: a 2014 sheet has no initiative (the gate
    // follow-ups order, item 2; its own sentence on the paste result, the export order, item 5)
    leftOut: edition === '2014' && initMatch ? [initMatch[0].trim()] : [],
    edition,
    model: edition === '2024' ? to2024Model(base) : to2014Legacy(base),
  };
}

function xpFor(cr, crParen) {
  const fromParen = /XP\s*:?\s*(\d[\d,. ]*)|(\d[\d,. ]*)\s*XP/.exec(crParen ?? '');
  if (fromParen) return Number((fromParen[1] ?? fromParen[2]).replace(/\D/g, ''));
  return challengeRatings[crKeyFor(cr ?? 0)]?.XP ?? 0;
}

function to2024Model(p) {
  const xp = xpFor(p.cr, p.crParen);
  // 2014-labelled defense lines fold into the merged 2024 fields when the
  // paste mixed dialects.
  const immunities = p.immunities_2024
    ?? [p.damage_immunities, p.condition_immunities].filter(Boolean).join('; ');
  const model = {
    name: p.name, size: p.size, type: p.type, alignment: p.alignment,
    ac: p.ac, hp: p.hp, hp_formula: p.hp_formula, speed: p.speed,
    stats: p.stats,
    saves: Object.fromEntries(STAT_ORDER.map((s) => [s, p.saves[s] ?? modOf(p.stats[s] ?? 10)])),
    initiative_bonus: p.initiative_bonus,
    initiative_score: p.initiative_score ?? 10 + p.initiative_bonus,
    // a CR the paste did not give stays blank, never the word "null" (it showed on the card; 28 December)
    cr: p.cr, cr_str: p.cr_str ?? (p.cr == null ? '' : String(p.cr)), pb: p.pb, xp,
    challenge_rating: p.cr_str == null && p.cr == null ? '' : `${p.cr_str ?? p.cr} (XP ${xp.toLocaleString('en-US')}; PB +${p.pb})`,
    format: '2024',
    sections: p.sections,
  };
  if (p.ac_note) model.ac_note = p.ac_note;
  if (p.skills) model.skills = p.skills;
  if (p.senses) model.senses = p.senses;
  if (p.languages) model.languages = p.languages;
  if (p.gear) model.gear = p.gear;
  const resistances = p.resistances_2024 ?? p.damage_resistances;
  if (resistances) model.resistances = resistances;
  if (immunities) model.immunities = immunities;
  const vulnerabilities = p.vulnerabilities_2024 ?? p.damage_vulnerabilities;
  if (vulnerabilities) model.vulnerabilities = vulnerabilities;
  return model;
}

function to2014Legacy(p) {
  const xp = xpFor(p.cr, p.crParen);
  const attributes = STAT_ORDER
    .map((s) => `${s} ${p.stats[s] ?? 10} (${modOf(p.stats[s] ?? 10) >= 0 ? '+' : ''}${modOf(p.stats[s] ?? 10)})`)
    .join(', ');
  const sectionArr = (name) => (p.sections[name] ?? []).map((e) => ({ name: e.name, description: e.text }));
  const legacy = {
    name: p.name,
    type_and_alignment: `${p.size} ${p.type.toLowerCase()}, ${p.alignment.toLowerCase()}`,
    // a number the paste did not give stays blank, never the word "null" (it showed on the card; 28 December)
    armor_class: p.ac == null ? '' : p.ac_note ? `${p.ac} (${p.ac_note})` : String(p.ac),
    hit_points: p.hp == null ? '' : p.hp_formula ? `${p.hp} (${p.hp_formula})` : String(p.hp),
    speed: p.speed ?? '30 ft.',
    attributes,
    saving_throws: p.saving_throws_line ?? '',
    skills: p.skills ?? '',
    damage_resistances: p.damage_resistances ?? p.resistances_2024 ?? '',
    damage_immunities: p.damage_immunities ?? '',
    damage_vulnerabilities: p.damage_vulnerabilities ?? '',
    condition_immunities: p.condition_immunities ?? '',
    senses: p.senses ?? '',
    languages: p.languages ?? '—',
    challenge_rating: p.cr_str == null && p.cr == null ? '' : `${p.cr_str ?? p.cr} (${xp.toLocaleString('en-US')} XP)`,
    proficiency_bonus: `+${p.pb}`,
    abilities: [
      ...sectionArr('Traits'),
      ...(p.sections['Bonus Actions'] ?? []).map((e) => ({ name: `${e.name} (Bonus Action)`, description: e.text })),
      ...(p.sections.Reactions ?? []).map((e) => ({ name: `${e.name} (Reaction)`, description: e.text })),
    ],
    actions: sectionArr('Actions'),
    legendary_actions: (p.sections['Legendary Actions'] ?? []).map((e) => ({ name: e.name, description: e.text })),
    format: '2014',
  };
  if (!legacy.legendary_actions.length) delete legacy.legendary_actions;
  return legacy;
}

// ---------------------------------------------------------------------------
// LLM normalization (fallback for messy pastes; runs inside the metered
// Convert action, never on the free preview)
// ---------------------------------------------------------------------------
export function buildStatblockParsePrompt(text, edition) {
  return `Parse this D&D 5e monster statblock text into JSON. Preserve every number, die expression, and ability text VERBATIM — never invent, omit, or rewrite content. The block uses the ${edition} rules layout.

STATBLOCK TEXT:
${text}

Return ONLY a JSON object, no markdown fences:
{
  "name": "...", "size": "Tiny|Small|Medium|Large|Huge|Gargantuan", "type": "...", "alignment": "...",
  "ac": <number>, "ac_note": "optional", "hp": <number>, "hp_formula": "e.g. 14d10 + 28",
  "speed": "...", "stats": {"STR": n, "DEX": n, "CON": n, "INT": n, "WIS": n, "CHA": n},
  "save_bonuses": {"STR": n, ...} (total save bonuses actually printed; omit abilities with no listed save),
  "skills": "optional", "resistances": "optional", "immunities": "optional (damage; conditions merged with a semicolon)",
  "damage_resistances": "optional (2014 label)", "damage_immunities": "optional (2014 label)", "condition_immunities": "optional (2014 label)",
  "senses": "optional", "languages": "optional", "cr": "the CR token, e.g. 5 or 1/2", "pb": <number>,
  "sections": {"Traits": [{"name": "...", "text": "..."}], "Actions": [...], "Bonus Actions": [...], "Reactions": [...], "Legendary Actions": [...]}
}`;
}

export function validateParsedStatblock(jsonString) {
  try {
    const p = JSON.parse(jsonString.replace(/^\s*```(?:json)?\s*/i, '').replace(/\s*```\s*$/, ''));
    return !!p && typeof p.name === 'string' && p.name.trim() !== ''
      && typeof p.ac === 'number' && typeof p.hp === 'number'
      && p.stats && STAT_ORDER.every((s) => typeof p.stats[s] === 'number')
      && p.sections && Object.values(p.sections).some((arr) => Array.isArray(arr) && arr.length);
  } catch {
    return false;
  }
}

/** Build the edition model from a validated LLM parse response. */
export function modelFromLLMParse(jsonString, edition) {
  const p = JSON.parse(jsonString.replace(/^\s*```(?:json)?\s*/i, '').replace(/\s*```\s*$/, ''));
  const saves = {};
  for (const s of STAT_ORDER) {
    if (p.save_bonuses && typeof p.save_bonuses[s] === 'number') saves[s] = p.save_bonuses[s];
  }
  const base = {
    name: p.name, size: p.size ?? 'Medium', type: p.type ?? 'Monstrosity',
    alignment: p.alignment ?? 'Unaligned',
    ac: p.ac, ac_note: p.ac_note, hp: p.hp, hp_formula: p.hp_formula,
    speed: p.speed, stats: p.stats, saves,
    initiative_bonus: modOf(p.stats.DEX ?? 10), initiative_score: undefined,
    skills: p.skills, senses: p.senses, languages: p.languages, gear: p.gear,
    cr: crNumberFor(String(p.cr ?? '1')), cr_str: String(p.cr ?? '1'),
    pb: typeof p.pb === 'number' ? p.pb : 2, crParen: undefined,
    saving_throws_line: undefined,
    damage_resistances: p.damage_resistances,
    damage_immunities: p.damage_immunities,
    damage_vulnerabilities: p.damage_vulnerabilities,
    condition_immunities: p.condition_immunities,
    resistances_2024: p.resistances,
    immunities_2024: p.immunities,
    vulnerabilities_2024: p.vulnerabilities,
    sections: p.sections ?? {},
  };
  if (edition === '2014' && !base.saving_throws_line && Object.keys(saves).length) {
    base.saving_throws_line = Object.entries(saves).map(([s, v]) => `${s} ${v >= 0 ? '+' : ''}${v}`).join(', ');
  }
  return edition === '2024' ? to2024Model(base) : to2014Legacy(base);
}
