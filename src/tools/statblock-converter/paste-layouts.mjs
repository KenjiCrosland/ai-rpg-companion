/**
 * STAT BLOCKS LAID OUT AS THE SITES GMs COPY FROM LAY THEM OUT (the maker's paste order, Part A;
 * plans/HANDOFF-maker-paste-order-2026-12-13.md, section 2; the layouts measured in
 * scripts/smoke-evidence/MAKER-paste-formats-measured-2026-12-13.md). Each writer takes one of OUR SRD monsters and
 * writes the text a copy from that site gives, so the parser can be measured and tested offline with no site's text in
 * the repo. Measurement and test fixtures only: no page imports this.
 *
 * 2024 writers take an entry of `src/data/srd52-monsters.json`; 2014 writers take an entry of `PRINT_2014_RAW`
 * (`reskin/print-2014.mjs`).
 */
import { statblockToMarkdown } from '@/util/convertToMarkdown.mjs';
import { renderStatblock2024Homebrewery } from '@/tools/statblock-generator/format-2024/render.mjs';
import challengeRatings from '@/data/challengeRatings.json';

const STATS = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
const modOf = (s) => Math.floor((Number(s) - 10) / 2);
const signed = (n, minus = '-') => (n >= 0 ? `+${n}` : `${minus}${Math.abs(n)}`);
/** markdown marks off, as a rendered page shows the text */
const plain = (t) => String(t ?? '').replace(/\*\*\*([^*]+)\*\*\*/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1').replace(/^- /gm, '');
const SEC24 = ['Traits', 'Actions', 'Bonus Actions', 'Reactions', 'Legendary Actions'];
const typeLine24 = (m) => `${m.size} ${m.type}${m.subtype ? ` (${m.subtype})` : ''}, ${m.alignment}`;
const scores14 = (x) => STATS.map((k) => [k, x[k.toLowerCase()]]);
const SEC14 = [['abilities', null], ['actions', 'Actions'], ['reactions', 'Reactions'], ['legendary_actions', 'Legendary Actions']];
const detailPairs14 = (x) => [
  ['Saving Throws', x.saving_throws], ['Skills', x.skills], ['Damage Vulnerabilities', x.damage_vulnerabilities],
  ['Damage Resistances', x.damage_resistances], ['Damage Immunities', x.damage_immunities],
  ['Condition Immunities', x.condition_immunities], ['Senses', x.senses], ['Languages', x.languages],
].filter(([, v]) => String(v ?? '').trim()).map(([k, v]) => [k, String(v).trim()]);
const details14 = (x) => detailPairs14(x).map(([k, v]) => `${k} ${v}`);
const rows14 = (x, key) => (x[key] ?? []).map((e) => `${e.name}. ${String(e.description ?? '').trim()}`);

// ---------------------------------------------------------------- 2024
/** D&D Beyond's 2024 free rules: the name in capitals, "AC 17 Initiative +7 (17)", the score table twice with its header */
export function ddb2024(m) {
  const row = (k) => `${k}\t${m.stats[k]}\t${signed(modOf(m.stats[k]), '−')}\t${signed(m.saves?.[k] ?? modOf(m.stats[k]), '−')}`;
  const out = [m.name.toUpperCase(), '', typeLine24(m), '', `AC ${m.ac} Initiative ${signed(m.initiative_bonus ?? modOf(m.stats.DEX))} (${m.initiative_score ?? 10 + modOf(m.stats.DEX)})`, '',
    `HP ${m.hp} (${m.hp_formula})`, '', `Speed ${m.speed}`, '', 'ABILITY\tSCORE\tMOD\tSAVE', ...['STR', 'DEX', 'CON'].map(row),
    'ABILITY\tSCORE\tMOD\tSAVE', ...['INT', 'WIS', 'CHA'].map(row), ''];
  for (const [k, v] of [['Skills', m.skills], ['Vulnerabilities', m.vulnerabilities], ['Resistances', m.resistances], ['Immunities', m.immunities], ['Gear', m.gear], ['Senses', m.senses], ['Languages', m.languages]]) {
    if (String(v ?? '').trim()) out.push(`${k} ${v}`, '');
  }
  out.push(`CR ${m.cr_str} (XP ${Number(m.xp ?? 0).toLocaleString('en-US')}; PB +${m.pb})`, '');
  for (const sec of SEC24) {
    const rows = m.sections?.[sec] ?? [];
    if (!rows.length) continue;
    out.push(sec, '');
    for (const r of rows) out.push(`${r.name}. ${plain(r.text).replace(/\n\n+/g, '\n\n')}`, '');
  }
  return out.join('\n').trim();
}

/** open5e's 2024 pages: each label on a line and its value on the next; an ability's name and text in separate paragraphs */
export function open5e2024(m) {
  const out = [m.name, '', `${typeLine24(m)} SRD-2024`, '', 'Armor Class', String(m.ac), 'Initiative Bonus', signed(m.initiative_bonus ?? 0), 'Hit Points', `${m.hp} (${m.hp_formula})`, 'Speed', m.speed,
    'Physical Abilities', 'Ability', '\t', 'Score', '\tMOD\tSAVE', ...['STR', 'DEX', 'CON'].map((k) => `${k}\t${m.stats[k]}\t${signed(modOf(m.stats[k]))}\t${signed(m.saves?.[k] ?? 0)}`),
    'Mental Abilities', 'Ability', '\t', 'Score', '\tMOD\tSAVE', ...['INT', 'WIS', 'CHA'].map((k) => `${k}\t${m.stats[k]}\t${signed(modOf(m.stats[k]))}\t${signed(m.saves?.[k] ?? 0)}`),
    'Senses', m.senses ?? '', 'Languages', m.languages ?? '', 'Challenge', `${m.cr_str} (${Number(m.xp ?? 0).toLocaleString('en-US')} XP)`];
  for (const sec of SEC24) {
    const rows = m.sections?.[sec] ?? [];
    if (!rows.length) continue;
    out.push(sec);
    for (const r of rows) out.push(`${r.name}. `, '', plain(r.text), '');
  }
  return out.join('\n').trim();
}

/** what our own 2024 "Copy as Markdown" writes */
export const homebrewery2024 = (m) => renderStatblock2024Homebrewery(m);

// ---------------------------------------------------------------- 2014
/** the printed 2014 block with the scores in a tab table (aidedd, dandwiki, 5esrd) */
export function printed2014(x, { label = (s) => s, cell = (v, mod) => `${v} (${mod})` } = {}) {
  const out = [x.name, x.type_and_alignment, '', `${label('Armor Class')} ${x.armor_class}`, `${label('Hit Points')} ${x.hit_points}`, `Speed ${x.speed}`, '',
    STATS.join('\t'), scores14(x).map(([, v]) => cell(v, signed(modOf(v)))).join('\t'), '', ...details14(x), `Challenge ${x.challenge_rating}`, ''];
  for (const [key, head] of SEC14) {
    const rows = rows14(x, key);
    if (!rows.length) continue;
    if (head) out.push(head, '');
    for (const r of rows) out.push(r, '');
  }
  return out.join('\n').trim();
}

/** 5e.d20srd.org: "Armor class", "Hit points", scores as "19(+4)" */
export const d20srd2014 = (x) => printed2014(x, { label: (s) => s[0] + s.slice(1).toLowerCase().replace(/ (\w)/, (m0, c) => ` ${c}`), cell: (v, mod) => `${v}(${mod})` });

/** D&D Beyond's 2014 monster page: each score on two lines, a Proficiency Bonus line, a "Traits" heading */
export function ddb2014(x) {
  const out = [x.name, x.type_and_alignment, `Armor Class ${x.armor_class}`, `Hit Points ${x.hit_points}`, `Speed ${x.speed}`,
    ...scores14(x).flatMap(([k, v]) => [k, `${v} (${signed(modOf(v))})`]), ...details14(x), `Challenge ${x.challenge_rating}`];
  if (x.proficiency_bonus) out.push(`Proficiency Bonus ${String(x.proficiency_bonus).startsWith('+') ? '' : '+'}${x.proficiency_bonus}`);
  for (const [key, head] of SEC14) {
    const rows = rows14(x, key);
    if (!rows.length) continue;
    out.push(head ?? 'Traits', '');
    for (const r of rows) out.push(r, '');
  }
  return out.join('\n').trim();
}

/** Roll20's attribute list: "STR" then "19 (+4) DEX" down the lines; damage printed with no average ("Hit: (2d8 + 4)") */
export function roll20_2014(x) {
  const noAverage = (t) => t.replace(/\b\d+ \((\d+d\d+(?: [+-] \d+)?)\)/g, '($1)');
  const sc = scores14(x);
  const out = [x.name, x.type_and_alignment, `Armor Class ${x.armor_class}`, `Hit Points ${x.hit_points}`, `Speed ${x.speed}`, 'STR',
    ...sc.map(([, v], i) => `${v} (${signed(modOf(v))})${i < 5 ? ` ${sc[i + 1][0]}` : ''}`), ...details14(x), `Challenge ${x.challenge_rating}`];
  for (const [key, head] of SEC14) {
    // Roll20's legendary section, as a real paste has it (the Roll20 order, 28 December): its preamble without "The", and
    // each action's name with no space after its full stop ("Attack.The tarrasque makes…")
    const legendary = key === 'legendary_actions';
    const rows = (legendary ? (x[key] ?? []).map((e) => `${e.name}.${String(e.description ?? '').trim()}`) : rows14(x, key)).map(noAverage);
    if (!rows.length) continue;
    if (head) out.push(head);
    if (legendary) out.push(`${x.name} can take 3 legendary actions, choosing from the options below. Only one legendary action option can be used at a time and only at the end of another creature’s turn. ${x.name} regains spent legendary actions at the start of their turn.`);
    out.push(...rows);
  }
  return out.join('\n').trim();
}

/** what our own 2014 "Copy as Markdown" writes, from the page's 2014 shape (scores with their modifiers) */
export function homebrewery2014(x) {
  const attributes = scores14(x).map(([k, v]) => `${k} ${v} (${signed(modOf(v))})`).join(', ');
  return statblockToMarkdown({ ...x, attributes, abilities: x.abilities ?? [], actions: x.actions ?? [], legendary_actions: x.legendary_actions ?? [] }, 'two_columns');
}

/** the older Homebrewery form: every line in a blockquote, the details as a list */
export function homebreweryQuote2014(x) {
  const out = [`## ${x.name}`, `*${x.type_and_alignment}*`, '___', `- **Armor Class** ${x.armor_class}`, `- **Hit Points** ${x.hit_points}`, `- **Speed** ${x.speed}`, '___',
    `|${STATS.join('|')}|`, `|${STATS.map(() => ':---:').join('|')}|`, `|${scores14(x).map(([, v]) => `${v} (${signed(modOf(v))})`).join('|')}|`, '___',
    ...detailPairs14(x).map(([k, v]) => `- **${k}** ${v}`),
    `- **Challenge** ${x.challenge_rating}`, '___'];
  for (const [key, head] of SEC14) {
    const rows = x[key] ?? [];
    if (!rows.length) continue;
    if (head) out.push(`### ${head}`);
    for (const e of rows) out.push(`***${e.name}.*** ${String(e.description ?? '').trim()}`, '');
  }
  return out.map((l) => (l ? `> ${l}` : '>')).join('\n');
}

// ---------------------------------------------------------------- 5e.tools (plans/HANDOFF-maker-paste-5etools-pdf-order-2026-12-14.md)
// What selecting a 5e.tools stat block and copying gives (measured on 12 pages, 14 December): a source tag and a page
// line under the name, the score grid one cell a line, a blank line between abilities, and the page's foot ("Habitat:",
// "Treasure:", "Source:"). After a legendary monster's actions the page carries lair text and insets; every word of
// those here is ours, invented.
const titleCase = (t) => String(t).replace(/(^|[\s(-])(\p{L})/gu, (m0, a, c) => a + c.toUpperCase());
const grid5e = (scores, saves) => [...['mod', 'save', 'mod', 'save', 'mod', 'save'],
  ...STATS.flatMap((k) => [k[0] + k.slice(1).toLowerCase(), String(scores[k]), signed(modOf(scores[k])), signed(saves?.[k] ?? modOf(scores[k]))])];
const INVENTED_AFTER = (name, i) => [
  'Lair Actions',
  `On initiative count 20 (losing initiative ties), the ${name.toLowerCase()} takes a lair action to cause one of the following effects.`,
  'The ground within 30 feet of the creature heaves; each creature there must succeed on a DC 15 Strength saving throw or fall Prone.',
  'Regional Effects',
  'The region around the lair is warped by the creature\'s presence: wells taste of ash within 1 mile.',
  ...(i % 2 ? [] : ['Variant: Older Lairs', 'An older lair may hold one more effect of your choosing.']),
];
const foot5e = (ed, page) => [`Habitat: Hill, Mountain`, ...(ed === '2024' ? ['Treasure: Any'] : []), `Source: ${ed === '2024' ? "MM'25" : "MM'14"}, page ${page}. Available in the SRD.`];

/** 5e.tools, a 2024 monster */
export function fiveEtools2024(m, i = 0) {
  const out = ['', m.name, "MM'25", `p${200 + (i % 150)}`, typeLine24(m), `AC ${m.ac}${m.ac_note ? ` (${m.ac_note})` : ''}`,
    `Initiative ${signed(m.initiative_bonus ?? modOf(m.stats.DEX))} (${m.initiative_score ?? 10 + modOf(m.stats.DEX)})`, `HP ${m.hp} (${m.hp_formula})`, `Speed ${m.speed}`,
    ...grid5e(m.stats, m.saves)];
  for (const [k, v] of [['Skills', m.skills], ['Vulnerabilities', m.vulnerabilities], ['Resistances', m.resistances], ['Immunities', m.immunities], ['Gear', m.gear], ['Senses', m.senses], ['Languages', m.languages]]) {
    if (String(v ?? '').trim()) out.push(`${k} ${v}`);
  }
  out.push(`CR ${m.cr_str} (XP ${Number(m.xp ?? 0).toLocaleString('en-US')}; PB +${m.pb}) `);
  for (const sec of SEC24) {
    const rows = m.sections?.[sec] ?? [];
    if (!rows.length) continue;
    out.push(sec);
    for (const r of rows) out.push(`${r.name}. ${plain(r.text).replace(/\n\n+/g, '\n')}`, ''); // a spell list or a named sub-item keeps its own line, as the site shows it
  }
  if (m.sections?.['Legendary Actions']?.length) out.push(...INVENTED_AFTER(m.name, i));
  else if (i % 3 === 0) out.push('Variant: A Second Form', 'This creature may also appear in a second form of your choosing.');
  return [...out, ...foot5e('2024', 200 + (i % 150)), ''].join('\n');
}

/** 5e.tools, a 2014 monster: the site draws its 2024 top (Initiative, the grid, "CR 2 (XP 450; PB +2)") over the 2014 rows */
export function fiveEtools2014(x, i = 0) {
  const scores = Object.fromEntries(scores14(x));
  const saves = Object.fromEntries(STATS.map((k) => {
    const m = new RegExp(`\\b${k}\\b\\s*([+-]\\d+)`, 'i').exec(String(x.saving_throws ?? ''));
    return [k, m ? Number(m[1]) : modOf(scores[k])];
  }));
  const cr = challengeRatings[String(x.challenge_rating).trim()] ?? {};
  const out = ['', x.name, "MM'14", 'ʟ', `p${200 + (i % 150)}`, titleCase(x.type_and_alignment), `AC ${x.armor_class}`,
    `Initiative ${signed(modOf(scores.DEX))} (${10 + modOf(scores.DEX)})`, `HP ${x.hit_points}`, `Speed ${String(x.speed).trim()}`, ...grid5e(scores, saves),
    ...detailPairs14(x).filter(([k]) => k !== 'Saving Throws').map(([k, v]) => `${k} ${v}`),
    `CR ${String(x.challenge_rating).trim()} (XP ${Number(cr.XP ?? 0).toLocaleString('en-US')}; PB +${cr.proficiency_bonus ?? 2}) `];
  for (const [key, head] of SEC14) {
    const rows = rows14(x, key);
    if (!rows.length) continue;
    out.push(head ?? 'Traits');
    for (const r of rows) out.push(r, '');
  }
  if (x.legendary_actions?.length) out.push(...INVENTED_AFTER(x.name, i));
  else if (i % 3 === 0) out.push('Variant: A Second Form', 'This creature may also appear in a second form of your choosing.');
  return [...out, ...foot5e('2014', 200 + (i % 150)), ''].join('\n');
}

// ---------------------------------------------------------------- a PDF (the SRD's own, read as a viewer's copy gives it)
// Measured on 20 stat blocks of the two SRD PDFs with pdf.js (Firefox's viewer), 14 December: lines break where the
// column ends (about 56 characters at most), and in 2024 three scores share a line, the small-capital labels sometimes
// split ("D ex"). The minus sign is "−".
const wrap = (t, width = 56) => {
  const out = []; let cur = '';
  for (const w of String(t).split(/\s+/).filter(Boolean)) {
    if (cur && `${cur} ${w}`.length > width) { out.push(cur); cur = w; } else cur = cur ? `${cur} ${w}` : w;
  }
  if (cur) out.push(cur);
  return out;
};
const minus = (t) => String(t).replace(/(^|[\s(])-(\d)/g, '$1−$2');

/** a 2024 stat block copied from the SRD 5.2 PDF; `split` writes the labels as small capitals copy ("D ex") */
export function pdf2024(m, { split = true } = {}) {
  const lab = (k) => ({ STR: 'Str', DEX: split ? 'D ex' : 'Dex', CON: 'Con', INT: split ? 'I nt' : 'Int', WIS: 'WIS', CHA: split ? 'C ha' : 'Cha' }[k]);
  const cell = (k) => `${lab(k)} ${m.stats[k]} ${signed(modOf(m.stats[k]), '−')} ${signed(m.saves?.[k] ?? modOf(m.stats[k]), '−')}`;
  const out = [m.name, typeLine24(m), `AC ${m.ac} Initiative ${signed(m.initiative_bonus ?? modOf(m.stats.DEX), '−')} (${m.initiative_score ?? 10 + modOf(m.stats.DEX)})`,
    `HP ${m.hp} (${m.hp_formula})`, `Speed ${m.speed}`, 'MOD SAVE MOD SAVE MOD SAVE', ['STR', 'DEX', 'CON'].map(cell).join(' '), ['INT', 'WIS', 'CHA'].map(cell).join(' ')];
  for (const [k, v] of [['Skills', m.skills], ['Vulnerabilities', m.vulnerabilities], ['Resistances', m.resistances], ['Immunities', m.immunities], ['Gear', m.gear], ['Senses', m.senses], ['Languages', m.languages]]) {
    if (String(v ?? '').trim()) out.push(...wrap(`${k} ${v}`));
  }
  out.push(`CR ${m.cr_str} (XP ${Number(m.xp ?? 0).toLocaleString('en-US')}; PB +${m.pb})`);
  for (const sec of SEC24) {
    const rows = m.sections?.[sec] ?? [];
    if (!rows.length) continue;
    out.push(sec);
    for (const r of rows) out.push(...wrap(minus(`${r.name}. ${plain(r.text).replace(/\n+/g, ' ')}`)));
  }
  return out.join('\n');
}

/** a 2014 stat block copied from the SRD 5.1 PDF: the printed layout, the scores' header and values on two lines */
export function pdf2014(x) {
  const out = [x.name, x.type_and_alignment, `Armor Class ${x.armor_class}`, `Hit Points ${x.hit_points}`, `Speed ${String(x.speed).trim()}`,
    STATS.join(' '), scores14(x).map(([, v]) => `${v} (${signed(modOf(v), '−')})`).join(' '),
    ...details14(x).flatMap((l) => wrap(l)), `Challenge ${x.challenge_rating} (${Number(challengeRatings[String(x.challenge_rating).trim()]?.XP ?? 0).toLocaleString('en-US')} XP)`];
  for (const [key, head] of SEC14) {
    const rows = rows14(x, key);
    if (!rows.length) continue;
    if (head) out.push(head);
    for (const r of rows) out.push(...wrap(minus(r)));
  }
  return out.join('\n');
}

// ---------------------------------------------------------------- hand-typed homebrew (invented monsters of ours)
/**
 * Hand-typed blocks in D&D Beyond's homebrew layout, with the quirks people type: a colon after the name, a name in
 * sentence case, no space after the full stop, the limit written into the name, 2014 wording, damage with no average.
 * `html` is the formatted copy a browser would put beside the text (each ability's name in bold); `rows` is what a GM
 * would count, section by section.
 */
export const HOMEBREW = [
  {
    name: 'Bog Lantern',
    rows: { Traits: 3, Actions: 2 },
    text: `Bog Lantern
Small Fey, Chaotic Neutral
AC 13    Initiative +3 (13)
HP 27 (6d6 + 6)
Speed 10 ft., Fly 40 ft. (hover)
		MOD	SAVE
STR	6	−2	−2
DEX	16	+3	+3
CON	12	+1	+1
		MOD	SAVE
INT	10	+0	+0
WIS	14	+2	+2
CHA	15	+2	+2
Senses Darkvision 60 ft.; Passive Perception 12
Languages Sylvan
CR 2 (XP 450; PB +2)
Traits
False light: The lantern looks like a lit window from more than 30 feet away.
Swamp born. It has advantage on saves against being Poisoned.
Flicker 3/day: When hit by an attack, the lantern can turn invisible until the start of its next turn.
Actions
Scorching Glow.Melee Attack Roll: +5, reach 5 ft. Hit: 2d6+3 fire damage.
Lure: Each creature within 30 feet that can see the lantern must make a DC 12 Wisdom save or be charmed until the end of its next turn.`,
  },
  {
    name: 'Rustjaw Hound',
    rows: { Traits: 2, Actions: 2, 'Bonus Actions': 1 },
    text: `Rustjaw Hound
Medium Monstrosity, Unaligned
AC 15 (natural armor)    Initiative +2 (12)
HP 52 (8d8 + 16)
Speed 40 ft.
		MOD	SAVE
STR	17	+3	+3
DEX	14	+2	+2
CON	15	+2	+2
		MOD	SAVE
INT	3	−4	−4
WIS	12	+1	+1
CHA	6	−2	−2
Senses Passive Perception 13
Languages None
CR 3 (XP 700; PB +2)
Traits
Iron hunger. The hound can smell metal within 60 feet.
Rust bite aura: Nonmagical metal that touches the hound corrodes.
Actions
Multiattack: The hound makes two bite attacks.
Bite: Melee Weapon Attack: +5 to hit, reach 5 ft., one target. Hit: 1d10+3 piercing damage plus 1d4 acid damage.
Bonus Actions
Lunge. The hound moves up to 20 feet without provoking opportunity attacks.`,
  },
  {
    name: 'Choir of Ash',
    rows: { Traits: 2, Actions: 2, 'Legendary Actions': 2 },
    text: `Choir of Ash
Large Undead, Lawful Evil
AC 16    Initiative +4 (14)
HP 136 (16d10 + 48)
Speed 30 ft.
		MOD	SAVE
STR	18	+4	+4
DEX	14	+2	+2
CON	16	+3	+7
		MOD	SAVE
INT	11	+0	+0
WIS	16	+3	+7
CHA	19	+4	+8
Immunities Fire, Poison; Poisoned
Senses Darkvision 120 ft.; Passive Perception 13
Languages Common, Infernal
CR 9 (XP 5,000; PB +4)
Traits
Legendary Resistance 2 per day: If the choir fails a saving throw, it can choose to succeed instead.
Many voices.The choir can't be Charmed or Frightened.
Actions
Ember Hymn (Recharge 5-6): Each creature in a 30-foot Emanation must make a DC 16 Constitution save, taking 12d6 fire damage on a failure or half as much on a success.
Ashen Grasp. Melee Attack Roll: +8, reach 10 ft. Hit: 21 (3d10+5) Necrotic damage.
Legendary Actions
Legendary Action Uses: 2. Immediately after another creature's turn, the choir can expend a use to take one of the following actions.
Hum: The choir moves up to half its speed.
Cinder Rain (costs 2): One creature within 60 feet takes 2d8 fire damage.`,
  },
];
/** the formatted copy of a homebrew block: each ability name bold, as the site shows it */
export function homebrewHtml(h) {
  const sections = new Set(['Traits', 'Actions', 'Bonus Actions', 'Reactions', 'Legendary Actions']);
  let inRows = false;
  return h.text.split('\n').map((l) => {
    if (sections.has(l.trim())) { inRows = true; return `<h3>${l}</h3>`; }
    if (!inRows) return `<p>${l}</p>`;
    if (/^Legendary Action Uses/.test(l)) return `<p>${l}</p>`;
    const m = /^([^.:]+?(?: \([^)]*\))?(?: \d+\/day| \d+ per day)?)([.:])(\s?)(.*)$/i.exec(l);
    return m ? `<p><strong><em>${m[1]}${m[2]}</em></strong>${m[3]}${m[4]}</p>` : `<p>${l}</p>`;
  }).join('\n');
}
