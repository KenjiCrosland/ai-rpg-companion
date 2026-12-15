/**
 * THE BLANK SHEET (the maker's third start; plans/HANDOFF-maker-blank-sheet-order-2026-12-14.md). An empty creature in
 * either edition's own shape: Medium, Unaligned, AC 10, 4 hit points (1d8), Speed 30 ft., six scores of 10, CR 0, no
 * abilities and no creature type (the GM's to say). Measured before it was built: it opens and saves back identical in
 * the editor, raises no arithmetic finding, exports, and reads on target at CR 0 in both editions. No model call.
 */
import { toLegacyModel } from '@/tools/statblock-generator/format-2024/generate.mjs';
import { ensureRowIds } from '@/tools/statblock-generator/format-2024/row-fields.mjs';
import { crLine2024 } from '@/tools/statblock-generator/format-2024/cr-line.mjs';

export const BLANK_NAME = 'Unnamed Monster';

/** a blank sheet in 2024 or 2014 rules, ready to save */
export function blankSheet(edition = '2024') {
  const sheet = ensureRowIds({
    name: BLANK_NAME, format: '2024', size: 'Medium', type: '', alignment: 'Unaligned',
    ac: 10, hp: 4, hp_formula: '1d8', speed: '30 ft.', initiative_bonus: 0, initiative_score: 10,
    stats: { STR: 10, DEX: 10, CON: 10, INT: 10, WIS: 10, CHA: 10 },
    saves: { STR: 0, DEX: 0, CON: 0, INT: 0, WIS: 0, CHA: 0 },
    senses: 'Passive Perception 10', languages: '', cr: 0, cr_str: '0', xp: 10, pb: 2, challenge_rating: crLine2024({ cr_str: '0', xp: 10, pb: 2 }), sections: {},
  });
  if (edition !== '2014') return { ...sheet, origin: { kind: 'blank' } };
  const legacy = toLegacyModel(sheet);
  // with no creature type the 2014 line would read "Medium , unaligned"
  legacy.type_and_alignment = String(legacy.type_and_alignment).replace(/\s+,/, ',');
  return { ...legacy, origin: { kind: 'blank' } };
}
