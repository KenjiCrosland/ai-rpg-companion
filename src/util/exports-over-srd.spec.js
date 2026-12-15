/**
 * THE THREE EXPORTS, AGAINST EVERY PUBLISHED MONSTER (plans/HANDOFF-maker-export-order-2026-12-15.md). Each of the 329
 * sheets of srd52-monsters.json, as a 2024 sheet and converted to 2014, exported to Improved Initiative, Foundry VTT and
 * Markdown, and read back for what a GM would notice first: the name, the CR as print writes it, the hit points with
 * their dice, and (Improved Initiative) every skill and every proficient save with its number. The Improved Initiative
 * export had four such bugs on 15 Dec 2026 (a missing name, cut skill names, dropped negatives, fractional CRs).
 */
import fs from 'node:fs';
import path from 'node:path';
import { convertToImprovedInitiative } from './convertToImprovedInitiative.mjs';
import { convertToFoundryVTT } from './convertToFoundryVTT.mjs';
import { statblockToMarkdown } from './convertToMarkdown.mjs';
import { renderStatblock2024Homebrewery } from '@/tools/statblock-generator/format-2024/render.mjs';
import { toLegacyModel } from '@/tools/statblock-generator/format-2024/generate.mjs';
import { parseStatblockText } from '@/tools/statblock-converter/statblock-text-parser.mjs';

const clone = (x) => JSON.parse(JSON.stringify(x));
const SRD = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/srd52-monsters.json'), 'utf8')).map((m) => ({ ...m, format: '2024' }));
const modOf = (s) => Math.floor((s - 10) / 2);
let quiet;
beforeAll(() => { quiet = [jest.spyOn(console, 'log').mockImplementation(() => {}), jest.spyOn(console, 'warn').mockImplementation(() => {})]; });
afterAll(() => quiet.forEach((s) => s.mockRestore()));

/** each sheet in both editions */
const BOTH = SRD.flatMap((m) => [['2024', m, m], ['2014', toLegacyModel(clone(m)), m]]);

describe('every published monster, both editions (658 exports each)', () => {
  test('Improved Initiative: the name, the CR as print writes it, the hit points and dice, every skill, every proficient save', () => {
    const wrong = [];
    for (const [ed, sheet, m] of BOTH) {
      const out = convertToImprovedInitiative(clone(sheet));
      const skills = [...String(m.skills ?? '').matchAll(/([A-Z][A-Za-z ]+?) ([+-]\d+)/g)].map((x) => ({ Name: x[1].trim(), Modifier: Number(x[2]) }));
      const saves = Object.entries(m.saves).filter(([k, v]) => v !== modOf(m.stats[k])).map(([k, v]) => ({ Name: k[0] + k.slice(1).toLowerCase(), Modifier: v }));
      const got = { Name: out.Name, Challenge: out.Challenge, HP: out.HP, Skills: out.Skills, Saves: [...out.Saves].sort((a, b) => a.Name.localeCompare(b.Name)) };
      const want = { Name: m.name, Challenge: m.cr_str, HP: { Value: m.hp, Notes: m.hp_formula }, Skills: skills, Saves: saves.sort((a, b) => a.Name.localeCompare(b.Name)) };
      if (JSON.stringify(got) !== JSON.stringify(want)) wrong.push(`${m.name} ${ed}`);
    }
    expect(wrong).toEqual([]);
  });

  test('Foundry VTT: the name, "Challenge <CR> (", "Hit Points <hp> (<dice>)"', () => {
    const wrong = BOTH.filter(([, sheet, m]) => {
      const out = String(convertToFoundryVTT(clone(sheet)));
      return !(out.includes(m.name) && out.includes(`Challenge ${m.cr_str} (`) && out.includes(`Hit Points ${m.hp} (${m.hp_formula})`));
    }).map(([ed, , m]) => `${m.name} ${ed}`);
    expect(wrong).toEqual([]);
  });

  test('Markdown (Homebrewery): the name, the CR, the hit points and dice, in each edition\'s frame', () => {
    const wrong = BOTH.filter(([ed, sheet, m]) => {
      const out = String(ed === '2024' ? renderStatblock2024Homebrewery(clone(sheet)) : statblockToMarkdown(clone(sheet), 'two_columns'));
      const cr = ed === '2024' ? `:: ${m.cr_str} (XP` : `:: ${m.cr_str} (`;
      return !(out.includes(m.name) && out.includes(cr) && out.includes(`:: ${m.hp} (${m.hp_formula})`));
    }).map(([ed, , m]) => `${m.name} ${ed}`);
    expect(wrong).toEqual([]);
  });
});

describe('a sheet the tools can hold never makes an export throw', () => {
  const noDice = () => parseStatblockText('Bog Rat\nTiny beast, unaligned\nArmor Class 12\nHit Points 45\nSpeed 30 ft.\nSTR 6 (-2) DEX 14 (+2) CON 10 (+0) INT 2 (-4) WIS 10 (+0) CHA 4 (-3)\nChallenge 1/2 (100 XP)\nActions\nBite. Melee Weapon Attack: +4 to hit, reach 5 ft., one target. Hit: 4 (1d4 + 2) piercing damage.').model;
  test('hit points with no dice: their number, empty notes; the CR "1/2"', () => {
    expect(noDice().hit_points).toBe('45');
    const out = convertToImprovedInitiative(noDice());
    expect([out.HP, out.Challenge]).toEqual([{ Value: 45, Notes: '' }, '1/2']);
  });
  test('a CR with no XP in brackets, no senses, no rows: it still exports', () => {
    const bare = { ...noDice(), challenge_rating: '3', senses: undefined, abilities: undefined, actions: undefined };
    const out = convertToImprovedInitiative(bare);
    expect([out.Challenge, out.Senses, out.Traits, out.Actions]).toEqual(['3', [], [], []]);
  });
});
